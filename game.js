(()=>{var $0=0,Hd=1,q0=2;var $r=1,Y0=2,Qo=3,yr=0,An=1,Ne=2,Bs=0,vr=1,ti=2,Gd=3,Vd=4,Z0=5;var qr=100,J0=101,K0=102,j0=103,Q0=104,tg=200,eg=201,ng=202,ig=203,Wd=204,Xd=205,sg=206,rg=207,og=208,ag=209,lg=210,cg=211,hg=212,ug=213,fg=214,Mh=0,bh=1,Sh=2,Uo=3,Eh=4,wh=5,Th=6,Ah=7,Cl=0,dg=1,pg=2,ys=0,Il=1,Pl=2,Ll=3,Yr=4,Dl=5,Nl=6,Ul=7;var $d=300,zs=301,Mr=302,Fl=303,Ol=304,hr=1e3,ds=1001,Rh=1002,hn=1003,nu=1004;var qd=1005;var li=1006,mg=1007;var Zr=1008;var yi=1009,Yd=1010,Zd=1011,ta=1012,iu=1013,ns=1014,hi=1015,Rn=1016,su=1017,ru=1018,Jr=1020,Jd=35902,Kd=35899,jd=1021,Qd=1022,is=1023,ms=1026,vs=1027,ou=1028,au=1029,br=1030,lu=1031;var cu=1033,Bl=33776,zl=33777,kl=33778,Hl=33779,hu=35840,uu=35841,fu=35842,du=35843,pu=36196,mu=37492,gu=37496,xu=37488,_u=37489,Gl=37490,yu=37491,vu=37808,Mu=37809,bu=37810,Su=37811,Eu=37812,wu=37813,Tu=37814,Au=37815,Ru=37816,Cu=37817,Iu=37818,Pu=37819,Lu=37820,Du=37821,Nu=36492,Uu=36494,Fu=36495,Ou=36283,Bu=36284,Vl=36285,zu=36286;var Qa=2300,Ch=2301,yh=2302,Cd=2303,Id=2400,Pd=2401,Ld=2402;var gg=3200;var ea=0,xg=1,ks="",Sn="srgb",tl="srgb-linear",el="linear",Oe="srgb";var vh=7680;var _g=519,yg=512,vg=513,Mg=514,tp=515,bg=516,Sg=517,ep=518,np=519,ip=35044;var sp="300 es",ki=2e3,Fo=2001;function jy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Qy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qy.Float16Array=Float16Array);function tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eg(){let n=nl("canvas");return n.style.display="block",n}var n0={},Oo=null;function il(...n){let t="THREE."+n.shift();Oo?Oo("log",t,...n):console.log(t,...n)}function wg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=wg(n);let t="THREE."+n.shift();if(Oo)Oo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=wg(n);let t="THREE."+n.shift();if(Oo)Oo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in n0||(n0[t]=!0,le(...n))}function Tg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ag={[Mh]:Mh,[Sh]:Th,[Eh]:Eh,[Uo]:wh,[bh]:bh,[Th]:Sh,[Ah]:Ah,[wh]:Uo},gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=1234567,Za=Math.PI/180,Bo=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function rp(n,t){return(n%t+t)%t}function ev(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function nv(n,t,e){return n!==t?(e-n)/(t-n):0}function Ja(n,t,e){return(1-e)*n+e*t}function iv(n,t,e,i){return Ja(n,t,1-Math.exp(-e*i))}function sv(n,t=1){return t-Math.abs(rp(n,t*2)-t)}function rv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ov(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function av(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lv(n,t){return n+Math.random()*(t-n)}function cv(n){return n*(.5-Math.random())}function hv(n){n!==void 0&&(i0=n);let t=i0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uv(n){return n*Za}function fv(n){return n*Bo}function dv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mv(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ap(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var na={DEG2RAD:Za,RAD2DEG:Bo,generateUUID:Hs,clamp:ve,euclideanModulo:rp,mapLinear:ev,inverseLerp:nv,lerp:Ja,damp:iv,pingpong:sv,smoothstep:rv,smootherstep:ov,randInt:av,randFloat:lv,randFloatSpread:cv,seededRandom:hv,degToRad:uv,radToDeg:fv,isPowerOfTwo:dv,ceilPowerOfTwo:pv,floorPowerOfTwo:Wl,setQuaternionFromProperEuler:mv,normalize:ap,denormalize:op},gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==p||c!==u||h!==g){let m=l*p+c*u+h*g+f*y;m<0&&(p=-p,u=-u,g=-g,y=-y,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);x=Math.sin(x*M)/w,a=Math.sin(a*M)/w,l=l*x+p*a,c=c*x+u*a,h=h*x+g*a,f=f*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+g*a,f=f*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-a*u,t[e+2]=c*g+h*u+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(s0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(s0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nd=new $,s0=new Gi,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],y=s[0],m=s[3],x=s[6],M=s[1],w=s[4],_=s[7],T=s[2],v=s[5],d=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*m+a*w+l*v,r[6]=o*x+a*_+l*d,r[1]=c*y+h*M+f*T,r[4]=c*m+h*w+f*v,r[7]=c*x+h*_+f*d,r[2]=p*y+u*M+g*T,r[5]=p*m+u*w+g*v,r[8]=p*x+u*_+g*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(id.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(id.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(id.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},id=new xe,r0=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gv(){let n={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?el:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tl]:{primaries:t,whitePoint:i,transfer:el,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Te=gv();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var go,Ih=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{go===void 0&&(go=nl("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xv=0,zo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sd(s[o].image)):r.push(sd(s[o]))}else r=sd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var _v=0,rd=new $,ci=class n extends gs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ds,s=ds,r=li,o=Zr,a=is,l=yi,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Hs(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=$d;ci.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(u+1)/2,T=(x+1)/2,v=(h+p)/4,d=(f+y)/4,b=(g+m)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=v/i,r=d/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=d/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(p-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ph{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sl=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lh=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,y,m)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,g,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),o=1/xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,y=c*f;e[0]=p+y*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,y=c*f;e[0]=p-y*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+y,e[1]=l*f,e[5]=y*c+p,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-y*f}else if(t.order==="XZY"){let p=o*l,u=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+y,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=y*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yv,t,vv)}lookAt(t,e,i){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),or.crossVectors(i,wi),or.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),or.crossVectors(i,wi)),or.normalize(),Bc.crossVectors(wi,or),s[0]=or.x,s[4]=Bc.x,s[8]=wi.x,s[1]=or.y,s[5]=Bc.y,s[9]=wi.y,s[2]=or.z,s[6]=Bc.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],y=i[6],m=i[10],x=i[14],M=i[3],w=i[7],_=i[11],T=i[15],v=s[0],d=s[4],b=s[8],D=s[12],R=s[1],N=s[5],G=s[9],A=s[13],P=s[2],z=s[6],q=s[10],F=s[14],k=s[3],U=s[7],X=s[11],L=s[15];return r[0]=o*v+a*R+l*P+c*k,r[4]=o*d+a*N+l*z+c*U,r[8]=o*b+a*G+l*q+c*X,r[12]=o*D+a*A+l*F+c*L,r[1]=h*v+f*R+p*P+u*k,r[5]=h*d+f*N+p*z+u*U,r[9]=h*b+f*G+p*q+u*X,r[13]=h*D+f*A+p*F+u*L,r[2]=g*v+y*R+m*P+x*k,r[6]=g*d+y*N+m*z+x*U,r[10]=g*b+y*G+m*q+x*X,r[14]=g*D+y*A+m*F+x*L,r[3]=M*v+w*R+_*P+T*k,r[7]=M*d+w*N+_*z+T*U,r[11]=M*b+w*G+_*q+T*X,r[15]=M*D+w*A+_*F+T*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],y=t[7],m=t[11],x=t[15],M=l*u-c*p,w=a*u-c*f,_=a*p-l*f,T=o*u-c*h,v=o*p-l*h,d=o*f-a*h;return e*(y*M-m*w+x*_)-i*(g*M-m*T+x*v)+s*(g*w-y*T+x*d)-r*(g*_-y*v+m*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],y=t[13],m=t[14],x=t[15],M=e*a-i*o,w=e*l-s*o,_=e*c-r*o,T=i*l-s*a,v=i*c-r*a,d=s*c-r*l,b=h*y-f*g,D=h*m-p*g,R=h*x-u*g,N=f*m-p*y,G=f*x-u*y,A=p*x-u*m,P=M*A-w*G+_*N+T*R-v*D+d*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(a*A-l*G+c*N)*z,t[1]=(s*G-i*A-r*N)*z,t[2]=(y*d-m*v+x*T)*z,t[3]=(p*v-f*d-u*T)*z,t[4]=(l*R-o*A-c*D)*z,t[5]=(e*A-s*R+r*D)*z,t[6]=(m*_-g*d-x*w)*z,t[7]=(h*d-p*_+u*w)*z,t[8]=(o*G-a*R+c*b)*z,t[9]=(i*R-e*G-r*b)*z,t[10]=(g*v-y*_+x*M)*z,t[11]=(f*_-h*v-u*M)*z,t[12]=(a*D-o*N-l*b)*z,t[13]=(e*N-i*D+s*b)*z,t[14]=(y*w-g*T-m*M)*z,t[15]=(h*T-f*w+p*M)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,y=o*h,m=o*f,x=a*f,M=l*c,w=l*h,_=l*f,T=i.x,v=i.y,d=i.z;return s[0]=(1-(y+x))*T,s[1]=(u+_)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(u-_)*v,s[5]=(1-(p+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(g+w)*d,s[9]=(m-M)*d,s[10]=(1-(p+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xo.set(s[0],s[1],s[2]).length(),a=xo.set(s[4],s[5],s[6]).length(),l=xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zi.copy(this);let c=1/o,h=1/a,f=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=f,Zi.elements[9]*=f,Zi.elements[10]*=f,e.setFromRotationMatrix(Zi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===ki)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Fo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===ki)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Fo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xo=new $,Zi=new Fe,yv=new $(0,0,0),vv=new $(1,1,1),or=new $,Bc=new $,wi=new $,a0=new Fe,l0=new Gi,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return a0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(a0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return l0.setFromEuler(this),this.setFromQuaternion(l0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var rl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mv=0,c0=new $,_o=new Gi,Cs=new Fe,zc=new $,Ba=new $,bv=new $,Sv=new Gi,h0=new $(1,0,0),u0=new $(0,1,0),f0=new $(0,0,1),d0={type:"added"},Ev={type:"removed"},yo={type:"childadded",child:null},od={type:"childremoved",child:null},ad=!0,ld=!0,rn=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Ai,i=new Gi,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=ad,this.matrixWorldAutoUpdate=ld,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(h0,t)}rotateY(t){return this.rotateOnAxis(u0,t)}rotateZ(t){return this.rotateOnAxis(f0,t)}translateOnAxis(t,e){return c0.copy(t).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(h0,t)}translateY(t){return this.translateOnAxis(u0,t)}translateZ(t){return this.translateOnAxis(f0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zc.copy(t):zc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Ba,zc,this.up):Cs.lookAt(zc,Ba,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(Cs),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(d0),yo.child=t,this.dispatchEvent(yo),yo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ev),od.child=t,this.dispatchEvent(od),od.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(d0),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,bv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Sv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld=t}};rn.DEFAULT_UP=new $(0,1,0);var Ie=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function cd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=rp(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cd(o,r,t+1/3),this.g=cd(o,r,t),this.b=cd(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Rg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Te.workingToColorSpace(jn.copy(this),t),Math.round(ve(jn.r*255,0,255))*65536+Math.round(ve(jn.g*255,0,255))*256+Math.round(ve(jn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(jn.copy(this),e);let i=jn.r,s=jn.g,r=jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Sn){Te.workingToColorSpace(jn.copy(this),t);let e=jn.r,i=jn.g,s=jn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Nr),Ji.s===0&&(Ji.h=Nr.h),Nr.s===0&&(Nr.h=Ji.h);let i=Ja(Ji.h,Nr.h,e),s=Ja(Ji.s,Nr.s,e),r=Ja(Ji.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new wt;wt.NAMES=Rg;var zr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new $,Is=new $,hd=new $,Ps=new $,vo=new $,Mo=new $,p0=new $,ud=new $,fd=new $,dd=new $,pd=new Ze,md=new Ze,gd=new Ze,Ho=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ki.subVectors(t,e),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ki.subVectors(s,e),Is.subVectors(i,e),hd.subVectors(t,e);let o=Ki.dot(Ki),a=Ki.dot(Is),l=Ki.dot(hd),c=Is.dot(Is),h=Is.dot(hd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(o,Ps.y),l.addScaledVector(a,Ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(t,e),md.fromBufferAttribute(t,i),gd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pd,r.x),o.addScaledVector(md,r.y),o.addScaledVector(gd,r.z),o}static isFrontFacing(t,e,i,s){return Ki.subVectors(i,e),Is.subVectors(t,e),Ki.cross(Is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Ki.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vo.subVectors(s,i),Mo.subVectors(r,i),ud.subVectors(t,i);let l=vo.dot(ud),c=Mo.dot(ud);if(l<=0&&c<=0)return e.copy(i);fd.subVectors(t,s);let h=vo.dot(fd),f=Mo.dot(fd);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(vo,o);dd.subVectors(t,r);let u=vo.dot(dd),g=Mo.dot(dd);if(g>=0&&u<=g)return e.copy(r);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Mo,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return p0.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(p0,a);let x=1/(m+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(vo,o).addScaledVector(Mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(t.matrixWorld),this.union(kc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(za),Hc.subVectors(this.max,za),bo.subVectors(t.a,za),So.subVectors(t.b,za),Eo.subVectors(t.c,za),!xd(Tv,bo,So,Eo,Hc)))return!1;ar.subVectors(So,bo),lr.subVectors(Eo,So),Ur.subVectors(bo,Eo);let e=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Ur.z,Ur.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Ur.z,0,-Ur.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Ur.y,Ur.x,0];return xd(e,bo,So,Eo,Hc)?(Gc.crossVectors(ar,lr),e=[Gc.x,Gc.y,Gc.z],xd(e,bo,So,Eo,Hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ls=[new $,new $,new $,new $,new $,new $,new $,new $],ji=new $,kc=new xs,bo=new $,So=new $,Eo=new $,ar=new $,lr=new $,Ur=new $,za=new $,Hc=new $,Gc=new $,Fr=new $,Tv=[1,0,0,0,1,0,0,0,1];function xd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fr.fromArray(n,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bn=new $,Vc=new gt,Av=0,Xe=class extends gs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Av++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ip,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.array)}};var Go=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vo=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rv=new xs,ka=new $,_d=new $,_s=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_d.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(_d)),this.expandByPoint(ka.copy(t.center).sub(_d))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cv=0,zi=new Fe,yd=new rn,wo=new $,Ti=new xs,Ha=new xs,us=new $,Wc=new $,Xc=new $,ye=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jy(t)?Vo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Wc.addVectors(this.boundingBox.min,Ti.min),Xc.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Wc),this.boundingBox.expandByPoint(Xc)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Wc.addVectors(Ti.min,Ha.min),Xc.addVectors(Ti.max,Ha.max),Ti.expandByPoint(Wc),Ti.expandByPoint(Xc)):(Ti.expandByPoint(Ha.min),Ti.expandByPoint(Ha.max))}Ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)us.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(us));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)us.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(t,c),us.add(wo)),s=Math.max(s,i.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new $,l[D]=new $;let h=new $,f=new $,p=new $,u=new gt,g=new gt,y=new gt,m=new $,x=new $;function M(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,N),u.fromBufferAttribute(r,D),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),f.sub(h),p.sub(h),g.sub(u),y.sub(u);let G=1/(g.x*y.y-y.x*g.y);isFinite(G)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(G),x.copy(p).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(G),a[D].add(m),a[R].add(m),a[N].add(m),l[D].add(x),l[R].add(x),l[N].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,R=w.length;D<R;++D){let N=w[D],G=N.start,A=N.count;for(let P=G,z=Math.min(t.count,G+A);P<z;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new $,T=new $,v=new $,d=new $;function b(D){v.fromBufferAttribute(s,D),d.copy(v);let R=a[D];_.copy(R),_.sub(v.multiplyScalar(v.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,R);let G=T.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,G)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)us.fromBufferAttribute(t,e),us.normalize(),t.setXYZ(e,us.x,us.y,us.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[g++]=c[u++]}return new Xe(p,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ip,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=m0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=m0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function m0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var oi=new $,Wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ku(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){il("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){il("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):op(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.data.array)}},vd=new $,Iv=new $,Pv=new xe,Qi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vd.subVectors(i,e).cross(Iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(vd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pv.getNormalMatrix(t),s=this.coplanarPoint(vd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lv=0,Ri=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=vr,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vh,this.stencilZFail=vh,this.stencilZPass=vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},To,Ga=new $,Ao=new $,Ro=new $,Co=new gt,Va=new gt,Cg=new Fe,$c=new $,Wa=new $,qc=new $,g0=new gt,Md=new gt,x0=new gt,Vi=class extends rn{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Wo(i,3,0,!1)),To.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=To,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),Cg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-Ro.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Yc($c.set(-.5,-.5,0),Ro,o,Ao,s,r),Yc(Wa.set(.5,-.5,0),Ro,o,Ao,s,r),Yc(qc.set(.5,.5,0),Ro,o,Ao,s,r),g0.set(0,0),Md.set(1,0),x0.set(1,1);let a=t.ray.intersectTriangle($c,Wa,qc,!1,Ga);if(a===null&&(Yc(Wa.set(-.5,.5,0),Ro,o,Ao,s,r),Md.set(0,1),a=t.ray.intersectTriangle($c,qc,Wa,!1,Ga),a===null))return;let l=t.ray.origin.distanceTo(Ga);l<t.near||l>t.far||e.push({distance:l,point:Ga.clone(),uv:Ho.getInterpolation(Ga,$c,Wa,qc,g0,Md,x0,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Yc(n,t,e,i,s,r){Co.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Va.x=r*Co.x-s*Co.y,Va.y=s*Co.x+r*Co.y):Va.copy(Co),n.copy(t),n.x+=Va.x,n.y+=Va.y,n.applyMatrix4(Cg)}var Ds=new $,bd=new $,Zc=new $,Jc=new $,Xo=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bd.copy(t).add(e).multiplyScalar(.5),Zc.copy(e).sub(t).normalize(),Jc.copy(this.origin).sub(bd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zc),a=Jc.dot(this.direction),l=-Jc.dot(Zc),c=Jc.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let y=1/h;f*=y,p*=y,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bd).addScaledVector(Zc,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ds.subVectors(t.center,this.origin);let i=Ds.dot(this.direction),s=Ds.dot(Ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,w=i.z-o.z,_=Math.abs(l),T=Math.abs(c),v=Math.abs(h),d,b,D,R,N,G,A,P,z,q,F,k;if(_>=T&&_>=v?(D=l,G=f,z=g,k=x,l>=0?(d=c,b=h,R=p,N=u,A=y,P=m,q=M,F=w):(d=h,b=c,R=u,N=p,A=m,P=y,q=w,F=M)):T>=v?(D=c,G=p,z=y,k=M,c>=0?(d=h,b=l,R=u,N=f,A=m,P=g,q=w,F=x):(d=l,b=h,R=f,N=u,A=g,P=m,q=x,F=w)):(D=h,G=u,z=m,k=w,h>=0?(d=l,b=c,R=f,N=p,A=g,P=y,q=x,F=M):(d=c,b=l,R=p,N=f,A=y,P=g,q=M,F=x)),D===0)return null;let U=d/D,X=b/D,L=1/D,J=R-U*G,nt=N-X*G,Z=A-U*z,ft=P-X*z,at=q-U*k,At=F-X*k,mt=at*ft-At*Z,Mt=J*At-nt*at,te=Z*nt-ft*J;if(s){if(mt<0||Mt<0||te<0)return null}else if((mt<0||Mt<0||te<0)&&(mt>0||Mt>0||te>0))return null;let Wt=mt+Mt+te;if(Wt===0)return null;let ie=L*(mt*G+Mt*z+te*k);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_0=new Fe,Or=new Xo,Kc=new _s,y0=new $,jc=new $,Qc=new $,th=new $,v0=new $,M0=new $,b0=new $,eh=new gt,nh=new gt,ih=new gt,Sd=new Ze,sh=new Ze,S0=new $,rh=new $,ne=class extends rn{constructor(t=new ye,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){sh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Sd.fromBufferAttribute(o[c],e),a?sh.addScaledVector(Sd,f):sh.addScaledVector(Sd.sub(i),f))}i.add(sh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(r),Or.copy(t.ray).recast(t.near),!(Kc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Kc,y0)===null||Or.origin.distanceToSquared(y0)>(t.far-t.near)**2))&&(_0.copy(r).invert(),Or.copy(t.ray).applyMatrix4(_0),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Or)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],x=o[m.materialIndex],M=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,T=w;_<T;_+=3){let v=a.getX(_),d=a.getX(_+1),b=a.getX(_+2);s=oh(this,x,t,i,c,h,f,v,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=g,x=y;m<x;m+=3){let M=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=oh(this,o,t,i,c,h,f,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],x=o[m.materialIndex],M=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,T=w;_<T;_+=3){let v=_,d=_+1,b=_+2;s=oh(this,x,t,i,c,h,f,v,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=g,x=y;m<x;m+=3){let M=m,w=m+1,_=m+2;s=oh(this,o,t,i,c,h,f,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dv(n,t,e,i,s,r,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===yr,a),l===null)return null;rh.copy(a),rh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rh);return c<e.near||c>e.far?null:{distance:c,point:rh.clone(),object:n}}function oh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,jc),n.getVertexAttribute("position",l,Qc),n.getVertexAttribute("position",c,th);let h=Dv(n,t,e,i,jc,Qc,th,S0);if(h){let f=new $;Ho.getBarycoord(S0,jc,Qc,th,f),s&&(n.getVertexAttribute("uv",a,eh),n.getVertexAttribute("uv",l,nh),n.getVertexAttribute("uv",c,ih),h.uv=new gt().addScaledVector(eh,f.x).addScaledVector(nh,f.y).addScaledVector(ih,f.z)),r&&(n.getVertexAttribute("uv1",a,eh),n.getVertexAttribute("uv1",l,nh),n.getVertexAttribute("uv1",c,ih),h.uv1=new gt().addScaledVector(eh,f.x).addScaledVector(nh,f.y).addScaledVector(ih,f.z)),o&&(n.getVertexAttribute("normal",a,v0),n.getVertexAttribute("normal",l,M0),n.getVertexAttribute("normal",c,b0),h.normal=new $().addScaledVector(v0,f.x).addScaledVector(M0,f.y).addScaledVector(b0,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new $,materialIndex:0};Ho.getNormal(jc,Qc,th,p.normal),h.face=p,h.barycoord=f}return h}var al=class extends ci{constructor(t=null,e=1,i=1,s,r,o,a,l,c=hn,h=hn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Io=new Fe,E0=new Fe,ah=[],w0=new xs,Nv=new Fe,Xa=new ne,$a=new _s,ts=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),w0.copy(t.boundingBox).applyMatrix4(Io),this.boundingBox.union(w0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),$a.copy(t.boundingSphere).applyMatrix4(Io),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),t.ray.intersectsSphere($a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),E0.multiplyMatrices(i,Io),Xa.matrixWorld=E0,Xa.raycast(t,ah);for(let o=0,a=ah.length;o<a;o++){let l=ah[o];l.instanceId=r,l.object=this,e.push(l)}ah.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,ou,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new _s,Uv=new gt(.5,.5),lh=new $,ur=class{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],y=r[9],m=r[10],x=r[11],M=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,x-g,T-M).normalize(),s[1].setComponents(c+o,u+h,x+g,T+M).normalize(),s[2].setComponents(c+a,u+f,x+y,T+w).normalize(),s[3].setComponents(c-a,u-f,x-y,T-w).normalize(),i)s[4].setComponents(l,p,m,_).normalize(),s[5].setComponents(c-l,u-p,x-m,T-_).normalize();else if(s[4].setComponents(c-l,u-p,x-m,T-_).normalize(),e===ki)s[5].setComponents(c+l,u+p,x+m,T+_).normalize();else if(e===Fo)s[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(t){Br.center.set(0,0,0);let e=Uv.distanceTo(t.center);return Br.radius=.7071067811865476+e,Br.applyMatrix4(t.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(lh.x=s.normal.x>0?t.max.x:t.min.x,lh.y=s.normal.y>0?t.max.y:t.min.y,lh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T0=new Fe,Dh=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];T0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ur),i[s].setFromProjectionMatrix(T0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fr=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nh=new $,Uh=new $,A0=new Fe,qa=new Xo,ch=new _s,Ed=new $,R0=new $,Fh=class extends rn{constructor(t=new ye,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Nh.fromBufferAttribute(e,s-1),Uh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Nh.distanceTo(Uh);t.setAttribute("lineDistance",new Yt(i,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ch.copy(i.boundingSphere),ch.applyMatrix4(s),ch.radius+=r,t.ray.intersectsSphere(ch)===!1)return;A0.copy(s).invert(),qa.copy(t.ray).applyMatrix4(A0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=u,m=g-1;y<m;y+=c){let x=h.getX(y),M=h.getX(y+1),w=hh(this,t,qa,l,x,M,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(u),x=hh(this,t,qa,l,y,m,g-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=u,m=g-1;y<m;y+=c){let x=hh(this,t,qa,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=hh(this,t,qa,l,g-1,u,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Nh.fromBufferAttribute(a,s),Uh.fromBufferAttribute(a,r),e.distanceSqToSegment(Nh,Uh,Ed,R0)>i)return;Ed.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ed);if(!(c<t.near||c>t.far))return{distance:c,point:R0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var C0=new $,I0=new $,Hr=class extends Fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)C0.fromBufferAttribute(e,s),I0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+C0.distanceTo(I0);t.setAttribute("lineDistance",new Yt(i,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},P0=new Fe,Dd=new Xo,uh=new _s,fh=new $,dr=class extends rn{constructor(t=new ye,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uh.copy(i.boundingSphere),uh.applyMatrix4(s),uh.radius+=r,t.ray.intersectsSphere(uh)===!1)return;P0.copy(s).invert(),Dd.copy(t.ray).applyMatrix4(P0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=p,y=u;g<y;g++){let m=c.getX(g);fh.fromBufferAttribute(f,m),L0(fh,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=p,y=u;g<y;g++)fh.fromBufferAttribute(f,g),L0(fh,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function L0(n,t,e,i,s,r,o){let a=Dd.distanceSqToPoint(n);if(a<e){let l=new $;Dd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends ci{constructor(t=[],e=zs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends ci{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends ci{constructor(t,e,i=ns,s,r,o,a=hn,l=hn,c,h=ms,f=1){if(h!==ms&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cl=class extends Fs{constructor(t,e=ns,i=zs,s,r,o=hn,a=hn,l,c=ms){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hl=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function g(y,m,x,M,w,_,T,v,d,b,D){let R=_/d,N=T/b,G=_/2,A=T/2,P=v/2,z=d+1,q=b+1,F=0,k=0,U=new $;for(let X=0;X<q;X++){let L=X*N-A;for(let J=0;J<z;J++){let nt=J*R-G;U[y]=nt*M,U[m]=L*w,U[x]=P,c.push(U.x,U.y,U.z),U[y]=0,U[m]=0,U[x]=v>0?1:-1,h.push(U.x,U.y,U.z),f.push(J/d),f.push(1-X/b),F+=1}}for(let X=0;X<b;X++)for(let L=0;L<d;L++){let J=p+L+z*X,nt=p+L+z*(X+1),Z=p+(L+1)+z*(X+1),ft=p+(L+1)+z*X;l.push(J,nt,ft),l.push(nt,Z,ft),k+=6}a.addGroup(u,k,D),u+=k,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pr=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xn=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,y=[],m=i/2,x=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(u,2));function M(){let _=new $,T=new $,v=0,d=(e-t)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,N=R*(e-t)+t;for(let G=0;G<=s;G++){let A=G/s,P=A*l+a,z=Math.sin(P),q=Math.cos(P);T.x=N*z,T.y=-R*i+m,T.z=N*q,f.push(T.x,T.y,T.z),_.set(z,d,q).normalize(),p.push(_.x,_.y,_.z),u.push(A,1-R),D.push(g++)}y.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=y[D][b],N=y[D+1][b],G=y[D+1][b+1],A=y[D][b+1];(t>0||D!==0)&&(h.push(R,N,A),v+=3),(e>0||D!==r-1)&&(h.push(N,G,A),v+=3)}c.addGroup(x,v,0),x+=v}function w(_){let T=g,v=new gt,d=new $,b=0,D=_===!0?t:e,R=_===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*R,0),p.push(0,R,0),u.push(.5,.5),g++;let N=g;for(let G=0;G<=s;G++){let P=G/s*l+a,z=Math.cos(P),q=Math.sin(P);d.x=D*q,d.y=m*R,d.z=D*z,f.push(d.x,d.y,d.z),p.push(0,R,0),v.x=z*.5+.5,v.y=q*.5*R+.5,u.push(v.x,v.y),g++}for(let G=0;G<s;G++){let A=T+G,P=N+G;_===!0?h.push(P,P+1,A):h.push(P+1,P,A),b+=3}c.addGroup(x,b,_===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class n extends Xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new $,_=new $,T=new $;for(let v=0;v<e.length;v+=3)u(e[v+0],w),u(e[v+1],_),u(e[v+2],T),l(w,_,T,M)}function l(M,w,_,T){let v=T+1,d=[];for(let b=0;b<=v;b++){d[b]=[];let D=M.clone().lerp(_,b/v),R=w.clone().lerp(_,b/v),N=v-b;for(let G=0;G<=N;G++)G===0&&b===v?d[b][G]=D:d[b][G]=D.clone().lerp(R,G/N)}for(let b=0;b<v;b++)for(let D=0;D<2*(v-b)-1;D++){let R=Math.floor(D/2);D%2===0?(p(d[b][R+1]),p(d[b+1][R]),p(d[b][R])):(p(d[b][R+1]),p(d[b+1][R+1]),p(d[b+1][R]))}}function c(M){let w=new $;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(M),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let M=new $;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let _=m(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;o.push(_,1-T)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let w=o[M+0],_=o[M+2],T=o[M+4],v=Math.max(w,_,T),d=Math.min(w,_,T);v>.9&&d<.1&&(w<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function u(M,w){let _=M*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){let M=new $,w=new $,_=new $,T=new $,v=new gt,d=new gt,b=new gt;for(let D=0,R=0;D<r.length;D+=9,R+=6){M.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),v.set(o[R+0],o[R+1]),d.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),T.copy(M).add(w).add(_).divideScalar(3);let N=m(T);y(v,R+0,M,N),y(d,R+2,w,N),y(b,R+4,_,N)}}function y(M,w,_,T){T<0&&M.x===1&&(o[w]=M.x-1),_.x===0&&_.z===0&&(o[w]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Fn=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Fe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ve(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends Ii{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oh=class extends qo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var D0=new $,N0=new $,wd=new lp,Td=new lp,Ad=new lp,Yo=class extends Ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),c=N0);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(D0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=D0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),wd.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,y,m),Td.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,y,m),Ad.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(wd.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Td.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ad.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(wd.calc(l),Td.calc(l),Ad.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function U0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Fv(n,t){let e=1-n;return e*e*t}function Ov(n,t){return 2*(1-n)*n*t}function Bv(n,t){return n*n*t}function Ka(n,t,e,i){return Fv(n,t)+Ov(n,e)+Bv(n,i)}function zv(n,t){let e=1-n;return e*e*e*t}function kv(n,t){let e=1-n;return 3*e*e*n*t}function Hv(n,t){return 3*(1-n)*n*n*t}function Gv(n,t){return n*n*n*t}function ja(n,t,e,i,s){return zv(n,t)+kv(n,e)+Hv(n,i)+Gv(n,s)}var fl=class extends Ii{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ja(t,s.x,r.x,o.x,a.x),ja(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bh=class extends Ii{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ja(t,s.x,r.x,o.x,a.x),ja(t,s.y,r.y,o.y,a.y),ja(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Ii{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zh=class extends Ii{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Ii{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ka(t,s.x,r.x,o.x),Ka(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kh=class extends Ii{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ka(t,s.x,r.x,o.x),Ka(t,s.y,r.y,o.y),Ka(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(U0(a,l.x,c.x,h.x,f.x),U0(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Nd=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:Yo,CubicBezierCurve:fl,CubicBezierCurve3:Bh,EllipseCurve:qo,LineCurve:dl,LineCurve3:zh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:kh,SplineCurve:ml}),Hh=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gl=class extends Hh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new dl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new pl(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new fl(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ml(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new qo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gi=class extends gl{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new gl().fromJSON(s))}return this}};function Vv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ig(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Yv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let p=e;p<s;p+=e){let u=n[p],g=n[p+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return xl(r,o,e,a,l,c,0),o}function Ig(n,t,e,i,s){let r;if(s===r1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=F0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=F0(o/i|0,n[o],n[o+1],r);return r&&Zo(r,r.next)&&(yl(r),r=r.next),r}function Gr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zo(e,e.next)||cn(e.prev,e,e.next)===0)){if(yl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Qv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Xv(n,i,s,r):Wv(n)){t.push(l.i,n.i,c.i),yl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$v(Gr(n),t),xl(n,t,e,i,s,r,2)):o===2&&qv(n,t,e,i,s,r):xl(Gr(n),t,e,i,s,r,1);break}}}function Wv(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&Ya(s,a,r,l,o,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),g=Math.min(h,f,p),y=Math.max(a,l,c),m=Math.max(h,f,p),x=Ud(u,g,t,e,i),M=Ud(y,m,t,e,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=x&&_&&_.z<=M;){if(w.x>=u&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Ya(a,h,l,f,c,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ya(a,h,l,f,c,p,_.x,_.y)&&cn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Ya(a,h,l,f,c,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ya(a,h,l,f,c,p,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $v(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Zo(i,s)&&Lg(i,e,e.next,s)&&_l(i,s)&&_l(s,i)&&(t.push(i.i,e.i,s.i),yl(e),yl(e.next),e=n=s),e=e.next}while(e!==n);return Gr(e)}function qv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n1(o,a)){let l=Dg(o,a);o=Gr(o,o.next),l=Gr(l,l.next),xl(o,t,e,i,s,r,0),xl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Yv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ig(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(e1(c))}s.sort(Zv);for(let r=0;r<s.length;r++)e=Jv(s[r],e);return e}function Zv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Jv(n,t){let e=Kv(n,t);if(!e)return t;let i=Dg(e,n);return Gr(i,i.next),Gr(e,e.next)}function Kv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Zo(n,e))return e;do{if(Zo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Pg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);_l(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&jv(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function jv(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function Qv(n,t,e,i){let s=n;do s.z===0&&(s.z=Ud(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,t1(s)}function t1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ud(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function e1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ya(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Pg(n,t,e,i,s,r,o,a)}function n1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!i1(n,t)&&(_l(n,t)&&_l(t,n)&&s1(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||Zo(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zo(n,t){return n.x===t.x&&n.y===t.y}function Lg(n,t,e,i){let s=ph(cn(n,t,e)),r=ph(cn(n,t,i)),o=ph(cn(e,i,n)),a=ph(cn(e,i,t));return!!(s!==r&&o!==a||s===0&&dh(n,e,t)||r===0&&dh(n,i,t)||o===0&&dh(e,n,i)||a===0&&dh(e,t,i))}function dh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ph(n){return n>0?1:n<0?-1:0}function i1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _l(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function s1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dg(n,t){let e=Fd(n.i,n.x,n.y),i=Fd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function F0(n,t,e,i){let s=Fd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Od=class{static triangulate(t,e,i=2){return Vv(t,e,i)}},ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];O0(t),B0(i,t);let o=t.length;e.forEach(O0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,B0(i,e[l]);let a=Od.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function O0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function B0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends ye{constructor(t=new gi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:o1,w,_=!1,T,v,d,b;if(x){w=x.getSpacedPoints(h),_=!0,p=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ht),v=new $,d=new $,b=new $}p||(m=0,u=0,g=0,y=0);let D=a.extractPoints(c),R=D.shape,N=D.holes;!ps.isClockWise(R)&&(R=R.reverse());for(let ht=0,Tt=N.length;ht<Tt;ht++){let It=N[ht];ps.isClockWise(It)&&(N[ht]=It.reverse())}function A(ht){let It=10000000000000001e-36,Ht=ht[0];for(let K=1;K<=ht.length;K++){let ct=K%ht.length,it=ht[ct],_t=it.x-Ht.x,Rt=it.y-Ht.y,bt=_t*_t+Rt*Rt,H=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Ht.x),Math.abs(Ht.y)),Kt=It*H*H;if(bt<=Kt){ht.splice(ct,1),K--;continue}Ht=it}}A(R),N.forEach(A);let P=N.length,z=R;for(let ht=0;ht<P;ht++){let Tt=N[ht];R=R.concat(Tt)}function q(ht,Tt,It){return Tt||ce("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Tt,It)}let F=R.length;function k(ht,Tt,It){let Ht,K,ct,it=ht.x-Tt.x,_t=ht.y-Tt.y,Rt=It.x-ht.x,bt=It.y-ht.y,H=it*it+_t*_t,Kt=it*bt-_t*Rt;if(Math.abs(Kt)>Number.EPSILON){let Ut=Math.sqrt(H),Gt=Math.sqrt(Rt*Rt+bt*bt),vt=Tt.x-_t/Ut,ae=Tt.y+it/Ut,qt=It.x-bt/Gt,Jt=It.y+Rt/Gt,B=((qt-vt)*bt-(Jt-ae)*Rt)/(it*bt-_t*Rt);Ht=vt+it*B-ht.x,K=ae+_t*B-ht.y;let C=Ht*Ht+K*K;if(C<=2)return new gt(Ht,K);ct=Math.sqrt(C/2)}else{let Ut=!1;it>Number.EPSILON?Rt>Number.EPSILON&&(Ut=!0):it<-Number.EPSILON?Rt<-Number.EPSILON&&(Ut=!0):Math.sign(_t)===Math.sign(bt)&&(Ut=!0),Ut?(Ht=-_t,K=it,ct=Math.sqrt(H)):(Ht=it,K=_t,ct=Math.sqrt(H/2))}return new gt(Ht/ct,K/ct)}let U=[];for(let ht=0,Tt=z.length,It=Tt-1,Ht=ht+1;ht<Tt;ht++,It++,Ht++)It===Tt&&(It=0),Ht===Tt&&(Ht=0),U[ht]=k(z[ht],z[It],z[Ht]);let X=[],L,J=U.concat();for(let ht=0,Tt=P;ht<Tt;ht++){let It=N[ht];L=[];for(let Ht=0,K=It.length,ct=K-1,it=Ht+1;Ht<K;Ht++,ct++,it++)ct===K&&(ct=0),it===K&&(it=0),L[Ht]=k(It[Ht],It[ct],It[it]);X.push(L),J=J.concat(L)}let nt;if(m===0)nt=ps.triangulateShape(z,N);else{let ht=[],Tt=[];for(let It=0;It<m;It++){let Ht=It/m,K=u*Math.cos(Ht*Math.PI/2),ct=g*Math.sin(Ht*Math.PI/2)+y;for(let it=0,_t=z.length;it<_t;it++){let Rt=q(z[it],U[it],ct);Mt(Rt.x,Rt.y,-K),Ht===0&&ht.push(Rt)}for(let it=0,_t=P;it<_t;it++){let Rt=N[it];L=X[it];let bt=[];for(let H=0,Kt=Rt.length;H<Kt;H++){let Ut=q(Rt[H],L[H],ct);Mt(Ut.x,Ut.y,-K),Ht===0&&bt.push(Ut)}Ht===0&&Tt.push(bt)}}nt=ps.triangulateShape(ht,Tt)}let Z=nt.length,ft=g+y;for(let ht=0;ht<F;ht++){let Tt=p?q(R[ht],J[ht],ft):R[ht];_?(d.copy(T.normals[0]).multiplyScalar(Tt.x),v.copy(T.binormals[0]).multiplyScalar(Tt.y),b.copy(w[0]).add(d).add(v),Mt(b.x,b.y,b.z)):Mt(Tt.x,Tt.y,0)}for(let ht=1;ht<=h;ht++)for(let Tt=0;Tt<F;Tt++){let It=p?q(R[Tt],J[Tt],ft):R[Tt];_?(d.copy(T.normals[ht]).multiplyScalar(It.x),v.copy(T.binormals[ht]).multiplyScalar(It.y),b.copy(w[ht]).add(d).add(v),Mt(b.x,b.y,b.z)):Mt(It.x,It.y,f/h*ht)}for(let ht=m-1;ht>=0;ht--){let Tt=ht/m,It=u*Math.cos(Tt*Math.PI/2),Ht=g*Math.sin(Tt*Math.PI/2)+y;for(let K=0,ct=z.length;K<ct;K++){let it=q(z[K],U[K],Ht);Mt(it.x,it.y,f+It)}for(let K=0,ct=N.length;K<ct;K++){let it=N[K];L=X[K];for(let _t=0,Rt=it.length;_t<Rt;_t++){let bt=q(it[_t],L[_t],Ht);_?Mt(bt.x,bt.y+w[h-1].y,w[h-1].x+It):Mt(bt.x,bt.y,f+It)}}}at(),At();function at(){let ht=s.length/3;if(p){let Tt=0,It=F*Tt;for(let Ht=0;Ht<Z;Ht++){let K=nt[Ht];te(K[2]+It,K[1]+It,K[0]+It)}Tt=h+m*2,It=F*Tt;for(let Ht=0;Ht<Z;Ht++){let K=nt[Ht];te(K[0]+It,K[1]+It,K[2]+It)}}else{for(let Tt=0;Tt<Z;Tt++){let It=nt[Tt];te(It[2],It[1],It[0])}for(let Tt=0;Tt<Z;Tt++){let It=nt[Tt];te(It[0]+F*h,It[1]+F*h,It[2]+F*h)}}i.addGroup(ht,s.length/3-ht,0)}function At(){let ht=s.length/3,Tt=0;mt(z,Tt),Tt+=z.length;for(let It=0,Ht=N.length;It<Ht;It++){let K=N[It];mt(K,Tt),Tt+=K.length}i.addGroup(ht,s.length/3-ht,1)}function mt(ht,Tt){let It=ht.length;for(;--It>=0;){let Ht=It,K=It-1;K<0&&(K=ht.length-1);for(let ct=0,it=h+m*2;ct<it;ct++){let _t=F*ct,Rt=F*(ct+1),bt=Tt+Ht+_t,H=Tt+K+_t,Kt=Tt+K+Rt,Ut=Tt+Ht+Rt;Wt(bt,H,Kt,Ut)}}}function Mt(ht,Tt,It){l.push(ht),l.push(Tt),l.push(It)}function te(ht,Tt,It){ie(ht),ie(Tt),ie(It);let Ht=s.length/3,K=M.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);ge(K[0]),ge(K[1]),ge(K[2])}function Wt(ht,Tt,It,Ht){ie(ht),ie(Tt),ie(Ht),ie(Tt),ie(It),ie(Ht);let K=s.length/3,ct=M.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);ge(ct[0]),ge(ct[1]),ge(ct[3]),ge(ct[1]),ge(ct[2]),ge(ct[3])}function ie(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ge(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return a1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nd[s.type]().fromJSON(s)),new n(i,t.options)}},o1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-f),new gt(p,1-g),new gt(y,1-x)]:[new gt(a,1-l),new gt(h,1-f),new gt(u,1-g),new gt(m,1-x)]}};function a1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wi=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vl=class n extends ye{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new $,p=new gt,u=new $,g=new $,y=new $,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-m,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-m,u.z=x*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(g)}for(let M=0;M<=e;M++){let w=i+M*h*s,_=Math.sin(w),T=Math.cos(w);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*_,f.y=t[v].y,f.z=t[v].x*T,o.push(f.x,f.y,f.z),p.x=M/e,p.y=v/(t.length-1),a.push(p.x,p.y);let d=l[3*v+0]*_,b=l[3*v+1],D=l[3*v+0]*T;c.push(d,b,D)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let _=w+M*t.length,T=_,v=_+t.length,d=_+t.length+1,b=_+1;r.push(T,v,b),r.push(d,b,v)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],g=[],y=[],m=[];for(let x=0;x<h;x++){let M=x*p-o;for(let w=0;w<c;w++){let _=w*f-r;g.push(_,-M,0),y.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let w=M+c*x,_=M+c*(x+1),T=M+1+c*(x+1),v=M+1+c*x;u.push(w,_,v),u.push(_,T,v)}this.setIndex(u),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ml=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new $,g=new gt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let x=r+m/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let x=0;x<i;x++){let M=x+m,w=M,_=M+i+1,T=M+i+2,v=M+1;a.push(w,_,v),a.push(_,T,v)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vr=class n extends ye{constructor(t=new gi([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,g=p.holes;ps.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=g.length;m<x;m++){let M=g[m];ps.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=ps.triangulateShape(u,g);for(let m=0,x=g.length;m<x;m++){let M=g[m];u=u.concat(M)}for(let m=0,x=u.length;m<x;m++){let M=u[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,x=y.length;m<x;m++){let M=y[m],w=M[0]+f,_=M[1]+f,T=M[2]+f;i.push(w,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return l1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function l1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var $n=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new $,p=new $,u=[],g=[],y=[],m=[];for(let x=0;x<=i;x++){let M=[],w=x/i,_=o+w*a,T=t*Math.cos(_),v=Math.sqrt(t*t-T*T),d=0;x===0&&o===0?d=.5/e:x===i&&l===Math.PI&&(d=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;f.x=-v*Math.cos(R),f.y=T,f.z=v*Math.sin(R),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),m.push(D+d,1-w),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let w=h[x][M+1],_=h[x][M],T=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&u.push(w,_,v),(x!==i-1||l<Math.PI)&&u.push(_,T,v)}this.setIndex(u),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new $,u=new $,g=new $;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),g.subVectors(u,p).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(x,M,_),l.push(M,w,_)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(z0(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(z0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Kr(n[e]);for(let s in i)t[s]=i[s]}return t}function z0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function c1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Gs={clone:Kr,merge:ei},h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=c1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bl=class extends _i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Wr=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qn=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gh=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vh=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Po(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wh=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pd:r=t,a=2*e-i;break;case Ld:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:o=t,l=2*i-e;break;case Ld:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,x=-p*m+2*p*y-p*g,M=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,w=(-1-u)*m+(1.5+u)*y+.5*g,_=u*m-u*y;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+M*o[c+T]+w*o[l+T]+_*o[f+T];return r}},Xh=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},$h=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qh=class extends gr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let p=a*2,u=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],x=u*p+g*2,M=f[x],w=f[x+1],_=t*p+g*2,T=h[_],v=h[_+1],d=d1(i,e,M,T,s);r[g]=Ng(d,y,w,v,m)}return r}};function Ng(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function f1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function d1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ng(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=f1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mh(t.settings)&&(i.settings={inTangents:Po(t.settings.inTangents,Array),outTangents:Po(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Ch:e=this.InterpolantFactoryMethodLinear;break;case yh:e=this.InterpolantFactoryMethodSmooth;break;case Cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return yh;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mh(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mh(this.settings)&&(H0(this.settings.inTangents,t),H0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let y=e[f+g];if(y!==e[p+g]||y!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function k0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function H0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ch;var xr=class extends Pi{constructor(t,e,i){super(t,e,i)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Qa;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Yh.prototype.ValueTypeName="color";var Zh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Zh.prototype.ValueTypeName="number";var Jh=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sl=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Pi{constructor(t,e,i){super(t,e,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Qa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Kh.prototype.ValueTypeName="vector";var jh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ug=new jh,Qh=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},El=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rd=new Fe,G0=new $,V0=new $,tu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;G0.setFromMatrixPosition(t.matrixWorld),e.position.copy(G0),V0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(V0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gh=new $,xh=new Gi,fs=new $,wl=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gh,xh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(gh,xh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new $,W0=new gt,X0=new gt,ai=class extends wl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,W0,X0),e.subVectors(X0,W0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xr=class extends wl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bd=class extends tu{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tl=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Al=class extends Ko{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lo=-90,Do=1,jo=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Lo,Do,t,e);s.layers=this.layers,this.add(s);let r=new ai(Lo,Do,t,e);r.layers=this.layers,this.add(r);let o=new ai(Lo,Do,t,e);o.layers=this.layers,this.add(o);let a=new ai(Lo,Do,t,e);a.layers=this.layers,this.add(a);let l=new ai(Lo,Do,t,e);l.layers=this.layers,this.add(l);let c=new ai(Lo,Do,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},eu=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Rl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=p1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function p1(){this._document.hidden===!1&&this.reset()}var hp="\\[\\]\\.:\\/",m1=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",g1="[^"+hp.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",up),_1=/(WCOD+)?/.source.replace("WCOD",g1),y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),M1=new RegExp("^"+x1+_1+y1+v1+"$"),b1=["material","materials","bones","map"],_h=["__proto__","constructor","prototype"],zd=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(t){let e=M1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(_h.includes(i)||_h.includes(e.objectIndex)||_h.includes(s)||_h.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=zd;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var kd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fp(n,t,e,i){let s=S1(i);switch(e){case jd:return n*t;case ou:return n*t/s.components*s.byteLength;case au:return n*t/s.components*s.byteLength;case br:return n*t*2/s.components*s.byteLength;case lu:return n*t*2/s.components*s.byteLength;case Qd:return n*t*3/s.components*s.byteLength;case is:return n*t*4/s.components*s.byteLength;case cu:return n*t*4/s.components*s.byteLength;case Bl:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:case du:return Math.max(n,16)*Math.max(t,8)/4;case hu:case fu:return Math.max(n,8)*Math.max(t,8)/2;case pu:case mu:case xu:case _u:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gu:case Gl:case yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nu:case Uu:case Fu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ou:case Bu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vl:case zu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S1(n){switch(n){case yi:case Yd:return{byteLength:1,components:1};case ta:case Zd:case Rn:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case ns:case iu:case hi:return{byteLength:4,components:1};case Jd:case Kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ix(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function R1(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let u=0;for(let g=1;g<p.length;g++){let y=p[u],m=p[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,p[u]=m)}p.length=u+1;for(let g=0,y=p.length;g<y;g++){let m=p[g];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,P1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,V1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,Q1=`vec3 transformedNormal = objectNormal;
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
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sM="gl_FragColor = linearToOutputTexel( gl_FragColor );",rM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oM=`#ifdef USE_ENVMAP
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
#endif`,aM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mM=`#ifdef USE_GRADIENTMAP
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
}`,gM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vM=`#ifdef USE_ANISOTROPY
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
#endif`,MM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wM=`PhysicalMaterial material;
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
#endif`,TM=`uniform sampler2D dfgLUT;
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
}`,AM=`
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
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
#endif`,CM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,PM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,zM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GM=`#if defined( USE_MORPHCOLORS )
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
#endif`,VM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WM=`#ifdef USE_MORPHTARGETS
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
#endif`,XM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KM=`#ifdef USE_NORMALMAP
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
#endif`,jM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform float backgroundBlurriness;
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,Fb=`#define DISTANCE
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`uniform float scale;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Wb=`#define LAMBERT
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
}`,Xb=`#define LAMBERT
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
}`,$b=`#define MATCAP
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
}`,qb=`#define MATCAP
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
}`,Yb=`#define NORMAL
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
}`,Zb=`#define NORMAL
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
}`,Jb=`#define PHONG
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
}`,Kb=`#define PHONG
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
}`,jb=`#define STANDARD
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
}`,Qb=`#define STANDARD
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
}`,tS=`#define TOON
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
}`,eS=`#define TOON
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
}`,nS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,sS=`#include <common>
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
}`,rS=`uniform vec3 color;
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
}`,oS=`uniform float rotation;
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
}`,aS=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:C1,alphahash_pars_fragment:I1,alphamap_fragment:P1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:N1,aomap_fragment:U1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:k1,bsdfs:H1,iridescence_fragment:G1,bumpmap_pars_fragment:V1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:q1,color_fragment:Y1,color_pars_fragment:Z1,color_pars_vertex:J1,color_vertex:K1,common:j1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:tM,displacementmap_vertex:eM,emissivemap_fragment:nM,emissivemap_pars_fragment:iM,colorspace_fragment:sM,colorspace_pars_fragment:rM,envmap_fragment:oM,envmap_common_pars_fragment:aM,envmap_pars_fragment:lM,envmap_pars_vertex:cM,envmap_physical_pars_fragment:vM,envmap_vertex:hM,fog_vertex:uM,fog_pars_vertex:fM,fog_fragment:dM,fog_pars_fragment:pM,gradientmap_pars_fragment:mM,lightmap_pars_fragment:gM,lights_lambert_fragment:xM,lights_lambert_pars_fragment:_M,lights_pars_begin:yM,lights_toon_fragment:MM,lights_toon_pars_fragment:bM,lights_phong_fragment:SM,lights_phong_pars_fragment:EM,lights_physical_fragment:wM,lights_physical_pars_fragment:TM,lights_fragment_begin:AM,lights_fragment_maps:RM,lights_fragment_end:CM,lightprobes_pars_fragment:IM,logdepthbuf_fragment:PM,logdepthbuf_pars_fragment:LM,logdepthbuf_pars_vertex:DM,logdepthbuf_vertex:NM,map_fragment:UM,map_pars_fragment:FM,map_particle_fragment:OM,map_particle_pars_fragment:BM,metalnessmap_fragment:zM,metalnessmap_pars_fragment:kM,morphinstance_vertex:HM,morphcolor_vertex:GM,morphnormal_vertex:VM,morphtarget_pars_vertex:WM,morphtarget_vertex:XM,normal_fragment_begin:$M,normal_fragment_maps:qM,normal_pars_fragment:YM,normal_pars_vertex:ZM,normal_vertex:JM,normalmap_pars_fragment:KM,clearcoat_normal_fragment_begin:jM,clearcoat_normal_fragment_maps:QM,clearcoat_pars_fragment:tb,iridescence_pars_fragment:eb,opaque_fragment:nb,packing:ib,premultiplied_alpha_fragment:sb,project_vertex:rb,dithering_fragment:ob,dithering_pars_fragment:ab,roughnessmap_fragment:lb,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:ub,shadowmap_vertex:fb,shadowmask_pars_fragment:db,skinbase_vertex:pb,skinning_pars_vertex:mb,skinning_vertex:gb,skinnormal_vertex:xb,specularmap_fragment:_b,specularmap_pars_fragment:yb,tonemapping_fragment:vb,tonemapping_pars_fragment:Mb,transmission_fragment:bb,transmission_pars_fragment:Sb,uv_pars_fragment:Eb,uv_pars_vertex:wb,uv_vertex:Tb,worldpos_vertex:Ab,background_vert:Rb,background_frag:Cb,backgroundCube_vert:Ib,backgroundCube_frag:Pb,cube_vert:Lb,cube_frag:Db,depth_vert:Nb,depth_frag:Ub,distance_vert:Fb,distance_frag:Ob,equirect_vert:Bb,equirect_frag:zb,linedashed_vert:kb,linedashed_frag:Hb,meshbasic_vert:Gb,meshbasic_frag:Vb,meshlambert_vert:Wb,meshlambert_frag:Xb,meshmatcap_vert:$b,meshmatcap_frag:qb,meshnormal_vert:Yb,meshnormal_frag:Zb,meshphong_vert:Jb,meshphong_frag:Kb,meshphysical_vert:jb,meshphysical_frag:Qb,meshtoon_vert:tS,meshtoon_frag:eS,points_vert:nS,points_frag:iS,shadow_vert:sS,shadow_frag:rS,sprite_vert:oS,sprite_frag:aS},ql=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ll(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Bs});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=li),new jo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Vu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new ne(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zs||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wu(n,t,e){return new ql(n,{minFilter:Zr,generateMipmaps:t,type:Rn,colorSpace:tl,depthBuffer:e})}function ra(n,t,e){return new On({name:n,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:An,blending:Bs,depthTest:!1,depthWrite:!1})}function Fg(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Og(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lS=256,Bg=256,cS=512,mp=class{constructor(t){this._cubeMapGenerator=new Vu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wl(6/r),16),lS),a=Math.min(2*o,Bg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Wu(o,!1,!1),i.texture.minFilter=li);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hS());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zs||t.mapping===Mr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wl(s),Bg),cS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function hS(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},bs={basic:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:ei([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:ei([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:ei([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:ei([Vt.points,Vt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:ei([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:ei([Vt.common,Vt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:ei([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:ei([Vt.sprite,Vt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:ei([Vt.common,Vt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:ei([Vt.lights,Vt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};bs.physical={uniforms:ei([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Hu={r:0,b:0,g:0},uS=new Fe,sx=new xe;sx.set(-1,0,0,0,1,0,0,0,1);function fS(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,g=null;function y(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let d=v.mapping;(d===zs||d===Mr||d===Fl||d===Ol)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(T):v=t.get(v)}return v}function m(T){let v=T.background,d=u.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(T,d));let b=T.backgroundBlurriness;if(d.texture!==v||d.version!==v.pmremVersion||d.blurriness!==b){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new mp(n)),d.renderTarget=g.fromTexture(v,b,d.renderTarget),d.texture!==v&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),v.addEventListener("dispose",d.onTextureDispose),d.texture=v),d.version=v.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function x(T){let v=!1,d=y(T);d===null?w(o,a):d&&d.isColor&&(w(d,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,v){let d=y(v);d&&d.isCubeTexture?(c===void 0&&(c=new ne(new yn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Kr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uS.makeRotationFromEuler(v.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sx),c.material.toneMapped=Te.getTransfer(d.colorSpace)!==Oe,(h!==d||f!==d.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ne(new xi(2,2),new On({name:"BackgroundMaterial",uniforms:Kr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(d.colorSpace)!==Oe,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(Hu,cp(n)),e.buffers.color.setClear(Hu.r,Hu.g,Hu.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),a=v,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:x,addToRenderList:M,dispose:_}}function dS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(N,G,A,P,z){let q=!1,F=f(N,P,A,G);r!==F&&(r=F,c(r.object)),q=u(N,P,A,z),q&&g(N,P,A,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(N,G,A,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,G,A,P){let z=P.wireframe===!0,q=i[G.id];q===void 0&&(q={},i[G.id]=q);let F=N.isInstancedMesh===!0?N.id:0,k=q[F];k===void 0&&(k={},q[F]=k);let U=k[A.id];U===void 0&&(U={},k[A.id]=U);let X=U[z];return X===void 0&&(X=p(l()),U[z]=X),X}function p(N){let G=[],A=[],P=[];for(let z=0;z<e;z++)G[z]=0,A[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:A,attributeDivisors:P,object:N,attributes:{},index:null}}function u(N,G,A,P){let z=r.attributes,q=G.attributes,F=0,k=A.getAttributes();for(let U in k)if(k[U].location>=0){let L=z[U],J=q[U];if(J===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),L===void 0||L.attribute!==J||J&&L.data!==J.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(N,G,A,P){let z={},q=G.attributes,F=0,k=A.getAttributes();for(let U in k)if(k[U].location>=0){let L=q[U];L===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(L=N.instanceColor));let J={};J.attribute=L,L&&L.data&&(J.data=L.data),z[U]=J,F++}r.attributes=z,r.attributesNum=F,r.index=P}function y(){let N=r.newAttributes;for(let G=0,A=N.length;G<A;G++)N[G]=0}function m(N){x(N,0)}function x(N,G){let A=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;A[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),z[N]!==G&&(n.vertexAttribDivisor(N,G),z[N]=G)}function M(){let N=r.newAttributes,G=r.enabledAttributes;for(let A=0,P=G.length;A<P;A++)G[A]!==N[A]&&(n.disableVertexAttribArray(A),G[A]=0)}function w(N,G,A,P,z,q,F){F===!0?n.vertexAttribIPointer(N,G,A,z,q):n.vertexAttribPointer(N,G,A,P,z,q)}function _(N,G,A,P){y();let z=P.attributes,q=A.getAttributes(),F=G.defaultAttributeValues;for(let k in q){let U=q[k];if(U.location>=0){let X=z[k];if(X===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let L=X.normalized,J=X.itemSize,nt=t.get(X);if(nt===void 0)continue;let Z=nt.buffer,ft=nt.type,at=nt.bytesPerElement,At=ft===n.INT||ft===n.UNSIGNED_INT||X.gpuType===iu;if(X.isInterleavedBufferAttribute){let mt=X.data,Mt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,te=X.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Wt=0;Wt<U.locationSize;Wt++)x(U.location+Wt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Wt=0;Wt<U.locationSize;Wt++)m(U.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Wt=0;Wt<U.locationSize;Wt++)w(U.location+Wt,J/U.locationSize,ft,L,Mt*at,(te+J/U.locationSize*Wt)*at,At)}else{if(X.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)x(U.location+mt,X.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let mt=0;mt<U.locationSize;mt++)w(U.location+mt,J/U.locationSize,ft,L,J*at,J/U.locationSize*mt*at,At)}}else if(F!==void 0){let L=F[k];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(U.location,L);break;case 3:n.vertexAttrib3fv(U.location,L);break;case 4:n.vertexAttrib4fv(U.location,L);break;default:n.vertexAttrib1fv(U.location,L)}}}}M()}function T(){D();for(let N in i){let G=i[N];for(let A in G){let P=G[A];for(let z in P){let q=P[z];for(let F in q)h(q[F].object),delete q[F];delete P[z]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let A in G){let P=G[A];for(let z in P){let q=P[z];for(let F in q)h(q[F].object),delete q[F];delete P[z]}}delete i[N.id]}function d(N){for(let G in i){let A=i[G];for(let P in A){let z=A[P];if(z[N.id]===void 0)continue;let q=z[N.id];for(let F in q)h(q[F].object),delete q[F];delete z[N.id]}}}function b(N){for(let G in i){let A=i[G],P=N.isInstancedMesh===!0?N.id:0,z=A[P];if(z!==void 0){for(let q in z){let F=z[q];for(let k in F)h(F[k].object),delete F[k];delete z[q]}delete A[P],Object.keys(A).length===0&&delete i[G]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function pS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==is&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==yi&&d!==hi&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:v}}function gS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qi,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,w=M*4,_=x.clippingState||null;l.value=_,_=h(g,p,w,u);for(let T=0;T!==w;++T)_[T]=e[T];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=u+y*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=u;w!==y;++w,_+=4)o.copy(f[w]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var zg=256,xS=3,_S=20,rx=256,ox=16,yS=3,vS=new $,MS=new wt,sa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=vS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(MS));let m=new jo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zg,Wl(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Mr?this._setSize(t.image.length===0?zg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wu(t,!1,!1),i=Math.log2(t)-xS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bS(),this._integrationMaterial=SS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ox);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-yS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ES());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function bS(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rx}u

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
	`)}function SS(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ox}},`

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
	`)}function ES(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_S}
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
	`)}function wS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Fl||u===Ol)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new ql(g.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===Fl||u===Ol,y=u===zs||u===Mr;if(g||y){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let M=p.image;return g&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Fl?p.mapping=zs:u===Ol&&(p.mapping=Mr),p}function l(p){let u=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function TS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function AS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,w=m.count>=65535?Vo:Go,_=new w(Math.ceil(M/3)*6,1),T=_.array;if(y!==null){let d=y.array;x=y.version;for(let b=0,D=0;b<M;b+=3){let R=d[b+0],N=d[b+1],G=d[b+2];T[D++]=R,T[D++]=N,T[D++]=N,T[D++]=G,T[D++]=G,T[D++]=R}}else{x=m.version;for(let d=0,b=0;d<M;d+=3){let D=d+0,R=d+1,N=d+2;T[b++]=D,T[b++]=R,T[b++]=R,T[b++]=N,T[b++]=N,T[b++]=D}}_.version=x;let v=r.get(g);v&&t.remove(v),r.set(g,_)}function p(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function RS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,f*o,u),e.update(p,i,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,u);let y=0;for(let m=0;m<u;m++)y+=p[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function CS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function IS(n,t,e){let i=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let D=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;u===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let _=a.attributes.position.count*w,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*T*4*f),d=new sl(v,_,T,f);d.type=hi,d.needsUpdate=!0;let b=w*4;for(let R=0;R<f;R++){let N=m[R],G=x[R],A=M[R],P=_*T*4*R;for(let z=0;z<N.count;z++){let q=z*b;u===!0&&(s.fromBufferAttribute(N,z),v[P+q+0]=s.x,v[P+q+1]=s.y,v[P+q+2]=s.z,v[P+q+3]=0),g===!0&&(s.fromBufferAttribute(G,z),v[P+q+4]=s.x,v[P+q+5]=s.y,v[P+q+6]=s.z,v[P+q+7]=0),y===!0&&(s.fromBufferAttribute(A,z),v[P+q+8]=s.x,v[P+q+9]=s.y,v[P+q+10]=s.z,v[P+q+11]=A.itemSize===4?s.w:1)}}p={count:f,texture:d,size:new gt(_,T)},i.set(a,p),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function PS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var LS={[Il]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Dl]:"CUSTOM_TONE_MAPPING"};function DS(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(h,f),u=new Xr(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,M=null,w=[],_=!1,T=performance.now();this.setSize=function(v,d){o.setSize(v,d),a!==null&&a.setSize(v,d),l!==null&&l.setSize(v,d);for(let b=0;b<w.length;b++){let D=w[b];D.setSize&&D.setSize(v,d)}},this.setEffects=function(v){w=v,_=w.length>0&&w[0].isRenderPass===!0;let d=o.width,b=o.height;w.length>0&&a===null&&(a=new _n(d,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(d,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Fs(d,b),r===!0&&(c.format=vs,c.type=Jr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(d,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,d){if(m||v.toneMapping===ys&&w.length===0)return!1;if(M=d,d!==null){let b=d.width,D=d.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return _===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=ys,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,m=!0;let d=performance.now(),b=(d-T)/1e3;T=d;let D=o,R=a;for(let N=0;N<w.length;N++){let G=w[N];G.enabled!==!1&&(G.render(v,R,D,b),G.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,f.defines={},Te.getTransfer(g)===Oe&&(f.defines.SRGB_TRANSFER="");let N=LS[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(M),v.render(p,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ax=new ci,lx=new Fs(1,1),cx=new cl(1),hx=new sl,ux=new Lh,fx=new ll,kg=[],Hg=[],Gg=new Float32Array(16),Vg=new Float32Array(9),Wg=new Float32Array(4);function oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=kg[s];if(r===void 0&&(r=new Float32Array(s),kg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $u(n,t){let e=Hg[t];e===void 0&&(e=new Int32Array(t),Hg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function NS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function US(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function FS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function OS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function BS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Wg.set(i),n.uniformMatrix2fv(this.addr,!1,Wg),In(e,i)}}function zS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Vg.set(i),n.uniformMatrix3fv(this.addr,!1,Vg),In(e,i)}}function kS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Gg.set(i),n.uniformMatrix4fv(this.addr,!1,Gg),In(e,i)}}function HS(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function GS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function VS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function WS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function XS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $S(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function qS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function YS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function qu(n){return n.version===0&&(n.compareFunction=np,n.needsUpdate=!0),n}function ZS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qu(lx):r=ax,e.setTexture2D(t||r,s)}function JS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ux,s)}function KS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qu(cx):r=fx,e.setTextureCube(t||r,s)}function jS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hx,s)}function QS(n){switch(n){case 5126:return NS;case 35664:return US;case 35665:return FS;case 35666:return OS;case 35674:return BS;case 35675:return zS;case 35676:return kS;case 5124:case 35670:return HS;case 35667:case 35671:return GS;case 35668:case 35672:return VS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return $S;case 36295:return qS;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return KS;case 36289:case 36303:case 36311:case 36292:return jS}}function tE(n,t){n.uniform1fv(this.addr,t)}function eE(n,t){let e=oa(t,this.size,2);n.uniform2fv(this.addr,e)}function nE(n,t){let e=oa(t,this.size,3);n.uniform3fv(this.addr,e)}function iE(n,t){let e=oa(t,this.size,4);n.uniform4fv(this.addr,e)}function sE(n,t){let e=oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rE(n,t){let e=oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function oE(n,t){let e=oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function aE(n,t){n.uniform1iv(this.addr,t)}function lE(n,t){n.uniform2iv(this.addr,t)}function cE(n,t){n.uniform3iv(this.addr,t)}function hE(n,t){n.uniform4iv(this.addr,t)}function uE(n,t){n.uniform1uiv(this.addr,t)}function fE(n,t){n.uniform2uiv(this.addr,t)}function dE(n,t){n.uniform3uiv(this.addr,t)}function pE(n,t){n.uniform4uiv(this.addr,t)}function mE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=qu(lx):o=ax;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function gE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ux,r[o])}function xE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=qu(cx):o=fx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function _E(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hx,r[o])}function yE(n){switch(n){case 5126:return tE;case 35664:return eE;case 35665:return nE;case 35666:return iE;case 35674:return sE;case 35675:return rE;case 35676:return oE;case 5124:case 35670:return aE;case 35667:case 35671:return lE;case 35668:case 35672:return cE;case 35669:case 35673:return hE;case 5125:return uE;case 36294:return fE;case 36295:return dE;case 36296:return pE;case 35678:case 36198:case 36298:case 36306:case 35682:return mE;case 35679:case 36299:case 36307:return gE;case 35680:case 36300:case 36308:case 36293:return xE;case 36289:case 36303:case 36311:case 36292:return _E}}var gp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=QS(e.type)}},xp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yE(e.type)}},_p=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},dp=/(\w+)(\])?(\[|\.)?/g;function Xg(n,t){n.seq.push(t),n.map[t.id]=t}function vE(n,t,e){let i=n.name,s=i.length;for(dp.lastIndex=0;;){let r=dp.exec(i),o=dp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xg(e,c===void 0?new gp(a,n,t):new xp(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new _p(a),Xg(e,f)),e=f}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $g(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ME=37297,bE=0;function SE(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qg=new xe;function EE(n){Te._getMatrix(qg,Te.workingColorSpace,n);let t=`mat3( ${qg.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case el:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+SE(n.getShaderSource(t),a)}else return r}function wE(n,t){let e=EE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TE={[Il]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[Yr]:"ACESFilmic",[Nl]:"AgX",[Ul]:"Neutral",[Dl]:"Custom"};function AE(n,t){let e=TE[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gu=new $;function RE(){Te.getLuminanceCoefficients(Gu);let n=Gu.x.toFixed(4),t=Gu.y.toFixed(4),e=Gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($l).join(`
`)}function IE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function PE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $l(n){return n!==""}function Zg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LE=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(n){return n.replace(LE,DE)}function DE(n,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yp(e)}var NE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(n){return n.replace(NE,UE)}function UE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var FE={[$r]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function OE(n){return FE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BE={[Mr]:"ENVMAP_MODE_REFRACTION"};function zE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kE={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[dg]:"ENVMAP_BLENDING_MIX",[pg]:"ENVMAP_BLENDING_ADD"};function HE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kE[n.combine]||"ENVMAP_BLENDING_NONE"}function GE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=OE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zE(e),f=HE(e),p=CE(e),u=IE(r),g=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter($l).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter($l).join(`
`),m.length>0&&(m+=`
`)):(y=[jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($l).join(`
`),m=[jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?Se.tonemapping_pars_fragment:"",e.toneMapping!==ys?AE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,wE("linearToOutputTexel",e.outputColorSpace),RE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($l).join(`
`)),o=yp(o),o=Zg(o,e),o=Jg(o,e),a=yp(a),a=Zg(a,e),a=Jg(a,e),o=Kg(o),a=Kg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+y+o,w=x+m+a,_=$g(s,s.VERTEX_SHADER,M),T=$g(s,s.FRAGMENT_SHADER,w);s.attachShader(g,_),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(_)||"",A=s.getShaderInfoLog(T)||"",P=N.trim(),z=G.trim(),q=A.trim(),F=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let U=Yg(s,_,"vertex"),X=Yg(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+U+`
`+X)}else P!==""?le("WebGLProgram: Program Info Log:",P):(z===""||q==="")&&(k=!1);k&&(R.diagnostics={runnable:F,programLog:P,vertexShader:{log:z,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(T),d=new ia(s,g),b=PE(s,g)}let d;this.getUniforms=function(){return d===void 0&&v(this),d};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,ME)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var VE=0,vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mp(t),e.set(t,i)),i}},Mp=class{constructor(t){this.id=VE++,this.code=t,this.usedTimes=0}};function WE(n){return n===br||n===Gl||n===Vl}function XE(n,t,e,i,s,r){let o=new rl,a=new vp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,b,D,R,N,G){let A=R.fog,P=N.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=t.get(d.envMap||z,q),k=p[d.type],U=i.precision;d.precision!==null&&(U=i.getMaxPrecision(d.precision),U!==d.precision&&le("WebGLProgram.getParameters:",d.precision,"not supported, using",U,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,L=X!==void 0?X.length:0,J=0;P.morphAttributes.position!==void 0&&(J=1),P.morphAttributes.normal!==void 0&&(J=2),P.morphAttributes.color!==void 0&&(J=3);let nt,Z,ft,at;if(k){let Nt=bs[k];nt=Nt.vertexShader,Z=Nt.fragmentShader}else{nt=d.vertexShader,Z=d.fragmentShader;let Nt=a.getVertexShaderStage(d),de=a.getFragmentShaderStage(d);a.update(d,Nt,de),ft=Nt.id,at=de.id}let At=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Mt=N.isInstancedMesh===!0,te=N.isBatchedMesh===!0,Wt=!!d.map,ie=!!d.matcap,ge=!!F,ht=ge&&F.isPMREMTexture===!0,Tt=!!d.aoMap,It=!!d.lightMap,Ht=!!d.bumpMap&&d.wireframe===!1,K=!!d.normalMap,ct=!!d.displacementMap,it=!!d.emissiveMap,_t=!!d.metalnessMap,Rt=!!d.roughnessMap,bt=d.anisotropy>0,H=d.clearcoat>0,Kt=d.diffuseRoughness>0,Ut=d.dispersion>0,Gt=d.retroreflectivity>0,vt=d.iridescence>0,ae=d.sheen>0,qt=d.transmission>0,Jt=bt&&!!d.anisotropyMap,B=H&&!!d.clearcoatMap,C=H&&!!d.clearcoatNormalMap,et=H&&!!d.clearcoatRoughnessMap,St=Kt&&!!d.diffuseRoughnessMap,yt=vt&&!!d.iridescenceMap,Pt=vt&&!!d.iridescenceThicknessMap,Lt=ae&&!!d.sheenColorMap,dt=ae&&!!d.sheenRoughnessMap,xt=!!d.specularMap,Dt=!!d.specularColorMap,Zt=!!d.specularIntensityMap,E=qt&&!!d.transmissionMap,O=qt&&!!d.thicknessMap,W=!!d.gradientMap,Y=!!d.alphaMap,tt=d.alphaTest>0,rt=!!d.alphaHash,Et=!!d.extensions,ut=ys;d.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ut=n.toneMapping);let zt=ht?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,kt={shaderID:k,shaderType:d.type,shaderName:d.name,vertexShader:nt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:at,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:U,batching:te,batchingColor:te&&N._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&N.instanceColor!==null,instancingMorph:Mt&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Wt,matcap:ie,envMap:ge,envMapMode:ge&&F.mapping,envMapPMREM:ht,envMapMaxLod:ht?zt.length-1:null,envMapSize:ht?zt[0].width:null,aoMap:Tt,lightMap:It,bumpMap:Ht,normalMap:K,displacementMap:ct,emissiveMap:it,normalMapObjectSpace:K&&d.normalMapType===xg,normalMapTangentSpace:K&&d.normalMapType===ea,packedNormalMap:K&&d.normalMapType===ea&&WE(d.normalMap.format),metalnessMap:_t,roughnessMap:Rt,anisotropy:bt,anisotropyMap:Jt,clearcoat:H,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:et,diffuseRoughness:Kt,diffuseRoughnessMap:St,dispersion:Ut,retroreflection:Gt,iridescence:vt,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:ae,sheenColorMap:Lt,sheenRoughnessMap:dt,specularMap:xt,specularColorMap:Dt,specularIntensityMap:Zt,transmission:qt,transmissionMap:E,thicknessMap:O,gradientMap:W,opaque:d.transparent===!1&&d.blending===vr&&d.alphaToCoverage===!1,alphaMap:Y,alphaTest:tt,alphaHash:rt,combine:d.combine,mapUv:Wt&&u(d.map.channel),aoMapUv:Tt&&u(d.aoMap.channel),lightMapUv:It&&u(d.lightMap.channel),bumpMapUv:Ht&&u(d.bumpMap.channel),normalMapUv:K&&u(d.normalMap.channel),displacementMapUv:ct&&u(d.displacementMap.channel),emissiveMapUv:it&&u(d.emissiveMap.channel),metalnessMapUv:_t&&u(d.metalnessMap.channel),roughnessMapUv:Rt&&u(d.roughnessMap.channel),anisotropyMapUv:Jt&&u(d.anisotropyMap.channel),clearcoatMapUv:B&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(d.sheenRoughnessMap.channel),specularMapUv:xt&&u(d.specularMap.channel),specularColorMapUv:Dt&&u(d.specularColorMap.channel),specularIntensityMapUv:Zt&&u(d.specularIntensityMap.channel),transmissionMapUv:E&&u(d.transmissionMap.channel),thicknessMapUv:O&&u(d.thicknessMap.channel),alphaMapUv:Y&&u(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(K||bt),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Wt||Y),fog:!!A,useFog:d.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&K===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Wt&&d.map.isVideoTexture===!0&&Te.getTransfer(d.map.colorSpace)===Oe,decodeVideoTextureEmissive:it&&d.emissiveMap.isVideoTexture===!0&&Te.getTransfer(d.emissiveMap.colorSpace)===Oe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ne,flipSided:d.side===An,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Et&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&d.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function y(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)b.push(D),b.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(m(b,d),x(b,d)),b.push(d.customProgramCacheKey),b.join()}function m(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function x(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let b=p[d.type],D;if(b){let R=bs[b];D=Gs.clone(R.uniforms)}else D=d.uniforms;return D}function w(d,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new GE(n,b,d,s),c.push(D),h.set(b,D)),D}function _(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){a.remove(d)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:v}}function $E(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function qE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Qg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,g,y,m,x){let M=n[t];return M===void 0?(M={id:p.id,object:p,geometry:u,material:g,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:x},n[t]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=g,M.materialVariant=o(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=m,M.group=x),t++,M}function l(p,u,g,y,m,x,M){M.reversedDepth===!0&&(m=-m);let w=a(p,u,g,y,m,x);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(p,u,g,y,m,x){let M=a(p,u,g,y,m,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,u){e.length>1&&e.sort(p||qE),i.length>1&&i.sort(u||Qg),s.length>1&&s.sort(u||Qg)}function f(){for(let p=t,u=n.length;p<u;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function YE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new tx,n.set(i,[o])):s>=r.length?(o=new tx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ZE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new wt};break;case"SpotLight":e={position:new $,direction:new $,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function JE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var KE=0;function jE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function QE(n){let t=new ZE,e=JE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Fe,o=new Fe;function a(c){let h=0,f=0,p=0,u=0,g=0,y=0,m=0,x=0,M=0,w=0,_=0,T=0,v=0,d=0,b=0,D=0;c.sort(jE);for(let N=0,G=c.length;N<G;N++){let A=c[N],P=A.color,z=A.intensity,q=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===br?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=P.r*z,f+=P.g*z,p+=P.b*z;else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=F;let L=U.getViewportCount();for(let J=0;J<L;J++)i.sunShadowMatrix[y+J]=U.getMatrix(J),i.sunShadowCascade[y+J]=U._cascadeData[J];y+=L,g++}i.sun[u]=k,u++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=A.shadow.matrix,T++}i.directional[m]=k,m++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(P).multiplyScalar(z),k.distance=q,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[M]=k;let U=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,U.updateMatrices(A),A.castShadow&&D++),i.spotLightMatrix[M]=U.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.spotShadow[M]=X,i.spotShadowMap[M]=F,d++}M++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(P).multiplyScalar(z),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=k,w++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,X.shadowCameraNear=U.camera.near,X.shadowCameraFar=U.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=A.shadow.matrix,v++}i.point[x]=k,x++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(z),k.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[_]=k,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==d||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=x,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=m,R.pointLength=x,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=d,R.numSpotMaps=b,i.version=KE++)}function l(c,h){let f=0,p=0,u=0,g=0,y=0,m=0,x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let _=c[M];if(_.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(_.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function ex(n){let t=new QE(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ex(n),t.set(s,[a])):r>=o.length?(a=new ex(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nw=`uniform sampler2D shadow_pass;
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
}`,iw=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],sw=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],nx=new Fe,Xl=new $,pp=new $;function rw(n,t,e){let i=new ur,s=new gt,r=new gt,o=new Ze,a=new Gh,l=new Vh,c={},h=e.maxTextureSize,f={[yr]:An,[An]:yr,[Ne]:Ne},p=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:ew,fragmentShader:nw}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let x=this.type;this.render=function(v,d,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Y0&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Bs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let A=x!==this.type;A&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=v.length;P<z;P++){let q=v[P],F=q.shadow;if(F===void 0){le("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Qo){if(q.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new _n(s.x,s.y,{format:br,type:Rn,minFilter:li,magFilter:li,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Fs(s.x,s.y,hi),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=ms,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=hn,F.map.depthTexture.magFilter=hn}else q.isPointLight?(F.map=new ql(s.x),F.map.depthTexture=new cl(s.x,ns)):(F.map=new _n(s.x,s.y),F.map.depthTexture=new Fs(s.x,s.y,ns)),F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=ms,this.type===$r?(F.map.depthTexture.compareFunction=U?ep:tp,F.map.depthTexture.minFilter=li,F.map.depthTexture.magFilter=li):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=hn,F.map.depthTexture.magFilter=hn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();q.isPointLight!==!0&&F.updateMatrices(q,b);let L=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let J=0;J<X;J++){let nt=F.getCamera(J);if(q.isPointLight){let Z=F.camera,ft=F.matrix,at=q.distance||Z.far;at!==Z.far&&(Z.far=at,Z.updateProjectionMatrix()),Xl.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Xl),pp.copy(Z.position),pp.add(iw[J]),Z.up.copy(sw[J]),Z.lookAt(pp),Z.updateMatrixWorld(),ft.makeTranslation(-Xl.x,-Xl.y,-Xl.z),nx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(nx,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,J),n.clear();else{J===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(J);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(o)}i=F.getFrustum(J),_(d,b,nt,q,L,this.type)}F.isPointLightShadow!==!0&&this.type===Qo&&M(F,b),F.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(D,R,N)};function M(v,d){let b=t.update(y);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new _n(s.x,s.y,{format:br,type:Rn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),p.uniforms.shadow_pass.value=v.map.depthTexture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,y,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(d,null,b,u,y,null)}function w(v,d,b,D){let R=null,N=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let G=R.uuid,A=d.uuid,P=c[G];P===void 0&&(P={},c[G]=P);let z=P[A];z===void 0&&(z=R.clone(),P[A]=z,d.addEventListener("dispose",T)),R=z}if(R.visible=d.visible,R.wireframe=d.wireframe,D===Qo?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=b}return R}function _(v,d,b,D,R,N){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Qo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let P=t.update(v),z=v.material;if(Array.isArray(z)){let q=P.groups;for(let F=0,k=q.length;F<k;F++){let U=q[F],X=z[U.materialIndex];if(X&&X.visible){let L=w(v,X,D,N);v.onBeforeShadow(n,v,d,b,P,L,U),n.renderBufferDirect(b,null,P,L,v,U),v.onAfterShadow(n,v,d,b,P,L,U)}}}else if(z.visible){let q=w(v,z,D,N);v.onBeforeShadow(n,v,d,b,P,q,null),n.renderBufferDirect(b,null,P,q,v,null),v.onAfterShadow(n,v,d,b,P,q,null)}}let A=v.children;for(let P=0,z=A.length;P<z;P++)_(A[P],d,b,D,R,N)}function T(v){v.target.removeEventListener("dispose",T);for(let b in c){let D=c[b],R=v.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function ow(n,t){function e(){let E=!1,O=new Ze,W=null,Y=new Ze(0,0,0,0);return{setMask:function(tt){W!==tt&&!E&&(n.colorMask(tt,tt,tt,tt),W=tt)},setLocked:function(tt){E=tt},setClear:function(tt,rt,Et,ut,zt){zt===!0&&(tt*=ut,rt*=ut,Et*=ut),O.set(tt,rt,Et,ut),Y.equals(O)===!1&&(n.clearColor(tt,rt,Et,ut),Y.copy(O))},reset:function(){E=!1,W=null,Y.set(-1,0,0,0)}}}function i(){let E=!1,O=!1,W=null,Y=null,tt=null;return{setReversed:function(rt){if(O!==rt){let Et=t.get("EXT_clip_control");rt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),O=rt;let ut=tt;tt=null,this.setClear(ut)}},getReversed:function(){return O},setTest:function(rt){rt?mt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(rt){W!==rt&&!E&&(n.depthMask(rt),W=rt)},setFunc:function(rt){if(O&&(rt=Ag[rt]),Y!==rt){switch(rt){case Mh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case Sh:n.depthFunc(n.LESS);break;case Uo:n.depthFunc(n.LEQUAL);break;case Eh:n.depthFunc(n.EQUAL);break;case wh:n.depthFunc(n.GEQUAL);break;case Th:n.depthFunc(n.GREATER);break;case Ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=rt}},setLocked:function(rt){E=rt},setClear:function(rt){tt!==rt&&(tt=rt,O&&(rt=1-rt),n.clearDepth(rt))},reset:function(){E=!1,W=null,Y=null,tt=null,O=!1}}}function s(){let E=!1,O=null,W=null,Y=null,tt=null,rt=null,Et=null,ut=null,zt=null;return{setTest:function(kt){E||(kt?mt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(kt){O!==kt&&!E&&(n.stencilMask(kt),O=kt)},setFunc:function(kt,Nt,de){(W!==kt||Y!==Nt||tt!==de)&&(n.stencilFunc(kt,Nt,de),W=kt,Y=Nt,tt=de)},setOp:function(kt,Nt,de){(rt!==kt||Et!==Nt||ut!==de)&&(n.stencilOp(kt,Nt,de),rt=kt,Et=Nt,ut=de)},setLocked:function(kt){E=kt},setClear:function(kt){zt!==kt&&(n.clearStencil(kt),zt=kt)},reset:function(){E=!1,O=null,W=null,Y=null,tt=null,rt=null,Et=null,ut=null,zt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,g=[],y=null,m=!1,x=null,M=null,w=null,_=null,T=null,v=null,d=null,b=new wt(0,0,0),D=0,R=!1,N=null,G=null,A=null,P=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=k>=2);let X=null,L={},J=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Z=new Ze().fromArray(J),ft=new Ze().fromArray(nt);function at(E,O,W,Y){let tt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(E,rt),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<W;Et++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(O+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return rt}let At={};At[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Uo),K(!1),ct(Hd),mt(n.CULL_FACE),It(Bs);function mt(E){h[E]!==!0&&(n.enable(E),h[E]=!0)}function Mt(E){h[E]!==!1&&(n.disable(E),h[E]=!1)}function te(E,O){return E===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===O&&p[n.READ_FRAMEBUFFER]===O?!1:(n.bindFramebuffer(n.FRAMEBUFFER,O),p[n.DRAW_FRAMEBUFFER]=O,p[n.READ_FRAMEBUFFER]=O,!0):p[E]===O?!1:(n.bindFramebuffer(E,O),p[E]=O,!0)}function Wt(E){return E===n.FRAMEBUFFER&&(E=n.DRAW_FRAMEBUFFER),p[E]||null}function ie(E,O){let W=g,Y=!1;if(E){W=u.get(O),W===void 0&&(W=[],u.set(O,W));let tt=E.textures;if(W.length!==tt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Et=tt.length;rt<Et;rt++)W[rt]=n.COLOR_ATTACHMENT0+rt;W.length=tt.length,Y=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Y=!0);Y&&n.drawBuffers(W)}function ge(E){return y!==E?(n.useProgram(E),y=E,!0):!1}let ht={[qr]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};ht[j0]=n.MIN,ht[Q0]=n.MAX;let Tt={[tg]:n.ZERO,[eg]:n.ONE,[ng]:n.SRC_COLOR,[Wd]:n.SRC_ALPHA,[lg]:n.SRC_ALPHA_SATURATE,[og]:n.DST_COLOR,[sg]:n.DST_ALPHA,[ig]:n.ONE_MINUS_SRC_COLOR,[Xd]:n.ONE_MINUS_SRC_ALPHA,[ag]:n.ONE_MINUS_DST_COLOR,[rg]:n.ONE_MINUS_DST_ALPHA,[cg]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[ug]:n.CONSTANT_ALPHA,[fg]:n.ONE_MINUS_CONSTANT_ALPHA};function It(E,O,W,Y,tt,rt,Et,ut,zt,kt){if(E===Bs){m===!0&&(Mt(n.BLEND),m=!1);return}if(m===!1&&(mt(n.BLEND),m=!0),E!==Z0){if(E!==x||kt!==R){if((M!==qr||T!==qr)&&(n.blendEquation(n.FUNC_ADD),M=qr,T=qr),kt)switch(E){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",E);break}else switch(E){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",E);break}w=null,_=null,v=null,d=null,b.set(0,0,0),D=0,x=E,R=kt}return}tt=tt||O,rt=rt||W,Et=Et||Y,(O!==M||tt!==T)&&(n.blendEquationSeparate(ht[O],ht[tt]),M=O,T=tt),(W!==w||Y!==_||rt!==v||Et!==d)&&(n.blendFuncSeparate(Tt[W],Tt[Y],Tt[rt],Tt[Et]),w=W,_=Y,v=rt,d=Et),(ut.equals(b)===!1||zt!==D)&&(n.blendColor(ut.r,ut.g,ut.b,zt),b.copy(ut),D=zt),x=E,R=!1}function Ht(E,O){E.side===Ne?Mt(n.CULL_FACE):mt(n.CULL_FACE);let W=E.side===An;O&&(W=!W),K(W),E.blending===vr&&E.transparent===!1?It(Bs):It(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let Y=E.stencilWrite;a.setTest(Y),Y&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),_t(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(E){N!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),N=E)}function ct(E){E!==$0?(mt(n.CULL_FACE),E!==G&&(E===Hd?n.cullFace(n.BACK):E===q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),G=E}function it(E){E!==A&&(F&&n.lineWidth(E),A=E)}function _t(E,O,W){E?(mt(n.POLYGON_OFFSET_FILL),(P!==O||z!==W)&&(P=O,z=W,o.getReversed()&&(O=-O,W=-W),n.polygonOffset(O,W))):Mt(n.POLYGON_OFFSET_FILL)}function Rt(E){E?mt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function bt(E){E===void 0&&(E=n.TEXTURE0+q-1),X!==E&&(n.activeTexture(E),X=E)}function H(E,O,W){W===void 0&&(X===null?W=n.TEXTURE0+q-1:W=X);let Y=L[W];Y===void 0&&(Y={type:void 0,texture:void 0},L[W]=Y),(Y.type!==E||Y.texture!==O)&&(X!==W&&(n.activeTexture(W),X=W),n.bindTexture(E,O||At[E]),Y.type=E,Y.texture=O)}function Kt(){let E=L[X];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function Gt(){try{n.compressedTexImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function vt(){try{n.texSubImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function ae(){try{n.texSubImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function B(){try{n.texStorage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function C(){try{n.texStorage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function et(){try{n.texImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function St(){try{n.texImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function yt(E){return f[E]!==void 0?f[E]:n.getParameter(E)}function Pt(E,O){f[E]!==O&&(n.pixelStorei(E,O),f[E]=O)}function Lt(E){Z.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function dt(E){ft.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),ft.copy(E))}function xt(E,O){let W=c.get(O);W===void 0&&(W=new WeakMap,c.set(O,W));let Y=W.get(E);Y===void 0&&(Y=n.getUniformBlockIndex(O,E.name),n.uniformBlockBinding(O,Y,Y),W.set(E,Y))}function Dt(E,O,W){let tt=c.get(O).get(E);l[tt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,W),l[tt]=W)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,L={},p={},l={},u=new WeakMap,g=[],y=null,m=!1,x=null,M=null,w=null,_=null,T=null,v=null,d=null,b=new wt(0,0,0),D=0,R=!1,N=null,G=null,A=null,P=null,z=null,Z.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Mt,bindFramebuffer:te,getBoundFramebuffer:Wt,drawBuffers:ie,useProgram:ge,setBlending:It,setMaterial:Ht,setFlipSided:K,setCullFace:ct,setLineWidth:it,setPolygonOffset:_t,setScissorTest:Rt,activeTexture:bt,bindTexture:H,unbindTexture:Kt,compressedTexImage2D:Ut,compressedTexImage3D:Gt,texImage2D:et,texImage3D:St,pixelStorei:Pt,getParameter:yt,updateUBOMapping:xt,uniformBlockBinding:Dt,texStorage2D:B,texStorage3D:C,texSubImage2D:vt,texSubImage3D:ae,compressedTexSubImage2D:qt,compressedTexSubImage3D:Jt,scissor:Lt,viewport:dt,reset:Zt}}function aw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f=new Set,p,u=new WeakMap,g=new Set,y=new FinalizationRegistry(B=>g.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,C){return m?new OffscreenCanvas(B,C):nl("canvas")}function M(B,C,et){let St=1,yt=Jt(B);if((yt.width>et||yt.height>et)&&(St=et/Math.max(yt.width,yt.height)),St<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Pt=Math.floor(St*yt.width),Lt=Math.floor(St*yt.height);p===void 0&&(p=x(Pt,Lt));let dt=C?x(Pt,Lt):p;return dt.width=Pt,dt.height=Lt,dt.getContext("2d").drawImage(B,0,0,Pt,Lt),le("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Pt+"x"+Lt+")."),dt}else return"data"in B&&le("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),B;return B}function w(B){return B.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function _(B){n.generateMipmap(B)}function T(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(B,C,et,St,yt,Pt=!1){if(B!==null){if(n[B]!==void 0)return n[B];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Lt;St&&(Lt=t.get("EXT_texture_norm16"),Lt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=C;if(C===n.RED&&(et===n.FLOAT&&(dt=n.R32F),et===n.HALF_FLOAT&&(dt=n.R16F),et===n.UNSIGNED_BYTE&&(dt=n.R8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.R16_EXT),et===n.SHORT&&Lt&&(dt=Lt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.R8UI),et===n.UNSIGNED_SHORT&&(dt=n.R16UI),et===n.UNSIGNED_INT&&(dt=n.R32UI),et===n.BYTE&&(dt=n.R8I),et===n.SHORT&&(dt=n.R16I),et===n.INT&&(dt=n.R32I)),C===n.RG&&(et===n.FLOAT&&(dt=n.RG32F),et===n.HALF_FLOAT&&(dt=n.RG16F),et===n.UNSIGNED_BYTE&&(dt=n.RG8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RG16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RG8UI),et===n.UNSIGNED_SHORT&&(dt=n.RG16UI),et===n.UNSIGNED_INT&&(dt=n.RG32UI),et===n.BYTE&&(dt=n.RG8I),et===n.SHORT&&(dt=n.RG16I),et===n.INT&&(dt=n.RG32I)),C===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),et===n.UNSIGNED_INT&&(dt=n.RGB32UI),et===n.BYTE&&(dt=n.RGB8I),et===n.SHORT&&(dt=n.RGB16I),et===n.INT&&(dt=n.RGB32I)),C===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),et===n.UNSIGNED_INT&&(dt=n.RGBA32UI),et===n.BYTE&&(dt=n.RGBA8I),et===n.SHORT&&(dt=n.RGBA16I),et===n.INT&&(dt=n.RGBA32I)),C===n.RGB&&(et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGB16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),C===n.RGBA){let xt=Pt?el:Te.getTransfer(yt);et===n.FLOAT&&(dt=n.RGBA32F),et===n.HALF_FLOAT&&(dt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(dt=xt===Oe?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGBA16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function d(B,C){let et;return B?C===null||C===ns||C===Jr?et=n.DEPTH24_STENCIL8:C===hi?et=n.DEPTH32F_STENCIL8:C===ta&&(et=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ns||C===Jr?et=n.DEPTH_COMPONENT24:C===hi?et=n.DEPTH_COMPONENT32F:C===ta&&(et=n.DEPTH_COMPONENT16),et}function b(B,C){return w(B)===!0||B.isFramebufferTexture&&B.minFilter!==hn&&B.minFilter!==li?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function D(B){let C=new WeakRef(B);i.get(B).__ref=C,g.add(C),y.register(B,C,C)}function R(B){let C=i.get(B).__ref;C!==void 0&&(g.delete(C),y.unregister(C))}function N(B){A(B.target)}function G(B){P(B.target)}function A(B){B.removeEventListener("dispose",N),R(B),q(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function P(B){B.removeEventListener("dispose",G),R(B),k(B)}function z(){for(let B of g){let C=B.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):A(C))}g.clear(),f.clear()}function q(B){let C=i.get(B);if(C.__webglInit===void 0)return;let et=B.source,St=u.get(et);if(St){let yt=St[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&F(B),Object.keys(St).length===0&&u.delete(et)}i.remove(B)}function F(B){let C=i.get(B);n.deleteTexture(C.__webglTexture);let et=B.source,St=u.get(et);delete St[C.__cacheKey],o.memory.textures--}function k(B){let C=i.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();let et=B.depthTexture;if(et&&et.renderTarget===B&&A(et),B.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(C.__webglFramebuffer[yt]))for(let Pt=0;Pt<C.__webglFramebuffer[yt].length;Pt++)n.deleteFramebuffer(C.__webglFramebuffer[yt][Pt]);else n.deleteFramebuffer(C.__webglFramebuffer[yt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[yt])}else{if(Array.isArray(C.__webglFramebuffer))for(let yt=0;yt<C.__webglFramebuffer.length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[yt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let yt=0;yt<C.__webglColorRenderbuffer.length;yt++)C.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[yt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let St=B.textures;for(let yt=0,Pt=St.length;yt<Pt;yt++){let Lt=i.get(St[yt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(St[yt])}i.remove(B)}let U=0;function X(){U=0}function L(){return U}function J(B){U=B}function nt(){let B=U;return B>=s.maxTextures&&le("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,B}function Z(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function ft(B,C){let et=i.get(B);if(B.isVideoTexture&&ae(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let St=B.image;if(St===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{It(et,B,C);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+C)}function at(B,C){let et=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){It(et,B,C);return}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+C)}function At(B,C){let et=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){It(et,B,C);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+C)}function mt(B,C){let et=i.get(B);if(B.version>0&&et.__version!==B.version){Ht(et,B,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+C)}let Mt={[hr]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[Rh]:n.MIRRORED_REPEAT},te={[hn]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[qd]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[mg]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},Wt={[yg]:n.NEVER,[np]:n.ALWAYS,[vg]:n.LESS,[tp]:n.LEQUAL,[Mg]:n.EQUAL,[ep]:n.GEQUAL,[bg]:n.GREATER,[Sg]:n.NOTEQUAL};function ie(B,C){let et=C.magFilter,St=C.minFilter;if(C.type===hi&&C.format!==ms&&C.format!==vs&&t.has("OES_texture_float_linear")===!1&&((et!==hn||St!==hn&&St!==nu)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=hn,St=St!==hn&&St!==li&&C.mipmaps.length>0?nu:hn),n.texParameteri(B,n.TEXTURE_WRAP_S,Mt[C.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Mt[C.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Mt[C.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,te[et]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,te[St]),C.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Wt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hn||C.minFilter!==qd&&C.minFilter!==Zr||C.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ge(B,C){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",N),D(C));let St=C.source,yt=u.get(St);yt===void 0&&(yt={},u.set(St,yt));let Pt=Z(C);if(Pt!==B.__cacheKey){yt[Pt]===void 0&&(yt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),yt[Pt].usedTimes++;let Lt=yt[B.__cacheKey];Lt!==void 0&&(yt[B.__cacheKey].usedTimes--,Lt.usedTimes===0&&F(C)),B.__cacheKey=Pt,B.__webglTexture=yt[Pt].texture}return et}function ht(B,C,et){return Math.floor(Math.floor(B/et)/C)}function Tt(B,C,et,St){let Pt=B.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,et,St,C.data);else{Pt.sort((Zt,E)=>Zt.start-E.start);let Lt=0;for(let Zt=1;Zt<Pt.length;Zt++){let E=Pt[Lt],O=Pt[Zt],W=E.start+E.count,Y=ht(O.start,C.width,4),tt=ht(E.start,C.width,4);O.start<=W+1&&Y===tt&&ht(O.start+O.count-1,C.width,4)===Y?E.count=Math.max(E.count,O.start+O.count-E.start):(++Lt,Pt[Lt]=O)}Pt.length=Lt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Zt=0,E=Pt.length;Zt<E;Zt++){let O=Pt[Zt],W=Math.floor(O.start/4),Y=Math.ceil(O.count/4),tt=W%C.width,rt=Math.floor(W/C.width),Et=Y,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,tt,rt,Et,ut,et,St,C.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function It(B,C,et){let St=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(St=n.TEXTURE_3D);let yt=ge(B,C),Pt=C.source;e.bindTexture(St,B.__webglTexture,n.TEXTURE0+et);let Lt=i.get(Pt);if(Pt.version!==Lt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=Te.getPrimaries(Te.workingColorSpace),zt=C.colorSpace===ks?null:Te.getPrimaries(C.colorSpace),kt=C.colorSpace===ks||ut===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let xt=M(C.image,!1,s.maxTextureSize);xt=qt(C,xt);let Dt=r.convert(C.format,C.colorSpace),Zt=r.convert(C.type),E=v(C.internalFormat,Dt,Zt,C.normalized,C.colorSpace,C.isVideoTexture);ie(St,C);let O,W=C.mipmaps,Y=C.isVideoTexture!==!0,tt=Lt.__version===void 0||yt===!0,rt=Pt.dataReady,Et=b(C,xt);if(C.isDepthTexture)E=d(C.format===vs,C.type),tt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,E,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,E,xt.width,xt.height,0,Dt,Zt,null));else if(C.isDataTexture)if(W.length>0){Y&&tt&&e.texStorage2D(n.TEXTURE_2D,Et,E,W[0].width,W[0].height);for(let ut=0,zt=W.length;ut<zt;ut++)O=W[ut],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,Dt,Zt,O.data):e.texImage2D(n.TEXTURE_2D,ut,E,O.width,O.height,0,Dt,Zt,O.data);C.generateMipmaps=!1}else Y?(tt&&e.texStorage2D(n.TEXTURE_2D,Et,E,xt.width,xt.height),rt&&Tt(C,xt,Dt,Zt)):e.texImage2D(n.TEXTURE_2D,0,E,xt.width,xt.height,0,Dt,Zt,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,E,W[0].width,W[0].height,xt.depth);for(let ut=0,zt=W.length;ut<zt;ut++)if(O=W[ut],C.format!==is)if(Dt!==null)if(Y){if(rt)if(C.layerUpdates.size>0){let kt=fp(O.width,O.height,C.format,C.type);for(let Nt of C.layerUpdates){let de=O.data.subarray(Nt*kt/O.data.BYTES_PER_ELEMENT,(Nt+1)*kt/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Nt,O.width,O.height,1,Dt,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,O.width,O.height,xt.depth,Dt,O.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,E,O.width,O.height,xt.depth,0,O.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,O.width,O.height,xt.depth,Dt,Zt,O.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,E,O.width,O.height,xt.depth,0,Dt,Zt,O.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&tt&&e.texStorage2D(n.TEXTURE_2D,Et,E,W[0].width,W[0].height);for(let ut=0,zt=W.length;ut<zt;ut++)O=W[ut],C.format!==is?Dt!==null?Y?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,Dt,O.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,E,O.width,O.height,0,O.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,Dt,Zt,O.data):e.texImage2D(n.TEXTURE_2D,ut,E,O.width,O.height,0,Dt,Zt,O.data)}else if(C.isDataArrayTexture)if(Y){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,E,xt.width,xt.height,xt.depth),rt)if(C.layerUpdates.size>0){let ut=fp(xt.width,xt.height,C.format,C.type);for(let zt of C.layerUpdates){let kt=xt.data.subarray(zt*ut/xt.data.BYTES_PER_ELEMENT,(zt+1)*ut/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,xt.width,xt.height,1,Dt,Zt,kt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Dt,Zt,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,E,xt.width,xt.height,xt.depth,0,Dt,Zt,xt.data);else if(C.isData3DTexture)Y?(tt&&e.texStorage3D(n.TEXTURE_3D,Et,E,xt.width,xt.height,xt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Dt,Zt,xt.data)):e.texImage3D(n.TEXTURE_3D,0,E,xt.width,xt.height,xt.depth,0,Dt,Zt,xt.data);else if(C.isFramebufferTexture){if(tt)if(Y)e.texStorage2D(n.TEXTURE_2D,Et,E,xt.width,xt.height);else{let ut=xt.width,zt=xt.height;for(let kt=0;kt<Et;kt++)e.texImage2D(n.TEXTURE_2D,kt,E,ut,zt,0,Dt,Zt,null),ut>>=1,zt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),xt.hasAttribute("drawable")||xt.setAttribute("drawable",""),xt.parentNode!==ut){ut.appendChild(xt),f.add(C),ut.onpaint=de=>{let Qe=de.changedElements;for(let Mn of f)Qe.includes(Mn.image)&&(Mn.needsUpdate=!0)},ut.requestPaint();return}let zt;try{zt=ut.getElementImageDefaultSize(xt)}catch(de){if(de.name!=="InvalidStateError")throw de;ut.requestPaint();return}let kt=Math.ceil(zt.width),Nt=Math.ceil(zt.height);if(kt===0||Nt===0)return;(tt||B.__width!==kt||B.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=kt,B.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,xt,{width:kt,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Y&&tt){let ut=Jt(W[0]);e.texStorage2D(n.TEXTURE_2D,Et,E,ut.width,ut.height)}for(let ut=0,zt=W.length;ut<zt;ut++)O=W[ut],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Dt,Zt,O):e.texImage2D(n.TEXTURE_2D,ut,E,Dt,Zt,O);C.generateMipmaps=!1}else if(Y){if(tt){let ut=Jt(xt);e.texStorage2D(n.TEXTURE_2D,Et,E,ut.width,ut.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Zt,xt)}else e.texImage2D(n.TEXTURE_2D,0,E,Dt,Zt,xt);w(C)&&C.mipmapsAutoUpdate===!0&&_(St),Lt.__version=Pt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Ht(B,C,et){if(C.image.length!==6)return;let St=ge(B,C),yt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+et);let Pt=i.get(yt);if(yt.version!==Pt.__version||St===!0){e.activeTexture(n.TEXTURE0+et);let Lt=Te.getPrimaries(Te.workingColorSpace),dt=C.colorSpace===ks?null:Te.getPrimaries(C.colorSpace),xt=C.colorSpace===ks||Lt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,Zt=C.image[0]&&C.image[0].isDataTexture,E=[];for(let Nt=0;Nt<6;Nt++)!Dt&&!Zt?E[Nt]=M(C.image[Nt],!0,s.maxCubemapSize):E[Nt]=Zt?C.image[Nt].image:C.image[Nt],E[Nt]=qt(C,E[Nt]);let O=E[0],W=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),tt=v(C.internalFormat,W,Y,C.normalized,C.colorSpace),rt=C.isVideoTexture!==!0,Et=Pt.__version===void 0||St===!0,ut=yt.dataReady,zt=b(C,O);ie(n.TEXTURE_CUBE_MAP,C);let kt;if(C.isDepthTexture){if(tt=d(C.format===vs,C.type),Et)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,O.width,O.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,O.width,O.height,0,W,Y,null)}else if(Dt){rt&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,O.width,O.height);for(let Nt=0;Nt<6;Nt++){kt=E[Nt].mipmaps;for(let de=0;de<kt.length;de++){let Qe=kt[de];C.format!==is?W!==null?rt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,Qe.width,Qe.height,W,Qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,tt,Qe.width,Qe.height,0,Qe.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,Qe.width,Qe.height,W,Y,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,tt,Qe.width,Qe.height,0,W,Y,Qe.data)}}}else{if(kt=C.mipmaps,rt&&Et){kt.length>0&&zt++;let Nt=Jt(E[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Zt){rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,E[Nt].width,E[Nt].height,W,Y,E[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,E[Nt].width,E[Nt].height,0,W,Y,E[Nt].data);for(let de=0;de<kt.length;de++){let Mn=kt[de].image[Nt].image;rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,Mn.width,Mn.height,W,Y,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,tt,Mn.width,Mn.height,0,W,Y,Mn.data)}}else{rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,W,Y,E[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,W,Y,E[Nt]);for(let de=0;de<kt.length;de++){let Qe=kt[de];rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,W,Y,Qe.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,tt,W,Y,Qe.image[Nt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Pt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function K(B,C,et,St,yt,Pt){let Lt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),xt=v(et.internalFormat,Lt,dt,et.normalized,et.colorSpace),Dt=i.get(C),Zt=i.get(et);if(Zt.__renderTarget=C,!Dt.__hasExternalTextures){let E=Math.max(1,C.width>>Pt),O=Math.max(1,C.height>>Pt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Pt,xt,E,O,C.depth,0,Lt,dt,null):e.texImage2D(yt,Pt,xt,E,O,0,Lt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,yt,Zt.__webglTexture,0,Gt(C)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,yt,Zt.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(B,C,et){if(n.bindRenderbuffer(n.RENDERBUFFER,B),C.depthBuffer){let St=C.depthTexture,yt=St&&St.isDepthTexture?St.type:null,Pt=d(C.stencilBuffer,yt),Lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(C),Pt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(C),Pt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,B)}else{let St=C.textures;for(let yt=0;yt<St.length;yt++){let Pt=St[yt],Lt=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),xt=v(Pt.internalFormat,Lt,dt,Pt.normalized,Pt.colorSpace);vt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(C),xt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(C),xt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(B,C,et){let St=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(C.depthTexture);yt.__renderTarget=C;let Pt=St?C.depthTexture.image[0]:C.depthTexture.image;(!yt.__webglTexture||Pt.width!==C.width||Pt.height!==C.height)&&(Pt.width=C.width,Pt.height=C.height,C.depthTexture.needsUpdate=!0),St?mt(C.depthTexture,0):ft(C.depthTexture,0);let Lt=yt.__webglTexture,dt=Gt(C),xt=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Dt=C.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===ms)vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,xt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,xt,Lt,0);else if(C.depthTexture.format===vs)vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,xt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,xt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(B){let C=i.get(B),et=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let St=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),St){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,St.removeEventListener("dispose",yt)};St.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=St}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(et)for(let St=0;St<6;St++)it(C.__webglFramebuffer[St],B,St);else B.texture.mipmaps.length>0?it(C.__webglFramebuffer[0],B,0):it(C.__webglFramebuffer,B,0);else if(et){C.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[St]),C.__webglDepthbuffer[St]===void 0)C.__webglDepthbuffer[St]=n.createRenderbuffer(),ct(C.__webglDepthbuffer[St],B,!1);else{let yt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Pt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ct(C.__webglDepthbuffer,B,!1);else{let yt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(B,C,et){let St=i.get(B);C!==void 0&&K(St.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&_t(B)}function bt(B){let C=B.texture,et=i.get(B),St=i.get(C);B.addEventListener("dispose",G),D(B);let yt=B.textures,Pt=B.isWebGLCubeRenderTarget===!0,Lt=yt.length>1;if(Lt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=C.version,o.memory.textures++),Pt){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(C.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let xt=0;xt<C.mipmaps.length;xt++)et.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else et.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<C.mipmaps.length;dt++)et.__webglFramebuffer[dt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let dt=0,xt=yt.length;dt<xt;dt++){let Dt=i.get(yt[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&vt(B)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<yt.length;dt++){let xt=yt[dt];et.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Dt=r.convert(xt.format,xt.colorSpace),Zt=r.convert(xt.type),E=v(xt.internalFormat,Dt,Zt,xt.normalized,xt.colorSpace,B.isXRRenderTarget===!0),O=Gt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,O,E,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),ie(n.TEXTURE_CUBE_MAP,C);for(let dt=0;dt<6;dt++)if(C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)K(et.__webglFramebuffer[dt][xt],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else K(et.__webglFramebuffer[dt],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);w(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let dt=0,xt=yt.length;dt<xt;dt++){let Dt=yt[dt],Zt=i.get(Dt),E=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(E=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(E,Zt.__webglTexture),ie(E,Dt),K(et.__webglFramebuffer,B,Dt,n.COLOR_ATTACHMENT0+dt,E,0),w(Dt)&&_(E)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(dt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),ie(dt,C),C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)K(et.__webglFramebuffer[xt],B,C,n.COLOR_ATTACHMENT0,dt,xt);else K(et.__webglFramebuffer,B,C,n.COLOR_ATTACHMENT0,dt,0);w(C)?_(dt):C.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&_t(B)}function H(B){let C=B.textures;for(let et=0,St=C.length;et<St;et++){let yt=C[et];if(w(yt)&&yt.mipmapsAutoUpdate===!0){let Pt=T(B),Lt=i.get(yt).__webglTexture;e.bindTexture(Pt,Lt),_(Pt),e.unbindTexture()}}}let Kt=[];function Ut(B){if(B.samples>0){if(vt(B)===!1){let C=B.textures,et=B.width,St=B.height,yt=n.COLOR_BUFFER_BIT,Pt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(B),dt=C.length>1;if(dt)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(C[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,et,St,0,0,et,St,yt,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Kt.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(C[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let C=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Gt(B){return Math.min(s.maxSamples,B.samples)}function vt(B){let C=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ae(B){let C=o.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function qt(B,C){let et=B.colorSpace,St=B.format,yt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==tl&&et!==ks&&(Te.getTransfer(et)===Oe?(St!==is||yt!==yi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",et)),C}function Jt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=X,this.getTextureUnits=L,this.setTextureUnits=J,this.setTexture2D=ft,this.setTexture2DArray=at,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=Rt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=K,this.useMultisampledRTT=vt,this.dispose=z}function lw(n,t){function e(i,s=ks){let r,o=Te.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===iu)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===is)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===ou)return n.RED;if(i===au)return n.RED_INTEGER;if(i===br)return n.RG;if(i===lu)return n.RG_INTEGER;if(i===cu)return n.RGBA_INTEGER;if(i===Bl||i===zl||i===kl||i===Hl)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hu||i===uu||i===fu||i===du)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===xu||i===_u||i===Gl||i===yu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return r.COMPRESSED_R11_EAC;if(i===_u)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gl)return r.COMPRESSED_RG11_EAC;if(i===yu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vu||i===Mu||i===bu||i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Au)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nu||i===Uu||i===Fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nu)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Bu||i===Vl||i===zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hw=`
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

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new hl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:cw,fragmentShader:hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sp=class extends gs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,y=typeof XRWebGLBinding<"u",m=new bp,x={},M=e.getContextAttributes(),w=null,_=null,T=[],v=[],d=new gt,b=null,D=null,R=new ai;R.viewport=new Ze;let N=new ai;N.viewport=new Ze;let G=[R,N],A=new eu,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=T[Z];return ft===void 0&&(ft=new ko,T[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=T[Z];return ft===void 0&&(ft=new ko,T[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=T[Z];return ft===void 0&&(ft=new ko,T[Z]=ft),ft.getHandSpace()};function q(Z){let ft=v.indexOf(Z.inputSource);if(ft===-1)return;let at=T[ft];at!==void 0&&(at.update(Z.inputSource,Z.frame,c||o),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<T.length;Z++){let ft=v[Z];ft!==null&&(v[Z]=null,T[Z].disconnect(ft))}P=null,z=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(w),u=null,p=null,f=null,s=null,_=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(d.width,d.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,At=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=M.stencil?vs:ms,At=M.stencil?Jr:ns);let Mt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new _n(p.textureWidth,p.textureHeight,{format:is,type:yi,depthTexture:new Fs(p.textureWidth,p.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new _n(u.framebufferWidth,u.framebufferHeight,{format:is,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let ft=0;ft<Z.removed.length;ft++){let at=Z.removed[ft],At=v.indexOf(at);At>=0&&(v[At]=null,T[At].disconnect(at))}for(let ft=0;ft<Z.added.length;ft++){let at=Z.added[ft],At=v.indexOf(at);if(At===-1){for(let Mt=0;Mt<T.length;Mt++)if(Mt>=v.length){v.push(at),At=Mt;break}else if(v[Mt]===null){v[Mt]=at,At=Mt;break}if(At===-1)break}let mt=T[At];mt&&mt.connect(at)}}function U(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,at=Z.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(at=m.depthFar)),A.near=N.near=R.near=ft,A.far=N.far=R.far=at,(P!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,z=A.far),A.layers.mask=Z.layers.mask|6,R.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;let At=Z.parent,mt=A.cameras;U(A,At);for(let Mt=0;Mt<mt.length;Mt++)U(mt[Mt],At);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,A,At)};function X(Z,ft,at){at===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(Z){return x[Z]};let L=null;function J(Z,ft){if(h=ft.getViewerPose(c||o),g=ft,h!==null){let at=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let At=!1;at.length!==A.cameras.length&&(A.cameras.length=0,At=!0);for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt],ge=null;if(u!==null)ge=u.getViewport(ie);else{let Tt=f.getViewSubImage(p,ie);ge=Tt.viewport,Wt===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let ht=G[Wt];ht===void 0&&(ht=new ai,ht.layers.enable(Wt),ht.viewport=new Ze,G[Wt]=ht),ht.matrix.fromArray(ie.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ie.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ge.x,ge.y,ge.width,ge.height),Wt===0&&(A.matrix.copy(ht.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),At===!0&&A.cameras.push(ht)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Wt=f.getDepthInformation(at[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt].camera;if(ie){let ge=x[ie];ge||(ge=new hl,x[ie]=ge);let ht=f.getCameraImage(ie);ge.sourceTexture=ht}}}}for(let at=0;at<T.length;at++){let At=v[at],mt=T[at];At!==null&&mt!==void 0&&mt.update(At,ft,c||o)}L&&L(Z,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let nt=new ix;nt.setAnimationLoop(J),this.setAnimationLoop=function(Z){L=Z},this.dispose=function(){}}},uw=new Fe,dx=new xe;dx.set(-1,0,0,0,1,0,0,0,1);function fw(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,cp(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&u(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===An&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===An&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(uw.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dw(n,t,e,i){let s={},r={};function o(M,w){let _=w.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,w){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(M,T);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let w=n.createBuffer(),_=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],_=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,d=_.length;v<d;v++){let b=_[v];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],v,D,T);else h(b,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,_,T){if(p(M,w,_,T)===!0){let v=M.__offset,d=M.value;if(Array.isArray(d)){let b=0;for(let D=0;D<d.length;D++){let R=d[D],N=y(R,!0);f(R,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function f(M,w,_){typeof M=="number"||typeof M=="boolean"?w[_]=M:M.isMatrix3?(w[_]=M.elements[0],w[_+1]=M.elements[1],w[_+2]=M.elements[2],w[_+3]=0,w[_+4]=M.elements[3],w[_+5]=M.elements[4],w[_+6]=M.elements[5],w[_+7]=0,w[_+8]=M.elements[6],w[_+9]=M.elements[7],w[_+10]=M.elements[8],w[_+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-_),_):M.toArray(w,_)}function p(M,w,_,T){let v=M.value,d=w+"_"+_;if(Array.isArray(v)){T[d]===void 0&&(T[d]=[]);let b=T[d],D=!1;for(let R=0;R<v.length;R++)u(v[R],b,R)===!0&&(D=!0);return D}return u(v,T,d)}function u(M,w,_){if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:ArrayBuffer.isView(M)?w[_]=M.slice():w[_]=M.clone(),!0;{let T=w[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let w=M.uniforms,_=0,T=16;for(let d=0,b=w.length;d<b;d++){let D=Array.isArray(w[d])?w[d]:[w[d]];for(let R=0,N=D.length;R<N;R++){let G=D[R],A=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(w[d])||Array.isArray(G.value),z=_;for(let F=0,k=A.length;F<k;F++){let U=A[F],X=y(U,P),L=_%T,J=L%X.boundary,nt=L+J;_+=J,nt!==0&&T-nt<X.storage&&(_+=T-nt),F===0&&(z=_),_+=X.storage}let q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((_-z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=z}}let v=_%T;return v>0&&(_+=T-v),M.__size=_,M.__cache={},this}function y(M,w){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):le("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function mw(){return Ms===null&&(Ms=new al(pw,16,16,br,Rn),Ms.name="DFG_LUT",Ms.minFilter=li,Ms.magFilter=li,Ms.wrapS=ds,Ms.wrapT=ds,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Xu=class{constructor(t={}){let{canvas:e=Eg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=yi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=u,m=new Set([cu,lu,au]),x=new Set([yi,ns,ta,Jr,su,ru]),M=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,d=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,A=null,P=null,z=null;this._outputColorSpace=Sn;let q=0,F=0,k=null,U=-1,X=null,L=new Ze,J=new Ze,nt=null,Z=new wt(0),ft=0,at=e.width,At=e.height,mt=1,Mt=null,te=null,Wt=new Ze(0,0,at,At),ie=new Ze(0,0,at,At),ge=!1,ht=new ur,Tt=new Dh,It=!1,Ht=!1,K=new Fe,ct=new $,it=new Ze,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function bt(){return k===null?mt:1}let H=i;function Kt(I,j){return e.getContext(I,j)}let Ut,Gt,vt,ae,qt,Jt,B,C,et,St,yt,Pt,Lt,dt,xt,Dt,Zt,E,O,W,Y,tt,rt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),H===null){let j="webgl2";if(H=Kt(j,I),H===null)throw Kt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(I){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ce("WebGLRenderer: "+I.message),I}function Et(){Ut=new TS(H),Ut.init(),Y=new lw(H,Ut),Gt=new mS(H,Ut,t,Y),vt=new ow(H,Ut),Gt.reversedDepthBuffer&&p&&vt.buffers.depth.setReversed(!0),A=H.createFramebuffer(),P=H.createFramebuffer(),z=H.createFramebuffer(),ae=new CS(H),qt=new $E,Jt=new aw(H,Ut,vt,qt,Gt,Y,ae),B=new wS(R),C=new R1(H),tt=new dS(H,C),et=new AS(H,C,ae,tt),St=new PS(H,et,C,tt,ae),E=new IS(H,Gt,Jt),xt=new gS(qt),yt=new XE(R,B,Ut,Gt,tt,xt),Pt=new fw(R,qt),Lt=new YE,dt=new tw(Ut),Zt=new fS(R,B,vt,St,g,l),Dt=new rw(R,St,Gt),rt=new dw(H,ae,Gt,vt),O=new pS(H,Ut,ae),W=new RS(H,Ut,ae),ae.programs=yt.programs,R.capabilities=Gt,R.extensions=Ut,R.properties=qt,R.renderLists=Lt,R.shadowMap=Dt,R.state=vt,R.info=ae}y!==yi&&(D=new DS(y,e.width,e.height,a,s,r));let ut=new Sp(R,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=Ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(I){I===void 0||I===mt||(mt=I,this.setSize(at,At,!1))},this.getSize=function(I){return I.set(at,At)},this.setSize=function(I,j,lt=!0){if(ut.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}at=I,At=j,e.width=Math.floor(I*mt),e.height=Math.floor(j*mt),lt===!0&&(e.style.width=I+"px",e.style.height=j+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(at*mt,At*mt).floor()},this.setDrawingBufferSize=function(I,j,lt){at=I,At=j,mt=lt,e.width=Math.floor(I*lt),e.height=Math.floor(j*lt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(y===yi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(Wt)},this.setViewport=function(I,j,lt,st){I.isVector4?Wt.set(I.x,I.y,I.z,I.w):Wt.set(I,j,lt,st),vt.viewport(L.copy(Wt).multiplyScalar(bt()).round())},this.getScissor=function(I){return I.copy(ie)},this.setScissor=function(I,j,lt,st){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,j,lt,st),vt.scissor(J.copy(ie).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){vt.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Mt=I},this.setTransparentSort=function(I){te=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,lt=!0){let st=0;if(I){let ot=!1;if(k!==null){let Ot=k.texture.format;ot=m.has(Ot)}if(ot){let Ot=k.texture.type,jt=x.has(Ot),Bt=Zt.getClearColor(),Xt=Zt.getClearAlpha(),oe=Bt.r,pe=Bt.g,Ce=Bt.b;jt?(M[0]=oe,M[1]=pe,M[2]=Ce,M[3]=Xt,H.clearBufferuiv(H.COLOR,0,M)):(w[0]=oe,w[1]=pe,w[2]=Ce,w[3]=Xt,H.clearBufferiv(H.COLOR,0,w))}else st|=H.COLOR_BUFFER_BIT}j&&(st|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),G=I},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),D!==null&&D.dispose(),Zt.dispose(),Lt.dispose(),dt.dispose(),Jt.dispose(),qt.dispose(),B.dispose(),St.dispose(),et.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",me),ut.removeEventListener("sessionend",tn),ze.stop()};function zt(I){I.preventDefault(),il("WebGLRenderer: Context Lost."),N=!0}function kt(){il("WebGLRenderer: Context Restored."),N=!1;let I=ae.autoReset,j=Dt.enabled,lt=Dt.autoUpdate,st=Dt.needsUpdate,ot=Dt.type;Et(),ae.autoReset=I,Dt.enabled=j,Dt.autoUpdate=lt,Dt.needsUpdate=st,Dt.type=ot}function Nt(I){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function de(I){let j=I.target;j.removeEventListener("dispose",de),Qe(j)}function Qe(I){Mn(I),qt.remove(I)}function Mn(I){let j=qt.get(I).programs;j!==void 0&&(j.forEach(function(lt){yt.releaseProgram(lt)}),(I.isShaderMaterial||I.isNodeMaterial)&&yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,lt,st,ot,Ot){j===null&&(j=_t);let jt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Bt=Zy(I,j,lt,st,ot);vt.setMaterial(st,jt);let Xt=lt.index,oe=1;if(st.wireframe===!0){if(Xt=et.getWireframeAttribute(lt),Xt===void 0)return;oe=2}let pe=lt.drawRange,Ce=lt.attributes.position,ee=pe.start*oe,we=(pe.start+pe.count)*oe;Ot!==null&&(ee=Math.max(ee,Ot.start*oe),we=Math.min(we,(Ot.start+Ot.count)*oe)),Xt!==null?(ee=Math.max(ee,0),we=Math.min(we,Xt.count)):Ce!=null&&(ee=Math.max(ee,0),we=Math.min(we,Ce.count));let mn=we-ee;if(mn<0||mn===1/0)return;tt.setup(ot,st,Bt,lt,Xt);let en,Ye=O;if(Xt!==null&&(en=C.get(Xt),Ye=W,Ye.setIndex(en)),ot.isMesh)st.wireframe===!0?(vt.setLineWidth(st.wireframeLinewidth*bt()),Ye.setMode(H.LINES)):Ye.setMode(H.TRIANGLES);else if(ot.isLine){let Zn=st.linewidth;Zn===void 0&&(Zn=1),vt.setLineWidth(Zn*bt()),ot.isLineSegments?Ye.setMode(H.LINES):ot.isLineLoop?Ye.setMode(H.LINE_LOOP):Ye.setMode(H.LINE_STRIP)}else ot.isPoints?Ye.setMode(H.POINTS):ot.isSprite&&Ye.setMode(H.TRIANGLES);if(ot.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Zn=ot._multiDrawStarts,Qt=ot._multiDrawCounts,ri=ot._multiDrawCount,ke=Xt?C.get(Xt).bytesPerElement:1,Lr=qt.get(st).currentProgram.getUniforms();for(let Jn=0;Jn<ri;Jn++)Lr.setValue(H,"_gl_DrawID",Jn),Ye.render(Zn[Jn]/ke,Qt[Jn])}else if(ot.isInstancedMesh)Ye.renderInstances(ee,mn,ot.count);else if(lt.isInstancedBufferGeometry){let Zn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qt=Math.min(lt.instanceCount,Zn);Ye.renderInstances(ee,mn,Qt)}else Ye.render(ee,mn)};function sr(I,j,lt,st){G!==null&&I.isNodeMaterial&&G.setObject(st,I),It===!0&&xt.setState(I,lt,!1),I.transparent===!0&&I.side===Ne&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,Rs(I,j,st),I.side=yr,I.needsUpdate=!0,Rs(I,j,st),I.side=Ne):Rs(I,j,st)}this.compile=function(I,j,lt=null){lt===null&&(lt=I),G!==null&&G.renderStart(I,j,lt),v=dt.get(lt),v.init(j),b.push(v),lt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),I!==lt&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),v.setupLights(),G!==null&&G.updateLights(v.state.lightsArray),Ht=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Ht),It===!0&&xt.setGlobalState(this.clippingPlanes,j),G!==null&&Dt.render(v.state.shadowsArray,lt,j);let st=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let jt=0;jt<Ot.length;jt++){let Bt=Ot[jt];sr(Bt,lt,j,ot),st.add(Bt)}else sr(Ot,lt,j,ot),st.add(Ot)}),v=b.pop(),G!==null&&G.renderEnd(),st},this.compileAsync=function(I,j,lt=null){let st=this.compile(I,j,lt);return new Promise(ot=>{function Ot(){if(st.forEach(function(jt){let Xt=qt.get(jt).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete(jt)}),st.size===0){ot(I);return}setTimeout(Ot,10)}Ut.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Bi=null;function _e(I){Bi&&Bi(I)}function me(){ze.stop()}function tn(){ze.start()}let ze=new ix;ze.setAnimationLoop(_e),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(I){Bi=I,ut.setAnimationLoop(I),I===null?ze.stop():ze.start()},ut.addEventListener("sessionstart",me),ut.addEventListener("sessionend",tn),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(I,j);let lt=ut.enabled===!0&&ut.isPresenting===!0,st=D!==null&&(k===null||lt)&&D.begin(R,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,j,k),v=dt.get(I,b.length),v.init(j),v.state.textureUnits=Jt.getTextureUnits(),b.push(v),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Tt.setFromArrayCamera(j):ht.setFromProjectionMatrix(K,ki,j.reversedDepth),Ht=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Ht),T=Lt.get(I,d.length),T.init(),d.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&dn(jt,j,-1/0,R.sortObjects)}dn(I,j,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(Mt,te),Rt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Rt&&Zt.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),It===!0&&xt.beginShadows();let ot=v.state.shadowsArray;if(Dt.render(ot,I,j),It===!0&&xt.endShadows(),(st&&D.hasRenderPass())===!1){let jt=T.opaque,Bt=T.transmissive;if(v.setupLights(),j.isArrayCamera){let Xt=j.cameras;if(Bt.length>0)for(let oe=0,pe=Xt.length;oe<pe;oe++){let Ce=Xt[oe];En(jt,Bt,I,Ce)}Rt&&Zt.render(I);for(let oe=0,pe=Xt.length;oe<pe;oe++){let Ce=Xt[oe];pn(T,I,Ce,Ce.viewport)}}else Bt.length>0&&En(jt,Bt,I,j),Rt&&Zt.render(I),pn(T,I,j)}k!==null&&F===0&&(Jt.updateMultisampleRenderTarget(k),Jt.updateRenderTargetMipmap(k)),st&&D.end(R),I.isScene===!0&&I.onAfterRender(R,I,j),tt.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(v=b[b.length-1],Jt.setTextureUnits(v.state.textureUnits),It===!0&&xt.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,G!==null&&G.renderEnd()};function dn(I,j,lt,st){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let jt=j.isArrayCamera?Tt:ht;if(!I.frustumCulled||I.intersectsFrustum(jt)){st&&it.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Bt=St.update(I),Xt=I.material;Xt.visible&&T.push(I,Bt,Xt,lt,it.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let jt=j.isArrayCamera?Tt:ht;if(!I.frustumCulled||I.intersectsFrustum(jt)){let Bt=St.update(I),Xt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),it.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),it.copy(Bt.boundingSphere.center)),it.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Xt)){let oe=Bt.groups;for(let pe=0,Ce=oe.length;pe<Ce;pe++){let ee=oe[pe],we=Xt[ee.materialIndex];we&&we.visible&&T.push(I,Bt,we,lt,it.z,ee,j)}}else Xt.visible&&T.push(I,Bt,Xt,lt,it.z,null,j)}}}let Ot=I.children;for(let jt=0,Bt=Ot.length;jt<Bt;jt++)dn(Ot[jt],j,lt,st)}function pn(I,j,lt,st){let{opaque:ot,transmissive:Ot,transparent:jt}=I;v.setupLightsView(lt),It===!0&&xt.setGlobalState(R.clippingPlanes,lt),st&&vt.viewport(L.copy(st)),ot.length>0&&Ei(ot,j,lt),Ot.length>0&&Ei(Ot,j,lt),jt.length>0&&Ei(jt,j,lt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function En(I,j,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[st.id]===void 0){let ee=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[st.id]=new _n(1,1,{generateMipmaps:!0,type:ee?Rn:yi,minFilter:Zr,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Ot=v.state.transmissionRenderTarget[st.id],jt=st.viewport||L;Ot.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Bt=R.getRenderTarget(),Xt=R.getActiveCubeFace(),oe=R.getActiveMipmapLevel();R.setRenderTarget(Ot),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Rt&&Zt.render(lt);let pe=R.toneMapping;R.toneMapping=ys;let Ce=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),It===!0&&xt.setGlobalState(R.clippingPlanes,st),Ei(I,lt,st),Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let we=0,mn=j.length;we<mn;we++){let en=j[we],{object:Ye,geometry:Zn,material:Qt,group:ri}=en;if(Qt.side===Ne&&Ye.layers.test(st.layers)){let ke=Qt.side;Qt.side=An,Qt.needsUpdate=!0,Nn(Ye,lt,st,Zn,Qt,ri),Qt.side=ke,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot))}R.setRenderTarget(Bt,Xt,oe),R.setClearColor(Z,ft),Ce!==void 0&&(st.viewport=Ce),R.toneMapping=pe}function Ei(I,j,lt){let st=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Ot=I.length;ot<Ot;ot++){let jt=I[ot],{object:Bt,geometry:Xt,group:oe}=jt,pe=jt.material;pe.allowOverride===!0&&st!==null&&(pe=st),Bt.layers.test(lt.layers)&&Nn(Bt,j,lt,Xt,pe,oe)}}function Nn(I,j,lt,st,ot,Ot){G!==null&&ot.isNodeMaterial&&G.setObject(I,ot),I.onBeforeRender(R,j,lt,st,ot,Ot),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(R,j,lt,st,I,Ot),ot.transparent===!0&&ot.side===Ne&&ot.forceSinglePass===!1?(ot.side=An,ot.needsUpdate=!0,R.renderBufferDirect(lt,j,st,ot,I,Ot),ot.side=yr,ot.needsUpdate=!0,R.renderBufferDirect(lt,j,st,ot,I,Ot),ot.side=Ne):R.renderBufferDirect(lt,j,st,ot,I,Ot),I.onAfterRender(R,j,lt,st,ot,Ot)}function cs(I){let j=0;for(let lt of I)lt.texture!==null&&j++;return j}function Rs(I,j,lt){j.isScene!==!0&&(j=_t);let st=qt.get(I),ot=v.state.lights,Ot=v.state.shadowsArray,jt=ot.state.version,Bt=yt.getParameters(I,ot.state,Ot,j,lt,v.state.lightProbeGridArray),Xt=yt.getProgramCacheKey(Bt),oe=st.programs;st.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let pe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;st.envMap=B.get(I.envMap||st.environment,pe),st.envMapRotation=st.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",de),oe=new Map,st.programs=oe,st.programVariants=new Map);let Ce=oe.get(Xt);if(Ce!==void 0){if(st.currentProgram===Ce&&st.lightsStateVersion===jt)return Qm(I,Bt),Ce}else Bt.uniforms=yt.getUniforms(I),G!==null&&I.isNodeMaterial&&G.build(I,lt,Bt),I.onBeforeCompile(Bt,R),Ce=yt.acquireProgram(Bt,Xt),oe.set(Xt,Ce),st.uniforms=Bt.uniforms;let ee=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ee.clippingPlanes=xt.uniform),Qm(I,Bt),st.needsLights=Ky(I),st.lightsStateVersion=jt,st.needsLights&&(ee.ambientLightColor.value=ot.state.ambient,ee.sunLights.value=ot.state.sun,ee.sunLightShadows.value=ot.state.sunShadow,ee.directionalLights.value=ot.state.directional,ee.directionalLightShadows.value=ot.state.directionalShadow,ee.spotLights.value=ot.state.spot,ee.spotLightShadows.value=ot.state.spotShadow,ee.rectAreaLights.value=ot.state.rectArea,ee.ltc_1.value=ot.state.rectAreaLTC1,ee.ltc_2.value=ot.state.rectAreaLTC2,ee.pointLights.value=ot.state.point,ee.pointLightShadows.value=ot.state.pointShadow,ee.hemisphereLights.value=ot.state.hemi,ee.sunShadowMatrix.value=ot.state.sunShadowMatrix,ee.sunShadowCascade.value=ot.state.sunShadowCascade,ee.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ee.spotLightMatrix.value=ot.state.spotLightMatrix,ee.spotLightMap.value=ot.state.spotLightMap,ee.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=cs(v.state.lightProbeGridArray),st.currentProgram=Ce,st.uniformsList=null,Ce}function ed(I,j,lt,st,ot){let Ot=qt.get(I),jt=Ot.currentProgram.id+","+st+","+ot,Bt=Ot.programVariants.get(jt);return Bt===void 0?(Bt=Rs(I,j,lt),Ot.programVariants.set(jt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=ot),Bt}function jm(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=ia.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Qm(I,j){let lt=qt.get(I);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function Zy(I,j,lt,st,ot){j.isScene!==!0&&(j=_t),Jt.resetTextureUnits();let Ot=j.fog,jt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?j.environment:null,Bt=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Te.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,oe=B.get(st.envMap||jt,Xt),pe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ce=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ee=!!lt.morphAttributes.position,we=!!lt.morphAttributes.normal,mn=!!lt.morphAttributes.color,en=ys;st.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(en=R.toneMapping);let Ye=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Zn=Ye!==void 0?Ye.length:0,Qt=qt.get(st),ri=v.state.lights;if(It===!0&&(Ht===!0||I!==X)){let nn=I===X&&st.id===U;xt.setState(st,I,nn)}let ke=!1,Lr=!1;st.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==ri.state.version||ot.isBatchedMesh&&Qt.batching===!1||!ot.isBatchedMesh&&Qt.batching===!0||ot.isBatchedMesh&&Qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Qt.instancing===!1||!ot.isInstancedMesh&&Qt.instancing===!0||ot.isSkinnedMesh&&Qt.skinning===!1||!ot.isSkinnedMesh&&Qt.skinning===!0||ot.isInstancedMesh&&Qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Qt.instancingMorph===!1&&ot.morphTexture!==null||Qt.envMap!==oe||st.fog===!0&&Qt.fog!==Ot||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==xt.numPlanes||Qt.numIntersection!==xt.numIntersection)||Qt.vertexAlphas!==pe||Qt.vertexTangents!==Ce||Qt.morphTargets!==ee||Qt.morphNormals!==we||Qt.morphColors!==mn||Qt.morphTargetsCount!==Zn||Qt.numLightProbeGrids!==cs(v.state.lightProbeGridArray)?ke=!0:(Qt.outputColorSpace!==Bt||Qt.toneMapping!==en)&&(Lr=!0):(ke=!0,Qt.__version=st.version);let Jn=Qt.currentProgram;(ke===!0||Lr===!0)&&(Jn=Lr===!0?ed(st,j,ot,Bt,en):Rs(st,j,ot),G&&st.isNodeMaterial&&G.onUpdateProgram(st,Jn,Qt));let Oc=!1,rr=!1,Dr=!1,Ue=Jn.getUniforms(),Un=Qt.uniforms;if(vt.useProgram(Jn.program)&&(Oc=!0,rr=!0,Dr=!0),st.id!==U&&(U=st.id,rr=!0),Oc||X!==I){vt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ue.setValue(H,"projectionMatrix",I.projectionMatrix),Ue.setValue(H,"viewMatrix",I.matrixWorldInverse);let wn=Ue.map.cameraPosition;wn!==void 0&&wn.setValue(H,ct.setFromMatrixPosition(I.matrixWorld)),Gt.logarithmicDepthBuffer&&Ue.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ue.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,rr=!0,Dr=!0)}if(Qt.needsLights&&(ri.state.sunShadowMap.length>0&&Ue.setValue(H,"sunShadowMap",ri.state.sunShadowMap,Jt),ri.state.directionalShadowMap.length>0&&Ue.setValue(H,"directionalShadowMap",ri.state.directionalShadowMap,Jt),ri.state.spotShadowMap.length>0&&Ue.setValue(H,"spotShadowMap",ri.state.spotShadowMap,Jt),ri.state.pointShadowMap.length>0&&Ue.setValue(H,"pointShadowMap",ri.state.pointShadowMap,Jt)),ot.isSkinnedMesh){Ue.setOptional(H,ot,"bindMatrix"),Ue.setOptional(H,ot,"bindMatrixInverse");let nn=ot.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ue.setValue(H,"boneTexture",nn.boneTexture,Jt))}ot.isBatchedMesh&&(Ue.setOptional(H,ot,"batchingTexture"),Ue.setValue(H,"batchingTexture",ot._matricesTexture,Jt),Ue.setOptional(H,ot,"batchingIdTexture"),Ue.setValue(H,"batchingIdTexture",ot._indirectTexture,Jt),Ue.setOptional(H,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ue.setValue(H,"batchingColorTexture",ot._colorsTexture,Jt));let Yi=lt.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&E.update(ot,lt,Jn),(rr||Qt.receiveShadow!==ot.receiveShadow)&&(Qt.receiveShadow=ot.receiveShadow,Ue.setValue(H,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&j.environment!==null&&(Un.envMapIntensity.value=j.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=mw()),rr){if(Ue.setValue(H,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&Jy(Un,Dr),Ot&&st.fog===!0&&Pt.refreshFogUniforms(Un,Ot),Pt.refreshMaterialUniforms(Un,st,mt,At,v.state.transmissionRenderTarget[I.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let nn=_,wn=0;for(let hs of v.state.lightProbeGridArray)hs.texture!==null&&(nn.textures[wn]=hs.texture,nn.min[wn]=hs.boundingBox.min,nn.max[wn]=hs.boundingBox.max,nn.resolution[wn]=hs.resolution,nn.intensity[wn]=hs.intensity,wn++);for(let hs in nn)nn[hs].length=wn;Un.probesSH.value=nn.textures,Un.probesMin.value=nn.min,Un.probesMax.value=nn.max,Un.probesResolution.value=nn.resolution,Un.probesIntensity.value=nn.intensity}ia.upload(H,jm(Qt),Un,Jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(ia.upload(H,jm(Qt),Un,Jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ue.setValue(H,"center",ot.center),Ue.setValue(H,"modelViewMatrix",ot.modelViewMatrix),Ue.setValue(H,"normalMatrix",ot.normalMatrix),Ue.setValue(H,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let nn=st.uniformsGroups;for(let wn=0,hs=nn.length;wn<hs;wn++){let e0=nn[wn];rt.update(e0,Jn),rt.bind(e0,Jn)}}return Jn}function Jy(I,j){I.ambientLightColor.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Ky(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,j,lt){let st=qt.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),qt.get(I.texture).__webglTexture=j,qt.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let lt=qt.get(I);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,lt=0){k=I,q=j,F=lt;let st=null,ot=!1,Ot=!1;if(I){let Bt=qt.get(I);if(Bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,Bt.__webglFramebuffer),L.copy(I.viewport),J.copy(I.scissor),nt=I.scissorTest,vt.viewport(L),vt.scissor(J),vt.setScissorTest(nt),U=-1;return}else if(Bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(I);else if(Bt.__hasExternalTextures)Jt.rebindTextures(I,qt.get(I.texture).__webglTexture,qt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let pe=I.depthTexture;if(Bt.__boundDepthTexture!==pe){if(pe!==null&&qt.has(pe)&&(I.width!==pe.image.width||I.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(I)}}let Xt=I.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let oe=qt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[j])?st=oe[j][lt]:st=oe[j],ot=!0):I.samples>0&&Jt.useMultisampledRTT(I)===!1?st=qt.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?st=oe[lt]:st=oe,L.copy(I.viewport),J.copy(I.scissor),nt=I.scissorTest}else L.copy(Wt).multiplyScalar(mt).round(),J.copy(ie).multiplyScalar(mt).round(),nt=ge;if(lt!==0&&(st=A),vt.bindFramebuffer(H.FRAMEBUFFER,st)&&vt.drawBuffers(I,st),vt.viewport(L),vt.scissor(J),vt.setScissorTest(nt),ot){let Bt=qt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,Bt.__webglTexture,lt)}else if(Ot){let Bt=j;for(let Xt=0;Xt<I.textures.length;Xt++){let oe=qt.get(I.textures[Xt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Xt,oe.__webglTexture,lt,Bt)}}else if(I!==null&&lt!==0){let Bt=qt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Bt.__webglTexture,lt)}U=-1};function t0(I){let j=qt.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=Gt.textureFormatReadable(I.format),j.__typeReadable=Gt.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,lt,st,ot,Ot,jt,Bt=0){if(!(I&&I.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let oe=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Xt);try{let pe=I.textures[Bt],Ce=pe.format,ee=pe.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Bt);let we=t0(pe);if(we.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-st&&lt>=0&&lt<=I.height-ot&&H.readPixels(j,lt,st,ot,Y.convert(Ce),Y.convert(ee),Ot)}finally{vt.bindFramebuffer(H.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,j,lt,st,ot,Ot,jt,Bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(j>=0&&j<=I.width-st&&lt>=0&&lt<=I.height-ot){let oe=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Xt);let pe=I.textures[Bt],Ce=pe.format,ee=pe.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Bt);let we=t0(pe);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,mn),H.bufferData(H.PIXEL_PACK_BUFFER,Ot.byteLength,H.STREAM_READ),H.readPixels(j,lt,st,ot,Y.convert(Ce),Y.convert(ee),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(H.READ_FRAMEBUFFER,oe);let en=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Tg(H,en,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,mn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ot),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(mn),H.deleteSync(en),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,lt=0){let st=Math.pow(2,-lt),ot=Math.floor(I.image.width*st),Ot=Math.floor(I.image.height*st),jt=j!==null?j.x:0,Bt=j!==null?j.y:0;Jt.setTexture2D(I,0),vt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,jt,Bt,ot,Ot),vt.unbindTexture()},this.copyTextureToTexture=function(I,j,lt=null,st=null,ot=0,Ot=0){let jt,Bt,Xt,oe,pe,Ce,ee,we,mn,en=I.isCompressedTexture?I.mipmaps[Ot]:I.image;if(lt!==null)jt=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Xt=lt.isBox3?lt.max.z-lt.min.z:1,oe=lt.min.x,pe=lt.min.y,Ce=lt.isBox3?lt.min.z:0;else{let Ue=Math.pow(2,-ot);jt=Math.floor(I.width*Ue),Bt=Math.floor(I.height*Ue),I.isDataArrayTexture?Xt=en.depth:I.isData3DTexture?Xt=Math.floor(en.depth*Ue):Xt=1,oe=0,pe=0,Ce=0}st!==null?(ee=st.x,we=st.y,mn=st.z):(ee=0,we=0,mn=0);let Ye=Y.convert(j.format),Zn=Y.convert(j.type),Qt;j.isData3DTexture?(Jt.setTexture3D(j,0),Qt=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Jt.setTexture2DArray(j,0),Qt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(j,0),Qt=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);let ri=vt.getParameter(H.UNPACK_ROW_LENGTH),ke=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),Lr=vt.getParameter(H.UNPACK_SKIP_PIXELS),Jn=vt.getParameter(H.UNPACK_SKIP_ROWS),Oc=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,en.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,en.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,oe),vt.pixelStorei(H.UNPACK_SKIP_ROWS,pe),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ce);let rr=I.isDataArrayTexture||I.isData3DTexture,Dr=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Ue=qt.get(I),Un=qt.get(j),Yi=qt.get(Ue.__renderTarget),nn=qt.get(Un.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Yi.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let wn=0;wn<Xt;wn++)rr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(I).__webglTexture,ot,Ce+wn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,Ot,mn+wn)),H.blitFramebuffer(oe,pe,oe+jt,pe+Bt,ee,we,ee+jt,we+Bt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||qt.has(I)){let Ue=qt.get(I),Un=qt.get(j);vt.bindFramebuffer(H.READ_FRAMEBUFFER,P),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let Yi=0;Yi<Xt;Yi++)rr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.__webglTexture,ot,Ce+Yi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ue.__webglTexture,ot),Dr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Un.__webglTexture,Ot,mn+Yi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Un.__webglTexture,Ot),ot!==0?H.blitFramebuffer(oe,pe,oe+jt,pe+Bt,ee,we,ee+jt,we+Bt,H.COLOR_BUFFER_BIT,H.NEAREST):Dr?H.copyTexSubImage3D(Qt,Ot,ee,we,mn+Yi,oe,pe,jt,Bt):H.copyTexSubImage2D(Qt,Ot,ee,we,oe,pe,jt,Bt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Dr?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Qt,Ot,ee,we,mn,jt,Bt,Xt,Ye,Zn,en.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Qt,Ot,ee,we,mn,en.width,en.height,Xt,Ye,en.data):H.texSubImage3D(Qt,Ot,ee,we,mn,jt,Bt,Xt,Ye,Zn,en):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ot,ee,we,jt,Bt,Ye,Zn,en.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ot,ee,we,en.width,en.height,Ye,en.data):H.texSubImage2D(H.TEXTURE_2D,Ot,ee,we,jt,Bt,Ye,Zn,en);vt.pixelStorei(H.UNPACK_ROW_LENGTH,ri),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Lr),vt.pixelStorei(H.UNPACK_SKIP_ROWS,Jn),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,Oc),Ot===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&H.generateMipmap(Qt),vt.unbindTexture()},this.initRenderTarget=function(I){qt.get(I).__webglFramebuffer===void 0&&Jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Jt.setTextureCube(I,0):I.isData3DTexture?Jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Jt.setTexture2DArray(I,0):Jt.setTexture2D(I,0),vt.unbindTexture()},this.resetState=function(){q=0,F=0,k=null,vt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Xi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var V=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Re=(n,t,e)=>n+(t-n)*e,Pe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),pt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Ep=new Map;function Yu(n,t){let e=n+JSON.stringify(t||{});return Ep.has(e)||Ep.set(e,new Qn({color:n,flatShading:!0,...t})),Ep.get(e)}function ni(n,t,e,i,s=0,r=0,o=0,a){let l=new ne(new yn(n,t,e),Yu(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function px(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var mx=n=>{let t=new es(n);return t.colorSpace=Sn,new Ae({map:t})},gx="#10141c",xx="#ffffff";function aa(n,t,e,i=gx,s=xx){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),px(r.getContext("2d"),0,0,r.height,n,i,s),new ne(new xi(t,e),mx(r))}function _x(){let n=new Map,t=[];return{sign(e,i,s,r=gx,o=xx){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ne(new xi(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())px(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=mx(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function gn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var wp=null;function Vs(){if(wp)return wp;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),wp=new es(n)}function Sr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=yx(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let g=yx(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function yx(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?hi:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let y=h.getComponent(p,g);a.setComponent(p+f,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var gw=new Float64Array(1),JR=new Int32Array(gw.buffer);var Je={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Mx={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},xw={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},Tp=n=>n==="lesson"?xw:Mx[n],ui=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],_w={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},yw={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function jr(n){let t=yw[n]||"rain",e=Je[n],i=_w[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function Yl(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=ui[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=gn(Bn(n))(),o=Object.keys(Je).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=gn(Bn(n+"name")),[c,h]=Je[a].names,f=y=>y[Math.floor(l()*y.length)],p=`${f(c)} ${f(h)}`,u=Object.keys(Mx),g=i?"classic":u[Math.floor(l()*u.length)];return{name:p,place:a,layout:g,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function he(n){return Sr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new Xe(h,3)),a}))}var re=(n,t,e,i=7)=>new Xn(n,t,e,i),He=(n,t,e=8)=>new mr(n,t,e),Ft=(n,t,e)=>new yn(n,t,e),Mi=(n,t=0)=>new Wi(n,t),Ws=(n,t)=>{let e=new $n(n,10,5);return e.scale(1,t/n*2,1),e},vx=(n,t,e,i)=>{let s=new mr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},vw=(n,t,e)=>{let i=new gi([new gt(-n/2,0),new gt(n/2,0),new gt(0,t)]),s=new Os(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},Mw=()=>{let n=new gi([new gt(-2.1,0),new gt(.2,0),new gt(.2,5.6)]),t=new Os(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ss=new Ae({vertexColors:!0}),$i=n=>{let t=he(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Zu={woods:()=>[he([[re(.3,.45,2),7030572,0,1],[He(2.7,3.6),2256956,0,3.3],[He(2.1,3.2),2918471,0,4.9],[He(1.4,2.6),4629589,0,6.4]]),he([[re(.28,.4,2.6),7030572,0,1.3],[new Wi(2.1,0),6989882,0,3.9],[new Wi(1.5,0),9223234,1.1,4.8],[new Wi(1.3,0),5216828,-1.2,3.4]]),he([[new Fn(1.5),9147012,0,.6]])],desert:()=>[he([[re(.55,.65,5,8),4160850,0,2.5],[new $n(.55,8,4),4160850,0,5],[re(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[re(.36,.36,1.8),4951388,1.6,3.2],[new $n(.36,7,4),4951388,1.6,4.1],[re(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[re(.33,.33,1.3),4951388,-1.35,3.8]]),he([[re(1.9,2.4,3.2,7),11558975,0,1.6],[re(1.4,1.75,2.2,7),12875082,.2,4.2],[re(1.1,1.3,.7,7),9324084,.2,5.6]]),he([[new Fn(1.6),11888703,0,.5],[new Fn(.8),13206614,1.7,.2]])],highlands:()=>[he([[re(.25,.35,1.4),5917252,0,.7],[He(2.2,4.2,7),3036240,0,3],[He(1.6,3.2,7),3893344,0,4.9],[He(.95,2,7),15922943,0,6.2]]),he([[He(2.6,4.6,5),7831708,0,2.3],[He(1.15,2,5),16054271,0,3.75]]),he([[new Fn(1.7),9410476,0,.6],[new Fn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([re(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([vx(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[he([...n,...t,[Mi(.26),7031340,e(6)-.3,7.45,.2],[Mi(.26),7031340,e(6)+.15,7.4,-.25]]),he([[Mi(1.3,1),5085768,0,.7],[Mi(1,1),7189070,1.1,.5],[Mi(.3),16740241,.3,1.9,.5],[Mi(.26),16765788,1.3,1.4,.3],[Mi(.26),16740241,-.6,1.5,-.6]]),he([[new Fn(1.4),13218956,0,.4],[new Fn(.8),14469538,1.4,.1]])]},city:()=>[he([[Ft(1.8,.8,1.8),5857656,0,.4],[re(.16,.2,2.4,6),5522236,0,1.9],[Mi(1.35,1),4164188,0,3.8],[Mi(.9,1),5217644,.8,4.5]]),he([[re(.12,.16,6,6),3817560,0,3],[Ft(.5,3.2,1.5),1448492,0,5.2]]),he([[Ft(3.2,1.1,1.3),5660280,0,.5],[Ft(3.4,.2,1.5),8094882,0,1.1]]),$i([[Ft(.6,2.7,.12),16727972,0,5.2,.55],[Ft(.6,2.7,.12),3135743,0,5.2,-.55],[Ft(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[he([[re(.26,.42,2.8,6),5980216,0,1.4],[Mi(1.9,1),15967936,0,3.9],[Mi(1.4,1),16368597,1.4,4.3,.4],[Mi(1.35,1),15239854,-1.4,3.6,-.3],[Mi(1.1,1),16504803,.1,5.2,-.5]]),he([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[re(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[He(.55,1.5,4),9420894,t*1.2,i,e],[He(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),he([[Ft(1,.3,1),10133664,0,.15],[re(.2,.26,1.1,6),9080976,0,.8],[Ft(.8,.16,.8),10133664,0,1.4],[Ft(.14,.5,.14),9080976,.27,1.7,.27],[Ft(.14,.5,.14),9080976,-.27,1.7,.27],[Ft(.14,.5,.14),9080976,.27,1.7,-.27],[Ft(.14,.5,.14),9080976,-.27,1.7,-.27],[He(.85,.5,4),8225924,0,2.2]]),null,$i([[Ft(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[he([[re(.16,.4,4.6,6),2826790,0,2.3],[re(.07,.14,2,5),3484206,.75,3.5,0,-.9],[re(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[re(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),he([[re(.85,.95,4.6,6),4866896,0,2.3],[re(.75,.85,3.3,6),3946050,1.35,1.6,.4],[re(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[re(.65,.75,1.6,6),4537930,.4,.8,1.4]]),he([[new Fn(1.5),3813432,0,.5],[new Fn(.75),4865092,1.6,.2]]),null,$i([[Ws(2.5,.14),16734740,.3,.02],[Ws(1.5,.2),16752688,.5,.03]])],moon:()=>[he([[new Fn(1.7),9277854,0,.7],[new Fn(1.05),10725299,1.9,.35,.5],[new Fn(.7),7633030,-1.5,.25,.9]]),he([[He(.7,3.4,5),5925532,0,1.6],[He(.5,2.3,5),7044272,.8,1,.3,-.35],[He(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Fn(.9),7633030,0,.1,.6]]),he([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[He(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Ws(2.6,.1),5001310,0,.12]]),$i([[He(.3,1.45,5),8381439,0,2.62],[He(.2,.9,5),12033023,1.16,1.95,.3,-.35],[He(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[he([[re(.34,.75,6.4,7),6967094,0,3.2],[He(1,1.3,5),5915184,.4,.5,.3],[Ws(3.4,1),2323514,0,6.6],[Ws(2.6,.9),3117128,.7,7.6,.4],[Ws(1.7,.8),5615694,-.4,8.5,-.3],[re(.05,.05,3,4),5216828,2.2,5,.6],[re(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[re(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),he([[re(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[vx(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[He(.24,.9,5),16734794,0,2.7]]),he([[Ft(1.5,1.1,1.5),10132614,0,.5],[re(.55,.62,2.6,8),11184527,.1,2.2],[Ft(1.4,.4,1.4),9145976,.1,3.6],[Ft(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Ws(.95,.2),6266954,.1,3.82],[Ws(.8,.16),6266954,1.8,.72,.5]])]},Ju={woods:()=>({solid:he([[re(2.1,3.3,13,8),15327954,0,6.5],[re(2.5,2.5,.5,8),8016440,0,12.8],[He(2.6,3,8),10829871,0,14.6],[Ft(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ft(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ft(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:he([[re(3.4,5,10,8),11031866,0,5],[re(2.2,3,6,8),12875082,0,13],[new Fn(4.2),11558975,.4,19],[re(4.6,6,8,9),12083778,11,4,-3],[re(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:he([[Ft(9,4,7),8015412,0,2],[Ft(9.2,.5,7.2),6109734,0,4.1],[vw(10.4,3.6,8.6),15922943,0,4.3],[Ft(1.1,3.4,1.1),7171964,2.8,7,-1],[Ft(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:$i([[Ft(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ft(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:he([[re(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[re(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[re(2.3,2.3,.4,12),3095116,0,18.4],[He(1.7,1.7,12),13184820,0,21.4]]),glow:$i([[re(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:he([[new Tn(13,.35,6,40),8423592,0,17],[Ft(1,19,1),5857656,-4,8.6,1.6,-.42],[Ft(1,19,1),5857656,4,8.6,1.6,.42],[Ft(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ft(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:$i([[new Tn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ft(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:he([[Ft(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ft(t,2.4,t),n%2?15852752:15325376,0,e],[He(t*1.06,1.3,4),4020840,0,e+1.75],[Ft(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[re(.1,.16,3,5),14066748,0,18]]),glow:$i([0,1,2,3].map(n=>[Ft(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:he([[He(4.6,22,6),3090224,0,10.5],[He(3.4,14,6),3879484,5.6,6.6,1.5],[He(2.8,10,6),2761258,-4.6,4.6,2]]),glow:$i([[Ws(7.4,.3),16734740,.6,.1,.6],[Ft(.34,7,.3),16742946,.7,5,3.05,.12],[Ft(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:he([[new $n(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[re(6.3,6.6,1.2,14),9146790,0,.4],[new $n(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[re(3.8,4,1,12),9146790,9.4,.3,1.5],[re(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new $n(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[re(3,3.2,.9,12),9146790,-8.6,.3,2],[re(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[re(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ft(2.6,.16,.16),10133942,-3,11.5,-6.5],[re(.25,.35,5,6),10133942,12.6,2.5,-5],[re(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:$i([...[-2,-1,0,1,2].map(n=>[Ft(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ft(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ft(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Mi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:he([...[0,1,2,3,4].map(n=>[Ft(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ft(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ft(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ft(4.6,3.4,4.2),10132614,0,16.6],[Ft(5.4,.7,5),11907993,0,18.6],[Ft(1.6,2.4,.3),3095092,0,16.2,2.1],[re(.5,.7,1.6,7),9145976,-4.6,.9,12],[re(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:$i([[He(.5,1.3,6),16752688,-4.6,2.3,12],[He(.5,1.3,6),16752688,4.6,2.3,12],[Ft(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},bx=()=>he([[Ft(1.6,.7,4.6),16250094,0,.3],[Ft(1.7,.2,4.7),3108804,0,.62],[re(.07,.09,6.4,5),9071176,0,3.8,.3],[Mw(),16777215,0,1]]);function Sx(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=gn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new es(n);r.wrapS=r.wrapT=hr,r.colorSpace=Sn;let o=Object.assign(new Qn({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new yn(l,c+24,h),p=f.attributes.uv,u=f.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);f.translate(0,c/2-12,0);let g=y=>$i([[Ft(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ft(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ft(.3,.35,h+.5),y,l/2+.1,c-.6],[Ft(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ft(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(g)}})}var fe=8,on=2,la=$,Ap=200,zn=(n,t)=>n.bank*Ct(t,-fe-1,fe+1),Ex=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function bw(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=gn(7),s=o=>(o+fe)/(fe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new es(t);return r.wrapS=r.wrapT=hr,r.colorSpace=Sn,r}var Xs=bw(),Qr=new _i({color:14673132,metalness:.8,roughness:.38,side:Ne}),qn=new Qn({vertexColors:!0,flatShading:!0}),Rp=new Ae({color:new wt(16767392).multiplyScalar(2.4)});function Cp(n,t){let e=new Ie,i=y=>Object.assign(y,{userData:{own:!0}}),s=new $n(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(y=>new wt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let m=h.getY(y);m<110?o.lerpColors(c,l,Ct(m/110,0,1)):o.lerpColors(l,a,Ct((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Yt(r,3)),e.add(new ne(s,i(new Ae({vertexColors:!0,side:An,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new la(190,115,600),p=new Vi(i(new Ci({map:Vs(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:ti,depthWrite:!1})));p.position.copy(f),p.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(p);let u=new ne(new pr(30,32),i(new Ae({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let m=y/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,w=new Vi(i(new Ci({map:Vs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(m)*x,M,Math.cos(m)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let y=[];for(let M=0;M<260;M++){let w=t()*Math.PI*2,_=.25+t()*1.2,T=740;y.push(Math.sin(w)*Math.cos(_)*T,Math.sin(_)*T,Math.cos(w)*Math.cos(_)*T)}let m=new ye;m.setAttribute("position",new Yt(y,3));let x=new dr(m,i(new Us({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let m=y.getContext("2d"),x=gn(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let T=0;T<9;T++){m.fillStyle=T%3?"#4fa564":"#c2a765",m.beginPath();let v=x()*256,d=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,R=14+x()*32;m.lineTo(v+Math.cos(D)*R*1.3,d+Math.sin(D)*R)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let T=0;T<16;T++){m.lineWidth=3+x()*8;let v=x()*256,d=x()*256;m.beginPath(),m.moveTo(v,d),m.quadraticCurveTo(v+24,d-10,v+30+x()*44,d+4),m.stroke()}let M=m.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=M,m.fillRect(0,0,256,256);let w=new es(y);w.colorSpace=Sn;let _=new Vi(Object.assign(new Ci({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));_.position.set(-190,205,610),_.scale.setScalar(150),e.add(_)}if(n.peak){let{x:y,r:m,h:x,color:M,top:w,glow:_}=n.peak,T=.72,v=R=>new wt(R).lerp(c,_?.14:.32),d=(R,N,G,A,P,z=1)=>{let q=new ne(new Xn(N,R,A-G,18,1,!0),i(new Ae({color:_&&z>1?new wt(P).multiplyScalar(z):v(P),fog:!1})));q.position.set(y,(G+A)/2-45,590),e.add(q)},b=_?26:8,D=R=>m+(b-m)*(1-(1-R)**1.7);for(let R=0;R<6;R++)d(D(R/6),D((R+1)/6),x*R/6,x*(R+1)/6,!_&&(R+1)/6>T?w:M);if(_){d(b-1,b-5,x-1,x+3,w,2.4);let R=new Vi(i(new Ci({map:Vs(),color:w,fog:!1,transparent:!0,opacity:.55,blending:ti,depthWrite:!1})));R.position.set(y,x-30,560),R.scale.set(230,170,1),e.add(R)}}function g(y,m,x,M){let w=[],_=[],T=[],v=[],b=(A,P,z,q)=>{w.push(Math.sin(A)*z,P,Math.cos(A)*z),_.push(q.r,q.g,q.b)};for(let A=0;A<84;A++){let P=A/84*Math.PI*2,z=P+Math.PI*2/84*(.7+t()*.3),q=m*(.3+t()**2*.7)-25;b(P,-70,y,M),b(z,-70,y,M),b(z,q,y,x),b(P,-70,y,M),b(z,q,y,x),b(P,q,y,x);for(let F=0;F<9;F++){let k=P+(z-P)*(.12+t()*.76),U=-20+t()*(q+14);if(U>q-5)continue;T.push(Math.sin(k)*(y-3),U,Math.cos(k)*(y-3));let X=new wt(t()<.7?16765066:t()<.5?8378623:16748496);v.push(X.r,X.g,X.b)}}let D=new ye;D.setAttribute("position",new Yt(w,3)),D.setAttribute("color",new Yt(_,3));let R=new ne(D,i(new Ae({vertexColors:!0,fog:!1,side:Ne})));R.frustumCulled=!1,e.add(R);let N=new ye;N.setAttribute("position",new Yt(T,3)),N.setAttribute("color",new Yt(v,3));let G=new dr(N,i(new Us({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));G.frustumCulled=!1,e.add(G)}return n.hills.forEach((y,m)=>{let x=660-m*55,M=96,w=[],_=[],T=new wt(y).lerp(c,[.5,.28,.08][m]),v=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][m]):null,d=(n.tall||[150,100,55])[m],b=[];if(n.skyline)return g(x,d,T,T.clone().lerp(c,.3));for(let N=0;N<M;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*d*(.75+.25*Math.sin(N*.37+m*2)));for(let N=0;N<M;N++){let G=N/M*Math.PI*2,A=(N+1)/M*Math.PI*2,P=b[N],z=b[(N+1)%M],q=(L,J)=>[Math.sin(L)*x,J,Math.cos(L)*x],F=(L,J)=>L.forEach((nt,Z)=>{w.push(...nt),_.push(J[Z].r,J[Z].g,J[Z].b)}),k=T.clone().lerp(c,.35);F([q(G,-70),q(A,-70),q(A,z-25)],[k,k,T]),F([q(G,-70),q(A,z-25),q(G,P-25)],[k,T,T]);let U=b[(N+M-1)%M],X=A-G;if(v&&P>d*.62&&P>=U&&P>=z){let L=(J,nt)=>[Math.sin(J)*(x-2),nt,Math.cos(J)*(x-2)];F([L(G,P-25),L(G-X*.55,P+(U-P)*.55-25),L(G+X*.55,P+(z-P)*.55-25)],[v,v,v])}}let D=new ye;D.setAttribute("position",new Yt(w,3)),D.setAttribute("color",new Yt(_,3));let R=new ne(D,i(new Ae({vertexColors:!0,fog:!1,side:Ne})));R.frustumCulled=!1,e.add(R)}),e}function Sw(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([Rp,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let p=h.material.color,u=f.attributes.position.count,g=new Float32Array(u*3);for(let m=0;m<u;m++)g.set([p.r,p.g,p.b],m*3);f.setAttribute("color",new Xe(g,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let p=new ne(Sr(f),qn);p.castShadow=!0,h.add(p),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),p=f.id+"|"+h.material.id;c.has(p)||c.set(p,{into:f,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:p}of c.values())h.add(new ne(Sr(p),f)),p.forEach(u=>u.dispose())}function Ip(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Xs&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function wx(n,t){let e=[new la(0,0,-60),new la(0,0,0),new la(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var Tx=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},Ax=391;function Rx(n){let{base:t,layout:e,mirror:i}=Yl(n),s=gn(Bn(t));for(let r=0;r<Ax;r++)s();return Tx(wx(s,Tp(e)),i)}function Cx(n,t,e){Ip(n,e);let i=new Ie,s=new Ie;i.add(s),n.add(i);let r=new Map,o=(E,O=i)=>{let W=(O===s?"x":"w")+Math.floor(E/Ap);if(!r.has(W)){let Y=new Ie;Y.userData.z=(Math.floor(E/Ap)+.5)*Ap,O.add(Y),r.set(W,Y)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:f,storm:p,base:u}=Yl(t),g=p?jr(l):Je[l],y=Tp(c),m=gn(Bn(u)),x=gn(Bn(u+"scenery")),M=gn(Bn(u+"features"));for(let E=0;E<Ax;E++)m();let w=Cp(g,x);n.add(w),n.fog=new zr(g.fog,g.haze||.0023);let _=Tx(wx(m,y),f),T=new Yo(_,!1,"centripetal"),v=Math.floor(T.getLength()/on),d=[];for(let E=0;E<=v;E++){let O=E/v,W=T.getPointAt(O),Y=T.getTangentAt(O).setY(0).normalize();d.push({pos:W,t:Y,r:new la(Y.z,0,-Y.x),patch:!1,lift:0,curve:0,bank:0})}for(let E=3;E<v-3;E++)d[E].curve=Pe(Math.atan2(d[E-3].t.x,d[E-3].t.z),Math.atan2(d[E+3].t.x,d[E+3].t.z))/(6*on);let b=24,D=v-40,R=D-b,N=E=>Math.floor(b+R*E);for(let E=0;E<6&&!y.plain;E++){let O=N(.08+E*.15+m()*.05);for(let W=O;W<O+30;W++)d[W]&&(d[W].patch=!0)}for(let E=0;E<y.ramps;E++){let O=N(.14+E*.9/y.ramps+m()*.03);for(let W=0;W<8;W++)d[O+W].lift=2.6*(W+1)/8}d.forEach(E=>E.y=E.pos.y+E.lift);let G=[1,2,3,4].map(E=>N(E/5)+10),A=[];for(let E=0;E<60&&!h&&A.length<y.tunnels;E++){let O=N(.07+M()*.8),W=O+34+Math.floor(M()*26);if(!(W>D-40||G.some(Y=>Y>O-10&&Y<W+10)||A.some(Y=>O<Y.b+70&&W>Y.a-70))&&!d.slice(O-14,W+20).some(Y=>Y.lift||Math.abs(Y.curve)>.02)){A.push({a:O,b:W});for(let Y=O;Y<=W;Y++)d[Y].tunnel=!0}}let P=(E,O=0)=>A.some(W=>E>W.a-O&&E<W.b+O),z=[];if(g.river)for(let E=0;E<4;E++){let O=N(.03+E*.24+M()*.05);z.push({from:O,to:Math.min(v-4,O+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let q=(E,O,W)=>W>12&&W<24&&z.some(Y=>Y.side===O&&E>Y.from-3&&E<Y.to+3),F=(E,O)=>E.map((W,Y)=>{let tt=0,rt=0;for(let Et=Math.max(0,Y-O);Et<=Math.min(v,Y+O);Et++)tt+=E[Et],rt++;return tt/rt}),k=F(d.map(E=>E.curve),8).map((E,O)=>d.slice(Math.max(0,O-6),O+12).some(W=>W.lift)||O<b+10?0:Ct(-E*6.5,-.12,.12));F(k,5).forEach((E,O)=>d[O].bank=E);let U=(E,O,W,Y,tt,rt,Et,ut=!0,zt=0,kt=v)=>{let Nt=[],de=[],Qe=[],Mn=new wt,sr=Et===Xs;for(let me=zt;me<kt;me++){let tn=d[me],ze=d[me+1],dn=(Nn,cs,Rs)=>[Nn.pos.x+Nn.r.x*cs,(rt&&!(ze.lift<tn.lift)?Nn.y:Nn.pos.y)+zn(Nn,cs)+Rs,Nn.pos.z+Nn.r.z*cs],pn=[dn(tn,E,W),dn(tn,O,Y),dn(ze,O,Y),dn(tn,E,W),dn(ze,O,Y),dn(ze,E,W)];Mn.set(tt(me));for(let Nn of pn)Nt.push(...Nn),de.push(Mn.r,Mn.g,Mn.b);let En=me*on/(fe*2),Ei=(me+1)*on/(fe*2);Qe.push(0,En,1,En,1,Ei,0,En,1,Ei,0,Ei)}let Bi=new ye;Bi.setAttribute("position",new Yt(Nt,3)),Bi.setAttribute("color",new Yt(de,3)),Bi.setAttribute("uv",new Yt(Qe,2)),Bi.computeVertexNormals();let _e=new ne(Bi,Et?.isMaterial?Et:Object.assign(new Qn({vertexColors:!0,side:Ne,map:sr?Xs:null}),{userData:{own:!sr}}));sr&&(_e.material.userData.own=!0),_e.receiveShadow=ut,_e.frustumCulled=!1,i.add(_e)},X=g.storm==="rain"?Object.assign(new _i({vertexColors:!0,side:Ne,map:Xs,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,L=E=>X?new wt(E).multiplyScalar(.62):E;U(fe,-fe,0,0,E=>L(d[E].lift?4033535:d[E].patch?g.patch:g.road),!0,X||Xs),U(.16,-.16,.03,.03,E=>E%6<3&&!d[E].patch&&!d[E].lift?16774872:d[E].patch?g.patch:g.road,!0);for(let E of[-1,1]){let O=(Y,tt,rt,Et,ut,zt=!0)=>E>0?U(tt,Y,Et,rt,ut,zt):U(-Y,-tt,rt,Et,ut,zt);O(fe-.5,fe-.2,.035,.035,Y=>d[Y].patch?g.patch:15922423);let W=Y=>Y%2?16250094:14689836;O(fe-.05,fe+.2,.02,.18,W),O(fe+.2,fe+.62,.18,.18,W),O(fe+.62,fe+.82,.18,0,W),O(fe+.82,fe+1.3,-.02,-.02,()=>3948359),O(fe+1.3,26,-.05,-3,()=>g.ground,!1),O(26,80,-3,-28,()=>g.ground,!1),O(80,130,-28,-52,()=>g.ground,!1);for(let[Y,tt]of[[.42,.62],[.74,.94]])U(E*(fe+.98),E*(fe+.98),Y,tt,()=>16777215,!0,Qr,!1)}let J=g.sea&&Object.assign(new Wr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),nt=new ne(new xi(6e3,6e3),J||Yu(g.ground));nt.rotation.x=-Math.PI/2,nt.position.set(0,g.sea?g.sea.y:-58,1200),nt.userData.keep=!0,i.add(nt);let Z=E=>Object.assign(new Ae({color:new wt(g.river.color).multiplyScalar(g.river.glow*E),side:Ne}),{userData:{own:!0}});for(let{from:E,to:O,side:W}of z){let Y=tt=>-.05-(tt-fe-1.3)/16.7*2.95;U(W*14.5,W*21.5,Y(14.5)+.06,Y(21.5)+.06,()=>16777215,!1,Z(.55),!1,E,O),U(W*16,W*20,Y(16)+.1,Y(20)+.1,()=>16777215,!1,Z(1),!1,E,O)}for(let{a:E,b:O}of A){for(let _e of[-1,1])U(_e*(fe+.8),_e*10.6,.01,.01,()=>4870504,!1,null,!0,E,O);let W=12,Y=[],tt=[],rt=new wt,Et=(_e,me,tn,ze,dn,pn=0)=>{let En=d[_e],Ei=me/W*Math.PI,Nn=Math.cos(Ei)*(tn+pn),cs=En.pos.y+dn+Math.sin(Ei)*(ze+pn);return[En.pos.x+En.r.x*Nn,cs,En.pos.z+En.r.z*Nn]},ut=(_e,me,tn,ze,dn)=>{Y.push(..._e,...me,...tn,..._e,...tn,...ze),rt.set(dn);for(let pn=0;pn<6;pn++)tt.push(rt.r,rt.g,rt.b)},zt=Array.from({length:O-E+3},()=>Array.from({length:W+1},()=>M()*2.6)),kt=new wt(g.ground).multiplyScalar(g.dim?1.25:.82),Nt=kt.clone().multiplyScalar(.86);for(let _e=E;_e<O;_e+=2)for(let me=0;me<W;me++){let tn=Math.min(O,_e+2),ze=_e-E,dn=tn-E;ut(Et(_e,me,10.4,9.5,-1.2),Et(_e,me+1,10.4,9.5,-1.2),Et(tn,me+1,10.4,9.5,-1.2),Et(tn,me,10.4,9.5,-1.2),ze/2%6<1?9147832:5857919),ut(Et(_e,me,16,14.5,-4,zt[ze][me]),Et(_e,me+1,16,14.5,-4,zt[ze][me+1]),Et(tn,me+1,16,14.5,-4,zt[dn][me+1]),Et(tn,me,16,14.5,-4,zt[dn][me]),(ze/2+me)%2?kt:Nt)}for(let _e of[E,O])for(let me=0;me<W;me++)ut(Et(_e,me,10.4,9.5,-1.2),Et(_e,me+1,10.4,9.5,-1.2),Et(_e,me+1,16,14.5,-4,zt[_e-E][me+1]),Et(_e,me,16,14.5,-4,zt[_e-E][me]),4870248);let de=new ye;de.setAttribute("position",new Yt(Y,3)),de.setAttribute("color",new Yt(tt,3)),de.computeVertexNormals();let Qe=new ne(de,Object.assign(new Qn({vertexColors:!0,side:Ne}),{userData:{own:!0}}));Qe.castShadow=!0,i.add(Qe);let Mn=[],sr=(_e,me,tn,ze,dn)=>{let pn=(Rs,ed)=>Et(Rs,ed,dn,dn-.9,-1.2),En=pn(_e,me),Ei=pn(_e,ze),Nn=pn(tn,ze),cs=pn(tn,me);Mn.push(...En,...Ei,...Nn,...En,...Nn,...cs)};for(let _e=E;_e<O;_e+=2)for(let[me,tn]of[[2.6,2.7],[W-2.7,W-2.6]])sr(_e,me,Math.min(O,_e+2),tn,10.25);for(let _e of[E,O]){let me=d[_e],tn=_e===E?-.08:.08;for(let ze=0;ze<W;ze++){let dn=En=>(En[0]+=me.t.x*tn,En[2]+=me.t.z*tn,En),pn=[Et(_e,ze,10.4,9.5,-1.2),Et(_e,ze+1,10.4,9.5,-1.2),Et(_e,ze+1,10.8,9.9,-1.2),Et(_e,ze,10.8,9.9,-1.2)].map(dn);Mn.push(...pn[0],...pn[1],...pn[2],...pn[0],...pn[2],...pn[3])}}let Bi=new ye;Bi.setAttribute("position",new Yt(Mn,3)),i.add(new ne(Bi,Object.assign(new Ae({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ne}),{userData:{own:!0}})))}let ft=new rn,at=(E,O,W,{parent:Y=i,shadow:tt=!1}={})=>{let rt=new Map;for(let Et of W){let ut=o(Et.v.z,Y);rt.has(ut)||rt.set(ut,[]),rt.get(ut).push(Et)}for(let[Et,ut]of rt){let zt=new ts(E,O,ut.length);ut.forEach((kt,Nt)=>{ft.position.copy(kt.v),ft.rotation.set(0,kt.rot||0,0),ft.scale.setScalar(kt.sc||1),ft.updateMatrix(),zt.setMatrixAt(Nt,ft.matrix)}),zt.castShadow=tt,zt.computeBoundingSphere(),Et.add(zt)}},At=(E,O,W)=>E.pos.y+zn(E,W*Math.min(O,fe+1))-(O<26?.05+(O-fe-1.3)/16.7*2.95:O<80?3+(O-26)/54*25:28+(O-80)/50*24),mt=(E,O=fe+5)=>d.every((W,Y)=>Y%4||(W.pos.x-E.x)**2+(W.pos.z-E.z)**2>(W.tunnel?Math.max(O,21):O)**2),Mt=E=>!g.sea||E.y>g.sea.y+1.5,te=[];for(let E=0;E<v;E+=3)for(let O of[-1,1]){if(m()<.25)continue;let W=13+m()*40,Y=d[E],tt=Y.pos.clone().addScaledVector(Y.r,O*W);if(!mt(tt))continue;tt.y=At(Y,W,O);let rt={v:tt,sc:.7+m()*.8,rot:m()*7};Mt(tt)&&!q(E,O,W)&&te.push(rt)}let[Wt,ie,ge,ht,Tt]=Zu[l](),It=te.filter((E,O)=>O%5);at(Wt,qn,It.filter((E,O)=>O%3),{shadow:!0}),at(ie,qn,It.filter((E,O)=>!(O%3)),{shadow:!0}),at(ge,qn,te.filter((E,O)=>!(O%5))),ht&&at(ht,Ss,It.filter((E,O)=>!(O%3))),Tt&&at(Tt,Ss,te.filter((E,O)=>!(O%5)));let Ht=[];for(let E=0;E<v;E+=2)for(let O of[-1,1]){let W=34+x()*60,Y=d[E],tt=Y.pos.clone().addScaledVector(Y.r,O*W).addScaledVector(Y.t,x()*4);if(!mt(tt))continue;tt.y=At(Y,W,O);let rt={v:tt,sc:.9+x()*1.1,rot:x()*7};Mt(tt)&&!g.towers&&Ht.push(rt)}if(at(Wt,qn,Ht.filter((E,O)=>O%3),{parent:s}),at(ie,qn,Ht.filter((E,O)=>!(O%3)),{parent:s}),ht&&at(ht,Ss,Ht.filter((E,O)=>!(O%3)),{parent:s}),g.towers){let E=[[],[],[]],O=Y=>Math.min(...d.map((tt,rt)=>rt%3?1/0:Math.hypot(tt.pos.x-Y.x,tt.pos.z-Y.z))),W=[];for(let Y=4;Y<v;Y+=9)for(let tt of[-1,1])for(let rt of[25,48,72]){let Et=d[Y],ut=rt+M()*9,zt=Et.pos.clone().addScaledVector(Et.r,tt*ut);if(M()<.12||O(zt)<21||W.some(Nt=>(Nt.x-zt.x)**2+(Nt.z-zt.z)**2<400))continue;zt.y=At(Et,ut,tt),W.push(zt);let kt=rt===25?M()<.75?0:1:Math.floor(M()*3);E[kt].push({v:zt,rot:Math.atan2(Et.t.x,Et.t.z),tone:Math.floor(M()*3),far:rt>60})}Sx().forEach(({geo:Y,material:tt,frames:rt},Et)=>{at(Y,tt,E[Et].filter(ut=>!ut.far)),at(Y,tt,E[Et].filter(ut=>ut.far),{parent:s}),rt.forEach((ut,zt)=>at(ut,Ss,E[Et].filter(kt=>kt.tone===zt)))})}let K=Ju[l](),ct=[];for(let E=0;E<24&&ct.length<3;E++){let O=N(.06+E%3*.3+M()*.24),W=M()<.5?1:-1,Y=d[O],tt=K.off+M()*6,rt=Y.pos.clone().addScaledVector(Y.r,W*tt);rt.y=At(Y,tt,W)-.6,!(!mt(rt,K.off-12)||!Mt(rt)||ct.some(Et=>Et.v.distanceTo(rt)<250))&&ct.push({v:rt,rot:Math.atan2(-Y.r.x*W,-Y.r.z*W),sc:K.grow||1})}if(at(K.solid,qn,ct,{shadow:!0}),K.glow&&at(K.glow,Ss,ct),g.sea){let E=[];for(let O=10;O<v;O+=26)for(let W of[-1,1]){let Y=d[O],tt=Y.pos.clone().addScaledVector(Y.r,W*(105+M()*90));tt.y=g.sea.y;let rt={v:tt,rot:M()*7,sc:1.2+M()*1.4};mt(tt,95)&&E.push(rt)}at(bx(),qn,E)}let it=[];for(let E=0;E<v;E+=2)for(let O of[-1,1]){let W=fe+2.4+x()*5,Y=d[E],tt=Y.pos.clone().addScaledVector(Y.r,O*W).addScaledVector(Y.t,x()*4);tt.y=At(Y,W,O);let rt={v:tt,sc:.22+x()*.3,rot:x()*7};!P(E,3)&&!q(E,O,W)&&it.push(rt)}at(he([[He(.9,1.6,5),g.tuft[0],0,.7],[He(.7,1.1,5),g.tuft[1],.7,.5]]),qn,it,{parent:s});let _t=[],Rt=[],bt=[];for(let E=8;E<v-4;E+=15){if(P(E,2))continue;let O=d[E],W=E/15%2<1?1:-1,Y=Math.atan2(O.t.x,O.t.z)+(W>0?0:Math.PI),tt=O.pos.clone().addScaledVector(O.r,W*(fe+2.1));tt.y=O.y-O.lift+zn(O,W*(fe+1))-.1,_t.push([E,W,3]),Rt.push({v:tt,rot:Y}),bt.push({v:tt.clone().addScaledVector(O.r,-W*1.7).add(new la(0,6.35,0)),rot:Y})}at(he([[re(.1,.16,6.5,6),4870236,0,3.25],[Ft(1.9,.1,.1),4870236,-.9,6.5],[Ft(.66,.12,.36),2895928,-1.7,6.46]]),qn,Rt),at(Ft(.5,.07,.26),Rp,bt);let H=[];for(let E=0;E<=v;E+=2)for(let O of[-1,1]){let W=d[E],Y=W.pos.clone().addScaledVector(W.r,O*(fe+1.04));Y.y=(E&&d[E-1].lift>W.lift?W.pos.y:W.y)+zn(W,O*(fe+1))+.42,H.push({v:Y,rot:Math.atan2(W.t.x,W.t.z)})}at(Ft(.12,1.06,.16),Yu(5660009),H);let Kt=_x(),Ut=(E,O,W,Y=7.6)=>{let tt=d[E],rt=new Ie,Et=fe+1.7;_t.push([E,1,3],[E,-1,3]);for(let zt of[-Et,Et])ni(.55,Y+3,.55,5857648,zt,(Y-3)/2,0,rt),ni(1.2,.5,1.2,2764600,zt,.1,0,rt);for(let zt of[Y-.2,Y+2.1])ni(Et*2+.55,.22,.3,5857648,0,zt,.12,rt);for(let zt=-Et+1.2;zt<Et-1;zt+=2.4){let kt=ni(.12,2.6,.12,7634317,zt,Y+.95,.2,rt);kt.rotation.z=Math.round(zt/2.4)%2?.75:-.75}let ut=Kt.sign(O,fe*2-1,2.1,"#11141d","#ffffff");ut.position.set(0,Y+.95,-.14),ut.rotation.y=Math.PI,rt.add(ut),ni(fe*2-.7,.22,.12,W,0,Y+2,-.14,rt),ni(fe*2-.7,.22,.12,W,0,Y-.1,-.14,rt);for(let zt of[-6,-2,2,6]){let kt=new ne(new yn(.5,.14,.2),Rp);kt.position.set(zt,Y-.38,-.1),rt.add(kt)}rt.position.set(tt.pos.x,tt.y,tt.pos.z),rt.lookAt(rt.position.clone().add(tt.t)),i.add(rt)};for(let E=150,O=0;E<v-60;E+=190,O++){if(d[E].lift||P(E,8)||G.some(tt=>Math.abs(tt-E)<30))continue;let[W,Y]=Ex[O%Ex.length];Ut(E,W,Y)}let Gt=[],vt=[b+6,b+20,D-20,D-6];for(let E of vt)for(let O of[-1,1]){let W=d[E],Y=new Ie;_t.push([E,O,8]);for(let rt=0;rt<5;rt++)ni(1.7,1+rt*.8,14,rt%2?10134453:8555680,O*rt*1.7,(1+rt*.8)/2,0,Y);for(let rt of[-7,0,7])ni(.22,9,.22,5857648,O*8.2,4.5,rt,Y);let tt=ni(7.6,.24,15,E<b+14?4033535:15025467,O*5,9,0,Y);tt.rotation.z=O*.12,Y.position.copy(W.pos).addScaledVector(W.r,O*(fe+3.6)),Y.position.y-=1,Y.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(Y);for(let rt=0;rt<3;rt++)for(let Et=-6;Et<=6;Et+=1.5){let ut=W.pos.clone().addScaledVector(W.r,O*(fe+3.6+rt*2)).addScaledVector(W.t,Et+m()*.5);ut.y=W.pos.y+1+rt,Gt.push({v:ut,sc:1,rot:m()*7,row:rt})}}let ae=[15025467,4033535,15906852,15922423].map(E=>he([[Ft(.36,.48,.24),E,0,.24],[new Wi(.15,0),13209446,0,.64]])),qt=[];for(let E of vt)for(let O of[-1,1])for(let W=0;W<5;W++)for(let Y=-6.6;Y<=6.6;Y+=.8){if(x()<.25)continue;let tt=d[E],rt=tt.pos.clone().addScaledVector(tt.r,O*(fe+3.6+W*1.7)).addScaledVector(tt.t,Y);rt.y=tt.pos.y+W*.8,qt.push({v:rt,rot:Math.atan2(tt.t.x,tt.t.z),shirt:Math.floor(x()*4)})}ae.forEach((E,O)=>at(E,qn,qt.filter(W=>W.shirt===O),{parent:O<2?i:s}));let Jt=[],B=[];for(let E=30;E<v-30;E+=4){let O=d[E];if(Math.abs(O.curve)<.014||P(E,4))continue;let W=O.curve>0?-1:1,Y=O.pos.clone().addScaledVector(O.r,W*(fe+2.4));Y.y=O.y+zn(O,W*(fe+1))-.2,Jt.push({v:Y}),_t.push([E,W,3]),E%12<4&&B.push({i:E,outside:W})}let C=()=>{let E=new Tn(.55,.24,5,9);return E.rotateX(Math.PI/2),E};at(he([[C(),1513759,0,.25],[C(),15264752,0,.72],[C(),1513759,0,1.19]]),qn,Jt,{shadow:!0});for(let{i:E,outside:O}of B){let W=d[E],Y=Kt.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");Y.position.copy(W.pos).addScaledVector(W.r,O*(fe+3.3)),Y.position.y+=2.2+zn(W,O*(fe+1)),Y.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(Y)}let et=[Xi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let E=55,O=0;E<D-10;E+=85,O++){if(P(E,6))continue;let W=d[E],Y=O%2?1:-1,tt=new Ie;ni(.3,4,.3,2764600,-4,2,0,tt),ni(.3,4,.3,2764600,4,2,0,tt);let rt=Kt.sign(et[O%et.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,tt.add(rt),ni(10.2,3,.1,2764600,0,5.2,.07,tt),tt.position.copy(W.pos).addScaledVector(W.r,Y*(fe+7)),tt.position.y-=1.2,tt.lookAt(tt.position.clone().add(W.t)),i.add(tt),_t.push([E,Y,5])}Ut(b,Xi.gameName.toUpperCase(),"#3d8bff"),G.forEach((E,O)=>Ut(E,"CHECKPOINT "+(O+1),"#ff7a1a")),Ut(D,"FINISH","#3d8bff");let St=(E,O,W,Y)=>{let tt=d[O];E.position.copy(tt.pos).addScaledVector(tt.r,W),E.position.y=Math.max(tt.y,d[O+2].y)+zn(tt,W)+Y,E.rotation.order="YXZ",E.rotation.set(0,Math.atan2(tt.t.x,tt.t.z),Math.atan(tt.bank)),i.add(E)},yt=new gi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(E=>new gt(...E))),Pt=[],Lt=Object.assign(new Ae({color:new wt(3528447).multiplyScalar(2.4),side:Ne}),{userData:{own:!0}});for(let E=0;E<9;E++){let O=N(.05+E*.105+m()*.03),W=d[O];if(W.lift||d[O+6].lift)continue;let Y=Ct(W.curve*260,-4,4),tt=new Ie;for(let rt=0;rt<3;rt++){let Et=new ne(new Vr(yt),Lt);Et.rotation.x=Math.PI/2,Et.position.z=rt*2-2,tt.add(Et)}St(tt,O,Y,.12),Pt.push({i:O,x:tt.position.x,z:tt.position.z})}let dt=[.65,1.3].flatMap(E=>[0,1,2,3,4,5].map(O=>[Ft(.4,.42,.2),O%2?16250094:14689836,-1+O*.4,E,0])),xt=[-1,1].flatMap(E=>[[Ft(.14,1.55,.14),2764600,E,.78,.14],[Ft(.3,.1,.8),2764600,E,.05,.14],[Ft(.22,.22,.22),16757279,E,1.66,.14]]),Dt=[],Zt=he([...dt,...xt]);for(let E=0;E<10&&!y.plain;E++){let O=N(.1+E*.088+m()*.02),W=d[O];if(d.slice(O-25,O+8).some(rt=>rt.lift||rt.tunnel)||G.some(rt=>Math.abs(rt-O)<8))continue;let Y=(W.curve>0?-1:W.curve<0||m()<.5?1:-1)*(2.5+m()*3),tt=new ne(Zt,qn);tt.castShadow=!0,tt.position.copy(W.pos).addScaledVector(W.r,Y),tt.position.y=W.y+zn(W,Y),tt.rotation.y=Math.atan2(W.t.x,W.t.z),tt.userData.moving=!0,i.add(tt),Dt.push({i:O,x:tt.position.x,z:tt.position.z,y:tt.position.y,off:Y,mesh:tt})}return Kt.paint(),Sw(i,o,[Lt,Kt.surface]),{id:t,name:a,layout:c,S:d,n:v,start:b,finish:D,cps:G,pads:Pt,hazards:Dt,tunnels:A,biome:g,biomeName:l,mirror:f,wet:X,beside:_t,world:i,sky:w,extra:s,slices:[...r.values()]}}var Ku=[0,45,85,125,165,205],Ix=Math.PI*.75,Ew=Math.PI*2.25;function ju(n){let t=1;for(;t<Ku.length&&n>=Ku[t];)t++;let e=Ku[t-1],i=Ku[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function Px(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=ju(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,p=s/2,u=Math.min(i,s)/2-9,g=m=>Ix+(Ew-Ix)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,M=x<r;t.beginPath(),t.arc(f,p,u,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=g(r);return t.beginPath(),t.moveTo(f+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(f+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Pp=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Zl=["","Bronze","Silver","Gold"],ww=["","\u{1F949}","\u{1F948}","\u{1F947}"],Qu=3528447,Tw=11889663,Aw=16761375,Lp={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Pp},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Jl=(n,t)=>t==null||!t?0:n.medals.filter(e=>Lp[n.kind].low?t<=e:t>=e).length;function Lx(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(L,J)=>[Math.sin(L)*J,Math.cos(L)*J],h=(L,J,nt,Z)=>Array.from({length:Z},(ft,at)=>c(J+(nt-J)*(at+1)/Z,L)),f=(L,J,nt,Z)=>Array.from({length:Z},(ft,at)=>c(s[L],J+(nt-J)*(at+1)/Z));function p(L,J,nt){let Z=[],ft=L;for(let at=0;at<nt;at++){ft+=.2;let At=c(ft,J);for(let mt=0;mt<40;mt++){let[Mt,te]=c(ft+t.random()*.06,J+(at%2?1:-1)*(12+t.random()*34));if(r(Mt,te,9)){At=[Mt,te];break}}Z.push(At)}return Z}let u=t.trials({arc:h,spoke:f,wild:p,ring:e,S:s,TURN:l}).map((L,J)=>({id:`trial${J}`,kind:"trial",...L}));for(let L of u){let[J,nt]=L.route[0],[Z,ft]=L.from,at=Math.atan2(J-Z,nt-ft),At=[Z,ft];t:for(let mt=0;mt<60;mt+=4)for(let Mt of L.open?[0,6,-6]:[i+4.5,-i-4.5]){let te=Z-Math.sin(at)*mt+Math.cos(at)*Mt,Wt=ft-Math.cos(at)*mt-Math.sin(at)*Mt;if(r(te,Wt,5)){At=[te,Wt];break t}}[L.px,L.pz]=At,L.h=Math.atan2(J-L.px,nt-L.pz),L.x=L.px-Math.sin(L.h)*14,L.z=L.pz-Math.cos(L.h)*14}t.zones.forEach(([L,J,nt=e],Z)=>{let[ft,at]=c(L-34/nt,nt);u.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:L,to:J,r:nt,x:ft,z:at,h:L-34/nt+Math.PI/2});for(let At of[-i+.5,i-.5])o(Array.from({length:21},(mt,Mt)=>c(L+(J-L)*Mt/20,nt+At)),.4,.07,Tw);for(let At of[L,J])m("DRIFT ZONE",...c(At,nt),At+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((L,J)=>{let[nt,Z]=c(L.a,40);u.push({id:`trap${J}`,kind:"trap",name:t.trapNames[J],medals:[190,225,245],x:nt,z:Z,h:L.a})});{let L=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:L.x-Math.sin(L.dir)*70,z:L.z-Math.cos(L.dir)*70,h:L.dir})}let g=L=>Object.assign(L,{userData:{own:!0}}),y=(L,J=1)=>g(new Ae({color:new wt(L).multiplyScalar(1.6),transparent:J<1,opacity:J,depthWrite:J>=1,side:Ne}));function m(L,J,nt,Z,ft,at,At,mt){let Mt=new Ie,te=t.steel,Wt=ft/2-.3;for(let ge of[-Wt,Wt]){let ht=new ne(new yn(mt?.5:.16,at,mt?.5:.16),te);ht.position.set(ge,at/2,0),Mt.add(ht)}let ie=aa(L,ft,mt?2:1.1,"#11141d",At);ie.position.y=at,ie.material.side=Ne,Mt.add(ie),Mt.position.set(J,0,nt),Mt.rotation.y=Z+Math.PI,n.add(Mt)}let x=new Ml(3.1,4,36),M=new Xn(.5,.5,26,8,1,!0),w=y(Qu),_=y(Qu,.2);for(let L of u)if(L.kind==="trial"){let J=new ne(x,w),nt=new ne(M,_);J.rotation.x=-Math.PI/2,J.position.set(L.px,.08,L.pz),nt.position.set(L.px,13,L.pz),n.add(J,nt),m("TIME TRIAL",L.px+Math.sin(L.h)*5,L.pz+Math.cos(L.h)*5,L.h,4.4,3.4,"#35d6ff")}let T=new Tn(i-.6,.26,8,40),v=new Xn(.6,.6,60,8,1,!0),d=[1,.3].map((L,J)=>{let nt=new Ie,Z=y(Qu,L);return nt.add(new ne(T,Z)),J||nt.add(new ne(v,_)),nt.children[0].position.y=1.6,nt.visible=!1,nt.userData.skin=Z,n.add(nt),nt});function b(){d.forEach((L,J)=>{let nt=N&&N.route[G+J];if(L.visible=!!nt,!nt)return;let Z=N.route[G+J-1]||[N.px,N.pz];L.position.set(nt[0],0,nt[1]),L.rotation.y=Math.atan2(nt[0]-Z[0],nt[1]-Z[1]),L.userData.skin.color.set(G+J===N.route.length-1?Aw:Qu).multiplyScalar(1.6)})}let D=()=>{let L=pt.get("events"+a);return L&&typeof L=="object"?L:{}},R=L=>L.kind==="trap"?pt.get(`trap${a}${L.id.slice(4)}`):L.kind==="jump"?pt.get("jump"+a):D()[L.id],N=null,G=0,A=0,P=null,z=0,q=null,F={};function k(){let L=pt.get("eventWins")||{},J=Object.fromEntries(u.map(nt=>[t.id+"/"+nt.id,Jl(nt,F[nt.id])]).filter(([nt,Z])=>Z>(L[nt]||0)));Object.keys(J).length&&pt.set("eventWins",{...L,...J})}F=Object.fromEntries(u.map(L=>[L.id,R(L)])),k();function U(L,J){let nt=F[L.id],Z=Lp[L.kind],ft=!nt||(Z.low?J<nt:J>nt),at=Jl(L,J),At=Jl(L,nt);ft&&((L.kind==="trial"||L.kind==="drift")&&pt.set("events"+a,{...D(),[L.id]:+J.toFixed(2)}),F[L.id]=J,k());let mt=at<3?`${Zl[at+1]} is ${Z.show(L.medals[at])}`:"";return{text:`${ww[at]} ${Z.show(J)}${ft&&nt?"  NEW BEST":""}`.trim(),more:`${L.name}. ${at?`${Zl[at]} medal. `:""}${mt}`,secs:2.4,tone:at?1040:520,medal:at,fresh:at>At}}let X=()=>{N=null,P=null,b()};return{events:u,stop:X,get target(){return N?{x:N.route[G][0],z:N.route[G][1],name:G===N.route.length-1?"Finish":`Gate ${G+1}`}:null},get line(){if(N){let L=[...N.medals].reverse().find(J=>A<=J);return`\u23F1\uFE0F ${Pp(A)}   Gate ${G+1} of ${N.route.length}${L?`   ${Zl[N.medals.indexOf(L)+1]} ${Pp(L)}`:""}`}if(P){let L=P.medals.find(J=>z<J);return`\u{1F300} ${Math.round(z)} points${L?`   ${Zl[P.medals.indexOf(L)+1]} ${L}`:"   Gold!"}`}return""},table:()=>u.map(L=>{let J=F[L.id],nt=Jl(L,J),Z=Lp[L.kind];return{...L,icon:Z.icon,word:Z.word,medal:nt,best:J?Z.show(J):"",want:nt<3?`${Zl[nt+1]}: ${Z.show(L.medals[nt])}`:"Gold won"}}),won:()=>u.filter(L=>Jl(L,F[L.id])).length,record(L,J){let nt=u.find(ft=>ft.id===L);return U(nt,J)},update(L,J,nt){if(nt)return null;let Z=u.find(Mt=>Mt.kind==="trial"&&Math.hypot(L.x-Mt.px,L.z-Mt.pz)<4.2)||null,ft=Z&&Z!==q;if(q=Z,ft)return N=Z,G=0,A=0,P=null,b(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){A+=J;let[Mt,te]=N.route[G];if(Math.hypot(L.x-Mt,L.z-te)<i+1){if(G++,G<N.route.length)return b(),{tone:700+G*20};let Wt=N,ie=A;return X(),U(Wt,ie)}return A>N.medals[0]*1.6+8?(X(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let at=Math.hypot(L.x,L.z),At=(Math.atan2(L.x,L.z)+l*2)%l,mt=u.find(Mt=>Mt.kind==="drift"&&Math.abs(at-Mt.r)<i+6&&((At-Mt.from)%l+l)%l<Mt.to-Mt.from)||null;if(mt&&!P)return P=mt,z=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(P&&mt===P)L.drifting&&!L.air&&(z+=Math.abs(Math.sin(Ct(L.lead,-1.2,1.2)))*Math.hypot(L.vx,L.vz)*J*10);else if(P){let Mt=P,te=z;if(P=null,te>20)return U(Mt,te)}return null}}}var Dx=3.4,Rw=26,Nx=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],ss={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},Cw={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Dp=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=re(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Np=(n,t,e)=>[[Ft(1.5,.18,.06),16774088,0,e,n],[Ft(1.5,.18,.06),16726576,0,e,-t]],Iw=[()=>he([[Ft(1.8,.62,4),16777215,0,.72],[Ft(1.6,.58,2.2),1778224,0,1.3,-.35],[Ft(1.5,.12,1.8),16777215,0,1.62,-.4],...Np(2.02,2.02,.78),...Dp(.82,1.25)]),()=>he([[Ft(1.95,1.75,4.6),16777215,0,1.4],[Ft(1.75,.62,.1),1778224,0,1.75,2.3],[Ft(1.99,.5,1),1778224,0,1.75,1.35],...Np(2.33,2.33,.8),...Dp(.86,1.5)]),()=>he([[Ft(1.9,.6,4.9),16777215,0,.85],[Ft(1.7,.75,1.6),1778224,0,1.45,.45],[Ft(1.6,.12,1.4),16777215,0,1.86,.4],[Ft(1.5,.1,1.9),2764602,0,1.17,-1.4],...Np(2.47,2.47,.9),...Dp(.86,1.55)])];function Ux(n,t,e){let i=Math.PI*2,s=(A,P)=>[Math.sin(A)*P,Math.cos(A)*P],r=(A,P,z)=>{let q=Math.ceil(Math.abs(z-P)*A/3);return Array.from({length:q},(F,k)=>s(P+(z-P)*k/q,A))},o=(A,P,z)=>{let q=Math.ceil(Math.abs(z-P)/3);return Array.from({length:q},(F,k)=>s(A,P+(z-P)*k/q))};function a(A){let P=A.length,z=X=>A[(X+P)%P],q=A.map((X,L)=>{let[J,nt]=z(L-1),[Z,ft]=z(L+1),at=Math.hypot(Z-J,ft-nt)||1;return[X[0]-(ft-nt)/at*Dx,X[1]+(Z-J)/at*Dx]});for(let X=0;X<3;X++)q=q.map((L,J)=>{let nt=[0,0];for(let Z=-3;Z<=3;Z++){let ft=q[(J+Z+P)%P];nt[0]+=ft[0]/7,nt[1]+=ft[1]/7}return nt});let F=q.map((X,L)=>Math.hypot(q[(L+1)%P][0]-X[0],q[(L+1)%P][1]-X[1])||.01),k=q.map((X,L)=>Math.atan2(q[(L+1)%P][0]-X[0],q[(L+1)%P][1]-X[1])),U=k.map((X,L)=>Math.abs(Pe(k[(L+P-2)%P],k[(L+2)%P]))/(F[L]*4));return{pts:q,len:F,h:k,bend:U,N:P}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,P)=>{let z=l[P+1]??l[0]+i,q=[...o(A,0,t.ring),...r(t.ring,A,z),...o(z,t.ring,0)];c.push(a(q),a([...q].reverse()))});let h=t.random,f=new rn,p=21,u=Iw.map(A=>{let P=new ts(A(),qn,p/3);return P.castShadow=!0,P.frustumCulled=!1,n.add(P),P}),g=Array.from({length:p},(A,P)=>{let z=P%3,q=Math.floor(P/3),F=c[P%c.length];return u[z].setColorAt(q,new wt(Nx[Math.floor(h()*Nx.length)])),{kind:z,slot:q,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),y=e.map((A,P)=>({rival:A,road:c[P*2%c.length],at:(P+.5)/3*c[P*2%c.length].N,v:0,top:24+P*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),m=[...g,...y],x=(A,P)=>{for(;P>0;){let z=Math.floor(A.at)%A.road.N,q=(1-A.at%1)*A.road.len[z];if(P<q){A.at+=P/A.road.len[z];break}P-=q,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function M(A){let{pts:P,h:z,N:q}=A.road,F=Math.floor(A.at)%q,k=A.at%1,U=P[F],X=P[(F+1)%q];A.x=Re(U[0],X[0],k)+A.knock[0],A.z=Re(U[1],X[1],k)+A.knock[1],A.h=z[F]+Pe(z[F],z[(F+1)%q])*k}for(let A of m)M(A);let w=(A,P)=>{let z=Math.floor(A.at),q=99;for(let F=0;F<14;F++)q=Math.min(q,Math.sqrt(P/Math.max(1e-4,A.road.bend[(z+F)%A.road.N])+F*3*14));return q},_=null,T=null,v=4,d=new Ie;{let A=(q,F)=>Object.assign(new Ae({color:new wt(16761375).multiplyScalar(F),transparent:q<1,opacity:q,depthWrite:q>=1,side:Ne}),{userData:{own:!0}}),P=new ne(new Tn(6.4,.26,8,40),A(1,1.6)),z=new ne(new Xn(.7,.7,70,8,1,!0),A(.22,1.4));P.position.y=1.6,z.position.y=35,d.add(P,z),d.visible=!1,n.add(d)}function b(A){let{road:P}=A,z=[],q=Math.floor(A.at),F=0;for(;z.length<ss.rings;)F+=P.len[q%P.N],q++,F>=ss.length*(z.length+1)/ss.rings&&z.push({x:P.pts[q%P.N][0],z:P.pts[q%P.N][1],h:P.h[q%P.N],after:F});for(let k of z)k.after=F-k.after;_={c:A,count:3,clock:0,route:z,next:0,left:F,mine:F},D(),T={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let D=()=>{let A=_.route[_.next];d.position.set(A.x,0,A.z),d.rotation.y=A.h,d.visible=!0};function R(A){_=null,d.visible=!1,v=ss.rest,T=A||T}function N(A,P,z){let q=_?.c===A&&_.count<=0,F=Math.sin(A.h),k=Math.cos(A.h);if(q)return Math.min(w(A,52),Cw[A.rival.name]*(1-Ct((_.mine-_.left)/1400,-.05,.07)));let U=Math.min(A.top,w(A,9));if(_?.c===A)return Math.min(w(A,30),Math.max(U,Math.min(38,z)));let X=!1;for(let L of[...m,{x:P.x,z:P.z,v:z,h:P.h,me:!0}]){if(L===A||L.size<.5)continue;let J=L.x-A.x,nt=L.z-A.z,Z=J*F+nt*k;if(Z<0||Z>Rw||Math.abs(J*k-nt*F)>2.3)continue;let ft=Math.cos(Pe(A.h,L.h));!L.me&&ft<.4||(U=Math.min(U,Math.max(0,L.v*ft)+Math.max(0,Z-8)*.9),L.me&&Z<12&&z<3&&(X=!0))}return A.blocked=X,G(A,P,z)?0:U}function G(A,P,z){if(z<8||A.v<.1&&A.calm||Math.abs(A.x-P.x)>160||Math.abs(A.z-P.z)>160||Math.abs(Math.cos(Pe(A.h,Math.atan2(P.vx,P.vz))))>.75)return!1;let q=A.x-P.x,F=A.z-P.z;if(Math.abs(q*P.vz-F*P.vx)/z<4.2)return!1;let U=Math.max(A.v,7),X=Math.sin(A.h)*U,L=Math.cos(A.h)*U;for(let J=.1;J<2.1;J+=.1)if(Math.hypot(q+(X-P.vx)*J,F+(L-P.vz)*J)<6.5)return!0;return!1}return{solids:(A,P)=>m.filter(z=>z.size>.9&&Math.abs(z.x-A)<14&&Math.abs(z.z-P)<14).map(z=>({x:z.x,z:z.z,r:1.15,car:z})),bump(A,P,z){A.shove[0]=Ct(A.shove[0]-P*.9,-2,2),A.shove[1]=Ct(A.shove[1]-z*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!_)return null;let{x:A,z:P}=_.route[_.next];return{x:A,z:P,name:_.next===ss.rings-1?"Finish":`Ring ${_.next+1}`}},get line(){if(!_)return"";if(_.count>0)return`\u{1F3C1} Duel with ${_.c.rival.name}`;let A=Math.round(_.left-_.mine);return`\u{1F3C1} ${Math.round(_.mine)} m to go, ${A<0?"behind":"ahead"} by ${Math.abs(A)} m`},get busy(){return!!_||v>ss.rest-3},get duel(){return _},cars:g,cruisers:y,get dots(){return e[0].car.visible?y.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return m.filter(A=>A.size>.5)},stop:()=>{_&&R({text:"",more:"Duel called off",tone:300})},summon(A,P){let z=y[A],q=0,F=1e9;return z.road.pts.forEach((k,U)=>{let X=(k[0]-P.x)**2+(k[1]-P.z)**2;X<F&&(F=X,q=U)}),z.at=q,M(z),v=0,z},update(A,P,z){let q=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),k=Math.cos(A.h),U=!1;for(let L of m){let J=L.x-A.x,nt=L.z-A.z;if(Math.abs(J)>20||Math.abs(nt)>20||L.size<.9){L.side=9;continue}let Z=J*F+nt*k,ft=Math.abs(J*k-nt*F);L.side>0&&L.side<9&&Z<=0&&ft<3.5&&ft>1.9&&!L.calm&&q>27&&q-L.v*Math.cos(Pe(A.h,L.h))>14&&(U=!0),L.side=Z>0?Math.min(8,Z):0,Z<0&&(L.side=-1)}if(_){let L=_,J=Math.ceil(L.count);if(gate=L.route[L.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),L.mine=off+gate.after,L.count>0)L.count-=P,L.count<=0?T={text:"GO",secs:.8,tone:990}:Math.ceil(L.count)<J&&(T={text:String(Math.ceil(L.count)),secs:.8,tone:440});else{L.clock+=P;let nt=L.c.rival.name;off<ss.reach&&L.next<ss.rings-1?(L.next++,D(),T={tone:700+L.next*60}):off<ss.reach?R({text:"YOU WIN!",more:`You beat ${nt} by ${Math.max(1,Math.round(L.left))} m`,secs:2.2,tone:1040,won:!0}):L.left<=0?R({text:`${nt.toUpperCase()} WINS`,more:`You were ${Math.round(L.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||L.clock>90)&&R({text:"",more:`${nt} drove off`,tone:300})}}else if(z){v=Math.max(0,v-P);for(let L of y){let J=Math.hypot(L.x-A.x,L.z-A.z);if(L.near=!v&&L.size>.9&&J<ss.near&&q>9&&Math.abs(Pe(L.h,A.h))<1?L.near+P:0,L.near>ss.wait){L.near=0,b(L);break}}}let X=T;return T=null,X||(U?{near:!0}:null)},frame(A,P,z,q,F){let k=Math.hypot(A.vx,A.vz);for(let U of m){let X=z(U)&&!(q&&U.slot>3),L=Math.hypot(U.x-A.x,U.z-A.z);X&&U.size<.05&&L<60&&P||(U.size=Ct(U.size+(X?1:-1)*P*3,0,1));let J=N(U,A,k),nt=_?.c===U&&_.count<=0;U.calm=Math.max(0,(U.calm||0)-P);let Z=U.calm&&!nt?Math.min(J,3):J;U.push=Ct((Z-U.v)*3,-24,nt?19:6),U.v=Math.max(0,U.v+U.push*P),x(U,U.v*P),nt&&(_.left-=U.v*P);for(let Mt of[0,1])U.shove[Mt]*=Math.exp(-P*.9),U.knock[Mt]+=(U.shove[Mt]-U.knock[Mt])*Math.min(1,P*16);let ft=U.h;if(M(U),U.turn=P?Pe(ft,U.h)/P:0,U.blocked&&L<14?(U.stuck+=P,U.stuck>1.6&&(U.stuck=-5,F())):U.stuck>0?U.stuck=0:U.stuck=Math.min(0,U.stuck+P),!U.rival){f.position.set(U.x,0,U.z),f.rotation.set(0,U.h,0),f.scale.setScalar(Math.max(.001,U.size)),f.updateMatrix(),u[U.kind].setMatrixAt(U.slot,f.matrix);continue}let{car:at}=U.rival,At=at.userData;at.visible=U.size>.02,at.position.set(U.x,0,U.z),at.scale.setScalar(Math.max(.02,U.size)),at.rotation.set(0,U.h,0),U.rival.v=U.v,At.body.rotation.z=Ct(U.v*U.turn/42,-1,1)*.085,At.body.rotation.x=-Ct(U.push/36,-1,1)*.065;let mt=U.push<-7;At.halo.visible=mt,At.brake.emissiveIntensity=mt?3.4:2;for(let Mt of At.wheels)Mt.spin.rotation.x+=U.v*P/.52,Mt.front&&(Mt.hub.rotation.y=Ct(U.turn*.5,-.4,.4));for(let Mt of At.flames)Mt.visible=nt&&U.push>5,Mt.visible&&Mt.scale.set(1,1,.7+Math.random()*.5)}for(let U of u)U.instanceMatrix.needsUpdate=!0;d.children[0].rotation.y+=P*.8}}}var Es=520,bi=300,Er=7,Kl=160,$s=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),jl={roam:{names:["woods","desert","highlands"],sky:()=>Je.desert,seed:"free-roam",save:"",rings:[bi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Je.coast,peak:Je.volcano.peak}),seed:"isles",save:"-isles",rings:[bi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Je.coast.sea.color}},tf=16761375,ef=Math.PI*2/3,Pw={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*ef+.38,n*ef+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*ef+.38,n*ef+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},Lw=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Ql=(n,t)=>Math.floor(Lw(n,t)/(Math.PI*2/3))%3;function Dw(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of $s){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,bi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var Nw=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=$s[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),kn={len:16,width:10,high:3,soft:2.5};function Uw(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>kn.len+kn.soft||a>kn.width/2+kn.soft)continue;let l=o<=kn.len?o/kn.len:1-(o-kn.len)/kn.soft;return kn.high*l*Ct((kn.width/2+kn.soft-a)/kn.soft,0,1)}return 0}function Fx(n,t,e="roam",i=()=>{},s=[]){Ip(n,t);let r=jl[e]||jl.roam,o=r.names,a=Nw(r),l=r.save,c=(K,ct)=>Dw(r.rings,K,ct),h=(K,ct)=>Uw(a,K,ct),f=$s[r.lake.region]+r.lake.turn,p={x:Math.sin(f)*r.lake.far,z:Math.cos(f)*r.lake.far,r:r.lake.r},u=new Ie,g=new Ie;u.add(g),n.add(u);let y=gn(Bn(r.seed)),m=r.sky(),x=Cp(m,gn(5));n.add(x),n.fog=new zr(m.fog,.0023);let M=K=>Object.assign(K,{userData:{own:!0}}),w=(K,ct,it=!1)=>{let _t=new ne(K,ct);return _t.receiveShadow=it,u.add(_t),_t},_=(K,ct,it,_t)=>{let Rt=new ye;return Rt.setAttribute("position",new Yt(K,3)),Rt.setAttribute("color",new Yt(ct,3)),it&&Rt.setAttribute("uv",new Yt(it,2)),Rt.computeVertexNormals(),w(Rt,M(new Qn({vertexColors:!0,side:Ne,map:_t||null})),!0)};{let K=[],ct=[],it=o.map(Ut=>new wt(Je[Ut].ground)),_t=new wt,Rt=180,bt=[0,40,90,150,220,290,360,440,530,r.sea?560:720],H=Ut=>{let Gt=(Ut/(Math.PI*2/3)%3+3)%3,vt=Math.floor(Gt),ae=Gt-vt;return _t.copy(it[vt]),ae<.06?_t.lerp(it[(vt+2)%3],.5-ae/.12):ae>.94&&_t.lerp(it[(vt+1)%3],.5-(1-ae)/.12),[_t.r,_t.g,_t.b]},Kt=(Ut,Gt)=>[Math.sin(Ut)*Gt,-.02,Math.cos(Ut)*Gt];for(let Ut=0;Ut<Rt;Ut++){let Gt=Ut/Rt*Math.PI*2,vt=(Ut+1)/Rt*Math.PI*2;for(let ae=0;ae<bt.length-1;ae++)for(let[qt,Jt]of[[Gt,bt[ae]],[vt,bt[ae+1]],[vt,bt[ae]],[Gt,bt[ae]],[Gt,bt[ae+1]],[vt,bt[ae+1]]])K.push(...Kt(qt,Jt)),ct.push(...H(qt))}if(_(K,ct),r.sea){let Ut=w(new pr(3e3,40),M(new Wr({color:r.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let T=(K,ct,it,_t,Rt)=>{let bt=[],H=[],Kt=[],Ut=new wt(_t),Gt=0;for(let vt=0;vt<K.length-1;vt++){let[ae,qt]=K[vt],[Jt,B]=K[vt+1],C=Math.hypot(Jt-ae,B-qt),et=(B-qt)/C*ct,St=-(Jt-ae)/C*ct;for(let[yt,Pt,Lt,dt]of[[ae+et,qt+St,0,Gt],[ae-et,qt-St,1,Gt],[Jt-et,B-St,1,Gt+C],[ae+et,qt+St,0,Gt],[Jt-et,B-St,1,Gt+C],[Jt+et,B+St,0,Gt+C]])bt.push(yt,it,Pt),H.push(Ut.r,Ut.g,Ut.b),Kt.push(Lt,dt/16);Gt+=C}_(bt,H,Kt,Rt)},v=r.rings.map(K=>Array.from({length:145},(ct,it)=>[Math.sin(it/144*Math.PI*2)*K,Math.cos(it/144*Math.PI*2)*K])),d=[...v,...$s.map(K=>[[0,0],[Math.sin(K)*bi,Math.cos(K)*bi]])];d.forEach((K,ct)=>{if(T(K,Er,.02+ct*.002,5858432,Xs),ct>=v.length)for(let it=14;it<bi-14;it+=9){let[_t,Rt]=K[1],bt=it/bi,H=(it+4)/bi;T([[_t*bt,Rt*bt],[_t*H,Rt*H]],.16,.05,16774872)}});for(let K of v)T(K,.16,.05,16774872);let b=w(new pr(p.r,48),M(new _i({color:r.lake.color||Je[r.lake.place].patch,roughness:.15,metalness:.4})),!0);b.rotation.x=-Math.PI/2,b.position.set(p.x,.04,p.z);let D=new Map,R=new Map,N=new rn,G=(K,ct,it)=>Math.floor(K/it)+","+Math.floor(ct/it),A=(K,ct,it)=>{let _t=(it===g?"x":"w")+G(K,ct,Kl);if(!D.has(_t)){let Rt=new Ie;Rt.userData={x:(Math.floor(K/Kl)+.5)*Kl,z:(Math.floor(ct/Kl)+.5)*Kl},it.add(Rt),D.set(_t,Rt)}return D.get(_t)},P=(K,ct,{parent:it=u,shadow:_t=!1,material:Rt=qn}={})=>{let bt=new Map;for(let H of ct){let Kt=A(H.x,H.z,it);bt.has(Kt)||bt.set(Kt,[]),bt.get(Kt).push(H)}for(let[H,Kt]of bt){let Ut=new ts(K,Rt,Kt.length);Kt.forEach((Gt,vt)=>{N.position.set(Gt.x,0,Gt.z),N.rotation.set(0,Gt.rot||0,0),N.scale.setScalar(Gt.sc||1),N.updateMatrix(),Ut.setMatrixAt(vt,N.matrix)}),Ut.castShadow=_t,Ut.computeBoundingSphere(),H.add(Ut)}},z=o.map(()=>[[],[],[],[]]),q=o.map(K=>Je[K].thick),F=(K,ct)=>a.some(it=>Math.hypot(K-it.x-Math.sin(it.dir)*24,ct-it.z-Math.cos(it.dir)*24)<52);for(let K=-Es;K<Es;K+=21)for(let ct=-Es;ct<Es;ct+=21){let it=K+y()*17,_t=ct+y()*17,Rt=Math.hypot(it,_t),bt=y(),H=.7+y()*.7,Kt=y()*7;if(Rt>Es-8||Rt<36||c(it,_t).d<Er+7||Math.hypot(it-p.x,_t-p.z)<p.r+5||F(it,_t)||bt<.3)continue;let Ut=Ql(it,_t),Gt=bt<.55?3:bt<.72?0:bt<.88?1:2;if(z[Ut][Gt].push({x:it,z:_t,sc:H,rot:Kt}),Gt===3)continue;let vt=G(it,_t,20);R.has(vt)||R.set(vt,[]),R.get(vt).push({x:it,z:_t,r:q[Ut][Gt]*H})}o.forEach((K,ct)=>{let[it,_t,Rt,bt,H]=Zu[K](),Kt=z[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)<bi),Ut=z[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)>=bi);for(let Gt of Kt){let vt=G(Gt.x,Gt.z,20);R.has(vt)||R.set(vt,[]),R.get(vt).push({x:Gt.x,z:Gt.z,r:q[ct][0]*Gt.sc})}P(it,[...z[ct][0],...Kt],{shadow:!0}),P(it,Ut,{parent:g}),P(_t,z[ct][1],{shadow:!0}),P(Rt,z[ct][2]),bt&&P(bt,z[ct][1],{material:Ss}),H&&P(H,z[ct][2],{material:Ss})});let k=Array.from({length:360},(K,ct)=>({x:Math.sin(ct/360*Math.PI*2)*(Es+2),z:Math.cos(ct/360*Math.PI*2)*(Es+2),rot:ct/360*Math.PI*2}));P(he([[Ft(.4,1.4,.4),14689836,0,.7],[Ft(9,.2,.1),16250094,0,1]]),k);for(let K of a){let ct=kn.width+kn.soft*2,it=kn.len+kn.soft,_t=new xi(ct,it,Math.round(ct/1.25),Math.round(it/1.25)).toNonIndexed(),Rt=_t.attributes.position,bt=[];for(let H=0;H<Rt.count;H++){let Kt=Rt.getX(H),Ut=Rt.getY(H)+it/2,Gt=K.x+Math.sin(K.dir)*Ut+Math.cos(K.dir)*Kt,vt=K.z+Math.cos(K.dir)*Ut-Math.sin(K.dir)*Kt;Rt.setXYZ(H,Gt,h(Gt,vt)+.06,vt);let ae=new wt(Math.abs(Kt)>kn.width/2||Ut>kn.len?16742938:4033535);bt.push(ae.r,ae.g,ae.b)}_t.setAttribute("color",new Yt(bt,3)),_t.computeVertexNormals(),w(_t,M(new Qn({vertexColors:!0,side:Ne})),!0)}let U=$s.map((K,ct)=>{let it=new Ie,_t=185;for(let bt of[-Er-1.2,Er+1.2]){let H=new ne(new yn(.6,8,.6),Qr);H.position.set(bt,4,0),it.add(H)}let Rt=aa("SPEED TRAP",Er*2+3,2.2,"#11141d","#ffd21f");return Rt.position.y=8,Rt.material.side=Ne,it.add(Rt),it.position.set(Math.sin(K)*_t,0,Math.cos(K)*_t),it.rotation.y=K+Math.PI,u.add(it),{k:ct,a:K,far:_t}}),X=new Set((pt.get("wheels"+l)||[]).filter(K=>Number.isInteger(K))),L=[];for(let[K,ct]of $s.entries()){L.push([Math.sin(ct)*80,Math.cos(ct)*80,1.3],[Math.sin(ct)*265,Math.cos(ct)*265,1.3]);let it=ct+Math.PI/3;L.push([Math.sin(it)*bi,Math.cos(it)*bi,1.3]);let _t=a[K*r.ramps.length];L.push([_t.x+Math.sin(_t.dir)*30,_t.z+Math.cos(_t.dir)*30,3.6])}for(L.push([p.x,p.z,1.3]);L.length<24;){let K=y()*Math.PI*2,ct=90+y()*(Es-140),it=Math.sin(K)*ct,_t=Math.cos(K)*ct;c(it,_t).d>25&&!F(it,_t)&&!(R.get(G(it,_t,20))||[]).some(Rt=>Math.hypot(Rt.x-it,Rt.z-_t)<Rt.r+4)&&L.push([it,_t,1.3])}o.forEach((K,ct)=>{let it=Ju[K]();for(let _t=0;_t<200;_t++){let Rt=$s[ct]+(y()-.5)*1.7,bt=70+y()*190,H=Math.sin(Rt)*bt,Kt=Math.cos(Rt)*bt,Ut=c(H,Kt),Gt=Ut.d>24&&!F(H,Kt)&&Math.hypot(H-p.x,Kt-p.z)>p.r+14&&!L.some(([qt,Jt])=>Math.hypot(qt-H,Jt-Kt)<18);for(let qt=-1;qt<=1&&Gt;qt++)for(let Jt=-1;Jt<=1;Jt++)(R.get(G(H+qt*20,Kt+Jt*20,20))||[]).some(B=>Math.hypot(B.x-H,B.z-Kt)<9+B.r)&&(Gt=!1);if(!Gt&&_t<199)continue;let vt=[{x:H,z:Kt,rot:Math.atan2(Ut.x-H,Ut.z-Kt)}];P(it.solid,vt,{shadow:!0}),it.glow&&P(it.glow,vt,{material:Ss});let ae=G(H,Kt,20);R.has(ae)||R.set(ae,[]),R.get(ae).push({x:H,z:Kt,r:5});break}});let J=new Xn(.35,.35,30,8,1,!0),nt=he([[new Tn(.8,.22,8,20),tf],[new $n(.22,8,6),tf],...[0,1,2,3,4].map(K=>{let ct=K/5*Math.PI*2,it=Ft(.14,.75,.14);return it.rotateZ(ct),[it,tf,-Math.sin(ct)*.38,Math.cos(ct)*.38]})]),Z=M(new Ae({color:new wt(1.8,1.8,1.8),vertexColors:!0})),ft=M(new Ae({color:tf,transparent:!0,opacity:.22,depthWrite:!1,blending:ti,side:Ne})),at=L.map(([K,ct,it],_t)=>{let Rt=new Ie,bt=new ne(nt.clone(),Z),H=new ne(J,ft);return bt.position.y=it,H.position.y=it+17,Rt.add(bt,H),Rt.position.set(K,0,ct),Rt.visible=!X.has(_t),u.add(Rt),{n:_t,x:K,y:it,z:ct,group:Rt,spinner:bt}});nt.dispose();let At=(K,ct,it)=>{if(Math.hypot(K,ct)>Es-12||F(K,ct))return!1;for(let _t=-1;_t<=1;_t++)for(let Rt=-1;Rt<=1;Rt++)if((R.get(G(K+_t*20,ct+Rt*20,20))||[]).some(bt=>Math.hypot(bt.x-K,bt.z-ct)<bt.r+it))return!1;return!0},mt=Lx(u,{...Pw[jl[e]?e:"roam"],id:jl[e]?e:"roam",ring:bi,half:Er,spokes:$s,free:At,pave:T,steel:Qr,save:l,random:gn(Bn(r.seed+" events")),traps:U,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),Mt=Ux(u,{rings:r.rings,ring:bi,spokes:$s,random:gn(Bn(r.seed+" traffic"))},s),te={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Wt={...m},ie=new wt,ge=0,ht=null,Tt=null,It=0,Ht=null;return{id:jl[e]?e:"roam",roam:!0,S:[te],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Wt,biomeName:o[0],placeAt:K=>o[Ql(K.x,K.z)],world:u,sky:x,extra:g,wheels:at,found:X,roads:d,lake:p,edge:Es,heightAt:h,events:mt,traffic:Mt,count:()=>`${X.size}/${at.length} wheels, ${mt.won()}/${mt.events.length} events`,surface(K){ge=Ql(K.x,K.z);let ct=Math.hypot(K.x-p.x,K.z-p.z)<p.r,it=Je[o[ge]];te.patch=ct||c(K.x,K.z).d>Er+.5&&Math.hypot(K.x,K.z)>18,Wt.grip=ct?r.lake.grip:it.patchName==="ice"?4.2:it.grip,Wt.patchName=ct?r.lake.word:it.patchName==="ice"?"snow":it.patchName,Wt.dust=it.dust},near(K,ct){let it=[],_t=Math.floor(K/20),Rt=Math.floor(ct/20);for(let bt=-1;bt<=1;bt++)for(let H=-1;H<=1;H++){let Kt=R.get(`${_t+bt},${Rt+H}`);Kt&&it.push(...Kt)}return it.push(...Mt.solids(K,ct)),it},nearestRoad:(K,ct)=>c(K,ct),update(K,ct){let it=mt.update(K,ct,Mt.busy),_t=Mt.update(K,ct,!mt.line);it=it||_t;for(let bt of at)!X.has(bt.n)&&Math.hypot(bt.x-K.x,bt.z-K.z)<3.2&&Math.abs(K.y+1-bt.y)<3&&(X.add(bt.n),pt.set("wheels"+l,[...X]),bt.group.visible=!1,it={text:X.size===at.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${X.size}/${at.length}`,secs:2,tone:880});let Rt=Math.round(Math.hypot(K.vx,K.vz)*3.6);for(let bt of U){let H=K.x*Math.sin(bt.a)+K.z*Math.cos(bt.a),Kt=Math.abs(K.x*Math.cos(bt.a)-K.z*Math.sin(bt.a));if(ht&&Kt<Er+1&&(ht[bt.k]-bt.far)*(H-bt.far)<0&&Rt>40){let Ut=pt.get("trap"+l+bt.k)||0;Rt>Ut&&pt.set("trap"+l+bt.k,Rt),it=mt.record("trap"+bt.k,Rt)}}if(ht=U.map(bt=>K.x*Math.sin(bt.a)+K.z*Math.cos(bt.a)),K.air&&!Tt&&(Tt={x:K.x,z:K.z,t:0}),Tt&&K.air&&(Tt.t+=ct),Tt&&!K.air){let bt=Math.round(Math.hypot(K.x-Tt.x,K.z-Tt.z));if(Tt.t>.45&&bt>=5){let H=pt.get("jump"+l)||0;bt>H&&pt.set("jump"+l,bt),it=mt.record("jump",bt)}Tt=null}return it},moved(){ht=null,Tt=null,mt.stop(),Mt.stop()},frame(K,ct,it,_t,Rt){Mt.frame(K,ct,()=>!it&&!mt.target,_t,Rt),It+=ct;let bt=Je[o[Ql(K.x,K.z)]].air;bt!==Ht&&(Ht=bt,i(bt));for(let H of at)H.spinner.rotation.y=It*2+H.n;for(let H of D.values())H.visible=Math.hypot(H.userData.x-K.x,H.userData.z-K.z)<430;n.fog.color.lerp(ie.set(Je[o[Ql(K.x,K.z)]].fog),Math.min(1,ct*1.5))}}}var Fw="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ox=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>Fw[n%32]).join(""),Up=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Fp=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],tc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",M3=new RegExp(`^(?:roam|roam-isles|${tc})$`);var to=40,Ow=.045;function Bx(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let p=new Float32Array(to*12),u=new Float32Array(to*16),g=[];for(let M=0;M<to-1;M++)for(let w of[0,2]){let _=M*4+w;g.push(_,_+1,_+5,_,_+5,_+4)}let y=new ye;y.setIndex(g),y.setAttribute("position",new Xe(p,3)),y.setAttribute("color",new Xe(u,4));let m=new ne(y,new Ae({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ne,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:f,ribbon:m,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=Ow,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>to-1&&l.trail.shift());let p=[...l.trail,c],u=new wt(c.colour);for(let g=0;g<to;g++){let y=p[Math.max(0,g-(to-p.length))],m=Ct((g-(to-p.length))/p.length,0,1),x=2.2,M=y.x-Math.sin(y.h)*x,w=y.z-Math.cos(y.h)*x,_=.3+m*.55,T=Math.cos(y.h)*_,v=-Math.sin(y.h)*_;l.pos.set([M-T,y.y+.75,w-v,M+T,y.y+.75,w+v,M,y.y+.45,w,M,y.y+1.15,w],g*12);for(let d=0;d<4;d++)l.col.set([u.r,u.g,u.b,m*.8],(g*4+d)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let p of i.keys())l.some(u=>u.id===p)||o(p);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let p of l){let u=i.get(p.id)||r(p.id);a(u,p,h),s.set(p.x,p.y+2.7,p.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,y=Math.max(1,Math.abs(s.z)),m=s.x/(y*f*t.aspect),x=g?-1:s.y/(y*f),M=g?"\u25BC ":m<-.92?"\u25C0 ":m>.92?"\u25B6 ":"";m=Ct(m,-.86,.86),x=Ct(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((m+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let w=Math.hypot(p.x-c.x,p.z-c.z),_=`${M}${p.name} ${w<100?Math.round(w):Math.round(w/10)*10} m`;_!==u.said&&(u.said=_,u.text.textContent=_),u.dot.style.background=p.colour,u.tag.style.opacity=w<9&&!M?.35:1}}}}var zx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",kx=280,qs={go:.15,side:.25,turn:.06,high:.3};function Op(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(kx,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,g=Re(f[0],p[0],u),y=Re(f[1],p[1],u),m=Re(f[2],p[2],u),x=f[3]+Pe(f[3],p[3])*u,M=1/0,w=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let G=(i[N].pos.x-g)**2+(i[N].pos.z-m)**2;G<M&&(M=G,w=N)}o=w;let _=i[o],T=g-_.pos.x,v=m-_.pos.z,d=T*_.r.x+v*_.r.z,b=Ct(Math.round(((o-s)*on+T*_.t.x+v*_.t.z-a)/qs.go),0,255);a+=b*qs.go;let D=y-_.pos.y-zn(_,d)-(T*_.t.x+v*_.t.z)*Bw(i,o),R=b*65536+Ct(Math.round(d/qs.side)+32,0,63)*1024+Ct(Math.round(Pe(Math.atan2(_.t.x,_.t.z),x)/qs.turn)+16,0,31)*32+Ct(Math.round(D/qs.high),0,31);for(let N of[262144,4096,64,1])l+=zx[Math.floor(R/N)%64]}return l}var Bw=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/on:0;function Bp(n,t,e){if(n.length%4||n.length<40||n.length>kx*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+zx.indexOf(f),0);o+=Math.floor(c/65536)*qs.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*qs.side,turn:(Math.floor(c/32)%32-16)*qs.turn,high:c%32*qs.high})}let a=(l,c,h)=>{let[f,p,u,g]=[c-1,c,c+1,c+2].map(y=>r[Ct(y,0,r.length-1)][l]);return p+.5*h*(u-f+h*(2*f-5*p+4*u-g+h*(3*(p-u)+g-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),p=h-f,u=Ct(s+a("gone",f,p)/on,0,i.length-1.001),g=Math.floor(u),y=u-g,m=i[g],x=i[g+1],M=Ct(a("side",f,p),-8,8),w=Math.atan2(m.t.x,m.t.z),_=T=>Re(m.pos[T]+m.r[T]*M,x.pos[T]+x.r[T]*M,y);return[_("x"),Re(m.pos.y,x.pos.y,y)+zn(m,M)+Math.max(0,Re(r[f].high,r[f+1].high,p)),_("z"),w+Pe(w,Math.atan2(x.t.x,x.t.z))*y+Re(r[f].turn,r[f+1].turn,p)]})}var wr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>na.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},zp=Object.keys(wr),zw=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${zp.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${wr[n].glsl};`).join(`
`)}
  return 0.0;
}
`;function Hx(n){let t={uPattern:{value:0},uSecond:{value:new wt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+zw).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );`)},t}var Gx=(n,t,e)=>{n.uPattern.value=Math.max(0,zp.indexOf(t)),n.uSecond.value.set(e)},Vx=(n,t,e,i)=>wr[zp[n.uPattern.value]].look(t,e,i);var kw=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},rf=n=>Object.assign(new bl(n),{onBeforeCompile:kw}),Hw=(n,t)=>new Ae({color:new wt(n).multiplyScalar(t)}),Wx=rf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),nf=rf({color:14278374,metalness:1,roughness:.18}),Gw=new _i({color:1316379,metalness:.2,roughness:.6}),Xx=new _i({color:1052948,roughness:.85}),Vw=Hw(16773583,2.3),Ww=new _i({color:14100014,roughness:.4});function sf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=na.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,g=(h-o)/Math.max(.001,c-r)*p,y=f*f,m=y*f;return(2*m-3*y+1)*o+(m-2*y+f)*u+(-2*m+3*y)*l+(m-y)*g}}var Me=-2.16,We=2.3,Zx={Comet:{width:[[Me,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[We,.8]],shoulder:[[Me,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[We,.47]],deck:[[Me,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[We,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Me,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[We,.96]],shoulder:[[Me,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[We,.72]],deck:[[Me,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[We,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Me,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[We,.6]],shoulder:[[Me,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[We,.4]],deck:[[Me,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[We,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Me,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[We,1]],shoulder:[[Me,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[We,.8]],deck:[[Me,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[We,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Me,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[We,.72]],shoulder:[[Me,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[We,.52]],deck:[[Me,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[We,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Me,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[We,.74]],shoulder:[[Me,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[We,.74]],deck:[[Me,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[We,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Me,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[We,1]],shoulder:[[Me,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[We,.9]],deck:[[Me,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[We,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},Xw=n=>({width:sf(n.width),shoulder:sf(n.shoulder),deck:sf(n.deck)}),Ys=.46,ha=[[1.36,.99],[-1.32,1.05]];function $w(n){let t=.32;for(let[e]of ha){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Ys+Math.sqrt(s*s-i*i)))}return t}function qw({width:n,shoulder:t,deck:e},i){let s=n(i),r=$w(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function ca(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let p=0;p<a-1;p++){let u=h+f*a+p,g=u+1,y=u+a,m=y+1;c>0?o.push(u,g,y,g,m,y):o.push(u,y,g,g,y,m)}}let l=new ye;return l.setAttribute("position",new Yt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function $x(n,t,e){let i=new gi([...n.map(([r,o])=>new gt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new gt(-r,o))]),s=new Vr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function qx(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Fe().compose(new $(i,s,r),new Gi().setFromEuler(new Ai(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Sr(e)]))}}}var ue=(n,t,e)=>new yn(n,t,e),vn=(n,t,e=16,i=n)=>new Xn(n,i,t,e),Yw={};function Zw(n){let t=Zx[n],e=Xw(t),{width:i,deck:s}=e,r=qx(),o=[];for(let v=0;v<=72;v++)o.push(Me+(We-Me)*v/72);let a=o.map(v=>qw(e,v));r.add("trim",ca(a,o,0,3)),r.add("paint",ca(a,o,3,9)),r.add("paint",$x(a[0],Me,!1)),r.add("paint",$x(a.at(-1),We,!0));let l=sf(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let d=l(v),b=s(v)-.02,D=Math.max(0,d-b),R=Math.min(1,D/.5);return[[.86-.06*R,b],[.84-.26*R,b+D*.9],[(.84-.26*R)*.86,b+D*.975],[0,b+D]]});r.add("glass",ca(h,c,0,1)),r.add("paint",ca(h,c,1,2));let f=t.front-.72;r.add("paint",ca(h,c,2,3,v=>v>t.glassTail&&v<f)),r.add("glass",ca(h,c,2,3,v=>v<=t.glassTail||v>=f));for(let v of[-1,1]){let d=Math.max(t.glassTail+.1,-.62),b=s(d);r.add("paint",ue(.05,l(d)-b,.11),v*.71,(l(d)+b)/2-.02,d,0,0,v*.42);for(let D of[-.62,.62])r.add("trim",ue(.012,.42,.018),v*(i(D)+.003),.66,D,0,0,v*-.04);r.add("chrome",ue(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(We)-.43;if(r.add("trim",ue(p*1.85,.05,.24),0,.29,2.2),r.add("trim",ue(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let v of[-1,1])r.add("chrome",vn(.2,.1,20),v*.56,.82,2.14,Math.PI/2-.12),r.add("head",vn(.155,.1,20),v*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",ue(.5,.03,.03),0,.62,2.32),r.add("chrome",ue(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",ue(p*1.8,.2,.04),0,s(We)-.13,2.3);for(let v of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",vn(.115,.05,18),v,s(We)-.13,2.32,Math.PI/2),r.add("head",vn(.09,.05,18),v,s(We)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",ue(.74,.014,.03),0,s(We)+v,2.325)}else if(n==="Wisp")r.add("head",ue(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",ue(.56,.04,.24),v*p/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",ue(.46,.045,.085),v*p/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",ue(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",ue(.05,.035,.5),v*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let d=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",ue(.2,.035,.05),v*(b-.14),d-.03,t.front-.28),r.add("paint",ue(.14,.085,.1),v*b,d,t.front-.28,0,v*.2)}let g=i(Me),y=s(Me)-.16;if(r.add("trim",ue(g*1.8,.26,.05),0,y-.02,Me-.015),n==="Badger"||n==="Pebble")for(let v of[-1,1])for(let d of[0,.15])r.add("brake",vn(.075,.05,16),v*(g-.2),y-.08+d,Me-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let d=0;d<3;d++)r.add("brake",ue(.15,.16,.04),v*(g-.2-d*.2),y,Me-.045);else{if(r.add("brake",ue(g*1.67,.085,.04),0,y+.02,Me-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",ue(.3,.05,.04),v,y-.08,Me-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",vn(.07,.05,16),v*.62,y-.1,Me-.04,Math.PI/2)}r.add("chrome",ue(.44,.12,.02),0,y-.085,Me-.05),r.add("trim",ue(.34,.05,.02),0,y-.085,Me-.055),r.add("trim",ue(1.7,.14,.3),0,.36,Me+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",ue(.035,.13,.36),v,.31,Me);for(let v of[-.55,.55])r.add("chrome",vn(.095,.2),v,.47,Me-.04,Math.PI/2),r.add("trim",vn(.068,.02),v,.47,Me-.145,Math.PI/2);for(let[v,d]of ha)for(let b of[-1,1])r.add("trim",vn(.25,.04,20),b*(d+.08),Ys,v,0,0,Math.PI/2),r.add("caliper",ue(.07,.14,.2),b*(d+.125),Ys+.15,v);if(n==="Comet"){let v=new gi;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let d=new Os(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});d.translate(0,0,-1.04),d.rotateY(-Math.PI/2),r.add("paint",d,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",ue(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",ue(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",ue(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",ue(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ue(1,.05,.09),0,1.57,.02);for(let d of[-.36,-.12,.12,.36])r.add("trim",ue(.19,.14,.09),d,1.65,.02),r.add("head",ue(.14,.09,.02),d,1.65,.07);for(let d of[-1,1])r.add("trim",ue(.36,.32,.04),d*1.02,.3,-1.92);let v=new Tn(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[d]of ha)for(let b of[-1,1])r.add("trim",v,b*(i(d)-.01),Ys-.02,d)}else if(n==="Thumper"){let v=(d,b,D)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let G=d+(b-d)*N/16,A=d+(b-d)*(N+1)/16,P=D(G),z=D(A);r.add("trim",ue(.2,.012,Math.hypot(A-G,z-P)+.012),R*.2,(P+z)/2+.034,(G+A)/2,-Math.atan2(z-P,A-G))}};v(t.front,We-.06,s),v(t.glassTail,f,d=>l(d)-.03),r.add("paint",ue(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ue(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ue(2,.07,.26),0,s(Me)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ue(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",ue(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",ue(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let v of[-1,1])r.add("chrome",ue(.04,.04,.9),v*.42,1.98,-.3);for(let v of[-.62,0])r.add("chrome",ue(.88,.03,.04),0,2,v);r.add("caliper",ue(.66,.22,.44),0,2.12,-.32);for(let v of[-1,1])r.add("trim",ue(.05,.235,.455),v*.2,2.12,-.32);r.add("trim",vn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Wi(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let d of[-1,1])r.add("paint",ue(.1,.34,1.5),d*1.03,1.05,-1.38),r.add("trim",ue(.13,.04,1.52),d*1.03,1.235,-1.38);r.add("paint",ue(2,.34,.09),0,1.05,-2.1),r.add("trim",ue(1.94,.03,1.42),0,.925,-1.38);for(let d of[-1,1])r.add("trim",vn(.05,.72,10),d*.82,1.52,-.86),r.add("trim",vn(.045,.95,10),d*.82,1.45,-1.18,.72);r.add("trim",vn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let d of[-.54,-.18,.18,.54])r.add("trim",vn(.12,.1,14),d,1.98,-.86,Math.PI/2),r.add("head",vn(.095,.1,14),d,1.98,-.84,Math.PI/2);for(let d of[-.42,.42])r.add("chrome",vn(.04,.62,10),d,.62,2.44);for(let d of[.4,.66,.92])r.add("chrome",vn(.04,d>.9?.9:1.5,10),0,d,2.45,0,0,Math.PI/2);r.add("trim",vn(.05,.95,10),1,1.42,.78),r.add("trim",ue(.13,.13,.16),1,1.9,.82);let v=new Tn(.64,.07,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[d]of ha)for(let b of[-1,1])r.add("trim",v,b*(i(d)-.01),Ys-.02,d);r.add("caliper",vn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Tn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let v=new gi;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let d=new Os(v,{depth:.05,bevelEnabled:!1});d.translate(0,0,-.025),d.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",d,b*.9,.96,-1.65),r.add("paint",vn(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Ys,-.08],[Ys,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,d])=>new gt(v,d)),x=new vl(m,24);x.rotateZ(Math.PI/2);let M=qx(),w=t.spokes,_=new Tn(.29,.035,8,24);_.rotateY(Math.PI/2);for(let v of[-1,1]){M.add("rim",_,v*.19);for(let d=0;d<w*2;d++){let b=(Math.floor(d/2)/w+(d%2?.2:-.2)/w)*Math.PI*2;M.add("rim",ue(.035,.27,.15/w+.006),v*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}M.add("rim",vn(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let T=(v,d)=>{let b=new mr(v,d,12,1,!0);return b.translate(0,d/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:T(.2,2),flameInner:T(.11,1.1)}}var Jx=(n,t)=>new Ae({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:ti,depthWrite:!1,side:Ne}),Jw=Jx(16742942,1.8),Kw=Jx(4175103,2.6),jw=new Ci({map:Vs(),color:16722462,transparent:!0,opacity:0,blending:ti,depthWrite:!1});function kp(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=rf({color:t,metalness:.75,roughness:.24,envMap:nf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Yx=85,Qw=new Qn({vertexColors:!0});function tT(n,t,e,i){let s=i.uSecond.value,r=new wt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new wt,c=(f,p,u=0,g=0,y=0,m=1)=>{let x=f.index?f.toNonIndexed():f.clone(),M=x.attributes.position.count,w=new Float32Array(M*3);l.set(p);for(let _=0;_<M;_++)l.toArray(w,_*3);if(p===e)for(let _=0,T=x.attributes.position;_<M;_++)r.copy(l).lerp(s,Vx(i,T.getX(_),T.getY(_),T.getZ(_))).toArray(w,_*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(u,g,y),x.setAttribute("color",new Xe(w,3)),a.push(x)};for(let[f,p]of Object.entries(n.body))o[f]!==void 0&&c(p,o[f],0,t.lift,0);for(let[f,p]of ha)for(let u of[-1,1]){let g=[u*p,Ys*t.wheel,f,t.wheel];c(n.tyre,1052948,...g),c(n.rim,13225430,...g)}let h=new ne(Sr(a).scale(t.size||1,t.size||1,t.size||1),Qw);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function Hp(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Yx-10:Yx);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function ec(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),Gx(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Tr(n=15659509,t=!1,e="Comet"){let i=Zx[e],s=Yw[e]||=Zw(e),r=new Ie,o=new Ie,a=i.size||1;r.add(o);let l=new Ie;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=rf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=Hx(c),f=new _i({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:Gw,glass:Wx,chrome:nf,head:Vw,brake:f,caliper:Ww,rubber:Xx};for(let[x,M]of Object.entries(s.body)){let w=new ne(M,p[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let u=[],g=[];for(let[x,M]of ha)for(let w of[-1,1]){let _=new Ie,T=new Ie;_.position.set(w*M*a,Ys*i.wheel*a,x*a),_.scale.setScalar(i.wheel*a),_.add(T);let v=new ne(s.tyre,Xx);v.castShadow=!0;let d=new ne(s.rim,nf);g.push(d),T.add(v,d),r.add(_),u.push({hub:_,spin:T,front:x>0})}let y=[];for(let x of[-.55,.55]){let M=new Ie;M.position.set(x,.47,Me-.14),M.visible=!1,M.add(new ne(s.flameOuter,Jw),new ne(s.flameInner,Kw)),l.add(M),y.push(M)}let m=new Vi(jw.clone());if(m.position.set(0,s.lamp,Me-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new Ae({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(M=>{M.isMesh&&(M.material=x,M.castShadow=M.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>tT(s,i,c.color,h),body:o,wheels:u,rims:g,flames:y,halo:m,skin:c,brake:f,shiny:[c,Wx,nf]},r}var rs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},eo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Gp={Bronze:1,Silver:2,Gold:3},no=()=>{let n=pt.get("tour");return n&&typeof n=="object"?n:{}},Kx=(n,t)=>{let e=Gp[n]||0;e>(pt.get("rank")||0)&&pt.set("rank",e);let i=no();t.startsWith("tour-")&&e>(i[t]||0)&&pt.set("tour",{...i,[t]:e})},Vp=n=>Object.keys(Gp).find(t=>Gp[t]===n)||"",eT=()=>(pt.get("wheels")?.length||0)+(pt.get("wheels-isles")?.length||0),Wp=n=>{let t=rs[n].need;if(!t)return!0;let e=Object.values(no());return eT()>=t.wheels||t.medal&&(pt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},jx=n=>{let t=rs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Xp=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function Qx(n){return Xp.map(t=>{let e=Tr(t.paint,!1,t.body);return ec(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function nT({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*on/(53.5+17*i)}function t_(n,t){let{S:e,start:i,finish:s}=t,r=nT(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*on));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*on));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+on/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],sT(o,t,h,a/c/c)}}var iT={Gold:.955,Silver:.985,Bronze:1.035};function e_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*iT[r.medal]))}var of=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function sT(n,t,e,i){let{S:s}=t,r=s.length,o=of(s.map((u,g)=>Ct(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let g=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let m=Math.abs(u.off+g*y)<6?u.off+g*y:u.off-g*y;for(let x=-30;x<=22;x++){let M=u.i+x;if(M<0||M>=r)continue;let w=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Re(o[M],m,w*w*(3-2*w))}}let a=s.map((u,g)=>[u.pos.x+u.r.x*o[g],u.pos.z+u.r.z*o[g]]),l=a.map((u,g)=>{let y=a[Math.min(g,r-2)],m=a[Math.min(g,r-2)+1];return Math.atan2(m[0]-y[0],m[1]-y[1])}),c=of(l.map((u,g)=>g?Pe(l[g-1],u)/on:0),3),h=of(c.map((u,g)=>Math.sign(u)*.34*Ct((e[g]*e[g]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=of(e.map((u,g)=>g<r-1?(e[g+1]**2-u*u)/(2*on):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/on*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:p,pull:t.biome.gravity||30}}function af(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*on,p=Math.sign(f)*Ct((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,g=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let m=y===c?y.side:y.plan.line[y.i]+y.dodge,x=g+h.dodge-m;y!==h&&Math.abs(h.i-y.i)*on<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-g,6-g)}lf(h,t)}}function lf(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Re(m[s],m[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Re(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Re(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Re(r.y,o.lift<r.lift-1?r.y:o.y,c)+zn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/on;n.air=!1;for(let m of a.jumps){let x=i-m.at,M=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&M>p&&(p=M,u=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let g=a.h[s]+Pe(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),g+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Ct(n.v*n.v*y/42,-1,1)*.085,f.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let m of f.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=Ct(y*9-n.slip*1.1,-.5,.5))}var fi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],nc={Relaxed:.93,Normal:1,Expert:1.05},n_=[10,7,5,3],io="You",$p=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([io,...Xp.map(e=>e.name)].map(e=>[e,0])),last:[]}),cf=n=>`tour-${fi[n.k].tracks[n.race]}${fi[n.k].how||""}`,ua=n=>n.race>=fi[n.k].tracks.length,rT={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function i_(n,t){let[e,i]=rT[t.medal],s=gn(Bn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*nc[n.level]}function s_(n,t){t.forEach((e,i)=>{n.points[e]+=n_[i]}),n.last=t,n.race++,pt.set("cupNow",ua(n)?null:n)}var qp=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:n_[n.last.indexOf(t)]||0})),so=()=>{let n=pt.get("cups");return n&&typeof n=="object"?n:{}};function r_(n,t){let e=so(),i=fi[n.k].name;t<(e[i]||9)&&pt.set("cups",{...e,[i]:t})}function hf(){let n=pt.get("cupNow"),t=n&&fi[n.k]&&nc[n.level]&&$p(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ua(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Yp={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function o_(n){let t=so(),e=hf();return fi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(f=>`${(i.how==="s"?jr(ui[f-1][1]):Je[ui[f-1][1]]).emoji} ${ui[f-1][0]}`).join(", ");let c=t[i.name],h=c?`${Yp[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var a_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],oT=[14723374,12174550,12154431];function l_(n){let t=null,e=0,i=new $;function s(){t=new Ie,a_.slice(0,3).forEach(({x:o,h:a},l)=>{ni(3.7,a,5.6,1778227,o,a/2,0,t),ni(3.8,.12,5.7,oT[l],o,a-.04,0,t);let c=aa(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:p},u)=>{let{x:g,h:y,z:m=0}=a_[u],x=new $(g,y+.02,m).applyAxisAngle(new $(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var ic=20,uf=["TV","Chase","Low","Above","Free"],c_=["roadside","low","roadside","above","front","roadside","chase","circle"],f_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],h_=10,u_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function d_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,p=0,u=0,g=new $,y=new $;function m(_,T,v){let d=Math.max(0,T),b=1/0;for(let D=d;D<=Math.min(t.n,v);D++){let R=t.S[D].pos,N=(R.x-_[0])**2+(R.z-_[2])**2;N<b&&(b=N,d=D)}return d}let x=(_,T=_.i)=>{let v=t.S[T];return(_.x-v.pos.x)*v.r.x+(_.z-v.pos.z)*v.r.z};function M(_){let T=n.position,v=m([T.x,0,T.z],_.i-10,_.i+10),d=t.S[v],b=x(T,v),D=b-Ct(b,-fe-.3,fe+.3);T.x-=d.r.x*D,T.z-=d.r.z*D,T.y=Math.max(T.y,d.y+zn(d,b)+.5)}function w(_,T,v){h-=v;let d=c==="roadside"&&_.i>u&&Math.hypot(g.x-_.x,g.z-_.z)>46;if(h>0&&!d)return c;let b=D=>t.S.slice(_.i,_.i+D).some(R=>R.tunnel);if(c=c_[l++%c_.length],h=4.2+l*7%5*.4,f=_.h,c==="roadside"){let D=_.i+Math.round(Ct(T*1.5,24,88)/on),R=l%4<2?1:-1,N=0,G=0;for(let A=0;A<24&&!G;A++){let P=D+(A>>1)*2,z=A%2?-R:R;!t.beside.some(([q,F,k])=>F===z&&Math.abs(q-P)<=k)&&!t.S.slice(Math.max(0,P-30),P+4).some(q=>q.lift)&&(N=P,G=z)}if(!G||N>t.n-3||b(N-_.i+14))c="low";else{let A=t.S[N],P=G*(fe+2.6);g.set(A.pos.x+A.r.x*P,A.pos.y+zn(A,P)+1.8+l%3*.9,A.pos.z+A.r.z*P),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/ic)},load(_){({track:t,path:e,tape:i=null,hits:s=[]}=_),l=0,this.seek(0)},seek(_){r=Ct(_,0,this.length),a=0,h=0;let T=Math.floor(r*ic);o=i?i[T][0]:m(e[T],0,t.n)},play(_){return this.paused?!1:r>=this.length?(a+=_)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+_*this.speed),!1)},pose(_,T){let v=Math.min(e.length-2,Math.floor(r*ic)),d=Ct(r*ic-v,0,1),b=k=>e[Ct(k,0,e.length-1)],[D,R,N,G]=[v-1,v,v+1,v+2].map(b),A=Math.hypot(N[0]-R[0],N[2]-R[2])>12;_.x=A?R[0]:u_(D[0],R[0],N[0],G[0],d),_.z=A?R[2]:u_(D[2],R[2],N[2],G[2],d),_.y=A?R[1]:Re(R[1],N[1],d),_.h=R[3]+Pe(R[3],N[3])*d;let P=r>=this.length||A?0:ic;if(_.vx=(N[0]-R[0])*P,_.vz=(N[2]-R[2])*P,_.vy=(N[1]-R[1])*P,!i)return _.i=o=m(R,o-2,o+12),_.drifting=_.air=!1,_.boost=_.steer=_.charge=0,null;let z=i[v],q=i[v+1]||z,F=k=>Re(z[k],q[k],d);return _.i=z[0],_.drifting=!!z[1],_.boost=z[2],_.air=!!z[3],_.steer=F(4),_.charge=z[5],_.lead=F(6),T.roll=F(7),T.pitch=F(8),T.y=F(9),_.drifting&&(_.h-=_.steer*.2),z.slice(h_).map((k,U)=>F(h_+U))},hitsSoFar:()=>s.filter(_=>_.at<=r),film(_,T){let v=Math.hypot(_.vx,_.vz),d=n.aspect<1?1.35:1;f+=Pe(f,_.h)*(1-Math.exp(-7*T)),p+=T*.3;let b=(N,G,A)=>n.position.set(_.x+Math.sin(N)*G*d,_.y+A,_.z+Math.cos(N)*G*d),D=50;y.set(_.x,_.y+.8,_.z);let R=this.shot==="TV"?w(_,v,T):this.shot.toLowerCase();if(R==="roadside")n.position.copy(g),D=Ct(Math.atan(5.5*d/Math.max(4,g.distanceTo(y)))*115,12,62);else if(R==="chase")b(f+Math.PI,7.4,2.7),y.y+=.5,D=62;else if(R==="low")b(f+Math.PI*(x(_)>0?1.2:.8),5,.75),y.x+=Math.sin(_.h)*3,y.z+=Math.cos(_.h)*3,D=66;else if(R==="front")b(f+.35,6.4,1.3),D=56;else if(R==="above")b(f+Math.PI*.85,19,15),D=44;else if(R==="circle")b(p,9.5,2.6),D=52;else{let{yaw:N,up:G,far:A}=this.free,P=Math.cos(G)*A;n.position.set(_.x+Math.sin(N)*P,_.y+.7+Math.sin(G)*A,_.z+Math.cos(N)*P)}["chase","low","front","circle"].includes(R)&&M(_),n.lookAt(y),n.fov=D,n.updateProjectionMatrix()}}}async function p_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var fa={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},m_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,g_=()=>Object.fromEntries(Object.entries(fa).map(([n,[,t]])=>[n,[...t]])),Li=g_();{let n=pt.get("keys");n&&Object.keys(fa).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>m_.test(e)))&&(Li=Object.fromEntries(Object.keys(fa).map(t=>[t,n[t].slice(0,2)])))}var ff=n=>Object.keys(Li).find(t=>Li[t].includes(n));function x_(n,t){if(!m_.test(t))return!1;let e=Li[n][0],i=ff(t);return i===n?Li[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Li[i]=Li[i].filter(s=>s!==t),Li[i].length||(Li[i]=[e])),Li[n][0]=t),pt.set("keys",Li),!0}function __(){Li=g_(),pt.drop(n=>n==="keys")}var y_=null,v_=async()=>{try{y_=await navigator.keyboard?.getLayoutMap?.()}catch{}},Zp={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},aT=n=>(!Zp[n]||Zp[n].length===1&&!n.startsWith("Arrow"))&&y_?.get(n)?.toUpperCase()||Zp[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Hn=n=>[...new Set(Li[n].map(aT))];var b_="BOOTSPRINT1.",ro=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,df=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},da=(n,t,e=()=>!1)=>{let i={...df(n)};for(let[s,r]of Object.entries(df(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&ro(r)&&(i[s]=ro(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Jp=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),pf={tour:da,stats:da,eventWins:da,cups:(n,t)=>da(n,t,()=>!0),events:(n,t)=>da(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>da(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Jp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Jp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Jp(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!ro(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])pf[n]=(t,e)=>ro(e)?ro(t)?Math.max(t,e):e:t;var lT=new RegExp(`^(?:${tc})$`);async function S_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var M_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},cT=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function E_(){let n={best:{}};for(let e in pf){let i=pt.get(e);i!==null&&(n[e]=i)}for(let e of pt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=pt.get(e);ro(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return b_+(typeof CompressionStream=="function"?"z"+M_(await S_(t,new CompressionStream("deflate-raw"))):"p"+M_(t))}async function w_(n){let t=new RegExp(`${b_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=cT(t[2]);if(t[1]==="z"&&(s=await S_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=df(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in pf)if(e[s]!==void 0&&e[s]!==null){let r=pf[s](pt.get(s),e[s]);r!=null&&pt.set(s,r)}let i=0;for(let[s,r]of Object.entries(df(e.best)).slice(0,1e3)){if(!lT.test(s)||!Array.isArray(r)||!r.every(ro)||r[0]<20||r.length>8)continue;let o=pt.get("best4."+s);o&&o.time<=r[0]||(pt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var di=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),A_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Yn=()=>A_(new Date),hT=()=>{let n=new Date;return n.setDate(n.getDate()-1),A_(n)};function Kp(){let n=pt.get("streak");return n&&(n.day===Yn()||n.day===hT())?n.n|0:0}function R_(){let n=pt.get("streak");if(n?.day===Yn())return n.n|0;let t=Kp()+1;return pt.set("streak",{day:Yn(),n:t}),t}function C_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function I_(n){let t=new RegExp(`^#race=(${tc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function jp(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function P_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var pa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},T_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function L_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",u=[`\u{1F525} ${T_(l,"drift boost")}`,c?`\u{1F4A5} ${T_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${pa[r||""]} ${di(s)}, ${o} place`,a.map(g=>pa[g]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var U_=n=>{let t=pt.get(n);return t&&typeof t=="object"?t:{}},ma=U_("stats"),gf=U_("goals"),ga=!1;function xf(){let n=Yn();return gf.day!==n&&(gf={day:n,n:{},done:[]}),gf}function xn(n,t=1){let e=xf();ma[n]=(ma[n]||0)+t,e.n[n]=(e.n[n]||0)+t,ga=!0}function sc(n,t){let e=xf();t>(ma[n]||0)&&(ma[n]=t,ga=!0),t>(e.n[n]||0)&&(e.n[n]=t,ga=!0)}function Js(){!ga||Js.off||(ga=!1,pt.set("stats",ma),pt.set("goals",gf))}function Qp(){ga=!1,Js.off=!0}var $e=n=>ma[n]||0,Zs=n=>n===1?"":"s",D_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Zs(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Zs(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Zs(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Zs(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Zs(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Zs(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Zs(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Zs(n)} in free roam`,[1,2]],...Object.entries(Je).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Zs(e)} in ${t.label}`,[1,2]])];function _f(){let n=xf(),t=gn(Bn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=D_[Math.floor(t()*D_.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function tm(){let n=_f().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)xf().done.push(t.i),xn("stars");return n.length&&Js(),n}var oo=()=>Math.floor($e("stars")),uT=()=>(pt.get("wheels")?.length||0)+(pt.get("wheels-isles")?.length||0),mf=(n,t=1)=>Object.entries(no()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,N_=()=>Object.values(so()).filter(n=>n===1).length,fT=[["\u{1F3C1}","First Finish","Finish a race",()=>$e("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>$e("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>$e("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>$e("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>$e("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>$e("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>$e("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>$e("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>$e("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>$e("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>$e("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${ui.length} tracks`,()=>mf(""),ui.length],["\u{1F947}","Golden",`Win gold on all ${ui.length} tracks`,()=>mf("",3),ui.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>mf("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>mf("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",N_,1],["\u{1F451}","Clean Sweep",`Win all ${fi.length} cups`,N_,fi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",uT,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(pt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>$e("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>$e("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>$e("duels"),10]],rc=()=>fT.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function em(){let n=pt.get("badges")||[],t=rc().filter(e=>e.won&&!n.includes(e.name));return t.length&&pt.set("badges",[...n,...t.map(e=>e.name)]),t}function F_(){pt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of pt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=pt.get(e);i?.path&&pt.set(e,{time:i.time,splits:i.splits})}}var dT={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},oc=[56,20,56],O_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},pT=O_.rain.drops,mT=120,nm=30,im=1400;function B_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(U,X)=>{let L=Math.random()*Math.PI*2,J=4+Math.random()*7;i.set([Math.cos(L)*J,Math.sin(L)*J*.65,X],U*3)};for(let U=0;U<70;U++)r(U,-5-Math.random()*40);let o=new ye;o.setAttribute("position",new Xe(s,3));let a=new fr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Hr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:mT},()=>{let U=new Vi(new Ci({map:Vs(),transparent:!0,depthWrite:!1}));return U.visible=!1,n.add(U),{m:U,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new xi(.38,1);h.rotateX(-Math.PI/2);let f=new ts(h,new Ae({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),im);f.frustumCulled=!1,f.count=0,n.add(f);let p=[null,null],u=new rn,g=new $,y=new Float32Array(nm*6),m=new ye;m.setAttribute("position",new Xe(y,3));let x=new Hr(m,new fr({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:ti}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:nm},()=>({p:new $,v:new $,life:0})),w=0,_=0,T=0,v=420,d=Float32Array.from({length:v*4},()=>Math.random()),b=new Float32Array(v*3),D=new ye;D.setAttribute("position",new Xe(b,3));let R=new Us({map:Vs(),transparent:!0,depthWrite:!1,opacity:.85}),N=new dr(D,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let G=null,A=0,P=new Float32Array(pT*6),z=new ye;z.setAttribute("position",new Xe(P,3));let q=new Hr(z,new fr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));q.frustumCulled=!1,q.visible=!1,n.add(q);let F=null,k=(U,X)=>(U%X+X)%X;return{air(U){if(F=O_[U]||null,F&&q.material.color.set(F.color).multiplyScalar(F.bright),G=dT[U]||null,!G)return;let[X,L,,,J,nt]=G;R.color.set(X).multiplyScalar(nt?2:1),R.size=L*2,R.blending=nt?ti:vr,R.needsUpdate=!0,D.setDrawRange(0,J)},drift(U,X,L,J){if(q.visible=!!F&&L,A+=U,q.visible){let{box:mt,up:Mt,speed:te,drift:Wt,tail:ie}=F,ge=Math.floor(F.drops*(J?.4:1)),ht=[X.x,X.y+Mt,X.z];z.setDrawRange(0,ge*2);for(let Tt=0;Tt<ge;Tt++){let It=d[Tt*2%d.length],Ht=d[(Tt*2+1)%d.length],K=d[Tt*3%d.length],ct=te*(1+It*.32),it=[It*97*mt[0]/44+A*Wt[0],Ht*61*mt[1]/22-A*ct,K*83*mt[2]/44+A*Wt[1]];for(let _t=0;_t<3;_t++)it[_t]=ht[_t]+k(it[_t]-ht[_t],mt[_t])-mt[_t]/2;P.set([it[0],it[1],it[2],it[0]+ie[0],it[1]+ie[1],it[2]+ie[2]],Tt*6)}z.attributes.position.needsUpdate=!0}if(N.visible=!!G&&L,!N.visible)return;let[,,nt,Z,ft,,at=0]=G,At=[X.x,X.y+2,X.z];for(let mt=0;mt<ft;mt++){let Mt=d[mt*4],te=d[mt*4+1],Wt=d[mt*4+2],ie=.7+d[mt*4+3]*.6,ge=[Mt*oc[0]+A*at*ie+Math.sin(A*ie+Mt*40)*Z,te*oc[1]-A*nt*ie,Wt*oc[2]+Math.cos(A*ie*.8+Wt*40)*Z];for(let ht=0;ht<3;ht++)b[mt*3+ht]=At[ht]+k(ge[ht]-At[ht],oc[ht])-oc[ht]/2}D.attributes.position.needsUpdate=!0},puff(U,X,L,J,nt=0,Z=1,ft=0,at=.7,At=2,mt=.6,Mt=.65){let te=c[w++%c.length];te.m.position.set(U,X,L),te.m.scale.setScalar(mt),te.m.material.color.set(J),te.m.visible=!0,te.v.set(nt,Z,ft),te.life=te.max=at,te.grow=At,te.alpha=Mt},mark(U,X,L,J){g.set(X,L+.06,J);let nt=p[U];if(!nt||nt.distanceTo(g)>6){p[U]=g.clone();return}let Z=nt.distanceTo(g);Z<.7||(u.position.copy(nt).lerp(g,.5),u.lookAt(g),u.scale.set(1,1,Z*1.05),u.updateMatrix(),f.setMatrixAt(_++%im,u.matrix),f.count=Math.min(_,im),f.instanceMatrix.needsUpdate=!0,nt.copy(g))},lift(){p[0]=p[1]=null},spark(U,X,L,J,nt){let Z=M[T++%nm];Z.p.set(U,X,L),Z.v.set(J+(Math.random()-.5)*9,2+Math.random()*5,nt+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(U=>{U.life=0,U.m.visible=!1}),M.forEach(U=>U.life=0),_=f.count=0,this.lift()},streak(U,X,L){if(a.opacity=L,l.visible=L>.01,!!l.visible){for(let J=0;J<70;J++){i[J*3+2]+=X*U*1.4,i[J*3+2]>-3&&r(J,-35-Math.random()*10);let nt=i[J*3],Z=i[J*3+1],ft=i[J*3+2];s.set([nt,Z,ft,nt,Z,ft-X*.06],J*6)}o.attributes.position.needsUpdate=!0}},update(U){for(let X of c)X.life<=0||(X.life-=U,X.m.position.addScaledVector(X.v,U),X.m.scale.addScalar(X.grow*U),X.m.material.opacity=Math.max(0,X.life/X.max)*X.alpha,X.m.visible=X.life>0);M.forEach((X,L)=>{X.life>0&&(X.life-=U,X.v.y-=22*U,X.p.addScaledVector(X.v,U));let J=X.life>0?.025:0;y.set([X.p.x,X.p.y,X.p.z,X.p.x-X.v.x*J,X.p.y-X.v.y*J,X.p.z-X.v.z*J],L*6)}),m.attributes.position.needsUpdate=!0}}}function z_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,g,y,m)=>{t.save(),t.translate(u,g),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,g,y){let m=w=>i/2-(w-u.x)*h,x=w=>s/2-(w-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[w,_]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=_;for(let T of c.roads)t.beginPath(),T.forEach(([v,d],b)=>b?t.lineTo(m(v),x(d)):t.moveTo(m(v),x(d))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let _=m(w.px??w.x),T=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&_>-5&&_<i+5&&T>-5&&T<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(_,T,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let v=0;v<=8;v++){let d=w.from+(w.to-w.from)*v/8;t.lineTo(m(Math.sin(d)*w.r),x(Math.cos(d)*w.r))}t.stroke()}}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(m(M.x),7,i-7),Ct(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let _=Ct(m(w.x),5,i-5),T=Ct(x(w.z),5,s-5),v=_===m(w.x)&&T===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(_,T,v?3.6:2,0,Math.PI*2),t.fill()}for(let w of y)t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(m(w.x),7,i-7),Ct(x(w.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();f(i/2,s/2,u.h,g)}return{load(u){if(c=u.roam?u:null,c)return;let g=u.S.slice(u.start,u.finish).map(b=>b.pos),y=g.map(b=>b.x),m=g.map(b=>b.z),x=Math.min(...y),M=Math.max(...y),w=Math.min(...m),_=Math.max(...m),T=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,_-w));a=b=>i/2-(b.x-(x+M)/2)*T,l=b=>s/2-(b.z-(w+_)/2)*T;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=b,v.strokeStyle=D,v.beginPath(),g.forEach((R,N)=>N?v.lineTo(a(R),l(R)):v.moveTo(a(R),l(R))),v.stroke();let d=g.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(d)-5,l(d)-3,10,6)},draw(u,g,y){if(c)return p(u,y,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of g)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,y)}}}var Ge,Di,pc,lc,cc,hc,sm,rm,om,uc,am,lm,cm,hm,um,fc,dc,yf,Si={muted:!!pt.get("muted"),volume:Ct(pt.get("volume")??.7,0,1)};function vf(n){Object.assign(Si,n),pt.set("muted",Si.muted),pt.set("volume",Si.volume),Di&&(Di.gain.value=Si.muted?0:Si.volume*1.4)}var Gn=(n,t,...e)=>{let i=n==="gain"?Ge.createGain():Ge.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},ac=()=>{let n=Ge.createBufferSource();return n.buffer=pc,n.loop=!0,n.start(),n};function fm(){if(Ge)return void(Ge.state==="suspended"&&Ge.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ge=new n,Di=Gn("gain",{}),Di.connect(Ge.destination),vf({}),hc=Gn("lowpass",{frequency:600}),sm=Gn("gain",{gain:0}),hc.connect(sm).connect(Di),lc=Ge.createOscillator(),lc.type="sawtooth",lc.connect(hc),lc.start(),cc=Ge.createOscillator(),cc.type="square";let t=Gn("gain",{gain:.35});cc.connect(t).connect(hc),cc.start(),fc=Ge.createOscillator(),fc.type="sawtooth",dc=Gn("gain",{gain:0}),yf=Ge.createStereoPanner?.(),fc.connect(Gn("lowpass",{frequency:900})).connect(dc),(yf?dc.connect(yf):dc).connect(Di),fc.start(),pc=Ge.createBuffer(1,Ge.sampleRate,Ge.sampleRate);let e=pc.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;rm=Gn("bandpass",{frequency:1250,Q:14}),om=Gn("bandpass",{frequency:2100,Q:18}),uc=Gn("gain",{gain:0}),ac().connect(rm).connect(uc),ac().connect(om).connect(uc),uc.connect(Di),am=Gn("gain",{gain:0}),ac().connect(Gn("highpass",{frequency:2600})).connect(am).connect(Di),cm=Gn("bandpass",{frequency:500,Q:.7}),lm=Gn("gain",{gain:0}),ac().connect(cm).connect(lm).connect(Di),um=Gn("bandpass",{frequency:2400,Q:.4}),hm=Gn("gain",{gain:0}),ac().connect(um).connect(hm).connect(Di)}var k_=()=>({ac:Ge,master:Di,noise:pc,silent:Si.muted||!Si.volume});function an(n,t=.15,e=.08){if(!Ge||Si.muted)return;let i=Ge.createOscillator(),s=Gn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ge.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ge.currentTime+t),i.connect(s).connect(Di),i.start(),i.stop(Ge.currentTime+t)}function H_(){if(!Ge||Si.muted)return;let n=Ge.currentTime,t=Ge.createBufferSource(),e=Gn("bandpass",{Q:1.3}),i=Gn("gain",{gain:0});t.buffer=pc,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Di),t.start(n),t.stop(n+.95)}function Mf(n,t=99,e=0,i=0,s=0){if(!Ge)return;let r=Ge.currentTime,{gear:o,rpm:a}=ju(i*3.6);fc.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),dc.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),yf?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function G_(n,t){Ge&&(um.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ge.currentTime,.1),hm.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ge.currentTime,.15))}function bf(n,t=0,e=0,i=!1,s=!1){if(!Ge)return;n||Mf(!1);let r=Ge.currentTime,o=(h,f,p=.04)=>h.setTargetAtTime(f,r,p),{gear:a,rpm:l}=ju(t*3.6),c=42+l*118+a*6+(i?22:0);o(lc.frequency,c),o(cc.frequency,c*.5),o(hc.frequency,380+l*900),o(sm.gain,n?.04+l*.02:0),o(rm.frequency,1150+e*250+Math.random()*120),o(om.frequency,2e3+Math.random()*220),o(uc.gain,n?e*.5:0,.05),o(am.gain,n&&s?.07:0,.02),o(cm.frequency,400+t*10),o(lm.gain,n?i?.09:t*6e-4:0,.08)}var mc=[0,2,3,5,7,8,10],V_=[0,2,4,5,7,9,11],W_=[0,2,3,5,7,9,10],Sf={woods:{bpm:124,key:45,scale:mc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:W_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:mc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:V_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:mc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:V_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:mc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:W_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:mc,chords:[0,6,3,4],warm:1,swing:.12}},gT=n=>440*2**((n-69)/12);function mm(n,t,e){let i=(m,x)=>{let M=n.createGain();return M.gain.value=m,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,M,w,_,T,v,d=0,b=0,D=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),G=i(0);if(R.type=m,R.frequency.value=x,R.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(T,M),N.frequency.exponentialRampToValueAtTime(Math.max(90,T*.35),M+w),G.gain.setValueAtTime(1e-4,M),G.gain.linearRampToValueAtTime(_,M+D),G.gain.setValueAtTime(_,M+Math.max(D,w*.55)),G.gain.exponentialRampToValueAtTime(1e-4,M+w),R.connect(N).connect(G).connect(v),d){let A=i(d,a);G.connect(A)}R.start(M),R.stop(M+w+.02)},f=(m,x,M,w,_)=>{let T=n.createBufferSource(),v=n.createBiquadFilter(),d=i(0);T.buffer=e,v.type=w,v.frequency.value=_,d.gain.setValueAtTime(M,m),d.gain.exponentialRampToValueAtTime(1e-4,m+x),T.connect(v).connect(d).connect(o),T.start(m,m*7.3%.5),T.stop(m+x+.02)},p=(m,x)=>{let M=n.createOscillator(),w=i(0);M.frequency.setValueAtTime(150,m),M.frequency.exponentialRampToValueAtTime(46,m+.11),w.gain.setValueAtTime(x,m),w.gain.exponentialRampToValueAtTime(1e-4,m+.24),M.connect(w).connect(o),M.start(m),M.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},u=null,g="";function y(m){let x=gn(Bn("tune "+m)),M=()=>{let T=2+Math.floor(x()*4);return Array.from({length:16},(v,d)=>x()>(d%4===0?.85:d%2===0?.5:.14)?null:(T=Ct(T+Math.floor(x()*5)-2,0,9),T))},[w,_]=[M(),M()];u=[w,w,_,w],g=m,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,M,w,_){w!==g&&y(w);let T=Sf[M]||Sf.woods,v=60/T.bpm,d=m%16,b=Math.floor(m/16),D=T.chords[b%4];a.delayTime.setValueAtTime(v*.75,x),d%2&&(x+=T.swing*v/4);let R=(A,P=0)=>gT(T.key+12*P+T.scale[(A%7+7)%7]+12*Math.floor(A/7)),N=[0,2,4,5,7,9,11];if(d===0)for(let A of[0,2,4])for(let P of[-7,7])h("sawtooth",R(D+A,1),x,v*3.95,.022,620*T.warm+_*700,r,0,P,.12);(_>.1||d%2===0)&&h("square",R(D+[0,2,4,7][u.picks[d]],2),x,v*.3,_>.1?.024:.016,(900+_*1500)*T.warm,r,.5),_>.1&&(d%2===0&&h("sawtooth",R(D,d%8===6?1:0),x,v*.42,.1,340+_*260,r),f(x,d%4===2?.09:.03,d%4===2?.05:.022,"highpass",8200)),_>.3&&(d%4===0&&p(x,.42),d%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&d>12&&f(x,.08,.04+(d-12)*.02,"bandpass",1500));let G=u[b%4][d];if(_>.6&&G!==null&&b%8<4+(_>.85?4:0)){let A=R(D+N[G%7]%7+(G>6?7:0),2);h("triangle",A,x,v*.85,.06,2600,s,.45),h("sawtooth",A,x,v*.7,.014,1900*T.warm,s,.3,6)}},beat:m=>60/(Sf[m]||Sf.woods).bpm/4}}var ao={volume:Ct(pt.get("music")??.5,0,1)},Ef=null,wf=null,xa=null,dm=0,_a=0,pm={place:"woods",seed:"",heat:0,muffled:!1};function gm(n){ao.volume=Ct(n,0,1),pt.set("music",ao.volume),wf&&(wf.gain.value=ao.volume*1.1)}function X_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=k_();if(s){if(Ef||(xa=s.createBiquadFilter(),xa.type="lowpass",xa.frequency.value=12e3,wf=s.createGain(),xa.connect(wf).connect(r),Ef=mm(s,xa,o),gm(ao.volume)),pm.muffled!==i&&xa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),pm.place!==n&&(dm=Math.ceil(dm/16)*16),pm={place:n,seed:t,heat:e,muffled:i},a||!ao.volume||document.hidden||s.state!=="running"){_a=0;return}for(_a<s.currentTime&&(_a=s.currentTime+.05);_a<s.currentTime+.2;)Ef.step(dm++,_a,n,t,e),_a+=Ef.beat(n)}}function $_(n){let t=pt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Hn("gas").join(" or ")} just before GO`,drift:`Tap ${Hn("drift")[0]}${l?` or ${Hn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Hn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,V("#tip").textContent=o?i[o]:"",V("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,pt.set("learned2",t))},hide:()=>r("")}}var lo=[{title:"Speed up",keys:()=>`Hold ${Hn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Hn("left").join(" or ")} and right with ${Hn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Hn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:"Go faster than 80 km/h first, and keep steering the same way.",need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Hn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Hn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],xT=14,_T=1.3;function q_({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=lo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},lo[e]?.begin?.(l)};return{get at(){return e},steps:lo.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=lo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=lo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=lo[e],u=p.need(c,i)&&i.secs>1.2,g=u?"Nice!":o(f)+(p.help&&i.secs>xT?" "+p.help:"");g!==r&&(r=g,V("#lesson").className=u?"good":"",V("#lessonStep").textContent=`${e+1} of ${lo.length}: ${p.title}`,V("#lessonText").textContent=g),u&&(s=_T,n(e))}}}function Y_(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yT=new Xr(-1,1,1,-1,0,1),xm=class extends ye{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},vT=new xm,Ar=class{constructor(t){this._mesh=new ne(vT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Tf=class extends Ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof On?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new On({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ar(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gc=class extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Af=class extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new gt);this._width=i.width,this._height=i.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tf(ya),this.copyPass.material.blending=Bs,this.timer=new Rl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}gc!==void 0&&(o instanceof gc?i=!0:o instanceof Af&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cf=class extends Ni{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Z_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var va=class n extends Ni{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new _n(r,o,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new _n(r,o,{type:Rn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Z_;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new On({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(ya.uniforms),this.blendMaterial=new On({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,premultipliedAlpha:!0,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new Ae,this._fsQuad=new Ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new On({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new On({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};va.BlurDirectionX=new gt(1,0);va.BlurDirectionY=new gt(0,1);var xc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var If=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gs.clone(xc.uniforms),this.material=new Jo({name:xc.name,uniforms:this.uniforms,vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader}),this._fsQuad=new Ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Dl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _m=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],J_=n=>_m.filter(([t,e],i)=>!i||_m[i-1][0]!==t||Math.min(n,_m[i-1][1])!==Math.min(n,e));function K_(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Pf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},co=["shadows","glow","shake","particles"];function j_(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Q_({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=_=>({level:_,...Pf[_],shake:s}),o=pt.get("gfx"),a=o&&Pf[o.level]&&co.every(_=>typeof o[_]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(co.map(_=>[_,o[_]]))}:r(j_()),h=null,f=()=>Math.floor(Date.now()/864e5),p=7,u=null;function g(){let _=J_(devicePixelRatio||1),T=pt.get("autogfx"),v=T&&f()-T.day<p?_.findIndex(([D,R])=>D===T.level&&R===T.sharp):-1,d=v>=0?v:_.findIndex(D=>D[0]===j_()),b=([D,R])=>Object.assign(c,r(D),{sharp:R});b(_[d]),u=v>=0&&T.settled?null:K_(_,d,(D,R)=>{b(D),pt.set("autogfx",{level:D[0],sharp:D[1],settled:R,day:f()}),M()})}a||g();let y=null,m=null;function x(){y=new Rf(n,new _n(1,1,{type:Rn,samples:4}));let _=new va(new gt(256,256),.55,.4,1.75),T=_.materialHighPassFilter;T.fragmentShader=T.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),T.fragmentShader=T.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Cf(t,e)),y.addPass(_),y.addPass(new If)}function M(){let _=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(_),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(_),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let w=()=>{l=!0,pt.set("gfx",Object.fromEntries(["level",...co].map(_=>[_,c[_]])))};return{settings:c,watch(_){h=_,_(c)},get chosen(){return l},get match(){return co.every(_=>_==="shake"||c[_]===Pf[c.level][_])?c.level:""},pick(_){Object.assign(c,Pf[_],{level:_}),w(),M()},toggle(_,T){c[_]=T,w(),M()},automatic(){l=!1,pt.set("gfx",null),pt.set("autogfx",null),g(),M()},report(_){return!l&&!!u?.report(_)},reflections(_){let T=new kr,[v,d,b]=_.sky.map(k=>new wt(k)),D=new wt(_.ground),R=new wt,N=new $n(20,32,24),G=N.attributes.position,A=[];for(let k=0;k<G.count;k++){let U=G.getY(k)/20;U<0?R.copy(D).multiplyScalar(.45):U<.25?R.lerpColors(b,d,U*4):R.lerpColors(d,v,Math.min(1,(U-.25)*2)),A.push(R.r,R.g,R.b)}N.setAttribute("color",new Yt(A,3)),T.add(new ne(N,new Ae({vertexColors:!0,side:An})));let P=(k,U)=>new Ae({color:new wt(k).multiplyScalar(U)}),z=new ne(new $n(2.6,12,8),P(_.sun,6));z.position.set(8,6,16),T.add(z);for(let k of[-12,12]){let U=new ne(new yn(.5,1.6,22),P(16777215,2));U.position.set(k,9,0),T.add(U)}let q=new sa(n),F=q.fromScene(T,.02);return q.dispose(),T.traverse(k=>{k.geometry?.dispose(),k.material?.dispose()}),m?.dispose(),m=F,m.texture},render(){c.glow?y.render():n.render(t,e)}}}var qe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},ym={roll:[95,11],pitch:[120,13],heave:[190,13]},ir;try{ir=new Xu({canvas:V("#game"),antialias:!0})}catch(n){throw V("#nogl").hidden=!1,n}ir.shadowMap.enabled=!0;ir.shadowMap.type=$r;ir.toneMapping=Yr;ir.toneMappingExposure=1;Xs.anisotropy=ir.capabilities.getMaxAnisotropy();var Ln=new kr,Ee=new ai(62,1,.5,1600),wm=new El(14478591,5591103,2.3);Ln.add(wm);Ln.add(new Al(16765600,.35));var ls=new Tl(16763024,3.3);Object.assign(ls.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ls.shadow.bias=-4e-4;ls.shadow.normalBias=.03;ls.shadow.radius=1.5;Ln.add(ls,ls.target);var un=Q_({renderer:ir,scene:Ln,camera:Ee,sun:ls}),Pn=matchMedia("(prefers-reduced-motion: reduce)").matches,dy=z_(V("#map")),bT=Px(V("#tach")),Oi=rs[pt.get("car")]&&Wp(pt.get("car"))?pt.get("car"):"Comet",Vn=Tr(16777215,!1,Oi);Vn.rotation.order="YXZ";var py=Tr(16777215,!0);Ln.add(Vn,py);var be=Qx(Ln),Ke=B_(Ln,Ee),ii={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},Tm={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Am=n=>fi.find(t=>t.prize===n),Xf=n=>!Am(n)||so()[Am(n).name]===1,er=ii[pt.get("paint")]&&Xf(pt.get("paint"))?pt.get("paint"):"White",my=()=>rc().filter(n=>n.won).length,ST=n=>my()>=wr[n].need,wa=wr[pt.get("pattern")]&&ST(pt.get("pattern"))?pt.get("pattern"):"Plain",Ec=ii[pt.get("second")]&&Xf(pt.get("second"))?pt.get("second"):"Blue",Pa=(n=ii[er],t=wa,e=ii[Ec])=>ec(Vn,n,t,e);Pa();var je={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Rm=1/3,si=matchMedia("(pointer: coarse)").matches,Ir=$_(si),ET=n=>{si&&!Pn&&navigator.vibrate?.(n)},as=pt.get("auto")??si,zf=pt.get("matched")??!0,kf=pt.get("help")??!0,tr=pt.get("brakeDrift")??!0,Fi=I_(location.hash),Q=null,$t="menu",Cc={boosts:0,crashes:0},S,Pr,wc,Ui,Le=0,Ve=0,ws=0,Ta=0,Cm=0,As=0,Ma=null,Hf=new $,Wn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ba=0,vc=0,Mc=0,Ff=0,vm=0,ty=0,js=0,bc=0,Sc=0,Tc=0,ey=0,Bm=!1,se=null,Ic=null,Rr=new Map,wT=Bx(Ln,Ee,V("#tags")),qi=null,Ac=()=>se||qi?[]:be,La=()=>se?[...se.peers.values()].filter(n=>n.p&&n.k===Q.id):[],Im=0,pi=(n,t=1.4)=>{V("#msg").textContent=n,Cm=t},Da=n=>"best4."+n;pt.drop(n=>/^best[23]?\./.test(n));var gy=[-1.05,1.05];function zm(n){if(Q?.id===n)return;Q=n.startsWith("roam")?Fx(Ln,Q,n,e=>Ke.air(e),be):Cx(Ln,n,Q),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[Q.biome.storm]||Q.biome.air),Q.roam||t_(be,Q);for(let e of be)e.car.visible=!Q.roam&&!se,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!Q.roam),dy.load(Q),ls.color.set(Q.biome.light),wm.color.set(Q.biome.fill[0]),wm.groundColor.set(Q.biome.fill[1]),ls.intensity=3.3*(Q.biome.dim||1);let t=Ic=un.reflections(Q.biome);for(let e of Rr.values())Xm(e,t);for(let e of[Vn,...be.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Qr.envMap=t,Qr.needsUpdate=!0,Q.wet&&(Q.wet.envMap=t,Q.wet.envMapIntensity=.8),xy(un.settings)}function xy({detail:n}){Q&&(Q.extra.visible=n);for(let t of[Vn,...be.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}un.watch(xy);function Fa(n){let t=Q.S[n];S={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Wn)Wn[e]=0;Tc=0,Hf.set(S.x-t.t.x*9,S.y+4.2,S.z-t.t.z*9),js=S.h,bc=0,ba=S.y,vc=Mc=Ff=0}var De=null,$f=l_(Ln),mi=null;function TT(){let n=Fi?.id===Q.id?Fi.ghost:null,t=Object.keys(rs)[n?.car],e=Object.keys(ii)[n?.paint];mi&&(Ln.remove(mi.car),mi=null);let i=t&&e&&Bp(n.run,Fi.time,Q);i&&(mi={path:i,colour:e,car:Tr(ii[e],!0,t)},Ln.add(mi.car))}function Dn(n){fm(),zm(n),De&&n!==cf(De)&&(De=null);for(let t of be)t.form=De?i_(De,t):1;!De&&!Q.roam&&zf&&e_(be,pt.get("pace")??1.2,pt.get(Da(n))?.time),$f.hide(),TT(),Jf(),Dm++,_y(n==="lesson"),Ui=Q.roam?null:pt.get(Da(n)),Cc={boosts:0,crashes:0},V("#split").textContent="",Pr=[],Zf=[],Hm=[],wc=[],Le=0,Ve=Q.roam||qi?0:3,ws=0,Ta=Q.start,Ma=null,As=0,Fa(Q.roam?0:Q.start-3),Ke.clear(),Q.roam||af(be,Q,0),Uc(),nr=0;for(let t of be)Q.roam||(t.car.visible=!se&&!qi),t.ahead=!1;$t="race",ln(null),V("#where").textContent=Q.roam?"":(De?`Race ${De.race+1} of ${fi[De.k].tracks.length}: `:"")+Q.name+Yf(Q),Q.roam?(Q.moved(),pi("Find the gold wheels",2.2)):qi||pi("3",1),an(440)}function _y(n){document.body.classList.toggle("lesson",n),qi=n?q_({done:()=>{an(660,.12),an(880,.25)},over:()=>{pt.set("lesson",!0),Oa(),ln("taught")}}):null}function AT(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;Fa(Q.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),ws=0,Ta=Q.start,Pr=[],Zf=[],Le=0,pi("Round again",1)}function yy(n,t,e){let{nitro:i}=S;Fa(0),Object.assign(S,{x:n,z:t,h:e,nitro:i}),js=e,Hf.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),Q.moved(),Ke.clear()}function qf(){let{nitro:n,x:t,z:e}=S;if(Q.roam){let i=Q.nearestRoad(t,e);yy(i.x,i.z,i.h)}else Fa(Ta);S.nitro=n,qi?.did("reset"),an(220),pi(Q.roam?"Back on the road":"Back to checkpoint")}var os=(n,t="")=>{S.boost=Math.max(S.boost,n),S.punch=1,t&&pi(t,.9),ny[t]&&xn(ny[t]),H_()},ny={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Nc(){if(!($t!=="race"||Ve>0)){if(S.nitro<Rm-.001){pi("DRIFT TO FILL NITRO",.7),an(150,.08);return}S.nitro=Math.max(0,S.nitro-Rm),Ir.learn("nitro"),qi?.did("nitro"),os(Math.min(2.6,Math.max(0,S.boost)+1.3),"NITRO")}}function Lf(n){let t=S.charge;S.drifting=!1,S.charge=0,S.latch=0,!(!n||t<qe.longDrift)&&(Ir.learn("drift"),qi?.did("boost"),Cc.boosts++,t>2.4?os(1.7,"MEGA BOOST"):t>1.7?os(1.2,"SUPER BOOST"):os(.8,"BOOST"))}function Uc(){for(let n of Q.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(Q.S[n.i].t.x,Q.S[n.i].t.z),0)}var nr=0,vy=()=>1+(se?La().filter(n=>n.p[6]>S.i).length:be.filter(n=>n.i>S.i).length),Aa=n=>n+(["th","st","nd","rd"][n]||"th");function RT(){if(se)return"";let n=be.filter(i=>i.i>S.i).sort((i,s)=>i.i-s.i)[0],t=n||[...be].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[S.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Mm(n,t,e,[i,s],r){Wn[t]+=((e-Wn[n])*i-Wn[t]*(Pn?2*Math.sqrt(i):s))*r,Wn[n]+=Wn[t]*r}function My(n,t,e){if(Q.roam&&S.vy>2&&S.y+S.vy*n>t+.008||S.y>t+.25||S.air&&S.y+S.vy*n>t){S.air=!0,S.airTime+=n,S.vy-=(Q.biome.gravity||30)*n,S.y=Math.max(t,S.y+S.vy*n);return}if(S.air&&S.airTime>.25){if(un.settings.particles)for(let s=0;s<10;s++)Ke.spark(S.x,S.y+.2,S.z,S.vx*.6,S.vz*.6);an(90,.2),As=.35,Wn.yV-=Math.min(3.4,-S.vy*.22),Wn.pitchV+=Math.min(.7,-S.vy*.05),Math.abs(Pe(S.h,e))<.25&&S.airTime>.45&&os(.6,"CLEAN LANDING")}S.air=!1,S.airTime=0,S.vy=Ct((t-S.y)/n,-20,15),S.y=t}function by(n){Mm("roll","rollV",Ct(S.latG/42,-1,1)*.085,ym.roll,n),Mm("pitch","pitchV",-Ct(S.longG/36,-1,1)*.065,ym.pitch,n),Mm("y","yV",S.air?.06:-Math.min(.05,Math.abs(S.longG)*.0012),ym.heave,n)}function CT(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=S.vx-r,l=S.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,g=a/c,y=l/c;f=y*u*2.2,p=-g*u*2.2,t=-g*.7+y*u*.714,e=-y*.7-g*u*.714}S.vx=a,S.vz=l,s(t,e,i),S.vx+=r,S.vz+=o,Q.traffic.bump(n,f,p)}function IT(n,t){let e=(r,o,a)=>{S.x+=r*a,S.z+=o*a;let l=S.vx*r+S.vz*o;if(l>=0)return;let c=Math.hypot(S.vx,S.vz);S.vx-=r*l,S.vz-=o*l;let h=Math.hypot(S.vx,S.vz),f=c*(1-Ct((-l-4)/80,0,.35));h>1&&h<f&&(S.vx*=f/h,S.vz*=f/h),(t||c>8)&&(S.h+=Math.sign(Pe(S.h,Math.atan2(h>1?S.vx:o,h>1?S.vz:-r)))*3*n),-l>9&&S.scrape<=0&&(an(110,.12),As=Math.min(.5,-l/40),S.scrape=.25)};for(let r of Q.near(S.x,S.z)){let o=S.x-r.x,a=S.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;if(l<c&&l>.01&&S.y<2.5){if(!r.car){e(o/l,a/l,c-l);continue}CT(r.car,o/l,a/l,c-l,e)}}let i=Math.hypot(S.x,S.z);i>Q.edge&&e(-S.x/i,-S.z/i,i-Q.edge),My(n,Q.heightAt(S.x,S.z),Math.atan2(S.vx,S.vz)),by(n);let s=Q.update(S,n);s?.near?os(.45,"NEAR MISS"):s&&(s.text&&pi(s.text,s.secs),s.more&&Ra(s.more),an(s.tone,.2),s.medal&&xn("events"),s.won&&(xn("duels"),nr=1.2,os(1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>an(r,.18),120+o*110))),s.fresh&&(s.medal===3&&(nr=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>an(r,.18),120+o*110)))),S.wrong=0}function Sy(n){if(Ve>0){let k=je.gas||as&&si&&je.drift;k&&Ma===null&&(Ma=Ve),k||(Ma=null);let U=Math.ceil(Ve);Ve-=n,Math.ceil(Ve)<U&&(pi(Ve>0?String(Math.ceil(Ve)):"GO",.8),an(Ve>0?440:880,.25),Ve<=0&&Ma!==null&&Ma<.7&&(os(1.1,"PERFECT START"),Ir.learn("start")));return}Le+=n,S.hurt-=n,S.boost-=n,S.scrape-=n,S.tap-=n,S.punch=Math.max(0,S.punch-n*2.5);let t=je.gas||as&&!je.brake;Q.roam&&Q.surface(S);let{S:e,biome:i,roam:s}=Q,r=e[S.i],o=Math.sin(S.h),a=Math.cos(S.h),l=S.vx*o+S.vz*a,c=S.vx*a-S.vz*o,h=Math.hypot(S.vx,S.vz),f=Math.atan2(S.vx,S.vz),p=S.boost>0,u=S.draft>.3,g=rs[Oi],y=qe.top+g.top+(p?qe.boostExtra:0)+(u?6:0),m=Ct((je.left?1:0)-(je.right?1:0)+(je.axis||0),-1,1),x=Math.abs(m)>.2?Math.sign(m):0;if(S.steer+=(m-S.steer)*Math.min(1,n*10),S.air)S.yaw=S.steer*.7,S.lead=0,S.h+=S.yaw*n;else{if(!S.drifting&&(je.drift||je.brake&&tr||S.tap>0)&&x!==0&&l>qe.driftFrom&&(S.drifting=!0,S.latch=x,S.kick=.16,S.loose=0,S.charge=0),S.drifting&&(je.drift&&x!==0&&(S.latch=x),S.loose=x===S.latch||je.drift?0:S.loose+n,l<14?Lf(!1):S.loose>(x===-S.latch?.12:.25)&&Lf(!0)),S.drifting&&Math.abs(S.steer)>.3){let at=n*(.6+.4*Math.abs(S.steer)),At=S.charge;S.charge+=at,S.nitro=Math.min(1,S.nitro+at*qe.fill*(g.fill||1)),At<qe.longDrift&&S.charge>=qe.longDrift&&an(990,.09,.05)}let k=S.drifting;t&&(l<-.5?l+=qe.brake*n:l+=(qe.accel*g.accel*(1-Ct(l/y,0,1)**2.2)+1)*n),p&&l<y&&(l=Math.min(y,l+30*n)),u&&t&&(l+=7*n),je.brake&&(l-=(l>1?k?9:qe.brake:l>-12?14:0)*n),!t&&!je.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(Q.n,S.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[S.i].t.x*o+e[S.i].t.z*a));let U=r.patch?i.grip*g.loose:qe.grip*g.grip*(i.slick||1);k&&(U=Math.min(U,qe.driftGrip));let X=c*(1-Math.exp(-U*n));if(c-=X,k){let at=Math.max(0,l)*Math.tan(qe.slip),At=Math.abs(c)-at;At>0&&(c=Math.sign(c)*at,X+=Math.sign(X)*At),l+=Math.abs(X)*.55}let L=Ct(l/12,-1,1);t&&l>=-.5&&L<.4&&(L=.4);let J=S.steer*(k?qe.driftTurn:qe.turn)*L/(1+Math.max(0,l-24)*.013);if(S.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,k&&(s||(J+=(e[Math.min(Q.n,S.i+6)].curve*Math.max(0,l)-J)*qe.assist),J-=Math.sign(S.lead)*Math.max(0,Math.abs(S.lead)-.3)*qe.steady),kf&&!s&&!k){let at=e[Math.min(Q.n,S.i+5)].t,At=Pe(Math.atan2(at.x,at.z),S.h);Math.sign(At)===Math.sign(J)&&Math.abs(At)<1.5&&(J*=Ct(1-(Math.abs(At)-.22)/.3,0,1))}let nt=Re(qe.turnInSlow,qe.turnInFast,Ct(Math.abs(l)/qe.top,0,1));S.yaw+=(J-S.yaw)*(1-Math.exp(-nt*n));let Z=S.yaw;k&&S.kick>0&&(Z+=S.latch*qe.kick,S.kick-=n);let ft=Pe(Math.atan2(r.t.x,r.t.z),S.h);!s&&k&&Math.abs(ft)>1.05&&Math.sign(Z)===Math.sign(ft)&&(Z=S.yaw=0),S.h+=Z*n}S.vx=o*l+a*c,S.vz=a*l-o*c,S.x+=S.vx*n,S.z+=S.vz*n;let M=Math.hypot(S.vx,S.vz),w=S.air||Ve>0?0:Ct((M-h)/n,-45,45),_=S.air||h<3?0:Ct(M*Pe(f,Math.atan2(S.vx,S.vz))/n,-45,45);if(S.longG+=(w-S.longG)*Math.min(1,n*14),S.latG+=(_-S.latG)*Math.min(1,n*14),s)return IT(n,t);let T=S.i,v=1/0;for(let k=Math.max(0,S.i-8);k<=Math.min(Q.n,S.i+12);k++){let U=(e[k].pos.x-S.x)**2+(e[k].pos.z-S.z)**2;U<v&&(v=U,T=k)}S.i=T;let d=e[T],b=Math.atan2(d.t.x,d.t.z),D=(S.x-d.pos.x)*d.r.x+(S.z-d.pos.z)*d.r.z,R=(S.x-d.pos.x)*d.t.x+(S.z-d.pos.z)*d.t.z,N=fe-.55;if(S.rub=Math.max(0,S.rub-n*.8),Math.abs(D)>N){let k=Math.sign(D),U=D-k*N;S.x-=d.r.x*U,S.z-=d.r.z*U;let X=S.vx*d.r.x+S.vz*d.r.z;if(X*k>0){let L=Math.hypot(S.vx,S.vz),J=Math.abs(X),nt=S.vx*d.t.x+S.vz*d.t.z,Z=Math.sign(nt)||(Math.cos(Pe(S.h,b))<0?-1:1);nt=Z*Math.max(Math.abs(nt),L*(1-Ct((J-4)/80,0,qe.railHit))),S.rub=Math.min(1,S.rub+n*2.6),nt-=Z*Math.max(0,Math.abs(nt)-qe.railSpeed)*S.rub**1.5*qe.railDrag*n,S.vx=d.t.x*nt,S.vz=d.t.z*nt;let ft=b+(Z<0&&L>12?Math.PI:0),at=Pe(S.h,ft),At=k*(Math.sin(S.h)*d.r.x+Math.cos(S.h)*d.r.z)>.05;J>7&&At?S.h+=at*.7:(At||L<8)&&(t||L>8)&&(S.h+=Math.sign(at)*Math.min(Math.abs(at),2.8*n)),J>9&&S.scrape<=0&&(an(110,.12),As=Math.min(.5,J/40)),J>22&&S.drifting&&Lf(!1)}Math.hypot(S.vx,S.vz)>8&&(S.scrape=.12,un.settings.particles&&Math.random()<n*90&&Ke.spark(S.x+d.r.x*k*.9,S.y+.5,S.z+d.r.z*k*.9,S.vx*.5,S.vz*.5)),D=k*N}if(T===0&&R<0){S.x-=d.t.x*R,S.z-=d.t.z*R,S.vx=S.vz=0;let k=Pe(S.h,b);t&&(S.h+=Math.sign(k)*Math.min(Math.abs(k),2.8*n))}let G=e[Ct(T+(R>=0?1:-1),0,Q.n)],A=Ct(Math.abs(R)/on,0,1),P=(Math.abs(G.lift-d.lift)>1?d.y:d.y+(G.y-d.y)*A)+zn({bank:d.bank+(G.bank-d.bank)*A},D);My(n,P,b),by(n);for(let k of Q.pads)!S.air&&Math.hypot(k.x-S.x,k.z-S.z)<3&&S.boost<.9&&os(1.1,"BOOST PAD");for(let k of Q.hazards){let U=Math.hypot(k.x-S.x,k.z-S.z),X=S.y-k.y<1.6;if(!k.hit&&X&&U<2.3){k.hit=!0,k.fly={x:S.vx*.7,y:9,z:S.vz*.7},Hm.push({at:Le,hz:k,fly:{...k.fly}});let L=rs[Oi].tough?.85:.55;S.vx*=L,S.vz*=L,S.hurt=1,S.boost=0,Lf(!1),As=.6,Cc.crashes++,pi("CRASH!"),an(70,.35,.14),ET(60)}else if(!k.hit&&!k.passed&&S.i>k.i&&(k.passed=!0,X&&U<4.2&&Math.hypot(S.vx,S.vz)>30&&(os(.45,"NEAR MISS"),un.settings.particles)))for(let L=0;L<9;L++)Ke.spark((S.x+k.x)/2,S.y+.5+Math.random(),(S.z+k.z)/2,S.vx*.7,S.vz*.7)}af(be,Q,n,S.i,se?null:S);for(let k of Ac())k.i>S.i+2?k.ahead=!0:k.ahead&&S.i>k.i+2&&(k.ahead=!1,xn("passed"),pi(`Passed ${k.name}!`,.9),an(600,.12));let z=!1;for(let k of Ac()){let U=(k.x-S.x)*o+(k.z-S.z)*a,X=Math.abs((k.x-S.x)*a-(k.z-S.z)*o);U>3&&U<18&&X<2.2&&l>30&&(z=!0)}let q=S.draft;S.draft=z?S.draft+n:Math.max(0,S.draft-n*2),q<=.3&&S.draft>.3&&pi("SLIPSTREAM",.8),S.draft>1.6&&(os(.9,"SLINGSHOT"),S.draft=0);for(let k of Ac()){let U=S.x-k.x,X=S.z-k.z,L=Math.hypot(U,X);if(L<2.5&&L>.01&&Math.abs(S.y-k.car.position.y)<2){let J=(2.5-L)*.5;S.x+=U/L*J,S.z+=X/L*J,As=Math.max(As,.12)}}if(qi){if(T>=Q.cps[ws]&&(Ta=Q.cps[ws++]),qi.update(n,{speed:Math.hypot(S.vx,S.vz),steer:S.steer,drifting:S.drifting},S,{touch:si,auto:as,pad:Bm}),$t!=="race")return}else if(ws<Q.cps.length&&T>=Q.cps[ws]){Ta=Q.cps[ws];let k=Ui?.splits?.[ws];wc.push(Le),ws++,pi(`Checkpoint ${ws} \xB7 ${Aa(vy())}`);let U=Le-(k||be[0].times[Ta]),X=U<0;if(V("#split").textContent=`${X?"\u2212":"+"}${Math.abs(U).toFixed(2)}`,!k){let L=document.createElement("span");L.textContent=" to gold",V("#split").append(L)}V("#split").className=X?"gain":"loss",Im=3,an(X?780:560)}S.wrong=Math.abs(Pe(S.h,b))>2&&Math.hypot(S.vx,S.vz)>3?S.wrong+n:0,S.wrong>1&&pi(si?"WRONG WAY":`WRONG WAY  (${Hn("reset")[0]} to reset)`,.3);let F=Math.floor(Le*20);for(;Pr.length<=F;)Pr.push([+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2),+Wm().toFixed(3)]),Zf.push(f_(S,Wn,be));T>=Q.finish&&(qi?AT():PT())}var Yf=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),km="",Gf="";function PT(){$t="done",wy=1.5;let n=!Ui||Le<Ui.time,t=1+(se?La().filter(u=>u.time&&u.timeOn===Q.id&&u.time<Le).length:be.filter(u=>u.i>=Q.finish).length);n&&pt.set(Da(Q.id),{time:Le,splits:wc,path:Pr});let e=be.find(u=>Le<=u.finishTime)?.medal,i=Ct(Le/be[2].finishTime,.6,1.6),s=pt.get("pace");pt.set("pace",+(s?Re(s,i,.4):i).toFixed(3)),Kx(e,Q.id),xn("races"),xn("in-"+Q.biomeName),t===1&&xn("wins"),e&&xn("medals"),e==="Gold"&&xn("golds"),Cc.crashes||xn("clean"),Q.biome.storm&&xn("storm"),Q.mirror&&xn("mirror"),Q.id===Yn()&&(xn("daily"),pt.get("streak")?.day!==Yn()&&xn("days"));let r=[...be].reverse().find(u=>u.finishTime<Le);nr=1.6,V("#resTitle").textContent=e&&!De?`${e} medal, ${Aa(t)} place`:`${Aa(t)} place`,V("#resTime").textContent=di(Le);let o=Ui&&Math.abs(Le-Ui.time)<.005;V("#resNote").textContent=o?`Exactly your best (${di(Ui.time)})`:n?Ui?`New best, ${(Ui.time-Le).toFixed(2)} s faster`:"First finish on this track":`+${(Le-Ui.time).toFixed(2)} s off your best (${di(Ui.time)})`,V("#resGoal").textContent=r?`Only ${(Le-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",V("#resMedals").replaceChildren(...be.map(u=>Iy(u,Le<=u.finishTime,`${u.medal}
${di(u.finishTime)}`)));let a=P_(wc,Le,be,[...Q.cps,Q.finish]);V("#resPace").textContent=a.map(u=>pa[u]).join(" "),V("#resPace").ariaLabel="Pace, part by part: "+a.map(u=>u.toLowerCase()||"slower than bronze").join(", "),V("#resWhere").textContent=`${Je[Q.biomeName].emoji} ${Q.name}${Yf(Q)}`,De&&s_(De,[{name:io,at:Le},...be.map(u=>({name:u.name,at:Le+(u.finishTime-u.clock)/u.form}))].sort((u,g)=>u.at-g.at).map(u=>u.name)),UT(),LT();let l=C_(wc,Le,Ui);V("#resSplits").replaceChildren(...l.map((u,g)=>{let y=document.createElement("li"),m=Math.abs(u)<.005;return y.className=m?"":u<0?"gain":"loss",y.textContent=`Part ${g+1}
${m?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,y})),V("#resSplits").hidden=!l.length;let c=Q.id===Yn()?R_():0;V("#resStreak").textContent=c>1?`${c} days in a row on the daily track`:"";let h=Fi?.id===Q.id?Le-Fi.time:null;V("#resChallenge").textContent=h===null?"":h<0?`You beat their time by ${(-h).toFixed(2)} s. Send it back!`:`${h.toFixed(2)} s behind the time you were sent`;let f=jp(Q.id,Le);km=L_({game:Xi.gameName,id:Q.id,name:Q.name,emoji:Q.biome.emoji,time:Le,medal:e,place:Aa(t),pace:a,...Cc,days:c,link:f});let p=(u,g)=>Object.keys(u).indexOf(g).toString(36);Gf=Q.id&&jp(Q.id,Le,`${p(rs,Oi)}${p(ii,er)}${Op(Pr,Le,Q)}`),V("#shareGhost").textContent="Send my ghost",V("#shareGhost").hidden=!Gf,V("#share").textContent="Share result",se&&se.done(Q.id,+Le.toFixed(2)),Nm(),ln("results"),[523,659,784].forEach((u,g)=>setTimeout(()=>an(u,.2),g*130))}var bm=0,Df=0,iy=0;function Ey(n){if($t!=="race"||Ve>0)return;let t=Math.hypot(S.vx,S.vz),e=t*n/1e3;if(xn("km",e),xn("secs",n),Q.roam&&xn("roamKm",e),sc("top",t*3.6),S.drifting&&!S.air?(bm+=n,xn("drift",n),sc("longDrift",bm)):S.drifting||(bm=0),S.air?(Df+=n,Df>.25&&xn("air",n),sc("longAir",Df)):Df=0,(iy-=n)<0){iy=1;for(let i of tm())Ra(`\u2B50 Goal done: ${i.text}`,!0)}}var Pm=0,Ra=(n,t=!1)=>{V("#toast").textContent=n,Pm=4,t&&an(1040,.18,.05)};function LT(){let n=[...tm().map(t=>`\u2B50 Goal done: ${t.text}`),...em().map(t=>`${t.icon} New badge: ${t.name}`)];V("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),V("#resNews").hidden=!n.length,Js()}var fn="",Zf=[],Hm=[],Cr=null,wy=0,Be=d_(Ee);Pn&&(Be.shot="Chase");var Ty=0;function Ay(n,t={path:Pr,tape:Zf,hits:Hm,time:Le}){if(n!=="photo"&&!Cr){if(t.path.length<40)return;Ty=t.time,Cr={car:{...S},clocks:be.map(e=>e.clock),aside:be.map(e=>e.dodge)},Be.load({track:Q,...t}),Ke.clear(),Uc(),nr=0}fn=n}function Jf(){Cr&&(Object.assign(S,Cr.car),be.forEach((n,t)=>{n.clock=Cr.clocks[t],n.dodge=Cr.aside[t],Q.roam||lf(n,Q)}),Ke.clear()),fn="",Cr=null,Be.paused=!1}function DT(n){Be.play(n)&&(Ke.clear(),Uc());let t=Be.pose(S,Wn);be.forEach((e,i)=>{e.clock=t?t[i]:Be.time,e.dodge=t?t[i+be.length]:0,lf(e,Q)});for(let{hz:e,fly:i}of Be.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});fn==="watch"&&document.activeElement!==V("#filmAt")&&(V("#filmAt").value=Be.time),V("#filmTime").textContent=di(Be.time)}function Gm(n,t){Ay(n,t),fn===n&&(V("#film").dataset.how=n,V("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",V("#filmAt").max=Be.length,V("#filmNote").textContent="Drag the picture to look around",Fc(),ln("film"))}function Vm(){if(fn==="photo")return fn="",ln("pause");if($t==="menu")return Oa(),Hy(),ln("records");Pn||se?Jf():fn="back",ln("results")}function Fc(){V("#filmPlay").textContent=Be.paused?"Play":"Pause",V("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Be.speed]}`,V("#filmShot").textContent=`Camera: ${Be.shot}`}var NT=()=>{fn==="watch"&&Be.shot!=="Free"&&(Be.shot="Free",Be.free.yaw=Math.atan2(Ee.position.x-S.x,Ee.position.z-S.z),Fc())},Of=(n,t,e=1)=>{NT();let i=Be.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function UT(){V("#resCup").hidden=!De,V("#again").textContent=De?ua(De)?"To the podium":"Next race":"Race again",De&&(V("#resCupName").textContent=`${fi[De.k].name}, ${ua(De)?"final points":`after race ${De.race} of ${fi[De.k].tracks.length}`}`,V("#resCupList").replaceChildren(...qp(De).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===io&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function Ry(n){let t=hf();if(se){V("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}De=t?.k===n?t:$p(n,V("#cupLevel").value),Dn(cf(De))}function FT(){let n=qp(De),t=1+n.findIndex(o=>o.name===io),{name:e,prize:i}=fi[De.k],s=so()[e]===1;Jf(),r_(De,t),pt.set("cupLevel",De.level),$t="podium";let r=$f.show(Q,n.map(o=>o.name===io?{me:!0}:{car:be.find(a=>a.name===o.name).car}));Object.assign(S,{x:r.x,y:r.y,z:r.z,h:r.h,i:Q.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Sc=0;for(let o in Wn)Wn[o]=0;Ke.clear(),nr=t<4?6:0,V("#podTitle").textContent=`${Yp[t]||"\u{1F3C1}"} ${Aa(t)} in the ${e}`,V("#podText").textContent=t===1?s?`You won it again, on ${De.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,V("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===io&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),V("#podAgain").onclick=(o=>()=>Ry(o))(De.k),De=null,Fy(),ln("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>an(o,.3),a*170))}function Cy(){V("#cupList").replaceChildren(...o_(Ry)),V("#cupLevel").value=nc[pt.get("cupLevel")]?pt.get("cupLevel"):"Normal",V("#cupNote").textContent=hf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Iy(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Wm=(n=S)=>n.h+(n.drifting?n.steer*.2:0);function Xm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=un.settings.detail?1:0}function OT(n,t){let e=new Set;for(let a of fn&&fn!=="photo"?[]:La()){let l=Rr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(Ln.remove(l),l=null),l||(l=Tr(ii[a.paint],!1,a.car),l.userData.kind=a.car,Ln.add(l),Rr.set(a.id,l),Ic&&Xm(l,Ic),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,ec(l,ii[a.paint],a.pattern,ii[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&kp(l,eo[a.rims][0]));let[h,f,p,u,g,y]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+g*m,M=p+y*m,w=Math.hypot(x-l.position.x,M-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Re(l.position.x,x,w),Re(l.position.y,f,w),Re(l.position.z,M,w)),l.rotation.y+=Pe(l.rotation.y,u)*w;for(let _ of l.userData.wheels)_.spin.rotation.x+=Math.hypot(g,y)*n/.52;e.add(a.id)}let i=$t==="race"||$t==="paused"||$t==="done",s=mi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Tm[mi.colour],x:mi.car.position.x,y:mi.car.position.y,z:mi.car.position.z,h:mi.car.rotation.y}]:[],r=Q.roam&&$t==="race"&&(Q.events.target||Q.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];wT.update(i&&(!fn||fn==="photo")?La().map(a=>{let l=Rr.get(a.id);return{id:a.id,name:Na(a),colour:Tm[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],S,n);for(let[a,l]of Rr)l.visible=e.has(a)&&$t!=="menu",(se&&!se.peers.has(a)||!se)&&(Ln.remove(l),Rr.delete(a))}function Na(n){let t=i=>`${i.paint} ${i.car}`,e=se?[{id:se.id,paint:er,car:Oi},...se.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function Py(){let n=document.createElement("li");n.textContent=`You: ${Na({id:se?.id,paint:er,car:Oi})}`;let t=se&&[...se.peers.values()].find(e=>e.k);V("#mpFollow").hidden=!t,V("#mpWins").textContent=Ly(),t&&(V("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),V("#mpList").replaceChildren(n,...se?[...se.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Na(e)}`,i}):[])}var Ca={},Lm=0,Dm=0,Ly=()=>se&&Object.keys(Ca).length?`Wins so far: you: ${Ca.me||0}${[...se.peers.values()].map(n=>`, ${Na(n)}: ${Ca[n.id]||0}`).join("")}`:"";function Nm(){let n=se&&!Q.roam?[...se.peers.values()].filter(e=>e.time&&e.timeOn===Q.id):[];if(V("#resFriends").hidden=!n.length,!(se&&!Q.roam&&$t==="done"?La().some(e=>!(e.time&&e.timeOn===Q.id)):!0)&&n.length&&Lm!==Dm&&!n.some(e=>e.counted)){Lm=Dm;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Le.toFixed(2)?e.id:"me";Ca[i]=(Ca[i]||0)+1}V("#resWins").textContent=Ly();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!se;V("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Na(e)}: ${di(e.time)}`,i}))}var BT=(n=Cr?.car||S)=>({k:$t==="menu"||!n?"":Q.id,p:n?[n.x,n.y,n.z,Wm(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ts(n){let t=!!(Xi.multiplayer.url&&Xi.multiplayer.key),e=pt.get("mpAge");V("#mpWho").hidden=!t,V("#mpAge").hidden=!t||e!==null,V("#mpOut").hidden=!t||!!se||e!==!0,V("#mpIn").hidden=!se,V("#mpRoom").textContent=se?se.code:"",n!==void 0?V("#mpNote").textContent=n:t?e===!1&&(V("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):V("#mpNote").textContent="Playing with friends isn't switched on yet.",Py()}var sy=null,Um=0,Sa=null,zT=()=>sy||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{sy=null,e.remove(),t()},document.head.append(e)});async function Dy(n){if(pt.get("mpAge")!==!0)return;Ny(),Ts("Joining\u2026");let t=++Um,e;try{e=await zT()}catch{return Ts("Can't load the friends part of the game. Check your connection and try again.")}t!==Um||se||(se=e.joinRoom(Xi.multiplayer,n,{paint:er,car:Oi,pattern:wa,second:Ec,rims:uo},{paint:Object.keys(ii),car:Object.keys(rs),pattern:Object.keys(wr),second:Object.keys(ii),rims:Object.keys(eo)},BT,{players(){Py()},go(i){$t==="race"&&Q.id===i&&!Q.roam||Dn(i)},done(){$t==="done"&&Nm()},news(i,s){Ra(`${Na(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Fp[s]}`}`),an(s==="out"?330:740,.1,.05),$t==="done"&&Nm()},status(i){i==="full"?(se=null,Ts(`That room is full (${4} players).`)):Ts(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Sa?Ra("Connection to your friends lost. Trying again\u2026"):i==="in"&&Sa===!1&&Ra("Back with your friends"),i==="in"?Sa=!0:Sa&&(Sa=!1)}}),Ts("Joining\u2026"))}function Ny(){Um++,Sa=null,Ca={},Lm=0;let n=se;se=null,n?.leave(),Ts("")}function ry(n,t){let e=Math.max(0,Le-Wf)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=($t==="race"||$t==="paused")&&Ve<=0&&!!r,n.visible&&(n.position.set(Re(s[0],r[0],o),Re(s[1],r[1],o),Re(s[2],r[2],o)),n.rotation.y=s[3]+Pe(s[3],r[3])*o)}function kT(n,t,e,i){if(Q.roam)return Math.atan((Q.heightAt(n+e*1.4,t+i*1.4)-Q.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=Q.S[Math.max(0,S.i-1)],r=Q.S[Math.min(Q.n,S.i+1)];return s.lift>r.lift+1?Tc:Math.atan((r.y-s.y)/(2*on))*(s.t.x*e+s.t.z*i)}function HT(n,t){if(!Q.roam)for(let e of Ac()){let i=Math.abs(e.i-S.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&$t==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Pn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!un.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of gy)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,Q.S[e.i].patch?Q.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Pc(n,t){let e=Math.hypot(S.vx,S.vz),i=$t==="race"||!!fn,s=S.boost>0&&i,r=Math.sin(S.h),o=Math.cos(S.h),a=Vn.userData;Vn.position.set(S.x,S.y,S.z),Vn.rotation.y=Wm();let l=Pn?.5:1;a.body.rotation.z=Ct(Wn.roll,-.12,.12)*l,a.body.rotation.x=Ct(Wn.pitch+(S.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(Wn.y,-.22,.1)*l;for(let F of Q.hazards)F.fly&&F.hit&&$t!=="paused"&&(F.mesh.position.x+=F.fly.x*n,F.mesh.position.y+=F.fly.y*n,F.mesh.position.z+=F.fly.z*n,F.fly.y-=24*n,F.mesh.rotation.x+=9*n,F.mesh.position.y<-60&&(F.fly=null));let c=je.brake&&$t==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Sc=Re(Sc,S.air?0:Math.atan(Q.S[S.i].bank),Math.min(1,n*10)),Vn.rotation.z=Sc,Tc=Re(Tc,S.air?Math.atan(S.vy/Math.max(20,e))*.6:kT(S.x,S.z,r,o),Math.min(1,n*14)),Vn.rotation.x=-Tc;for(let F of a.flames)F.visible=s,s&&F.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Pn?1:.75+Math.random()*.6);let{particles:h,shake:f}=un.settings,p=!!Q.biome.storm,u=!Q.roam&&!!Q.S[S.i].tunnel;for(let F of a.wheels)F.spin.rotation.x+=e*n/.52,F.front&&(F.hub.rotation.y=Ct(S.steer*.42-(S.drifting?S.lead*.9:0),-.5,.5));if(i&&!S.air&&Ve<=0){let F=!S.drifting&&Math.abs(S.steer)>.8&&e>32;if(gy.forEach((k,U)=>{let X=S.x-r*1.32+o*k,L=S.z-o*1.32-r*k,J=S.y+Math.sin(Sc)*k;S.drifting&&Ke.mark(U,X,J,L),h&&(S.drifting?(Math.random()<n*40&&Ke.puff(X,J+.35,L,S.charge>2.4?16743092:S.charge>1.7?16755797:S.charge>=qe.longDrift?8837375:16053752,-S.vx*.1,1.4,-S.vz*.1,.7,2.5,.7,.42),S.charge>=qe.longDrift&&Math.random()<n*14&&Ke.spark(X,J+.1,L,S.vx*.55,S.vz*.55)):p&&e>16&&!Q.S[S.i].tunnel?Math.random()<n*e*.5&&Ke.puff(X,J+.25,L,Q.biome.dust,S.vx*.35,1.6,S.vz*.35,.5,3,.4,.3):Q.S[S.i].patch&&e>10?Math.random()<n*25&&Ke.puff(X,J+.3,L,Q.biome.dust,-S.vx*.08,1,-S.vz*.08):F&&Math.random()<n*40&&Ke.puff(X,J+.25,L,14672874,S.vx*.6,.7,S.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(je.gas||as)&&!je.brake)for(let k of[-.55,.55])Math.random()<n*10&&Ke.puff(S.x-r*2.45+o*k,S.y+.47,S.z-o*2.45-r*k,11449792,S.vx*.86,.4,S.vz*.86,.24,1.2,.2,.3)}if((!S.drifting||S.air||!i)&&Ke.lift(),Ke.streak(n,e,Pn||$t!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,S.draft>.1?.8:0)),nr>0&&!Pn&&h){nr-=n;for(let F=0;F<3;F++)Ke.puff(S.x+r*12+(Math.random()-.5)*14,S.y+6+Math.random()*3,S.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Ee.position,!u&&!Pn&&(h||!!Q.biome.storm),!h);let g=$t==="race"||fn==="watch"&&!Be.paused;if(G_(g||$t==="menu"?Q.biome.storm:"",u),p&&h&&i&&Ve<=0){for(let F of Ac())if(Math.abs(F.i-S.i)<45&&Math.random()<n*14){let k=Q.S[F.i].t;Ke.puff(F.x-k.x*1.6,F.car.position.y+.4,F.z-k.z*1.6,Q.biome.dust,k.x*14,1.8,k.z*14,.55,3.4,.5,.3)}}$t!=="paused"&&HT(n,i&&Ve<=0),ry(py,Ui?.path),mi&&ry(mi.car,mi.path);let y=Ee.aspect<1?1.3:1,m=ho==="Far"?1.6:1,x=(8.4+(s&&!Pn?1.2:0))*y*m,M=S.drifting?S.h+Pe(S.h,Math.atan2(S.vx,S.vz))*.5:S.h;if(Pn||$t!=="race")js=M,bc=0;else for(let F=n;F>0;F-=.01){let k=Math.min(.01,F);bc+=(Pe(js,M)*200-bc*24)*k,js+=bc*k}let w=new $(S.x-Math.sin(js)*x,S.y+3.35*y*m,S.z-Math.cos(js)*x);Hf.lerp(w,1-Math.exp(-11*n)),Ee.position.copy(Hf);let _=S.vx*o-S.vz*r,T=!Pn&&$t==="race";for(let F=n;F>0;F-=.01){let k=Math.min(.01,F);Ff+=(((T?Ct(-_*.09,-1.7,1.7):0)-Mc)*55-Ff*11)*k,Mc+=Ff*k,vc+=((S.y+(T?Wn.y*2.2:0)-ba)*110-vc*15)*k,ba+=vc*k}T||(ba=S.y,vc=0),Ee.position.x+=Math.cos(js)*Mc,Ee.position.z-=Math.sin(js)*Mc,Ee.position.y=ba+3.35*y*m,As=Math.max(0,As-n*1.6);let v=f?As+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Ee.position.x+=(Math.random()-.5)*v,Ee.position.y+=(Math.random()-.5)*v,Ee.lookAt(S.x+r*6,Re(S.y,ba,.5)+1.5,S.z+o*6),ho==="Bonnet"&&$t!=="menu"){let F=Math.sin(M),k=Math.cos(M);Ee.position.set(S.x+F*.8,S.y+1.62,S.z+k*.8),Ee.position.x+=(Math.random()-.5)*v*.4,Ee.position.y+=(Math.random()-.5)*v*.4,Ee.lookAt(S.x+F*14,S.y+1.1,S.z+k*14)}if($t==="podium")$f.film(Ee,n);else if($m){Ea+=Pn?0:n*.35;let F=Ee.aspect<1?9.5:7.4;Ee.position.set(S.x+Math.sin(S.h+Ea)*F,S.y+2.3,S.z+Math.cos(S.h+Ea)*F),Ee.lookAt(S.x,S.y+.75,S.z)}else if($t==="menu"){Ea+=Pn?0:n*.13;let F=S.h+Math.sin(Ea)*.55-.35,k=Ee.aspect<1?17:13;Ee.position.set(S.x+r*3+Math.sin(F)*k,S.y+2.6,S.z+o*3+Math.cos(F)*k),Ee.lookAt(S.x+r*3,S.y+1.1,S.z+o*3)}By(fn!=="watch"&&["podium","menu","done"].includes($t)),vm=Re(vm,Pn||$t!=="race"?0:Ct(Wn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ee.rotateZ(-vm);let d=Pn?64:62+Ct(e/qe.top,0,1.2)**1.5*17+(s?7+S.punch*9:0);Ee.fov=Re(Ee.fov,d,Math.min(1,n*(s&&S.punch>.5?10:5))),Ee.updateProjectionMatrix(),fn&&Be.film(S,n),OT(n,performance.now()),Q.sky.position.set(Ee.position.x,0,Ee.position.z),Q.roam&&Q.frame(S,$t==="paused"?0:n,!!se,un.settings.level==="low",()=>{an(392,.35,.05),an(494,.35,.05)});for(let F of be)F.car.visible&&Hp(F.car,Ee);for(let F of Rr.values())F.visible&&Hp(F,Ee);for(let F of Q.slices)F.visible=F.userData.z-S.z>-350&&F.userData.z-S.z<750;ls.position.set(S.x-38,S.y+44,S.z-28),ls.target.position.set(S.x,S.y,S.z),V("#time").textContent=di(Le);let b=Q.roam?Q.events.line||Q.traffic.line:"";V("#event").textContent!==b&&(V("#event").textContent=b),Im>0&&(Im-=n)<=0&&(V("#split").textContent="");let D=V("#lights"),R=$t==="race"&&!Q.roam&&Le<.8?Ve>0?String(3-Math.ceil(Ve)+1):"go":"";D.dataset.n!==R&&(D.dataset.n=R),D.classList.toggle("now",Ve>0&&Ve<.7);let N=Math.round(e*3.6);V("#speed").textContent=N,V("#gear").textContent=bT.draw(N,s,n),V("#place").textContent=Q.roam?Q.count():Aa(vy()),(ty-=n)<=0&&(ty=.2,V("#gap").textContent=$t==="race"&&Ve<=0&&!Q.roam?RT():""),V("#progress").style.width=Ct((S.i-Q.start)/(Q.finish-Q.start),0,1)*100+"%";let G=S.nitro>=Rm-.001&&$t==="race"&&Ve<=0;V("#charge").style.width=S.nitro*100+"%",V("#meter").classList.toggle("ready",G),V("#tNitro").classList.toggle("ready",G);let A=G?si?"NITRO READY":Bm?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Hn("nitro")[0].toUpperCase()}`:"NITRO";V("#meterName").textContent!==A&&(V("#meterName").textContent=A),V("#rush").classList.toggle("on",s&&!Pn);let P=0,z=Ct(Math.round(e*1.8/on),25,70);for(let F=S.i+8;F<Math.min(Q.n,S.i+z);F++)if(Math.abs(Q.S[F].curve)>.016){P=Math.sign(Q.S[F].curve);break}($t!=="race"||Ve>0)&&(P=0),P!==ey&&(ey=P,V("#turn").textContent=P?P>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",P&&an(P>0?700:760,.07,.045)),$t==="race"&&!qi?Ir.update({counting:Ve>0,bend:P,speed:e,drifting:S.drifting,ready:S.charge>=qe.longDrift,nitro:G}):Ir.hide(),dy.draw(S,se?La().map(F=>({x:F.p[0],z:F.p[2],paint:parseInt(Tm[F.paint].slice(1),16)})):Q.roam?Q.traffic.dots:be,ii[er]);let q=S.drifting&&!S.air?Ct(.35+Math.abs(Pe(S.h,Math.atan2(S.vx,S.vz)))*1.2,0,1):0;bf(g,e,q,s,$t==="race"&&S.scrape>0),GT(g&&Ve<=0,n,r,o),Uy()}var _c=0;function GT(n,t,e,i){let s=99,r=null,o=se?[...Rr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(S.vx,S.vz)})):Q.roam?Q.traffic.heard:be.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-S.x,c.z-S.z);h<s&&(s=h,r=c)}if(!r||!n){Mf(!1),_c=0;return}let a=r.x-S.x,l=r.z-S.z;Mf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,_c&&t>0&&Math.abs(_c-s)<6?(_c-s)/t:0),_c=s}var yc=0;function Uy(){let n=Q.roam?.3:Ct((S.i-Q.start)/(Q.finish-Q.start),0,1),t=$t==="podium"?.9:$t==="paused"?yc:$t!=="race"?0:Ve>0?.2:S.boost>0||S.charge>1?1:n>.8?.9:.4+n*.4;yc+=(t-yc)*(t>yc?.05:.01),X_(Q.roam?Q.placeAt(S):Q.biomeName,Q.id,yc,$t==="paused")}function ln(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&V(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==$m&&$T(n==="garage"),n==="title"&&Q&&VT()}function VT(){let n=pt.get(Da(Q.id)),t=Fi?.id===Q.id,e=n&&be.find(r=>n.time<=r.finishTime)?.medal,i=Je[Q.biomeName];V("#trackName").textContent=`${i.emoji} ${Q.id===Yn()?"Today: ":""}${Q.name}, ${i.label}${Yf(Q)}`,V("#bestLine").textContent=n?`Your best on this track: ${di(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",V("#titleMedals").replaceChildren(...be.map(r=>Iy(r,n&&n.time<=r.finishTime,`${r.medal}
${di(r.finishTime)}`)));let s=Kp();V("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",V("#challenge").hidden=!t,t&&(V("#challenge").textContent=`You've been challenged: beat ${di(Fi.time)} on this track.${Fi.ghost?" Their ghost will race you.":""}`),V("#daily").textContent=t?"Race the challenge":"Race today's track",V("#lessonOpen").hidden=t||$e("races")>0||!!pt.get("lesson"),V("#toToday").hidden=!t||Q.id===Yn()}function Oa(){Jf(),Js(),$t="menu",De=null,_y(!1),$f.hide(),zm(Fi?.id||Yn()),Fa(Q.start-3),Le=0,Ke.clear(),af(be,Q,0),Uc(),nr=0,ln("title")}var Kf=()=>{if($t==="race"){Js(),$t="paused";for(let n in je)je[n]=!1;ln("pause")}},jf=()=>{$t==="paused"&&($t="race",ln(null))};document.title=`${Xi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Xi.gameName);var Fy=()=>V("#paints").replaceChildren(...Object.entries(ii).map(([n,t])=>{let e=document.createElement("button"),i=Xf(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===er),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Pa(t),V("#paintNote").textContent=i?"":`Win the ${Am(n).name} to unlock ${n} paint.`,!!i){er=n,pt.set("paint",n),se?.change({paint:n});for(let s of V("#paints").children)s.ariaPressed=String(s===e)}},e}));Fy();var WT=()=>{let n=my();V("#patterns").replaceChildren(...Object.entries(wr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===wa),i.onclick=()=>{if(Pa(void 0,t),V("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){wa=t,pt.set("pattern",t),se?.change({pattern:wa}),V("#seconds").hidden=t==="Plain";for(let r of V("#patterns").children)r.ariaPressed=String(r===i)}},i})),V("#seconds").hidden=wa==="Plain",V("#seconds").replaceChildren(...Object.entries(ii).filter(([t])=>Xf(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Ec),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Ec=t,pt.set("second",t),Pa(),se?.change({second:Ec});for(let s of V("#seconds").children)s.ariaPressed=String(s===i)},i}))},uo=eo[pt.get("rims")]&&oo()>=eo[pt.get("rims")][1]?pt.get("rims"):"Chrome",Qf=n=>{(n!=="Chrome"||Vn.userData.rimSkin)&&kp(Vn,eo[n][0])},XT=()=>V("#rims").replaceChildren(...Object.entries(eo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=oo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===uo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Qf(n),V("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${oo()}. Daily goals earn them.`,!!s){uo=n,pt.set("rims",n),se?.change({rims:uo});for(let r of V("#rims").children)r.ariaPressed=String(r===i)}},i}));Qf(uo);function Oy(){V("#cars").replaceChildren(...Object.entries(rs).map(([n,t])=>{let e=document.createElement("button"),i=Wp(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Oi),e.onclick=()=>{if(!i){qm(n),oy(n),V("#carNote").textContent=jx(n);return}qT(n),Oy(),V("#cars [aria-pressed=true]").focus()},e})),oy(Oi)}function oy(n){let t=rs[n];V("#carNote").textContent=t.about,V("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var $m=!1,Ea=0;function $T(n){$m=n,Ea=.6;for(let t of be)t.car.visible=!n&&!Q?.roam&&!se;n?(Oy(),XT(),WT(),V("#paintNote").textContent=V("#rimNote").textContent=V("#patternNote").textContent=""):(qm(Oi),Pa(),Qf(uo))}function By(n){if(!n){Ee.view?.enabled&&Ee.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=V(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return By(!1);t>e?Ee.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ee.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function qT(n){qm(n),n!==Oi&&(Oi=n,pt.set("car",n),se?.change({car:n}))}var ay=Oi;function qm(n){if(n===ay)return;ay=n;let t=Vn;Vn=Tr(ii[er],!1,n),Vn.position.copy(t.position),Vn.rotation.copy(t.rotation),Pa(),Qf(uo),Ln.remove(t),Ln.add(Vn),Ic&&Xm(Vn,Ic),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Bf=["Chase","Far","Bonnet"],ho=Bf.includes(pt.get("view"))?pt.get("view"):"Chase",zy=()=>{V("#view").textContent=`Camera: ${ho}`};function ky(){ho=Bf[(Bf.indexOf(ho)+1)%Bf.length],pt.set("view",ho),zy(),$t==="race"&&pi(`${ho} camera`,.8)}V("#view").onclick=ky;zy();V("#daily").onclick=()=>Dn(Fi?.id||Yn());V("#roam").onclick=()=>Dn("roam");V("#isles").onclick=()=>Dn("roam-isles");V("#tourOpen").onclick=()=>{Ym(),ln("tour")};V("#podDone").onclick=()=>{Oa(),Cy(),ln("cups")};V("#garageOpen").onclick=()=>ln("garage");V("#cupsOpen").onclick=()=>{Cy(),ln("cups")};V("#cupLevel").append(...Object.keys(nc).map(n=>new Option(n,n)));V("#cupLevel").onchange=n=>pt.set("cupLevel",n.target.value);V("#recordsOpen").onclick=()=>{Hy(),ln("records")};function Hy(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};V("#starCount").textContent=`You have ${oo()} star${oo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,V("#goalList").replaceChildren(..._f().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;V("#totals").replaceChildren(...[["Races",$e("races")],["First places",$e("wins")],["Distance",`${$e("km").toFixed($e("km")<10?1:0)} km`],["Time driving",e($e("secs"))],["Top speed",`${Math.floor($e("top"))} km/h`],["Longest drift",`${$e("longDrift").toFixed(1)} s`],["Longest jump",`${$e("longAir").toFixed(1)} s`],["Near misses",$e("near")],["Rivals passed",$e("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=rc();V("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,V("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=pt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=no(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];V("#bestNone").hidden=!!o.length,V("#bestRuns").replaceChildren(...o.map(a=>{let l=pt.get(Da(a)),c=Yl(a),h=n("li",""),f=`${c.name}${Yf({mirror:c.mirror,biome:c.storm?jr(c.place):{}})}`;h.append(n("span",`${Je[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?pa[Vp(r[a])]+" ":""}${di(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${f}`,p.onclick=()=>Dn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{zm(a),Fa(Q.start),Gm("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Vf=!1,Lc=!1,ly=()=>(Vf?"m":"")+(Lc?"s":"");V("#tourMirror").onclick=()=>{Vf=!Vf,Ym()};V("#tourStorm").onclick=()=>{Lc=!Lc,Ym()};function Ym(){let n=no(),t=Object.fromEntries(ui.map((e,i)=>`tour-${i+1}${ly()}`).filter(e=>n[e]).map(e=>[e,n[e]]));V("#tourMirror").ariaPressed=String(Vf),V("#tourStorm").ariaPressed=String(Lc),V("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${ui.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,V("#tourList").replaceChildren(...ui.map(([e,i],s)=>{let r=`tour-${s+1}${ly()}`,o=document.createElement("button"),a=pt.get(Da(r)),l=Vp(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",YT(c,r),h.textContent=`${(Lc?jr(i):Je[i]).emoji} ${e}`,f.textContent=a?`${l?pa[l]+" ":""}${di(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${Je[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{se?.go(r),Dn(r)},o}))}function YT(n,t){let e=Rx(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,f-h),u=y=>o/2-(y.x-(l+c)/2)*p,g=y=>o/2-(y.z-(h+f)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=m,i.beginPath(),i.moveTo(u(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),g(e[x]),(u(e[x])+u(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,g(e.at(-1))-5,10,10)}V("#mpOpen").onclick=()=>{ln("mp"),Ts(""),Ts()};V("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));V("#ageGo").onclick=()=>{let n=+V("#ageMonth").value,t=+V("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){V("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);pt.set("mpAge",i>=13),V("#ageYear").value="",V("#ageMonth").value="",V("#mpNote").textContent="",Ts(),V("#mp h2").focus()};V("#mpCreate").onclick=()=>Dy(Ox());var Gy=()=>{let n=Up(V("#mpCode").value);n?Dy(n):V("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};V("#mpJoin").onclick=Gy;V("#mpCode").onkeydown=n=>{n.key==="Enter"&&Gy()};V("#mpLeave").onclick=Ny;V("#mpFollow").onclick=()=>{let n=se&&[...se.peers.values()].find(t=>t.k);n&&Dn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Fp.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(se){se.say(e),Ra(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));V("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${se.code}`:se.code;try{await navigator.clipboard.writeText(t),V("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{V("#mpNote").textContent=t}};V("#mpTrack").append(new Option("Today's track",""),...ui.map(([n,t],e)=>new Option(`${Je[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>V("#mpTrack").value?V("#mpTrack").value+(V("#mpMirror").checked?"m":"")+(V("#mpStorm").checked?"s":""):Yn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])V(n).onclick=()=>{let e=t();se?.go(e),Dn(e)};addEventListener("pagehide",()=>{Js(),se?.leave()});V("#toToday").onclick=()=>{Fi=null,Oa()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Dn("lesson");V("#taughtRace").onclick=()=>Dn(Yn());V("#random").onclick=()=>Dn("practice-"+Math.random().toString(36).slice(2,8));var Zm=()=>De?ua(De)?FT():Dn(cf(De)):(se?.go(Q.id),Dn(Q.id));V("#again").onclick=Zm;V("#restart").onclick=()=>Dn(Q.id);V("#resume").onclick=jf;async function Vy(n,t){if(si&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{V("#resNote").textContent=t}}V("#watch").onclick=()=>{Be.paused=!1,Gm("watch")};V("#events").onclick=()=>{ZT(),ln("eventList")};V("#eventsBack").onclick=()=>ln("pause");function ZT(){V("#eventRows").replaceChildren(...Q.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{yy(n.x,n.z,n.h),jf(),pi(n.name,1.6)},t.append(e,i,r),t}))}V("#photo").onclick=()=>{Be.shot="Free",Be.free.yaw=S.h+2.6,Gm("photo")};V("#filmBack").onclick=Vm;V("#filmPlay").onclick=()=>{Be.paused=!Be.paused,Fc()};V("#filmSpeed").onclick=()=>{Be.speed={1:.5,.5:.25,.25:1}[Be.speed],Fc()};V("#filmShot").onclick=()=>{Be.shot=uf[(uf.indexOf(Be.shot)+1)%uf.length],Fc()};V("#filmAt").oninput=n=>{Be.seek(+n.target.value),Ke.clear(),Uc()};V("#filmSnap").onclick=async()=>{un.render();let n=[Xi.gameName,Q.name+(Q.mirror?" (mirrored)":""),fn==="watch"&&di(Ty)].filter(Boolean).join(", ");V("#filmNote").textContent=await p_(ir.domElement,n,`boot-sprint-${Q.id}.png`,si)};{let n=new Map,t=V("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Of(-r*.008,o*.006):n.size===2&&Of(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Of(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}V("#share").onclick=n=>Vy(n.currentTarget,km);V("#shareGhost").onclick=n=>Vy(n.currentTarget,Gf);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Oa():ln(n.dataset.go));V("#mute").textContent=Si.muted?"Sound off":"Sound on";V("#mute").onclick=n=>{vf({muted:!Si.muted}),n.currentTarget.textContent=Si.muted?"Sound off":"Sound on",n.currentTarget.blur()};var cy=document.querySelectorAll("input.vol");for(let n of cy)n.value=Math.round(Si.volume*100),n.oninput=()=>{vf({volume:n.value/100});for(let t of cy)t.value=n.value},n.onchange=()=>an(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(ao.volume*100),n.oninput=()=>{gm(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,fm,{capture:!0});V("#auto").checked=as;V("#matched").checked=zf;V("#steerHelp").checked=kf;V("#brakeDrift").checked=tr;V("#auto").onchange=n=>{Jm(n.target.checked),pt.set("auto",as)};V("#matched").onchange=n=>{zf=n.target.checked,pt.set("matched",zf)};V("#steerHelp").onchange=n=>{kf=n.target.checked,pt.set("help",kf)};V("#brakeDrift").onchange=n=>{tr=n.target.checked,pt.set("brakeDrift",tr),Ir.words(si,as,tr)};function Jm(n){as=n,V("#auto").checked=n,document.body.classList.toggle("auto",n),Ir.words(si,as,tr)}Jm(as);V("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Kf()};function td(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===un.match);for(let n of co)V("#gfx-"+n).checked=un.settings[n];V("#gfxAuto").hidden=!un.chosen,V("#gfxNote").textContent=un.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${un.settings.level[0].toUpperCase()+un.settings.level.slice(1)}. It steps down if the race runs slowly.`}var Wy=()=>{td(),ln("gfx")},Km=()=>ln($t==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=Wy;V("#gfxBack").onclick=Km;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{un.pick(n.dataset.preset),td()};for(let n of co)V("#gfx-"+n).onchange=t=>{un.toggle(n,t.target.checked),td()};V("#gfxAuto").onclick=()=>{un.automatic(),td(),V("#gfxBack").focus()};var fo=null;function po(n=""){V("#keyRows").replaceChildren(...Object.entries(fa).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Hn(t).join(" or "),o.textContent=fo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{fo=t,po(`Press the new key for "${e}". Esc cancels.`),V(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),V("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Hn(t.dataset.key).join(" or ");Ir.words(si,as,tr)}function JT(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=fo,e=fa[t][0];fo=null,n.code==="Escape"?po("Nothing changed."):po(x_(t,n.code)?`"${e}" is now ${Hn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),V(`#keyRows [data-action=${t}]`).focus()}V("#keysOpen").onclick=()=>{po(),ln("keys")};V("#keysReset").onclick=()=>{fo=null,__(),po("The keys are back to how they started.")};V("#keysBack").onclick=V("#savesBack").onclick=()=>{fo=null,Wy()};po();v_().then(()=>po());var Fm=!1;V("#savesOpen").onclick=()=>{Fm=!1,V("#wipe").textContent="Delete everything saved",V("#saveNote").textContent="",V("#saveText").value="",ln("saves")};V("#saveCopy").onclick=async()=>{Js();let n=await E_();V("#saveText").value=n;try{await navigator.clipboard.writeText(n),V("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{V("#saveText").select(),V("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};V("#saveLoad").onclick=async()=>{let n=await w_(V("#saveText").value);if(n<0)return void(V("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");V("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Qp(),setTimeout(()=>location.reload(),1400)};V("#wipe").onclick=()=>{if(!Fm){Fm=!0,V("#wipe").textContent="Press again to delete it all",V("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Qp(),pt.drop(()=>!0),location.reload()};var Xy=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(V("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Vm():e&&n.target!==V("#filmAt")?(n.preventDefault(),Of(...e)):n.code==="Space"&&fn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),V("#filmPlay").click());return}if(fo)return void JT(n);if(n.code==="Escape")return V("#gfx").classList.contains("on")?Km():void($t==="paused"?jf():Kf());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if($t==="done")return Zm();if($t==="menu"&&V("#title").classList.contains("on"))return Dn(Fi?.id||Yn())}if($t!=="race"&&$t!=="done")return;let t=ff(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!(De&&$t==="done"))return Dn(Q.id);if($t==="race"){if(t==="camera")return ky();if(t==="reset"&&Ve<=0)return qf();if(t==="nitro"){n.preventDefault(),n.repeat||Nc();return}Xy.includes(t)&&(je[t]=!0,n.preventDefault(),si&&$y(!1),!n.repeat&&(t==="drift"||t==="brake"&&tr)&&(S.tap=.2))}}});addEventListener("keyup",n=>{let t=ff(n.code);Xy.includes(t)&&(je[t]=!1)});addEventListener("blur",Kf);addEventListener("contextmenu",n=>{$t==="race"&&n.preventDefault()});function $y(n){n===si&&document.body.classList.contains("touch")===n||(si=n,document.body.classList.toggle("touch",n),Jm(pt.get("auto")??n))}si&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&$y(!0)},{capture:!0});var KT=Y_(je,n=>{if(V("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Vm();return}n==="pause"?V("#gfx").classList.contains("on")?Km():$t==="paused"?jf():Kf():n==="reset"&&$t==="race"&&Ve<=0?qf():n==="nitro"?Nc():n==="ok"&&($t==="done"||$t==="menu"&&V("#title").classList.contains("on"))&&($t==="done"?Zm():Dn(Fi?.id||Yn()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),je[n.dataset.k]=e,e&&S&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&tr)&&(S.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var mo=V("#steer"),Om=mo.querySelectorAll("b"),Dc=null,qy=n=>{let t=mo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);je.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Om[0].classList.toggle("on",je.axis>0),Om[1].classList.toggle("on",je.axis<0)},jT=n=>{if(n.pointerId===Dc){Dc=null,je.axis=0;for(let t of Om)t.classList.remove("on")}};mo.addEventListener("pointerdown",n=>{n.preventDefault(),Dc=n.pointerId,mo.setPointerCapture?.(Dc),qy(n)});mo.addEventListener("pointermove",n=>{n.pointerId===Dc&&qy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])mo.addEventListener(n,jT);mo.addEventListener("contextmenu",n=>n.preventDefault());V("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Nc()});V("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());V("#tNitro").onclick=n=>{n.detail===0&&Nc()};V("#tReset").onclick=()=>{$t==="race"&&Ve<=0&&qf()};var Nf=0,Uf=0;function QT(n){$t==="race"&&(++Nf<=0||(Uf+=Math.min(1,n),!(Nf<120&&Uf<3)&&(Nf=un.report(Nf/Uf)?-30:0,Uf=0)))}var Ia=!!pt.get("fps"),Sm=0,Em=performance.now();V("#fps").hidden=!Ia;V("#gfx-fps").checked=Ia;V("#gfx-fps").onchange=n=>{Ia=n.target.checked,pt.set("fps",Ia),V("#fps").hidden=!Ia};function t2(n){Sm++,!(n-Em<500)&&(Ia&&(V("#fps").textContent=`${Math.round(Sm*1e3/(n-Em))} fps`),Sm=0,Em=n)}var Ua=1/120,hy=performance.now(),Rc=0,Wf=0,uy=0,Ks=null,Qs=be.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function e2(){Ks={P:S,x:S.x,y:S.y,z:S.z,h:S.h},be.forEach((n,t)=>Qs[t].from.copy(Qs[t].to)),Sy(Ua),Ey(Ua),be.forEach((n,t)=>{Qs[t].to.copy(n.car.position),Qs[t].from.distanceToSquared(Qs[t].to)>16&&Qs[t].from.copy(Qs[t].to)})}function n2(n,t){if($t!=="race"||Ks?.P!==S||Math.hypot(S.x-Ks.x,S.z-Ks.z)>4)return Wf=0,Pc(n,t);let e=Rc/Ua,{x:i,y:s,z:r,h:o}=S;Wf=Ua-Rc,S.x=Re(Ks.x,i,e),S.y=Re(Ks.y,s,e),S.z=Re(Ks.z,r,e),S.h=Ks.h+Pe(Ks.h,o)*e,Q.roam||be.forEach((a,l)=>a.car.position.lerpVectors(Qs[l].from,Qs[l].to,e)),Pc(n,t),Object.assign(S,{x:i,y:s,z:r,h:o})}function Yy(n){let t=(n-hy)/1e3,e=Math.min(.1,t);for(hy=n,Rc+=e,Bm=KT(),QT(t),t2(n);Rc>=Ua;)$t==="race"&&e2(),Rc-=Ua;$t==="done"&&!fn&&!se&&!Pn&&(wy-=e)<0&&Ay("back"),fn==="photo"?(Pc(0,n),bf(!1,0)):fn?(DT(e),Pc(Be.paused?0:e*Be.speed,n)):$t!=="paused"?n2(e,n):(bf(!1,0),Uy()),Cm>0&&(Cm-=e)<=0&&(V("#msg").textContent=""),Pm>0&&(Pm-=e)<=0&&(V("#toast").textContent=""),($t!=="paused"||fn||(uy-=e)<=0)&&(un.render(),uy=1/6),requestAnimationFrame(Yy)}F_();em();Oa();var fy=location.hash.startsWith("#room=")&&Up(location.hash);fy&&(V("#mpCode").value=fy,ln("mp"),Ts(Xi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Yy);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:je,step:n=>{Sy(n),Ey(n)},start:Dn,rivals:be,nitro:Nc,get P(){return S},get track(){return Q},get state(){return $t},get clock(){return Le},gfx:un,skip:()=>{Ve=0},respawn:qf,get share(){return km},get ghostLink(){return Gf},get guest(){return mi},get rec(){return Pr},packGhost:Op,unpackGhost:Bp,makeBand:mm,get cup(){return De},add:xn,most:sc,goals:_f,badges:rc,total:$e,stars:oo,reel:Be,get film(){return fn},get late(){return Wf},camera:Ee,renderer:ir,scene:Ln,draw:Pc});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
