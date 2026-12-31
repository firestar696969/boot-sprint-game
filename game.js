(()=>{var X0=0,kd=1,$0=2;var $r=1,q0=2,Qo=3,yr=0,An=1,Ne=2,Bs=0,vr=1,ti=2,Hd=3,Gd=4,Y0=5;var qr=100,Z0=101,J0=102,K0=103,j0=104,Q0=200,tg=201,eg=202,ng=203,Vd=204,Wd=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,hg=213,ug=214,Mh=0,bh=1,Sh=2,Uo=3,Eh=4,wh=5,Th=6,Ah=7,Rl=0,fg=1,dg=2,ys=0,Cl=1,Il=2,Pl=3,Yr=4,Ll=5,Dl=6,Nl=7;var Xd=300,zs=301,Mr=302,Ul=303,Fl=304,hr=1e3,ds=1001,Rh=1002,hn=1003,nu=1004;var $d=1005;var li=1006,pg=1007;var Zr=1008;var yi=1009,qd=1010,Yd=1011,ta=1012,iu=1013,ns=1014,hi=1015,Rn=1016,su=1017,ru=1018,Jr=1020,Zd=35902,Jd=35899,Kd=1021,jd=1022,is=1023,ms=1026,vs=1027,ou=1028,au=1029,br=1030,lu=1031;var cu=1033,Ol=33776,Bl=33777,zl=33778,kl=33779,hu=35840,uu=35841,fu=35842,du=35843,pu=36196,mu=37492,gu=37496,xu=37488,_u=37489,Hl=37490,yu=37491,vu=37808,Mu=37809,bu=37810,Su=37811,Eu=37812,wu=37813,Tu=37814,Au=37815,Ru=37816,Cu=37817,Iu=37818,Pu=37819,Lu=37820,Du=37821,Nu=36492,Uu=36494,Fu=36495,Ou=36283,Bu=36284,Gl=36285,zu=36286;var ja=2300,Ch=2301,yh=2302,Rd=2303,Cd=2400,Id=2401,Pd=2402;var mg=3200;var ea=0,gg=1,ks="",Sn="srgb",Qa="srgb-linear",tl="linear",Oe="srgb";var vh=7680;var xg=519,_g=512,yg=513,vg=514,Qd=515,Mg=516,bg=517,tp=518,ep=519,np=35044;var ip="300 es",ki=2e3,Fo=2001;function Jy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ky={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ky.Float16Array=Float16Array);function jy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sg(){let n=el("canvas");return n.style.display="block",n}var e0={},Oo=null;function nl(...n){let t="THREE."+n.shift();Oo?Oo("log",t,...n):console.log(t,...n)}function Eg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=Eg(n);let t="THREE."+n.shift();if(Oo)Oo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=Eg(n);let t="THREE."+n.shift();if(Oo)Oo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in e0||(e0[t]=!0,le(...n))}function wg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Tg={[Mh]:Mh,[Sh]:Th,[Eh]:Eh,[Uo]:wh,[bh]:bh,[Th]:Sh,[Ah]:Ah,[wh]:Uo},gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n0=1234567,Ya=Math.PI/180,Bo=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function sp(n,t){return(n%t+t)%t}function Qy(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function tv(n,t,e){return n!==t?(e-n)/(t-n):0}function Za(n,t,e){return(1-e)*n+e*t}function ev(n,t,e,i){return Za(n,t,1-Math.exp(-e*i))}function nv(n,t=1){return t-Math.abs(sp(n,t*2)-t)}function iv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function sv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function rv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ov(n,t){return n+Math.random()*(t-n)}function av(n){return n*(.5-Math.random())}function lv(n){n!==void 0&&(n0=n);let t=n0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cv(n){return n*Ya}function hv(n){return n*Bo}function uv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Vl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dv(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var na={DEG2RAD:Ya,RAD2DEG:Bo,generateUUID:Hs,clamp:ve,euclideanModulo:sp,mapLinear:Qy,inverseLerp:tv,lerp:Za,damp:ev,pingpong:nv,smoothstep:iv,smootherstep:sv,randInt:rv,randFloat:ov,randFloatSpread:av,seededRandom:lv,degToRad:cv,radToDeg:hv,isPowerOfTwo:uv,ceilPowerOfTwo:fv,floorPowerOfTwo:Vl,setQuaternionFromProperEuler:dv,normalize:op,denormalize:rp},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||l!==p||c!==f||h!==g){let m=l*p+c*f+h*g+u*y;m<0&&(p=-p,f=-f,g=-g,y=-y,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);x=Math.sin(x*M)/w,a=Math.sin(a*M)/w,l=l*x+p*a,c=c*x+f*a,h=h*x+g*a,u=u*x+y*a}else{l=l*x+p*a,c=c*x+f*a,h=h*x+g*a,u=u*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ed.copy(this).projectOnVector(t),this.sub(ed)}reflect(t){return this.sub(ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ed=new $,i0=new Gi,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],y=s[0],m=s[3],x=s[6],M=s[1],w=s[4],_=s[7],T=s[2],v=s[5],d=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*m+a*w+l*v,r[6]=o*x+a*_+l*d,r[1]=c*y+h*M+u*T,r[4]=c*m+h*w+u*v,r[7]=c*x+h*_+u*d,r[2]=p*y+f*M+g*T,r[5]=p*m+f*w+g*v,r[8]=p*x+f*_+g*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nd.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nd.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nd=new xe,s0=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pv(){let n={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qa]:{primaries:t,whitePoint:i,transfer:tl,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Te=pv();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var go,Ih=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{go===void 0&&(go=el("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=el("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mv=0,zo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(id(s[o].image)):r.push(id(s[o]))}else r=id(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var gv=0,sd=new $,ci=class n extends gs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ds,s=ds,r=li,o=Zr,a=is,l=yi,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Hs(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Xd;ci.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(f+1)/2,T=(x+1)/2,v=(h+p)/4,d=(u+y)/4,b=(g+m)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=v/i,r=d/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=d/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ph{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},il=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lh=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,p,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,f,g,y,m)}set(t,e,i,s,r,o,a,l,c,h,u,p,f,g,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=p,x[3]=f,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),o=1/xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,y=c*u;e[0]=p+y*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,y=c*u;e[0]=p-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-y*u}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xv,t,_v)}lookAt(t,e,i){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),or.crossVectors(i,wi),or.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),or.crossVectors(i,wi)),or.normalize(),Bc.crossVectors(wi,or),s[0]=or.x,s[4]=Bc.x,s[8]=wi.x,s[1]=or.y,s[5]=Bc.y,s[9]=wi.y,s[2]=or.z,s[6]=Bc.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],y=i[6],m=i[10],x=i[14],M=i[3],w=i[7],_=i[11],T=i[15],v=s[0],d=s[4],b=s[8],L=s[12],A=s[1],D=s[5],C=s[9],I=s[13],U=s[2],H=s[6],J=s[10],z=s[14],N=s[3],V=s[7],k=s[11],B=s[15];return r[0]=o*v+a*A+l*U+c*N,r[4]=o*d+a*D+l*H+c*V,r[8]=o*b+a*C+l*J+c*k,r[12]=o*L+a*I+l*z+c*B,r[1]=h*v+u*A+p*U+f*N,r[5]=h*d+u*D+p*H+f*V,r[9]=h*b+u*C+p*J+f*k,r[13]=h*L+u*I+p*z+f*B,r[2]=g*v+y*A+m*U+x*N,r[6]=g*d+y*D+m*H+x*V,r[10]=g*b+y*C+m*J+x*k,r[14]=g*L+y*I+m*z+x*B,r[3]=M*v+w*A+_*U+T*N,r[7]=M*d+w*D+_*H+T*V,r[11]=M*b+w*C+_*J+T*k,r[15]=M*L+w*I+_*z+T*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],y=t[7],m=t[11],x=t[15],M=l*f-c*p,w=a*f-c*u,_=a*p-l*u,T=o*f-c*h,v=o*p-l*h,d=o*u-a*h;return e*(y*M-m*w+x*_)-i*(g*M-m*T+x*v)+s*(g*w-y*T+x*d)-r*(g*_-y*v+m*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],y=t[13],m=t[14],x=t[15],M=e*a-i*o,w=e*l-s*o,_=e*c-r*o,T=i*l-s*a,v=i*c-r*a,d=s*c-r*l,b=h*y-u*g,L=h*m-p*g,A=h*x-f*g,D=u*m-p*y,C=u*x-f*y,I=p*x-f*m,U=M*I-w*C+_*D+T*A-v*L+d*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(a*I-l*C+c*D)*H,t[1]=(s*C-i*I-r*D)*H,t[2]=(y*d-m*v+x*T)*H,t[3]=(p*v-u*d-f*T)*H,t[4]=(l*A-o*I-c*L)*H,t[5]=(e*I-s*A+r*L)*H,t[6]=(m*_-g*d-x*w)*H,t[7]=(h*d-p*_+f*w)*H,t[8]=(o*C-a*A+c*b)*H,t[9]=(i*A-e*C-r*b)*H,t[10]=(g*v-y*_+x*M)*H,t[11]=(u*_-h*v-f*M)*H,t[12]=(a*L-o*D-l*b)*H,t[13]=(e*D-i*L+s*b)*H,t[14]=(y*w-g*T-m*M)*H,t[15]=(h*T-u*w+p*M)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,y=o*h,m=o*u,x=a*u,M=l*c,w=l*h,_=l*u,T=i.x,v=i.y,d=i.z;return s[0]=(1-(y+x))*T,s[1]=(f+_)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(p+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(g+w)*d,s[9]=(m-M)*d,s[10]=(1-(p+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xo.set(s[0],s[1],s[2]).length(),a=xo.set(s[4],s[5],s[6]).length(),l=xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zi.copy(this);let c=1/o,h=1/a,u=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,e.setFromRotationMatrix(Zi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===ki)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Fo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===ki)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Fo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xo=new $,Zi=new Fe,xv=new $(0,0,0),_v=new $(1,1,1),or=new $,Bc=new $,wi=new $,o0=new Fe,a0=new Gi,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return o0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yv=0,l0=new $,_o=new Gi,Cs=new Fe,zc=new $,Oa=new $,vv=new $,Mv=new Gi,c0=new $(1,0,0),h0=new $(0,1,0),u0=new $(0,0,1),f0={type:"added"},bv={type:"removed"},yo={type:"childadded",child:null},rd={type:"childremoved",child:null},od=!0,ad=!0,rn=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Ai,i=new Gi,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=od,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(c0,t)}rotateY(t){return this.rotateOnAxis(h0,t)}rotateZ(t){return this.rotateOnAxis(u0,t)}translateOnAxis(t,e){return l0.copy(t).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(c0,t)}translateY(t){return this.translateOnAxis(h0,t)}translateZ(t){return this.translateOnAxis(u0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zc.copy(t):zc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Oa,zc,this.up):Cs.lookAt(zc,Oa,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(Cs),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(f0),yo.child=t,this.dispatchEvent(yo),yo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bv),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(f0),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,t,vv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Mv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=t}};rn.DEFAULT_UP=new $(0,1,0);var Ce=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function ld(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=sp(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ld(o,r,t+1/3),this.g=ld(o,r,t),this.b=ld(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Ag[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Te.workingToColorSpace(jn.copy(this),t),Math.round(ve(jn.r*255,0,255))*65536+Math.round(ve(jn.g*255,0,255))*256+Math.round(ve(jn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(jn.copy(this),e);let i=jn.r,s=jn.g,r=jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Sn){Te.workingToColorSpace(jn.copy(this),t);let e=jn.r,i=jn.g,s=jn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Nr),Ji.s===0&&(Ji.h=Nr.h),Nr.s===0&&(Nr.h=Ji.h);let i=Za(Ji.h,Nr.h,e),s=Za(Ji.s,Nr.s,e),r=Za(Ji.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Et;Et.NAMES=Ag;var zr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new $,Is=new $,cd=new $,Ps=new $,vo=new $,Mo=new $,d0=new $,hd=new $,ud=new $,fd=new $,dd=new Ze,pd=new Ze,md=new Ze,Ho=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ki.subVectors(t,e),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ki.subVectors(s,e),Is.subVectors(i,e),cd.subVectors(t,e);let o=Ki.dot(Ki),a=Ki.dot(Is),l=Ki.dot(cd),c=Is.dot(Is),h=Is.dot(cd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(o,Ps.y),l.addScaledVector(a,Ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,i),md.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dd,r.x),o.addScaledVector(pd,r.y),o.addScaledVector(md,r.z),o}static isFrontFacing(t,e,i,s){return Ki.subVectors(i,e),Is.subVectors(t,e),Ki.cross(Is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Ki.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vo.subVectors(s,i),Mo.subVectors(r,i),hd.subVectors(t,i);let l=vo.dot(hd),c=Mo.dot(hd);if(l<=0&&c<=0)return e.copy(i);ud.subVectors(t,s);let h=vo.dot(ud),u=Mo.dot(ud);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(vo,o);fd.subVectors(t,r);let f=vo.dot(fd),g=Mo.dot(fd);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Mo,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return d0.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(d0,a);let x=1/(m+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(vo,o).addScaledVector(Mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(t.matrixWorld),this.union(kc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ba),Hc.subVectors(this.max,Ba),bo.subVectors(t.a,Ba),So.subVectors(t.b,Ba),Eo.subVectors(t.c,Ba),!gd(Ev,bo,So,Eo,Hc)))return!1;ar.subVectors(So,bo),lr.subVectors(Eo,So),Ur.subVectors(bo,Eo);let e=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Ur.z,Ur.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Ur.z,0,-Ur.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Ur.y,Ur.x,0];return gd(e,bo,So,Eo,Hc)?(Gc.crossVectors(ar,lr),e=[Gc.x,Gc.y,Gc.z],gd(e,bo,So,Eo,Hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ls=[new $,new $,new $,new $,new $,new $,new $,new $],ji=new $,kc=new xs,bo=new $,So=new $,Eo=new $,ar=new $,lr=new $,Ur=new $,Ba=new $,Hc=new $,Gc=new $,Fr=new $,Ev=[1,0,0,0,1,0,0,0,1];function gd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fr.fromArray(n,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bn=new $,Vc=new pt,wv=0,Xe=class extends gs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=np,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.array)}};var Go=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vo=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tv=new xs,za=new $,xd=new $,_s=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(xd)),this.expandByPoint(za.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Av=0,zi=new Fe,_d=new rn,wo=new $,Ti=new xs,ka=new xs,us=new $,Wc=new $,Xc=new $,ye=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jy(t)?Vo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Wc.addVectors(this.boundingBox.min,Ti.min),Xc.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Wc),this.boundingBox.expandByPoint(Xc)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ka.setFromBufferAttribute(a),this.morphTargetsRelative?(Wc.addVectors(Ti.min,ka.min),Xc.addVectors(Ti.max,ka.max),Ti.expandByPoint(Wc),Ti.expandByPoint(Xc)):(Ti.expandByPoint(ka.min),Ti.expandByPoint(ka.max))}Ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)us.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(us));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)us.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(t,c),us.add(wo)),s=Math.max(s,i.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new $,l[L]=new $;let h=new $,u=new $,p=new $,f=new pt,g=new pt,y=new pt,m=new $,x=new $;function M(L,A,D){c[L]=c[A]=c[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),p.sub(h),g.sub(f),y.sub(f);let C=1/(g.x*y.y-y.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(C),x.copy(p).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(C),a[L].add(m),a[A].add(m),a[D].add(m),l[L].add(x),l[A].add(x),l[D].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,A=w.length;L<A;++L){let D=w[L],C=D.start,I=D.count;for(let U=C,H=Math.min(t.count,C+I);U<H;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new $,T=new $,v=new $,d=new $;function b(L){v.fromBufferAttribute(s,L),d.copy(v);let A=a[L];_.copy(A),_.sub(v.multiplyScalar(v.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),T.crossVectors(d,A);let C=T.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,C)}for(let L=0,A=i.count;L<A;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)us.fromBufferAttribute(t,e),us.normalize(),t.setXYZ(e,us.x,us.y,us.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let x=0;x<h;x++)p[g++]=c[f++]}return new Xe(p,h,u)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=np,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function p0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var oi=new $,Wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ku(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.data.array)}},yd=new $,Rv=new $,Cv=new xe,Qi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yd.subVectors(i,e).cross(Rv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cv.getNormalMatrix(t),s=this.coplanarPoint(yd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Iv=0,Ri=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=vr,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Wd,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vh,this.stencilZFail=vh,this.stencilZPass=vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},To,Ha=new $,Ao=new $,Ro=new $,Co=new pt,Ga=new pt,Rg=new Fe,$c=new $,Va=new $,qc=new $,m0=new pt,vd=new pt,g0=new pt,Vi=class extends rn{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rl(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Wo(i,3,0,!1)),To.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=To,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),Rg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-Ro.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Yc($c.set(-.5,-.5,0),Ro,o,Ao,s,r),Yc(Va.set(.5,-.5,0),Ro,o,Ao,s,r),Yc(qc.set(.5,.5,0),Ro,o,Ao,s,r),m0.set(0,0),vd.set(1,0),g0.set(1,1);let a=t.ray.intersectTriangle($c,Va,qc,!1,Ha);if(a===null&&(Yc(Va.set(-.5,.5,0),Ro,o,Ao,s,r),vd.set(0,1),a=t.ray.intersectTriangle($c,qc,Va,!1,Ha),a===null))return;let l=t.ray.origin.distanceTo(Ha);l<t.near||l>t.far||e.push({distance:l,point:Ha.clone(),uv:Ho.getInterpolation(Ha,$c,Va,qc,m0,vd,g0,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Yc(n,t,e,i,s,r){Co.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ga.x=r*Co.x-s*Co.y,Ga.y=s*Co.x+r*Co.y):Ga.copy(Co),n.copy(t),n.x+=Ga.x,n.y+=Ga.y,n.applyMatrix4(Rg)}var Ds=new $,Md=new $,Zc=new $,Jc=new $,Xo=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Md.copy(t).add(e).multiplyScalar(.5),Zc.copy(e).sub(t).normalize(),Jc.copy(this.origin).sub(Md);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zc),a=Jc.dot(this.direction),l=-Jc.dot(Zc),c=Jc.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let y=1/h;u*=y,p*=y,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Md).addScaledVector(Zc,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ds.subVectors(t.center,this.origin);let i=Ds.dot(this.direction),s=Ds.dot(Ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,w=i.z-o.z,_=Math.abs(l),T=Math.abs(c),v=Math.abs(h),d,b,L,A,D,C,I,U,H,J,z,N;if(_>=T&&_>=v?(L=l,C=u,H=g,N=x,l>=0?(d=c,b=h,A=p,D=f,I=y,U=m,J=M,z=w):(d=h,b=c,A=f,D=p,I=m,U=y,J=w,z=M)):T>=v?(L=c,C=p,H=y,N=M,c>=0?(d=h,b=l,A=f,D=u,I=m,U=g,J=w,z=x):(d=l,b=h,A=u,D=f,I=g,U=m,J=x,z=w)):(L=h,C=f,H=m,N=w,h>=0?(d=l,b=c,A=u,D=p,I=g,U=y,J=x,z=M):(d=c,b=l,A=p,D=u,I=y,U=g,J=M,z=x)),L===0)return null;let V=d/L,k=b/L,B=1/L,Y=A-V*C,it=D-k*C,Z=I-V*H,mt=U-k*H,at=J-V*N,Ct=z-k*N,ut=at*mt-Ct*Z,At=Y*Ct-it*at,te=Z*it-mt*Y;if(s){if(ut<0||At<0||te<0)return null}else if((ut<0||At<0||te<0)&&(ut>0||At>0||te>0))return null;let Wt=ut+At+te;if(Wt===0)return null;let ie=B*(ut*C+At*H+te*N);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},x0=new Fe,Or=new Xo,Kc=new _s,_0=new $,jc=new $,Qc=new $,th=new $,y0=new $,v0=new $,M0=new $,eh=new pt,nh=new pt,ih=new pt,bd=new Ze,sh=new Ze,b0=new $,rh=new $,ne=class extends rn{constructor(t=new ye,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){sh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(bd.fromBufferAttribute(o[c],e),a?sh.addScaledVector(bd,u):sh.addScaledVector(bd.sub(i),u))}i.add(sh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(r),Or.copy(t.ray).recast(t.near),!(Kc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Kc,_0)===null||Or.origin.distanceToSquared(_0)>(t.far-t.near)**2))&&(x0.copy(r).invert(),Or.copy(t.ray).applyMatrix4(x0),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Or)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],x=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=w;_<T;_+=3){let v=a.getX(_),d=a.getX(_+1),b=a.getX(_+2);s=oh(this,x,t,i,c,h,u,v,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,x=y;m<x;m+=3){let M=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=oh(this,o,t,i,c,h,u,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],x=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=w;_<T;_+=3){let v=_,d=_+1,b=_+2;s=oh(this,x,t,i,c,h,u,v,d,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,x=y;m<x;m+=3){let M=m,w=m+1,_=m+2;s=oh(this,o,t,i,c,h,u,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pv(n,t,e,i,s,r,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===yr,a),l===null)return null;rh.copy(a),rh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rh);return c<e.near||c>e.far?null:{distance:c,point:rh.clone(),object:n}}function oh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,jc),n.getVertexAttribute("position",l,Qc),n.getVertexAttribute("position",c,th);let h=Pv(n,t,e,i,jc,Qc,th,b0);if(h){let u=new $;Ho.getBarycoord(b0,jc,Qc,th,u),s&&(n.getVertexAttribute("uv",a,eh),n.getVertexAttribute("uv",l,nh),n.getVertexAttribute("uv",c,ih),h.uv=new pt().addScaledVector(eh,u.x).addScaledVector(nh,u.y).addScaledVector(ih,u.z)),r&&(n.getVertexAttribute("uv1",a,eh),n.getVertexAttribute("uv1",l,nh),n.getVertexAttribute("uv1",c,ih),h.uv1=new pt().addScaledVector(eh,u.x).addScaledVector(nh,u.y).addScaledVector(ih,u.z)),o&&(n.getVertexAttribute("normal",a,y0),n.getVertexAttribute("normal",l,v0),n.getVertexAttribute("normal",c,M0),h.normal=new $().addScaledVector(y0,u.x).addScaledVector(v0,u.y).addScaledVector(M0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new $,materialIndex:0};Ho.getNormal(jc,Qc,th,p.normal),h.face=p,h.barycoord=u}return h}var ol=class extends ci{constructor(t=null,e=1,i=1,s,r,o,a,l,c=hn,h=hn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $o=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Io=new Fe,S0=new Fe,ah=[],E0=new xs,Lv=new Fe,Wa=new ne,Xa=new _s,ts=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),E0.copy(t.boundingBox).applyMatrix4(Io),this.boundingBox.union(E0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Io),Xa.copy(t.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),S0.multiplyMatrices(i,Io),Wa.matrixWorld=S0,Wa.raycast(t,ah);for(let o=0,a=ah.length;o<a;o++){let l=ah[o];l.instanceId=r,l.object=this,e.push(l)}ah.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(s*this.count),s,this.count,ou,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new _s,Dv=new pt(.5,.5),lh=new $,ur=class{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],y=r[9],m=r[10],x=r[11],M=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,x-g,T-M).normalize(),s[1].setComponents(c+o,f+h,x+g,T+M).normalize(),s[2].setComponents(c+a,f+u,x+y,T+w).normalize(),s[3].setComponents(c-a,f-u,x-y,T-w).normalize(),i)s[4].setComponents(l,p,m,_).normalize(),s[5].setComponents(c-l,f-p,x-m,T-_).normalize();else if(s[4].setComponents(c-l,f-p,x-m,T-_).normalize(),e===ki)s[5].setComponents(c+l,f+p,x+m,T+_).normalize();else if(e===Fo)s[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(t){Br.center.set(0,0,0);let e=Dv.distanceTo(t.center);return Br.radius=.7071067811865476+e,Br.applyMatrix4(t.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(lh.x=s.normal.x>0?t.max.x:t.min.x,lh.y=s.normal.y>0?t.max.y:t.min.y,lh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},w0=new Fe,Dh=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];w0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ur),i[s].setFromProjectionMatrix(w0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fr=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nh=new $,Uh=new $,T0=new Fe,$a=new Xo,ch=new _s,Sd=new $,A0=new $,Fh=class extends rn{constructor(t=new ye,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Nh.fromBufferAttribute(e,s-1),Uh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Nh.distanceTo(Uh);t.setAttribute("lineDistance",new Yt(i,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ch.copy(i.boundingSphere),ch.applyMatrix4(s),ch.radius+=r,t.ray.intersectsSphere(ch)===!1)return;T0.copy(s).invert(),$a.copy(t.ray).applyMatrix4(T0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let x=h.getX(y),M=h.getX(y+1),w=hh(this,t,$a,l,x,M,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),x=hh(this,t,$a,l,y,m,g-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let x=hh(this,t,$a,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=hh(this,t,$a,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Nh.fromBufferAttribute(a,s),Uh.fromBufferAttribute(a,r),e.distanceSqToSegment(Nh,Uh,Sd,A0)>i)return;Sd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sd);if(!(c<t.near||c>t.far))return{distance:c,point:A0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var R0=new $,C0=new $,Hr=class extends Fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)R0.fromBufferAttribute(e,s),C0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+R0.distanceTo(C0);t.setAttribute("lineDistance",new Yt(i,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},I0=new Fe,Ld=new Xo,uh=new _s,fh=new $,dr=class extends rn{constructor(t=new ye,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uh.copy(i.boundingSphere),uh.applyMatrix4(s),uh.radius+=r,t.ray.intersectsSphere(uh)===!1)return;I0.copy(s).invert(),Ld.copy(t.ray).applyMatrix4(I0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,y=f;g<y;g++){let m=c.getX(g);fh.fromBufferAttribute(u,m),P0(fh,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,y=f;g<y;g++)fh.fromBufferAttribute(u,g),P0(fh,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function P0(n,t,e,i,s,r,o){let a=Ld.distanceSqToPoint(n);if(a<e){let l=new $;Ld.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends ci{constructor(t=[],e=zs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends ci{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends ci{constructor(t,e,i=ns,s,r,o,a=hn,l=hn,c,h=ms,u=1){if(h!==ms&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ll=class extends Fs{constructor(t,e=ns,i=zs,s,r,o=hn,a=hn,l,c=ms){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cl=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(y,m,x,M,w,_,T,v,d,b,L){let A=_/d,D=T/b,C=_/2,I=T/2,U=v/2,H=d+1,J=b+1,z=0,N=0,V=new $;for(let k=0;k<J;k++){let B=k*D-I;for(let Y=0;Y<H;Y++){let it=Y*A-C;V[y]=it*M,V[m]=B*w,V[x]=U,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[x]=v>0?1:-1,h.push(V.x,V.y,V.z),u.push(Y/d),u.push(1-k/b),z+=1}}for(let k=0;k<b;k++)for(let B=0;B<d;B++){let Y=p+B+H*k,it=p+B+H*(k+1),Z=p+(B+1)+H*(k+1),mt=p+(B+1)+H*k;l.push(Y,it,mt),l.push(it,Z,mt),N+=6}a.addGroup(f,N,L),f+=N,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pr=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xn=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,y=[],m=i/2,x=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(f,2));function M(){let _=new $,T=new $,v=0,d=(e-t)/i;for(let b=0;b<=r;b++){let L=[],A=b/r,D=A*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,U=I*l+a,H=Math.sin(U),J=Math.cos(U);T.x=D*H,T.y=-A*i+m,T.z=D*J,u.push(T.x,T.y,T.z),_.set(H,d,J).normalize(),p.push(_.x,_.y,_.z),f.push(I,1-A),L.push(g++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let A=y[L][b],D=y[L+1][b],C=y[L+1][b+1],I=y[L][b+1];(t>0||L!==0)&&(h.push(A,D,I),v+=3),(e>0||L!==r-1)&&(h.push(D,C,I),v+=3)}c.addGroup(x,v,0),x+=v}function w(_){let T=g,v=new pt,d=new $,b=0,L=_===!0?t:e,A=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*A,0),p.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let C=0;C<=s;C++){let U=C/s*l+a,H=Math.cos(U),J=Math.sin(U);d.x=L*J,d.y=m*A,d.z=L*H,u.push(d.x,d.y,d.z),p.push(0,A,0),v.x=H*.5+.5,v.y=J*.5*A+.5,f.push(v.x,v.y),g++}for(let C=0;C<s;C++){let I=T+C,U=D+C;_===!0?h.push(U,U+1,I):h.push(U+1,U,I),b+=3}c.addGroup(x,b,_===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class n extends Xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new $,_=new $,T=new $;for(let v=0;v<e.length;v+=3)f(e[v+0],w),f(e[v+1],_),f(e[v+2],T),l(w,_,T,M)}function l(M,w,_,T){let v=T+1,d=[];for(let b=0;b<=v;b++){d[b]=[];let L=M.clone().lerp(_,b/v),A=w.clone().lerp(_,b/v),D=v-b;for(let C=0;C<=D;C++)C===0&&b===v?d[b][C]=L:d[b][C]=L.clone().lerp(A,C/D)}for(let b=0;b<v;b++)for(let L=0;L<2*(v-b)-1;L++){let A=Math.floor(L/2);L%2===0?(p(d[b][A+1]),p(d[b+1][A]),p(d[b][A])):(p(d[b][A+1]),p(d[b+1][A+1]),p(d[b+1][A]))}}function c(M){let w=new $;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(M),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let M=new $;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let _=m(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let w=o[M+0],_=o[M+2],T=o[M+4],v=Math.max(w,_,T),d=Math.min(w,_,T);v>.9&&d<.1&&(w<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function f(M,w){let _=M*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){let M=new $,w=new $,_=new $,T=new $,v=new pt,d=new pt,b=new pt;for(let L=0,A=0;L<r.length;L+=9,A+=6){M.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),v.set(o[A+0],o[A+1]),d.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(M).add(w).add(_).divideScalar(3);let D=m(T);y(v,A+0,M,D),y(d,A+2,w,D),y(b,A+4,_,D)}}function y(M,w,_,T){T<0&&M.x===1&&(o[w]=M.x-1),_.x===0&&_.z===0&&(o[w]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Fn=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Fe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends Ii{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oh=class extends qo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ap(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var L0=new $,D0=new $,Ed=new ap,wd=new ap,Td=new ap,Yo=class extends Ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(D0.subVectors(s[0],s[1]).add(s[0]),c=D0);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(L0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=L0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ed.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,y,m),wd.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,y,m),Td.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),wd.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Td.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Ed.calc(l),wd.calc(l),Td.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function N0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Nv(n,t){let e=1-n;return e*e*t}function Uv(n,t){return 2*(1-n)*n*t}function Fv(n,t){return n*n*t}function Ja(n,t,e,i){return Nv(n,t)+Uv(n,e)+Fv(n,i)}function Ov(n,t){let e=1-n;return e*e*e*t}function Bv(n,t){let e=1-n;return 3*e*e*n*t}function zv(n,t){return 3*(1-n)*n*n*t}function kv(n,t){return n*n*n*t}function Ka(n,t,e,i,s){return Ov(n,t)+Bv(n,e)+zv(n,i)+kv(n,s)}var ul=class extends Ii{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ka(t,s.x,r.x,o.x,a.x),Ka(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bh=class extends Ii{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ka(t,s.x,r.x,o.x,a.x),Ka(t,s.y,r.y,o.y,a.y),Ka(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Ii{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zh=class extends Ii{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Ii{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ja(t,s.x,r.x,o.x),Ja(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kh=class extends Ii{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ja(t,s.x,r.x,o.x),Ja(t,s.y,r.y,o.y),Ja(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(N0(a,l.x,c.x,h.x,u.x),N0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Dd=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:Yo,CubicBezierCurve:ul,CubicBezierCurve3:Bh,EllipseCurve:qo,LineCurve:fl,LineCurve3:zh,QuadraticBezierCurve:dl,QuadraticBezierCurve3:kh,SplineCurve:pl}),Hh=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Dd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ml=class extends Hh{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fl(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new dl(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ul(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new qo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gi=class extends ml{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ml().fromJSON(s))}return this}};function Hv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Cg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=$v(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let p=e;p<s;p+=e){let f=n[p],g=n[p+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return gl(r,o,e,a,l,c,0),o}function Cg(n,t,e,i,s){let r;if(s===i1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=U0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=U0(o/i|0,n[o],n[o+1],r);return r&&Zo(r,r.next)&&(_l(r),r=r.next),r}function Gr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zo(e,e.next)||cn(e.prev,e,e.next)===0)){if(_l(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function gl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Kv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Vv(n,i,s,r):Gv(n)){t.push(l.i,n.i,c.i),_l(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Wv(Gr(n),t),gl(n,t,e,i,s,r,2)):o===2&&Xv(n,t,e,i,s,r):gl(Gr(n),t,e,i,s,r,1);break}}}function Gv(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&qa(s,a,r,l,o,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),g=Math.min(h,u,p),y=Math.max(a,l,c),m=Math.max(h,u,p),x=Nd(f,g,t,e,i),M=Nd(y,m,t,e,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=x&&_&&_.z<=M;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&qa(a,h,l,u,c,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&qa(a,h,l,u,c,p,_.x,_.y)&&cn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&qa(a,h,l,u,c,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&qa(a,h,l,u,c,p,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Zo(i,s)&&Pg(i,e,e.next,s)&&xl(i,s)&&xl(s,i)&&(t.push(i.i,e.i,s.i),_l(e),_l(e.next),e=n=s),e=e.next}while(e!==n);return Gr(e)}function Xv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t1(o,a)){let l=Lg(o,a);o=Gr(o,o.next),l=Gr(l,l.next),gl(o,t,e,i,s,r,0),gl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $v(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Cg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Qv(c))}s.sort(qv);for(let r=0;r<s.length;r++)e=Yv(s[r],e);return e}function qv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Yv(n,t){let e=Zv(n,t);if(!e)return t;let i=Lg(e,n);return Gr(i,i.next),Gr(e,e.next)}function Zv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Zo(n,e))return e;do{if(Zo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ig(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);xl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Jv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Jv(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function Kv(n,t,e,i){let s=n;do s.z===0&&(s.z=Nd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jv(s)}function jv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Nd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ig(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function qa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ig(n,t,e,i,s,r,o,a)}function t1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e1(n,t)&&(xl(n,t)&&xl(t,n)&&n1(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||Zo(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zo(n,t){return n.x===t.x&&n.y===t.y}function Pg(n,t,e,i){let s=ph(cn(n,t,e)),r=ph(cn(n,t,i)),o=ph(cn(e,i,n)),a=ph(cn(e,i,t));return!!(s!==r&&o!==a||s===0&&dh(n,e,t)||r===0&&dh(n,i,t)||o===0&&dh(e,n,i)||a===0&&dh(e,t,i))}function dh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ph(n){return n>0?1:n<0?-1:0}function e1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xl(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function n1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Lg(n,t){let e=Ud(n.i,n.x,n.y),i=Ud(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function U0(n,t,e,i){let s=Ud(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _l(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ud(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fd=class{static triangulate(t,e,i=2){return Hv(t,e,i)}},ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];F0(t),O0(i,t);let o=t.length;e.forEach(F0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,O0(i,e[l]);let a=Fd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function F0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function O0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends ye{constructor(t=new gi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:s1,w,_=!1,T,v,d,b;if(x){w=x.getSpacedPoints(h),_=!0,p=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ht),v=new $,d=new $,b=new $}p||(m=0,f=0,g=0,y=0);let L=a.extractPoints(c),A=L.shape,D=L.holes;!ps.isClockWise(A)&&(A=A.reverse());for(let ht=0,wt=D.length;ht<wt;ht++){let It=D[ht];ps.isClockWise(It)&&(D[ht]=It.reverse())}function I(ht){let It=10000000000000001e-36,Ht=ht[0];for(let K=1;K<=ht.length;K++){let ct=K%ht.length,nt=ht[ct],xt=nt.x-Ht.x,Tt=nt.y-Ht.y,Mt=xt*xt+Tt*Tt,G=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Ht.x),Math.abs(Ht.y)),Kt=It*G*G;if(Mt<=Kt){ht.splice(ct,1),K--;continue}Ht=nt}}I(A),D.forEach(I);let U=D.length,H=A;for(let ht=0;ht<U;ht++){let wt=D[ht];A=A.concat(wt)}function J(ht,wt,It){return wt||ce("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(wt,It)}let z=A.length;function N(ht,wt,It){let Ht,K,ct,nt=ht.x-wt.x,xt=ht.y-wt.y,Tt=It.x-ht.x,Mt=It.y-ht.y,G=nt*nt+xt*xt,Kt=nt*Mt-xt*Tt;if(Math.abs(Kt)>Number.EPSILON){let Ut=Math.sqrt(G),Gt=Math.sqrt(Tt*Tt+Mt*Mt),vt=wt.x-xt/Ut,ae=wt.y+nt/Ut,qt=It.x-Mt/Gt,Jt=It.y+Tt/Gt,O=((qt-vt)*Mt-(Jt-ae)*Tt)/(nt*Mt-xt*Tt);Ht=vt+nt*O-ht.x,K=ae+xt*O-ht.y;let R=Ht*Ht+K*K;if(R<=2)return new pt(Ht,K);ct=Math.sqrt(R/2)}else{let Ut=!1;nt>Number.EPSILON?Tt>Number.EPSILON&&(Ut=!0):nt<-Number.EPSILON?Tt<-Number.EPSILON&&(Ut=!0):Math.sign(xt)===Math.sign(Mt)&&(Ut=!0),Ut?(Ht=-xt,K=nt,ct=Math.sqrt(G)):(Ht=nt,K=xt,ct=Math.sqrt(G/2))}return new pt(Ht/ct,K/ct)}let V=[];for(let ht=0,wt=H.length,It=wt-1,Ht=ht+1;ht<wt;ht++,It++,Ht++)It===wt&&(It=0),Ht===wt&&(Ht=0),V[ht]=N(H[ht],H[It],H[Ht]);let k=[],B,Y=V.concat();for(let ht=0,wt=U;ht<wt;ht++){let It=D[ht];B=[];for(let Ht=0,K=It.length,ct=K-1,nt=Ht+1;Ht<K;Ht++,ct++,nt++)ct===K&&(ct=0),nt===K&&(nt=0),B[Ht]=N(It[Ht],It[ct],It[nt]);k.push(B),Y=Y.concat(B)}let it;if(m===0)it=ps.triangulateShape(H,D);else{let ht=[],wt=[];for(let It=0;It<m;It++){let Ht=It/m,K=f*Math.cos(Ht*Math.PI/2),ct=g*Math.sin(Ht*Math.PI/2)+y;for(let nt=0,xt=H.length;nt<xt;nt++){let Tt=J(H[nt],V[nt],ct);At(Tt.x,Tt.y,-K),Ht===0&&ht.push(Tt)}for(let nt=0,xt=U;nt<xt;nt++){let Tt=D[nt];B=k[nt];let Mt=[];for(let G=0,Kt=Tt.length;G<Kt;G++){let Ut=J(Tt[G],B[G],ct);At(Ut.x,Ut.y,-K),Ht===0&&Mt.push(Ut)}Ht===0&&wt.push(Mt)}}it=ps.triangulateShape(ht,wt)}let Z=it.length,mt=g+y;for(let ht=0;ht<z;ht++){let wt=p?J(A[ht],Y[ht],mt):A[ht];_?(d.copy(T.normals[0]).multiplyScalar(wt.x),v.copy(T.binormals[0]).multiplyScalar(wt.y),b.copy(w[0]).add(d).add(v),At(b.x,b.y,b.z)):At(wt.x,wt.y,0)}for(let ht=1;ht<=h;ht++)for(let wt=0;wt<z;wt++){let It=p?J(A[wt],Y[wt],mt):A[wt];_?(d.copy(T.normals[ht]).multiplyScalar(It.x),v.copy(T.binormals[ht]).multiplyScalar(It.y),b.copy(w[ht]).add(d).add(v),At(b.x,b.y,b.z)):At(It.x,It.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let wt=ht/m,It=f*Math.cos(wt*Math.PI/2),Ht=g*Math.sin(wt*Math.PI/2)+y;for(let K=0,ct=H.length;K<ct;K++){let nt=J(H[K],V[K],Ht);At(nt.x,nt.y,u+It)}for(let K=0,ct=D.length;K<ct;K++){let nt=D[K];B=k[K];for(let xt=0,Tt=nt.length;xt<Tt;xt++){let Mt=J(nt[xt],B[xt],Ht);_?At(Mt.x,Mt.y+w[h-1].y,w[h-1].x+It):At(Mt.x,Mt.y,u+It)}}}at(),Ct();function at(){let ht=s.length/3;if(p){let wt=0,It=z*wt;for(let Ht=0;Ht<Z;Ht++){let K=it[Ht];te(K[2]+It,K[1]+It,K[0]+It)}wt=h+m*2,It=z*wt;for(let Ht=0;Ht<Z;Ht++){let K=it[Ht];te(K[0]+It,K[1]+It,K[2]+It)}}else{for(let wt=0;wt<Z;wt++){let It=it[wt];te(It[2],It[1],It[0])}for(let wt=0;wt<Z;wt++){let It=it[wt];te(It[0]+z*h,It[1]+z*h,It[2]+z*h)}}i.addGroup(ht,s.length/3-ht,0)}function Ct(){let ht=s.length/3,wt=0;ut(H,wt),wt+=H.length;for(let It=0,Ht=D.length;It<Ht;It++){let K=D[It];ut(K,wt),wt+=K.length}i.addGroup(ht,s.length/3-ht,1)}function ut(ht,wt){let It=ht.length;for(;--It>=0;){let Ht=It,K=It-1;K<0&&(K=ht.length-1);for(let ct=0,nt=h+m*2;ct<nt;ct++){let xt=z*ct,Tt=z*(ct+1),Mt=wt+Ht+xt,G=wt+K+xt,Kt=wt+K+Tt,Ut=wt+Ht+Tt;Wt(Mt,G,Kt,Ut)}}}function At(ht,wt,It){l.push(ht),l.push(wt),l.push(It)}function te(ht,wt,It){ie(ht),ie(wt),ie(It);let Ht=s.length/3,K=M.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);ge(K[0]),ge(K[1]),ge(K[2])}function Wt(ht,wt,It,Ht){ie(ht),ie(wt),ie(Ht),ie(wt),ie(It),ie(Ht);let K=s.length/3,ct=M.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);ge(ct[0]),ge(ct[1]),ge(ct[3]),ge(ct[1]),ge(ct[2]),ge(ct[3])}function ie(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ge(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return r1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dd[s.type]().fromJSON(s)),new n(i,t.options)}},s1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(p,1-g),new pt(y,1-x)]:[new pt(a,1-l),new pt(h,1-u),new pt(f,1-g),new pt(m,1-x)]}};function r1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wi=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yl=class n extends ye{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new $,p=new pt,f=new $,g=new $,y=new $,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let M=0;M<=e;M++){let w=i+M*h*s,_=Math.sin(w),T=Math.cos(w);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*_,u.y=t[v].y,u.z=t[v].x*T,o.push(u.x,u.y,u.z),p.x=M/e,p.y=v/(t.length-1),a.push(p.x,p.y);let d=l[3*v+0]*_,b=l[3*v+1],L=l[3*v+0]*T;c.push(d,b,L)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let _=w+M*t.length,T=_,v=_+t.length,d=_+t.length+1,b=_+1;r.push(T,v,b),r.push(d,b,v)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],y=[],m=[];for(let x=0;x<h;x++){let M=x*p-o;for(let w=0;w<c;w++){let _=w*u-r;g.push(_,-M,0),y.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let w=M+c*x,_=M+c*(x+1),T=M+1+c*(x+1),v=M+1+c*x;f.push(w,_,v),f.push(_,T,v)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},vl=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new $,g=new pt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let x=r+m/i*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let x=0;x<i;x++){let M=x+m,w=M,_=M+i+1,T=M+i+2,v=M+1;a.push(w,_,v),a.push(_,T,v)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vr=class n extends ye{constructor(t=new gi([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;ps.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=g.length;m<x;m++){let M=g[m];ps.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=ps.triangulateShape(f,g);for(let m=0,x=g.length;m<x;m++){let M=g[m];f=f.concat(M)}for(let m=0,x=f.length;m<x;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,x=y.length;m<x;m++){let M=y[m],w=M[0]+u,_=M[1]+u,T=M[2]+u;i.push(w,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return o1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function o1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var $n=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,p=new $,f=[],g=[],y=[],m=[];for(let x=0;x<=i;x++){let M=[],w=x/i,_=o+w*a,T=t*Math.cos(_),v=Math.sqrt(t*t-T*T),d=0;x===0&&o===0?d=.5/e:x===i&&l===Math.PI&&(d=-.5/e);for(let b=0;b<=e;b++){let L=b/e,A=s+L*r;u.x=-v*Math.cos(A),u.y=T,u.z=v*Math.sin(A),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),m.push(L+d,1-w),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let w=h[x][M+1],_=h[x][M],T=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&f.push(w,_,v),(x!==i-1||l<Math.PI)&&f.push(_,T,v)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new $,f=new $,g=new $;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(x,M,_),l.push(M,w,_)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(B0(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(B0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Kr(n[e]);for(let s in i)t[s]=i[s]}return t}function B0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function a1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Gs={clone:Kr,merge:ei},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=a1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ml=class extends _i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Wr=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qn=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gh=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vh=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Po(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wh=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Id:r=t,a=2*e-i;break;case Pd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Id:o=t,l=2*i-e;break;case Pd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,x=-p*m+2*p*y-p*g,M=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+M*o[c+T]+w*o[l+T]+_*o[u+T];return r}},Xh=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},$h=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qh=class extends gr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let p=a*2,f=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],x=f*p+g*2,M=u[x],w=u[x+1],_=t*p+g*2,T=h[_],v=h[_+1],d=u1(i,e,M,T,s);r[g]=Dg(d,y,w,v,m)}return r}};function Dg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function h1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function u1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Dg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=h1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mh(t.settings)&&(i.settings={inTangents:Po(t.settings.inTangents,Array),outTangents:Po(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case Ch:e=this.InterpolantFactoryMethodLinear;break;case yh:e=this.InterpolantFactoryMethodSmooth;break;case Rd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return yh;case this.InterpolantFactoryMethodBezier:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mh(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mh(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[p+g]||y!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function z0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function k0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ch;var xr=class extends Pi{constructor(t,e,i){super(t,e,i)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=ja;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Yh.prototype.ValueTypeName="color";var Zh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Zh.prototype.ValueTypeName="number";var Jh=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},bl=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}};bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Pi{constructor(t,e,i){super(t,e,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=ja;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Kh.prototype.ValueTypeName="vector";var jh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ng=new jh,Qh=class{constructor(t){this.manager=t!==void 0?t:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sl=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ad=new Fe,H0=new $,G0=new $,tu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ad,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gh=new $,xh=new Gi,fs=new $,El=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gh,xh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(gh,xh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new $,V0=new pt,W0=new pt,ai=class extends El{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,V0,W0),e.subVectors(W0,V0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xr=class extends El{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Od=class extends tu{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wl=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Od}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Tl=class extends Ko{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lo=-90,Do=1,jo=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Lo,Do,t,e);s.layers=this.layers,this.add(s);let r=new ai(Lo,Do,t,e);r.layers=this.layers,this.add(r);let o=new ai(Lo,Do,t,e);o.layers=this.layers,this.add(o);let a=new ai(Lo,Do,t,e);a.layers=this.layers,this.add(a);let l=new ai(Lo,Do,t,e);l.layers=this.layers,this.add(l);let c=new ai(Lo,Do,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},eu=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Al=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=f1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function f1(){this._document.hidden===!1&&this.reset()}var cp="\\[\\]\\.:\\/",d1=new RegExp("["+cp+"]","g"),hp="[^"+cp+"]",p1="[^"+cp.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",hp),g1=/(WCOD+)?/.source.replace("WCOD",p1),x1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),y1=new RegExp("^"+m1+g1+x1+_1+"$"),v1=["material","materials","bones","map"],_h=["__proto__","constructor","prototype"],Bd=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(t){let e=y1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(_h.includes(i)||_h.includes(e.objectIndex)||_h.includes(s)||_h.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Bd;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jT=new Float32Array(1);var zd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function up(n,t,e,i){let s=M1(i);switch(e){case Kd:return n*t;case ou:return n*t/s.components*s.byteLength;case au:return n*t/s.components*s.byteLength;case br:return n*t*2/s.components*s.byteLength;case lu:return n*t*2/s.components*s.byteLength;case jd:return n*t*3/s.components*s.byteLength;case is:return n*t*4/s.components*s.byteLength;case cu:return n*t*4/s.components*s.byteLength;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zl:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:case du:return Math.max(n,16)*Math.max(t,8)/4;case hu:case fu:return Math.max(n,8)*Math.max(t,8)/2;case pu:case mu:case xu:case _u:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gu:case Hl:case yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nu:case Uu:case Fu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ou:case Bu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gl:case zu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M1(n){switch(n){case yi:case qd:return{byteLength:1,components:1};case ta:case Yd:case Rn:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case ns:case iu:case hi:return{byteLength:4,components:1};case Zd:case Jd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function T1(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let g=1;g<p.length;g++){let y=p[f],m=p[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,p[f]=m)}p.length=f+1;for(let g=0,y=p.length;g<y;g++){let m=p[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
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
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nM="gl_FragColor = linearToOutputTexel( gl_FragColor );",iM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oM=`#ifdef USE_ENVMAP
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
#endif`,aM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dM=`#ifdef USE_GRADIENTMAP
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
}`,pM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_M=`#ifdef USE_ANISOTROPY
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
#endif`,yM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SM=`PhysicalMaterial material;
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
#endif`,EM=`uniform sampler2D dfgLUT;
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
}`,wM=`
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
#endif`,TM=`#if defined( RE_IndirectDiffuse )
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
#endif`,AM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,CM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FM=`#if defined( USE_POINTS_UV )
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
#endif`,OM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kM=`#if defined( USE_MORPHCOLORS )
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
#endif`,HM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GM=`#ifdef USE_MORPHTARGETS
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
#endif`,VM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ZM=`#ifdef USE_NORMALMAP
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
#endif`,JM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ub=`float getShadowMask() {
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
}`,fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,pb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_b=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vb=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ab=`uniform sampler2D t2D;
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform float backgroundBlurriness;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,zb=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Gb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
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
}`,Wb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,$b=`#define NORMAL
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
}`,qb=`#define NORMAL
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
}`,Yb=`#define PHONG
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
}`,Zb=`#define PHONG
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
}`,Jb=`#define STANDARD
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
}`,Kb=`#define STANDARD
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
}`,jb=`#define TOON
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
}`,Qb=`#define TOON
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
}`,tS=`uniform float size;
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
}`,eS=`uniform vec3 diffuse;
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
}`,nS=`#include <common>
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
}`,iS=`uniform vec3 color;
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
}`,sS=`uniform float rotation;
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
}`,rS=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:A1,alphahash_pars_fragment:R1,alphamap_fragment:C1,alphamap_pars_fragment:I1,alphatest_fragment:P1,alphatest_pars_fragment:L1,aomap_fragment:D1,aomap_pars_fragment:N1,batching_pars_vertex:U1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:B1,bsdfs:z1,iridescence_fragment:k1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:$1,color_pars_fragment:q1,color_pars_vertex:Y1,color_vertex:Z1,common:J1,defaultnormal_vertex:K1,displacementmap_pars_vertex:j1,displacementmap_vertex:Q1,emissivemap_fragment:tM,emissivemap_pars_fragment:eM,colorspace_fragment:nM,colorspace_pars_fragment:iM,envmap_fragment:sM,envmap_common_pars_fragment:rM,envmap_pars_fragment:oM,envmap_pars_vertex:aM,envmap_physical_pars_fragment:_M,envmap_vertex:lM,fog_vertex:cM,fog_pars_vertex:hM,fog_fragment:uM,fog_pars_fragment:fM,gradientmap_pars_fragment:dM,lightmap_pars_fragment:pM,lights_lambert_fragment:mM,lights_lambert_pars_fragment:gM,lights_pars_begin:xM,lights_toon_fragment:yM,lights_toon_pars_fragment:vM,lights_phong_fragment:MM,lights_phong_pars_fragment:bM,lights_physical_fragment:SM,lights_physical_pars_fragment:EM,lights_fragment_begin:wM,lights_fragment_maps:TM,lights_fragment_end:AM,lightprobes_pars_fragment:RM,logdepthbuf_fragment:CM,logdepthbuf_pars_fragment:IM,logdepthbuf_pars_vertex:PM,logdepthbuf_vertex:LM,map_fragment:DM,map_pars_fragment:NM,map_particle_fragment:UM,map_particle_pars_fragment:FM,metalnessmap_fragment:OM,metalnessmap_pars_fragment:BM,morphinstance_vertex:zM,morphcolor_vertex:kM,morphnormal_vertex:HM,morphtarget_pars_vertex:GM,morphtarget_vertex:VM,normal_fragment_begin:WM,normal_fragment_maps:XM,normal_pars_fragment:$M,normal_pars_vertex:qM,normal_vertex:YM,normalmap_pars_fragment:ZM,clearcoat_normal_fragment_begin:JM,clearcoat_normal_fragment_maps:KM,clearcoat_pars_fragment:jM,iridescence_pars_fragment:QM,opaque_fragment:tb,packing:eb,premultiplied_alpha_fragment:nb,project_vertex:ib,dithering_fragment:sb,dithering_pars_fragment:rb,roughnessmap_fragment:ob,roughnessmap_pars_fragment:ab,shadowmap_pars_fragment:lb,shadowmap_pars_vertex:cb,shadowmap_vertex:hb,shadowmask_pars_fragment:ub,skinbase_vertex:fb,skinning_pars_vertex:db,skinning_vertex:pb,skinnormal_vertex:mb,specularmap_fragment:gb,specularmap_pars_fragment:xb,tonemapping_fragment:_b,tonemapping_pars_fragment:yb,transmission_fragment:vb,transmission_pars_fragment:Mb,uv_pars_fragment:bb,uv_pars_vertex:Sb,uv_vertex:Eb,worldpos_vertex:wb,background_vert:Tb,background_frag:Ab,backgroundCube_vert:Rb,backgroundCube_frag:Cb,cube_vert:Ib,cube_frag:Pb,depth_vert:Lb,depth_frag:Db,distance_vert:Nb,distance_frag:Ub,equirect_vert:Fb,equirect_frag:Ob,linedashed_vert:Bb,linedashed_frag:zb,meshbasic_vert:kb,meshbasic_frag:Hb,meshlambert_vert:Gb,meshlambert_frag:Vb,meshmatcap_vert:Wb,meshmatcap_frag:Xb,meshnormal_vert:$b,meshnormal_frag:qb,meshphong_vert:Yb,meshphong_frag:Zb,meshphysical_vert:Jb,meshphysical_frag:Kb,meshtoon_vert:jb,meshtoon_frag:Qb,points_vert:tS,points_frag:eS,shadow_vert:nS,shadow_frag:iS,sprite_vert:sS,sprite_frag:rS},$l=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Bs});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=li),new jo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Vu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new ne(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zs||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wu(n,t,e){return new $l(n,{minFilter:Zr,generateMipmaps:t,type:Rn,colorSpace:Qa,depthBuffer:e})}function ra(n,t,e){return new On({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:An,blending:Bs,depthTest:!1,depthWrite:!1})}function Ug(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oS=256,Og=256,aS=512,pp=class{constructor(t){this._cubeMapGenerator=new Vu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Vl(6/r),16),oS),a=Math.min(2*o,Og),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Wu(o,!1,!1),i.texture.minFilter=li);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lS());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zs||t.mapping===Mr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vl(s),Og),aS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lS(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},bs={basic:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:ei([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:ei([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:ei([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:ei([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:ei([Vt.points,Vt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:ei([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:ei([Vt.common,Vt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:ei([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:ei([Vt.sprite,Vt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:ei([Vt.common,Vt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:ei([Vt.lights,Vt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};bs.physical={uniforms:ei([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Hu={r:0,b:0,g:0},cS=new Fe,ix=new xe;ix.set(-1,0,0,0,1,0,0,0,1);function hS(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,g=null;function y(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let d=v.mapping;(d===zs||d===Mr||d===Ul||d===Fl)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(T):v=t.get(v)}return v}function m(T){let v=T.background,d=f.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(T,d));let b=T.backgroundBlurriness;if(d.texture!==v||d.version!==v.pmremVersion||d.blurriness!==b){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new pp(n)),d.renderTarget=g.fromTexture(v,b,d.renderTarget),d.texture!==v&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),v.addEventListener("dispose",d.onTextureDispose),d.texture=v),d.version=v.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function x(T){let v=!1,d=y(T);d===null?w(o,a):d&&d.isColor&&(w(d,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,v){let d=y(v);d&&d.isCubeTexture?(c===void 0&&(c=new ne(new yn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Kr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cS.makeRotationFromEuler(v.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ix),c.material.toneMapped=Te.getTransfer(d.colorSpace)!==Oe,(h!==d||u!==d.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ne(new xi(2,2),new On({name:"BackgroundMaterial",uniforms:Kr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(d.colorSpace)!==Oe,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(Hu,lp(n)),e.buffers.color.setClear(Hu.r,Hu.g,Hu.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),a=v,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:x,addToRenderList:M,dispose:_}}function uS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(D,C,I,U,H){let J=!1,z=u(D,U,I,C);r!==z&&(r=z,c(r.object)),J=f(D,U,I,H),J&&g(D,U,I,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(D,C,I,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,C,I,U){let H=U.wireframe===!0,J=i[C.id];J===void 0&&(J={},i[C.id]=J);let z=D.isInstancedMesh===!0?D.id:0,N=J[z];N===void 0&&(N={},J[z]=N);let V=N[I.id];V===void 0&&(V={},N[I.id]=V);let k=V[H];return k===void 0&&(k=p(l()),V[H]=k),k}function p(D){let C=[],I=[],U=[];for(let H=0;H<e;H++)C[H]=0,I[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,C,I,U){let H=r.attributes,J=C.attributes,z=0,N=I.getAttributes();for(let V in N)if(N[V].location>=0){let B=H[V],Y=J[V];if(Y===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),B===void 0||B.attribute!==Y||Y&&B.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(D,C,I,U){let H={},J=C.attributes,z=0,N=I.getAttributes();for(let V in N)if(N[V].location>=0){let B=J[V];B===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(B=D.instanceColor));let Y={};Y.attribute=B,B&&B.data&&(Y.data=B.data),H[V]=Y,z++}r.attributes=H,r.attributesNum=z,r.index=U}function y(){let D=r.newAttributes;for(let C=0,I=D.length;C<I;C++)D[C]=0}function m(D){x(D,0)}function x(D,C){let I=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;I[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),H[D]!==C&&(n.vertexAttribDivisor(D,C),H[D]=C)}function M(){let D=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==D[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function w(D,C,I,U,H,J,z){z===!0?n.vertexAttribIPointer(D,C,I,H,J):n.vertexAttribPointer(D,C,I,U,H,J)}function _(D,C,I,U){y();let H=U.attributes,J=I.getAttributes(),z=C.defaultAttributeValues;for(let N in J){let V=J[N];if(V.location>=0){let k=H[N];if(k===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let B=k.normalized,Y=k.itemSize,it=t.get(k);if(it===void 0)continue;let Z=it.buffer,mt=it.type,at=it.bytesPerElement,Ct=mt===n.INT||mt===n.UNSIGNED_INT||k.gpuType===iu;if(k.isInterleavedBufferAttribute){let ut=k.data,At=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,te=k.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Wt=0;Wt<V.locationSize;Wt++)x(V.location+Wt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Wt=0;Wt<V.locationSize;Wt++)w(V.location+Wt,Y/V.locationSize,mt,B,At*at,(te+Y/V.locationSize*Wt)*at,Ct)}else{if(k.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)x(V.location+ut,k.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ut=0;ut<V.locationSize;ut++)w(V.location+ut,Y/V.locationSize,mt,B,Y*at,Y/V.locationSize*ut*at,Ct)}}else if(z!==void 0){let B=z[N];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}M()}function T(){L();for(let D in i){let C=i[D];for(let I in C){let U=C[I];for(let H in U){let J=U[H];for(let z in J)h(J[z].object),delete J[z];delete U[H]}}delete i[D]}}function v(D){if(i[D.id]===void 0)return;let C=i[D.id];for(let I in C){let U=C[I];for(let H in U){let J=U[H];for(let z in J)h(J[z].object),delete J[z];delete U[H]}}delete i[D.id]}function d(D){for(let C in i){let I=i[C];for(let U in I){let H=I[U];if(H[D.id]===void 0)continue;let J=H[D.id];for(let z in J)h(J[z].object),delete J[z];delete H[D.id]}}}function b(D){for(let C in i){let I=i[C],U=D.isInstancedMesh===!0?D.id:0,H=I[U];if(H!==void 0){for(let J in H){let z=H[J];for(let N in z)h(z[N].object),delete z[N];delete H[J]}delete I[U],Object.keys(I).length===0&&delete i[C]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function fS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function dS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==is&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==yi&&d!==hi&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:v}}function pS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qi,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,w=M*4,_=x.clippingState||null;l.value=_,_=h(g,p,w,f);for(let T=0;T!==w;++T)_[T]=e[T];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=f+y*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=f;w!==y;++w,_+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Bg=256,mS=3,gS=20,sx=256,rx=16,xS=3,_S=new $,yS=new Et,sa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=_S}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(yS));let m=new jo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bg,Vl(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Mr?this._setSize(t.image.length===0?Bg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wu(t,!1,!1),i=Math.log2(t)-mS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vS(),this._integrationMaterial=MS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-xS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function vS(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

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
	`)}function MS(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rx}},`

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
	`)}function bS(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gS}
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
	`)}function SS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Ul||f===Fl)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new $l(g.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===Ul||f===Fl,y=f===zs||f===Mr;if(g||y){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let M=p.image;return g&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===Ul?p.mapping=zs:f===Fl&&(p.mapping=Mr),p}function l(p){let f=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ES(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function wS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,w=m.count>=65535?Vo:Go,_=new w(Math.ceil(M/3)*6,1),T=_.array;if(y!==null){let d=y.array;x=y.version;for(let b=0,L=0;b<M;b+=3){let A=d[b+0],D=d[b+1],C=d[b+2];T[L++]=A,T[L++]=D,T[L++]=D,T[L++]=C,T[L++]=C,T[L++]=A}}else{x=m.version;for(let d=0,b=0;d<M;d+=3){let L=d+0,A=d+1,D=d+2;T[b++]=L,T[b++]=A,T[b++]=A,T[b++]=D,T[b++]=D,T[b++]=L}}_.version=x;let v=r.get(g);v&&t.remove(v),r.set(g,_)}function p(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function TS(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,u*o,f),e.update(p,i,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=p[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function AS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function RS(n,t,e){let i=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let L=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let _=a.attributes.position.count*w,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*T*4*u),d=new il(v,_,T,u);d.type=hi,d.needsUpdate=!0;let b=w*4;for(let A=0;A<u;A++){let D=m[A],C=x[A],I=M[A],U=_*T*4*A;for(let H=0;H<D.count;H++){let J=H*b;f===!0&&(s.fromBufferAttribute(D,H),v[U+J+0]=s.x,v[U+J+1]=s.y,v[U+J+2]=s.z,v[U+J+3]=0),g===!0&&(s.fromBufferAttribute(C,H),v[U+J+4]=s.x,v[U+J+5]=s.y,v[U+J+6]=s.z,v[U+J+7]=0),y===!0&&(s.fromBufferAttribute(I,H),v[U+J+8]=s.x,v[U+J+9]=s.y,v[U+J+10]=s.z,v[U+J+11]=I.itemSize===4?s.w:1)}}p={count:u,texture:d,size:new pt(_,T)},i.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function CS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var IS={[Cl]:"LINEAR_TONE_MAPPING",[Il]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function PS(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(h,u),f=new Xr(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,M=null,w=[],_=!1,T=performance.now();this.setSize=function(v,d){o.setSize(v,d),a!==null&&a.setSize(v,d),l!==null&&l.setSize(v,d);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(v,d)}},this.setEffects=function(v){w=v,_=w.length>0&&w[0].isRenderPass===!0;let d=o.width,b=o.height;w.length>0&&a===null&&(a=new _n(d,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(d,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Fs(d,b),r===!0&&(c.format=vs,c.type=Jr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(d,b),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,d){if(m||v.toneMapping===ys&&w.length===0)return!1;if(M=d,d!==null){let b=d.width,L=d.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return _===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=ys,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,m=!0;let d=performance.now(),b=(d-T)/1e3;T=d;let L=o,A=a;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(v,A,L,b),C.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,u.defines={},Te.getTransfer(g)===Oe&&(u.defines.SRGB_TRANSFER="");let D=IS[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(M),v.render(p,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ox=new ci,ax=new Fs(1,1),lx=new ll(1),cx=new il,hx=new Lh,ux=new al,zg=[],kg=[],Hg=new Float32Array(16),Gg=new Float32Array(9),Vg=new Float32Array(4);function oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zg[s];if(r===void 0&&(r=new Float32Array(s),zg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $u(n,t){let e=kg[t];e===void 0&&(e=new Int32Array(t),kg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function LS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function DS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function NS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function US(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function FS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Vg.set(i),n.uniformMatrix2fv(this.addr,!1,Vg),In(e,i)}}function OS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Gg.set(i),n.uniformMatrix3fv(this.addr,!1,Gg),In(e,i)}}function BS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Hg.set(i),n.uniformMatrix4fv(this.addr,!1,Hg),In(e,i)}}function zS(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function HS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function GS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function VS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function WS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function XS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function $S(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function qu(n){return n.version===0&&(n.compareFunction=ep,n.needsUpdate=!0),n}function qS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qu(ax):r=ox,e.setTexture2D(t||r,s)}function YS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hx,s)}function ZS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qu(lx):r=ux,e.setTextureCube(t||r,s)}function JS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cx,s)}function KS(n){switch(n){case 5126:return LS;case 35664:return DS;case 35665:return NS;case 35666:return US;case 35674:return FS;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return zS;case 35667:case 35671:return kS;case 35668:case 35672:return HS;case 35669:case 35673:return GS;case 5125:return VS;case 36294:return WS;case 36295:return XS;case 36296:return $S;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return YS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}function jS(n,t){n.uniform1fv(this.addr,t)}function QS(n,t){let e=oa(t,this.size,2);n.uniform2fv(this.addr,e)}function tE(n,t){let e=oa(t,this.size,3);n.uniform3fv(this.addr,e)}function eE(n,t){let e=oa(t,this.size,4);n.uniform4fv(this.addr,e)}function nE(n,t){let e=oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function iE(n,t){let e=oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sE(n,t){let e=oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rE(n,t){n.uniform1iv(this.addr,t)}function oE(n,t){n.uniform2iv(this.addr,t)}function aE(n,t){n.uniform3iv(this.addr,t)}function lE(n,t){n.uniform4iv(this.addr,t)}function cE(n,t){n.uniform1uiv(this.addr,t)}function hE(n,t){n.uniform2uiv(this.addr,t)}function uE(n,t){n.uniform3uiv(this.addr,t)}function fE(n,t){n.uniform4uiv(this.addr,t)}function dE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=qu(ax):o=ox;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function pE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hx,r[o])}function mE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=qu(lx):o=ux;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function gE(n,t,e){let i=this.cache,s=t.length,r=$u(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cx,r[o])}function xE(n){switch(n){case 5126:return jS;case 35664:return QS;case 35665:return tE;case 35666:return eE;case 35674:return nE;case 35675:return iE;case 35676:return sE;case 5124:case 35670:return rE;case 35667:case 35671:return oE;case 35668:case 35672:return aE;case 35669:case 35673:return lE;case 5125:return cE;case 36294:return hE;case 36295:return uE;case 36296:return fE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return pE;case 35680:case 36300:case 36308:case 36293:return mE;case 36289:case 36303:case 36311:case 36292:return gE}}var mp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KS(e.type)}},gp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xE(e.type)}},xp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},fp=/(\w+)(\])?(\[|\.)?/g;function Wg(n,t){n.seq.push(t),n.map[t.id]=t}function _E(n,t,e){let i=n.name,s=i.length;for(fp.lastIndex=0;;){let r=fp.exec(i),o=fp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wg(e,c===void 0?new mp(a,n,t):new gp(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new xp(a),Wg(e,u)),e=u}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);_E(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yE=37297,vE=0;function ME(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $g=new xe;function bE(n){Te._getMatrix($g,Te.workingColorSpace,n);let t=`mat3( ${$g.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case tl:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ME(n.getShaderSource(t),a)}else return r}function SE(n,t){let e=bE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var EE={[Cl]:"Linear",[Il]:"Reinhard",[Pl]:"Cineon",[Yr]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ll]:"Custom"};function wE(n,t){let e=EE[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gu=new $;function TE(){Te.getLuminanceCoefficients(Gu);let n=Gu.x.toFixed(4),t=Gu.y.toFixed(4),e=Gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xl).join(`
`)}function RE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function CE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xl(n){return n!==""}function Yg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IE=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(n){return n.replace(IE,PE)}function PE(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _p(e)}var LE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(n){return n.replace(LE,DE)}function DE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var NE={[$r]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function UE(n){return NE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FE={[Mr]:"ENVMAP_MODE_REFRACTION"};function OE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":FE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BE={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[fg]:"ENVMAP_BLENDING_MIX",[dg]:"ENVMAP_BLENDING_ADD"};function zE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BE[n.combine]||"ENVMAP_BLENDING_NONE"}function kE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=UE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OE(e),u=zE(e),p=AE(e),f=RE(r),g=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xl).join(`
`),m.length>0&&(m+=`
`)):(y=[Kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xl).join(`
`),m=[Kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?be.tonemapping_pars_fragment:"",e.toneMapping!==ys?wE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,SE("linearToOutputTexel",e.outputColorSpace),TE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xl).join(`
`)),o=_p(o),o=Yg(o,e),o=Zg(o,e),a=_p(a),a=Yg(a,e),a=Zg(a,e),o=Jg(o),a=Jg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+y+o,w=x+m+a,_=Xg(s,s.VERTEX_SHADER,M),T=Xg(s,s.FRAGMENT_SHADER,w);s.attachShader(g,_),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(T)||"",U=D.trim(),H=C.trim(),J=I.trim(),z=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let V=qg(s,_,"vertex"),k=qg(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+V+`
`+k)}else U!==""?le("WebGLProgram: Program Info Log:",U):(H===""||J==="")&&(N=!1);N&&(A.diagnostics={runnable:z,programLog:U,vertexShader:{log:H,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(_),s.deleteShader(T),d=new ia(s,g),b=CE(s,g)}let d;this.getUniforms=function(){return d===void 0&&v(this),d};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,yE)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var HE=0,yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vp(t),e.set(t,i)),i}},vp=class{constructor(t){this.id=HE++,this.code=t,this.usedTimes=0}};function GE(n){return n===br||n===Hl||n===Gl}function VE(n,t,e,i,s,r){let o=new sl,a=new yp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,b,L,A,D,C){let I=A.fog,U=D.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||H,J),N=p[d.type],V=i.precision;d.precision!==null&&(V=i.getMaxPrecision(d.precision),V!==d.precision&&le("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let k=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,B=k!==void 0?k.length:0,Y=0;U.morphAttributes.position!==void 0&&(Y=1),U.morphAttributes.normal!==void 0&&(Y=2),U.morphAttributes.color!==void 0&&(Y=3);let it,Z,mt,at;if(N){let Nt=bs[N];it=Nt.vertexShader,Z=Nt.fragmentShader}else{it=d.vertexShader,Z=d.fragmentShader;let Nt=a.getVertexShaderStage(d),de=a.getFragmentShaderStage(d);a.update(d,Nt,de),mt=Nt.id,at=de.id}let Ct=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,te=D.isBatchedMesh===!0,Wt=!!d.map,ie=!!d.matcap,ge=!!z,ht=ge&&z.isPMREMTexture===!0,wt=!!d.aoMap,It=!!d.lightMap,Ht=!!d.bumpMap&&d.wireframe===!1,K=!!d.normalMap,ct=!!d.displacementMap,nt=!!d.emissiveMap,xt=!!d.metalnessMap,Tt=!!d.roughnessMap,Mt=d.anisotropy>0,G=d.clearcoat>0,Kt=d.diffuseRoughness>0,Ut=d.dispersion>0,Gt=d.retroreflectivity>0,vt=d.iridescence>0,ae=d.sheen>0,qt=d.transmission>0,Jt=Mt&&!!d.anisotropyMap,O=G&&!!d.clearcoatMap,R=G&&!!d.clearcoatNormalMap,et=G&&!!d.clearcoatRoughnessMap,bt=Kt&&!!d.diffuseRoughnessMap,yt=vt&&!!d.iridescenceMap,Pt=vt&&!!d.iridescenceThicknessMap,Lt=ae&&!!d.sheenColorMap,dt=ae&&!!d.sheenRoughnessMap,gt=!!d.specularMap,Dt=!!d.specularColorMap,Zt=!!d.specularIntensityMap,E=qt&&!!d.transmissionMap,F=qt&&!!d.thicknessMap,X=!!d.gradientMap,q=!!d.alphaMap,tt=d.alphaTest>0,rt=!!d.alphaHash,St=!!d.extensions,ft=ys;d.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ft=n.toneMapping);let zt=ht?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:it,fragmentShader:Z,defines:d.defines,customVertexShaderID:mt,customFragmentShaderID:at,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:te,batchingColor:te&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Wt,matcap:ie,envMap:ge,envMapMode:ge&&z.mapping,envMapPMREM:ht,envMapMaxLod:ht?zt.length-1:null,envMapSize:ht?zt[0].width:null,aoMap:wt,lightMap:It,bumpMap:Ht,normalMap:K,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:K&&d.normalMapType===gg,normalMapTangentSpace:K&&d.normalMapType===ea,packedNormalMap:K&&d.normalMapType===ea&&GE(d.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:Mt,anisotropyMap:Jt,clearcoat:G,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:et,diffuseRoughness:Kt,diffuseRoughnessMap:bt,dispersion:Ut,retroreflection:Gt,iridescence:vt,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:ae,sheenColorMap:Lt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Dt,specularIntensityMap:Zt,transmission:qt,transmissionMap:E,thicknessMap:F,gradientMap:X,opaque:d.transparent===!1&&d.blending===vr&&d.alphaToCoverage===!1,alphaMap:q,alphaTest:tt,alphaHash:rt,combine:d.combine,mapUv:Wt&&f(d.map.channel),aoMapUv:wt&&f(d.aoMap.channel),lightMapUv:It&&f(d.lightMap.channel),bumpMapUv:Ht&&f(d.bumpMap.channel),normalMapUv:K&&f(d.normalMap.channel),displacementMapUv:ct&&f(d.displacementMap.channel),emissiveMapUv:nt&&f(d.emissiveMap.channel),metalnessMapUv:xt&&f(d.metalnessMap.channel),roughnessMapUv:Tt&&f(d.roughnessMap.channel),anisotropyMapUv:Jt&&f(d.anisotropyMap.channel),clearcoatMapUv:O&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(d.sheenRoughnessMap.channel),specularMapUv:gt&&f(d.specularMap.channel),specularColorMapUv:Dt&&f(d.specularColorMap.channel),specularIntensityMapUv:Zt&&f(d.specularIntensityMap.channel),transmissionMapUv:E&&f(d.transmissionMap.channel),thicknessMapUv:F&&f(d.thicknessMap.channel),alphaMapUv:q&&f(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(K||Mt),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Wt||q),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&K===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Wt&&d.map.isVideoTexture===!0&&Te.getTransfer(d.map.colorSpace)===Oe,decodeVideoTextureEmissive:nt&&d.emissiveMap.isVideoTexture===!0&&Te.getTransfer(d.emissiveMap.colorSpace)===Oe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ne,flipSided:d.side===An,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:St&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&d.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function y(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)b.push(L),b.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(m(b,d),x(b,d)),b.push(d.customProgramCacheKey),b.join()}function m(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function x(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let b=p[d.type],L;if(b){let A=bs[b];L=Gs.clone(A.uniforms)}else L=d.uniforms;return L}function w(d,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new kE(n,b,d,s),c.push(L),h.set(b,L)),L}function _(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function T(d){a.remove(d)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:v}}function WE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function XE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function jg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,y,m,x){let M=n[t];return M===void 0?(M={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:x},n[t]=M):(M.id=p.id,M.object=p,M.geometry=f,M.material=g,M.materialVariant=o(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=m,M.group=x),t++,M}function l(p,f,g,y,m,x,M){M.reversedDepth===!0&&(m=-m);let w=a(p,f,g,y,m,x);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(p,f,g,y,m,x){let M=a(p,f,g,y,m,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,f){e.length>1&&e.sort(p||XE),i.length>1&&i.sort(f||jg),s.length>1&&s.sort(f||jg)}function u(){for(let p=t,f=n.length;p<f;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $E(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qg,n.set(i,[o])):s>=r.length?(o=new Qg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function qE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Et};break;case"SpotLight":e={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function YE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ZE=0;function JE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function KE(n){let t=new qE,e=YE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Fe,o=new Fe;function a(c){let h=0,u=0,p=0,f=0,g=0,y=0,m=0,x=0,M=0,w=0,_=0,T=0,v=0,d=0,b=0,L=0;c.sort(JE);for(let D=0,C=c.length;D<C;D++){let I=c[D],U=I.color,H=I.intensity,J=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===br?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*H,u+=U.g*H,p+=U.b*H;else if(I.isSunLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=k,i.sunShadowMap[g]=z;let B=V.getViewportCount();for(let Y=0;Y<B;Y++)i.sunShadowMatrix[y+Y]=V.getMatrix(Y),i.sunShadowCascade[y+Y]=V._cascadeData[Y];y+=B,g++}i.sun[f]=N,f++}else if(I.isDirectionalLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=N,m++}else if(I.isSpotLight){let N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(U).multiplyScalar(H),N.distance=J,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[M]=N;let V=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=V.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.spotShadow[M]=k,i.spotShadowMap[M]=z,d++}M++}else if(I.isRectAreaLight){let N=t.get(I);N.color.copy(U).multiplyScalar(H),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=N,w++}else if(I.isPointLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=I.shadow.matrix,v++}i.point[x]=N,x++}else if(I.isHemisphereLight){let N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(H),N.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[_]=N,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==w||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==v||A.numSpotShadows!==d||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=x,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,A.sunLength=f,A.directionalLength=m,A.pointLength=x,A.spotLength=M,A.rectAreaLength=w,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=v,A.numSpotShadows=d,A.numSpotMaps=b,i.version=ZE++)}function l(c,h){let u=0,p=0,f=0,g=0,y=0,m=0,x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let _=c[M];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(_.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function tx(n){let t=new KE(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jE(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tx(n),t.set(s,[a])):r>=o.length?(a=new tx(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var QE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`,ew=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],nw=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],ex=new Fe,Wl=new $,dp=new $;function iw(n,t,e){let i=new ur,s=new pt,r=new pt,o=new Ze,a=new Gh,l=new Vh,c={},h=e.maxTextureSize,u={[yr]:An,[An]:yr,[Ne]:Ne},p=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:QE,fragmentShader:tw}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let x=this.type;this.render=function(v,d,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===q0&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let L=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=x!==this.type;I&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=v.length;U<H;U++){let J=v[U],z=J.shadow;if(z===void 0){le("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let N=z.getFrameExtents();s.multiply(N),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,z.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qo){if(J.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:br,type:Rn,minFilter:li,magFilter:li,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new Fs(s.x,s.y,hi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=ms,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn}else J.isPointLight?(z.map=new $l(s.x),z.map.depthTexture=new ll(s.x,ns)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new Fs(s.x,s.y,ns)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=ms,this.type===$r?(z.map.depthTexture.compareFunction=V?tp:Qd,z.map.depthTexture.minFilter=li,z.map.depthTexture.magFilter=li):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,b);let B=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Y=0;Y<k;Y++){let it=z.getCamera(Y);if(J.isPointLight){let Z=z.camera,mt=z.matrix,at=J.distance||Z.far;at!==Z.far&&(Z.far=at,Z.updateProjectionMatrix()),Wl.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Wl),dp.copy(Z.position),dp.add(ew[Y]),Z.up.copy(nw[Y]),Z.lookAt(dp),Z.updateMatrixWorld(),mt.makeTranslation(-Wl.x,-Wl.y,-Wl.z),ex.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ex,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Y);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(o)}i=z.getFrustum(Y),_(d,b,it,J,B,this.type)}z.isPointLightShadow!==!0&&this.type===Qo&&M(z,b),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(L,A,D)};function M(v,d){let b=t.update(y);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new _n(s.x,s.y,{format:br,type:Rn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),p.uniforms.shadow_pass.value=v.map.depthTexture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(d,null,b,f,y,null)}function w(v,d,b,L){let A=null,D=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let C=A.uuid,I=d.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let H=U[I];H===void 0&&(H=A.clone(),U[I]=H,d.addEventListener("dispose",T)),A=H}if(A.visible=d.visible,A.wireframe=d.wireframe,L===Qo?A.side=d.shadowSide!==null?d.shadowSide:d.side:A.side=d.shadowSide!==null?d.shadowSide:u[d.side],A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=b}return A}function _(v,d,b,L,A,D){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===Qo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let U=t.update(v),H=v.material;if(Array.isArray(H)){let J=U.groups;for(let z=0,N=J.length;z<N;z++){let V=J[z],k=H[V.materialIndex];if(k&&k.visible){let B=w(v,k,L,D);v.onBeforeShadow(n,v,d,b,U,B,V),n.renderBufferDirect(b,null,U,B,v,V),v.onAfterShadow(n,v,d,b,U,B,V)}}}else if(H.visible){let J=w(v,H,L,D);v.onBeforeShadow(n,v,d,b,U,J,null),n.renderBufferDirect(b,null,U,J,v,null),v.onAfterShadow(n,v,d,b,U,J,null)}}let I=v.children;for(let U=0,H=I.length;U<H;U++)_(I[U],d,b,L,A,D)}function T(v){v.target.removeEventListener("dispose",T);for(let b in c){let L=c[b],A=v.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function sw(n,t){function e(){let E=!1,F=new Ze,X=null,q=new Ze(0,0,0,0);return{setMask:function(tt){X!==tt&&!E&&(n.colorMask(tt,tt,tt,tt),X=tt)},setLocked:function(tt){E=tt},setClear:function(tt,rt,St,ft,zt){zt===!0&&(tt*=ft,rt*=ft,St*=ft),F.set(tt,rt,St,ft),q.equals(F)===!1&&(n.clearColor(tt,rt,St,ft),q.copy(F))},reset:function(){E=!1,X=null,q.set(-1,0,0,0)}}}function i(){let E=!1,F=!1,X=null,q=null,tt=null;return{setReversed:function(rt){if(F!==rt){let St=t.get("EXT_clip_control");rt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),F=rt;let ft=tt;tt=null,this.setClear(ft)}},getReversed:function(){return F},setTest:function(rt){rt?ut(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(rt){X!==rt&&!E&&(n.depthMask(rt),X=rt)},setFunc:function(rt){if(F&&(rt=Tg[rt]),q!==rt){switch(rt){case Mh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case Sh:n.depthFunc(n.LESS);break;case Uo:n.depthFunc(n.LEQUAL);break;case Eh:n.depthFunc(n.EQUAL);break;case wh:n.depthFunc(n.GEQUAL);break;case Th:n.depthFunc(n.GREATER);break;case Ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=rt}},setLocked:function(rt){E=rt},setClear:function(rt){tt!==rt&&(tt=rt,F&&(rt=1-rt),n.clearDepth(rt))},reset:function(){E=!1,X=null,q=null,tt=null,F=!1}}}function s(){let E=!1,F=null,X=null,q=null,tt=null,rt=null,St=null,ft=null,zt=null;return{setTest:function(kt){E||(kt?ut(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(kt){F!==kt&&!E&&(n.stencilMask(kt),F=kt)},setFunc:function(kt,Nt,de){(X!==kt||q!==Nt||tt!==de)&&(n.stencilFunc(kt,Nt,de),X=kt,q=Nt,tt=de)},setOp:function(kt,Nt,de){(rt!==kt||St!==Nt||ft!==de)&&(n.stencilOp(kt,Nt,de),rt=kt,St=Nt,ft=de)},setLocked:function(kt){E=kt},setClear:function(kt){zt!==kt&&(n.clearStencil(kt),zt=kt)},reset:function(){E=!1,F=null,X=null,q=null,tt=null,rt=null,St=null,ft=null,zt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],y=null,m=!1,x=null,M=null,w=null,_=null,T=null,v=null,d=null,b=new Et(0,0,0),L=0,A=!1,D=null,C=null,I=null,U=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=N>=1):V.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=N>=2);let k=null,B={},Y=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Z=new Ze().fromArray(Y),mt=new Ze().fromArray(it);function at(E,F,X,q){let tt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(E,rt),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<X;St++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(F+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return rt}let Ct={};Ct[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Uo),K(!1),ct(kd),ut(n.CULL_FACE),It(Bs);function ut(E){h[E]!==!0&&(n.enable(E),h[E]=!0)}function At(E){h[E]!==!1&&(n.disable(E),h[E]=!1)}function te(E,F){return E===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===F&&p[n.READ_FRAMEBUFFER]===F?!1:(n.bindFramebuffer(n.FRAMEBUFFER,F),p[n.DRAW_FRAMEBUFFER]=F,p[n.READ_FRAMEBUFFER]=F,!0):p[E]===F?!1:(n.bindFramebuffer(E,F),p[E]=F,!0)}function Wt(E){return E===n.FRAMEBUFFER&&(E=n.DRAW_FRAMEBUFFER),p[E]||null}function ie(E,F){let X=g,q=!1;if(E){X=f.get(F),X===void 0&&(X=[],f.set(F,X));let tt=E.textures;if(X.length!==tt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,St=tt.length;rt<St;rt++)X[rt]=n.COLOR_ATTACHMENT0+rt;X.length=tt.length,q=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,q=!0);q&&n.drawBuffers(X)}function ge(E){return y!==E?(n.useProgram(E),y=E,!0):!1}let ht={[qr]:n.FUNC_ADD,[Z0]:n.FUNC_SUBTRACT,[J0]:n.FUNC_REVERSE_SUBTRACT};ht[K0]=n.MIN,ht[j0]=n.MAX;let wt={[Q0]:n.ZERO,[tg]:n.ONE,[eg]:n.SRC_COLOR,[Vd]:n.SRC_ALPHA,[ag]:n.SRC_ALPHA_SATURATE,[rg]:n.DST_COLOR,[ig]:n.DST_ALPHA,[ng]:n.ONE_MINUS_SRC_COLOR,[Wd]:n.ONE_MINUS_SRC_ALPHA,[og]:n.ONE_MINUS_DST_COLOR,[sg]:n.ONE_MINUS_DST_ALPHA,[lg]:n.CONSTANT_COLOR,[cg]:n.ONE_MINUS_CONSTANT_COLOR,[hg]:n.CONSTANT_ALPHA,[ug]:n.ONE_MINUS_CONSTANT_ALPHA};function It(E,F,X,q,tt,rt,St,ft,zt,kt){if(E===Bs){m===!0&&(At(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),E!==Y0){if(E!==x||kt!==A){if((M!==qr||T!==qr)&&(n.blendEquation(n.FUNC_ADD),M=qr,T=qr),kt)switch(E){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case Hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",E);break}else switch(E){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hd:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",E);break}w=null,_=null,v=null,d=null,b.set(0,0,0),L=0,x=E,A=kt}return}tt=tt||F,rt=rt||X,St=St||q,(F!==M||tt!==T)&&(n.blendEquationSeparate(ht[F],ht[tt]),M=F,T=tt),(X!==w||q!==_||rt!==v||St!==d)&&(n.blendFuncSeparate(wt[X],wt[q],wt[rt],wt[St]),w=X,_=q,v=rt,d=St),(ft.equals(b)===!1||zt!==L)&&(n.blendColor(ft.r,ft.g,ft.b,zt),b.copy(ft),L=zt),x=E,A=!1}function Ht(E,F){E.side===Ne?At(n.CULL_FACE):ut(n.CULL_FACE);let X=E.side===An;F&&(X=!X),K(X),E.blending===vr&&E.transparent===!1?It(Bs):It(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let q=E.stencilWrite;a.setTest(q),q&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),xt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(E){D!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),D=E)}function ct(E){E!==X0?(ut(n.CULL_FACE),E!==C&&(E===kd?n.cullFace(n.BACK):E===$0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),C=E}function nt(E){E!==I&&(z&&n.lineWidth(E),I=E)}function xt(E,F,X){E?(ut(n.POLYGON_OFFSET_FILL),(U!==F||H!==X)&&(U=F,H=X,o.getReversed()&&(F=-F,X=-X),n.polygonOffset(F,X))):At(n.POLYGON_OFFSET_FILL)}function Tt(E){E?ut(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Mt(E){E===void 0&&(E=n.TEXTURE0+J-1),k!==E&&(n.activeTexture(E),k=E)}function G(E,F,X){X===void 0&&(k===null?X=n.TEXTURE0+J-1:X=k);let q=B[X];q===void 0&&(q={type:void 0,texture:void 0},B[X]=q),(q.type!==E||q.texture!==F)&&(k!==X&&(n.activeTexture(X),k=X),n.bindTexture(E,F||Ct[E]),q.type=E,q.texture=F)}function Kt(){let E=B[k];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function Gt(){try{n.compressedTexImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function vt(){try{n.texSubImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function ae(){try{n.texSubImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function O(){try{n.texStorage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function R(){try{n.texStorage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function et(){try{n.texImage2D(...arguments)}catch(E){ce("WebGLState:",E)}}function bt(){try{n.texImage3D(...arguments)}catch(E){ce("WebGLState:",E)}}function yt(E){return u[E]!==void 0?u[E]:n.getParameter(E)}function Pt(E,F){u[E]!==F&&(n.pixelStorei(E,F),u[E]=F)}function Lt(E){Z.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function dt(E){mt.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),mt.copy(E))}function gt(E,F){let X=c.get(F);X===void 0&&(X=new WeakMap,c.set(F,X));let q=X.get(E);q===void 0&&(q=n.getUniformBlockIndex(F,E.name),n.uniformBlockBinding(F,q,q),X.set(E,q))}function Dt(E,F,X){let tt=c.get(F).get(E);l[tt]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,X),l[tt]=X)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,B={},p={},l={},f=new WeakMap,g=[],y=null,m=!1,x=null,M=null,w=null,_=null,T=null,v=null,d=null,b=new Et(0,0,0),L=0,A=!1,D=null,C=null,I=null,U=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:At,bindFramebuffer:te,getBoundFramebuffer:Wt,drawBuffers:ie,useProgram:ge,setBlending:It,setMaterial:Ht,setFlipSided:K,setCullFace:ct,setLineWidth:nt,setPolygonOffset:xt,setScissorTest:Tt,activeTexture:Mt,bindTexture:G,unbindTexture:Kt,compressedTexImage2D:Ut,compressedTexImage3D:Gt,texImage2D:et,texImage3D:bt,pixelStorei:Pt,getParameter:yt,updateUBOMapping:gt,uniformBlockBinding:Dt,texStorage2D:O,texStorage3D:R,texSubImage2D:vt,texSubImage3D:ae,compressedTexSubImage2D:qt,compressedTexSubImage3D:Jt,scissor:Lt,viewport:dt,reset:Zt}}function rw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,y=new FinalizationRegistry(O=>g.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,R){return m?new OffscreenCanvas(O,R):el("canvas")}function M(O,R,et){let bt=1,yt=Jt(O);if((yt.width>et||yt.height>et)&&(bt=et/Math.max(yt.width,yt.height)),bt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Pt=Math.floor(bt*yt.width),Lt=Math.floor(bt*yt.height);p===void 0&&(p=x(Pt,Lt));let dt=R?x(Pt,Lt):p;return dt.width=Pt,dt.height=Lt,dt.getContext("2d").drawImage(O,0,0,Pt,Lt),le("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Pt+"x"+Lt+")."),dt}else return"data"in O&&le("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function w(O){return O.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function _(O){n.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(O,R,et,bt,yt,Pt=!1){if(O!==null){if(n[O]!==void 0)return n[O];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Lt;bt&&(Lt=t.get("EXT_texture_norm16"),Lt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=R;if(R===n.RED&&(et===n.FLOAT&&(dt=n.R32F),et===n.HALF_FLOAT&&(dt=n.R16F),et===n.UNSIGNED_BYTE&&(dt=n.R8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.R16_EXT),et===n.SHORT&&Lt&&(dt=Lt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.R8UI),et===n.UNSIGNED_SHORT&&(dt=n.R16UI),et===n.UNSIGNED_INT&&(dt=n.R32UI),et===n.BYTE&&(dt=n.R8I),et===n.SHORT&&(dt=n.R16I),et===n.INT&&(dt=n.R32I)),R===n.RG&&(et===n.FLOAT&&(dt=n.RG32F),et===n.HALF_FLOAT&&(dt=n.RG16F),et===n.UNSIGNED_BYTE&&(dt=n.RG8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RG16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RG8UI),et===n.UNSIGNED_SHORT&&(dt=n.RG16UI),et===n.UNSIGNED_INT&&(dt=n.RG32UI),et===n.BYTE&&(dt=n.RG8I),et===n.SHORT&&(dt=n.RG16I),et===n.INT&&(dt=n.RG32I)),R===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),et===n.UNSIGNED_INT&&(dt=n.RGB32UI),et===n.BYTE&&(dt=n.RGB8I),et===n.SHORT&&(dt=n.RGB16I),et===n.INT&&(dt=n.RGB32I)),R===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),et===n.UNSIGNED_INT&&(dt=n.RGBA32UI),et===n.BYTE&&(dt=n.RGBA8I),et===n.SHORT&&(dt=n.RGBA16I),et===n.INT&&(dt=n.RGBA32I)),R===n.RGB&&(et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGB16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),R===n.RGBA){let gt=Pt?tl:Te.getTransfer(yt);et===n.FLOAT&&(dt=n.RGBA32F),et===n.HALF_FLOAT&&(dt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(dt=gt===Oe?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGBA16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function d(O,R){let et;return O?R===null||R===ns||R===Jr?et=n.DEPTH24_STENCIL8:R===hi?et=n.DEPTH32F_STENCIL8:R===ta&&(et=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ns||R===Jr?et=n.DEPTH_COMPONENT24:R===hi?et=n.DEPTH_COMPONENT32F:R===ta&&(et=n.DEPTH_COMPONENT16),et}function b(O,R){return w(O)===!0||O.isFramebufferTexture&&O.minFilter!==hn&&O.minFilter!==li?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function L(O){let R=new WeakRef(O);i.get(O).__ref=R,g.add(R),y.register(O,R,R)}function A(O){let R=i.get(O).__ref;R!==void 0&&(g.delete(R),y.unregister(R))}function D(O){I(O.target)}function C(O){U(O.target)}function I(O){O.removeEventListener("dispose",D),A(O),J(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function U(O){O.removeEventListener("dispose",C),A(O),N(O)}function H(){for(let O of g){let R=O.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):I(R))}g.clear(),u.clear()}function J(O){let R=i.get(O);if(R.__webglInit===void 0)return;let et=O.source,bt=f.get(et);if(bt){let yt=bt[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&z(O),Object.keys(bt).length===0&&f.delete(et)}i.remove(O)}function z(O){let R=i.get(O);n.deleteTexture(R.__webglTexture);let et=O.source,bt=f.get(et);delete bt[R.__cacheKey],o.memory.textures--}function N(O){let R=i.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&I(et),O.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(R.__webglFramebuffer[yt]))for(let Pt=0;Pt<R.__webglFramebuffer[yt].length;Pt++)n.deleteFramebuffer(R.__webglFramebuffer[yt][Pt]);else n.deleteFramebuffer(R.__webglFramebuffer[yt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[yt])}else{if(Array.isArray(R.__webglFramebuffer))for(let yt=0;yt<R.__webglFramebuffer.length;yt++)n.deleteFramebuffer(R.__webglFramebuffer[yt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let yt=0;yt<R.__webglColorRenderbuffer.length;yt++)R.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[yt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let bt=O.textures;for(let yt=0,Pt=bt.length;yt<Pt;yt++){let Lt=i.get(bt[yt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(bt[yt])}i.remove(O)}let V=0;function k(){V=0}function B(){return V}function Y(O){V=O}function it(){let O=V;return O>=s.maxTextures&&le("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,O}function Z(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function mt(O,R){let et=i.get(O);if(O.isVideoTexture&&ae(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let bt=O.image;if(bt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{It(et,O,R);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+R)}function at(O,R){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){It(et,O,R);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+R)}function Ct(O,R){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){It(et,O,R);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+R)}function ut(O,R){let et=i.get(O);if(O.version>0&&et.__version!==O.version){Ht(et,O,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+R)}let At={[hr]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[Rh]:n.MIRRORED_REPEAT},te={[hn]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[$d]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[pg]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},Wt={[_g]:n.NEVER,[ep]:n.ALWAYS,[yg]:n.LESS,[Qd]:n.LEQUAL,[vg]:n.EQUAL,[tp]:n.GEQUAL,[Mg]:n.GREATER,[bg]:n.NOTEQUAL};function ie(O,R){let et=R.magFilter,bt=R.minFilter;if(R.type===hi&&R.format!==ms&&R.format!==vs&&t.has("OES_texture_float_linear")===!1&&((et!==hn||bt!==hn&&bt!==nu)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=hn,bt=bt!==hn&&bt!==li&&R.mipmaps.length>0?nu:hn),n.texParameteri(O,n.TEXTURE_WRAP_S,At[R.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,At[R.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,At[R.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,te[et]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,te[bt]),R.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Wt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==$d&&R.minFilter!==Zr||R.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ge(O,R){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",D),L(R));let bt=R.source,yt=f.get(bt);yt===void 0&&(yt={},f.set(bt,yt));let Pt=Z(R);if(Pt!==O.__cacheKey){yt[Pt]===void 0&&(yt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),yt[Pt].usedTimes++;let Lt=yt[O.__cacheKey];Lt!==void 0&&(yt[O.__cacheKey].usedTimes--,Lt.usedTimes===0&&z(R)),O.__cacheKey=Pt,O.__webglTexture=yt[Pt].texture}return et}function ht(O,R,et){return Math.floor(Math.floor(O/et)/R)}function wt(O,R,et,bt){let Pt=O.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,et,bt,R.data);else{Pt.sort((Zt,E)=>Zt.start-E.start);let Lt=0;for(let Zt=1;Zt<Pt.length;Zt++){let E=Pt[Lt],F=Pt[Zt],X=E.start+E.count,q=ht(F.start,R.width,4),tt=ht(E.start,R.width,4);F.start<=X+1&&q===tt&&ht(F.start+F.count-1,R.width,4)===q?E.count=Math.max(E.count,F.start+F.count-E.start):(++Lt,Pt[Lt]=F)}Pt.length=Lt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Zt=0,E=Pt.length;Zt<E;Zt++){let F=Pt[Zt],X=Math.floor(F.start/4),q=Math.ceil(F.count/4),tt=X%R.width,rt=Math.floor(X/R.width),St=q,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,tt,rt,St,ft,et,bt,R.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function It(O,R,et){let bt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(bt=n.TEXTURE_3D);let yt=ge(O,R),Pt=R.source;e.bindTexture(bt,O.__webglTexture,n.TEXTURE0+et);let Lt=i.get(Pt);if(Pt.version!==Lt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ft=Te.getPrimaries(Te.workingColorSpace),zt=R.colorSpace===ks?null:Te.getPrimaries(R.colorSpace),kt=R.colorSpace===ks||ft===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let gt=M(R.image,!1,s.maxTextureSize);gt=qt(R,gt);let Dt=r.convert(R.format,R.colorSpace),Zt=r.convert(R.type),E=v(R.internalFormat,Dt,Zt,R.normalized,R.colorSpace,R.isVideoTexture);ie(bt,R);let F,X=R.mipmaps,q=R.isVideoTexture!==!0,tt=Lt.__version===void 0||yt===!0,rt=Pt.dataReady,St=b(R,gt);if(R.isDepthTexture)E=d(R.format===vs,R.type),tt&&(q?e.texStorage2D(n.TEXTURE_2D,1,E,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,E,gt.width,gt.height,0,Dt,Zt,null));else if(R.isDataTexture)if(X.length>0){q&&tt&&e.texStorage2D(n.TEXTURE_2D,St,E,X[0].width,X[0].height);for(let ft=0,zt=X.length;ft<zt;ft++)F=X[ft],q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,Zt,F.data):e.texImage2D(n.TEXTURE_2D,ft,E,F.width,F.height,0,Dt,Zt,F.data);R.generateMipmaps=!1}else q?(tt&&e.texStorage2D(n.TEXTURE_2D,St,E,gt.width,gt.height),rt&&wt(R,gt,Dt,Zt)):e.texImage2D(n.TEXTURE_2D,0,E,gt.width,gt.height,0,Dt,Zt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,E,X[0].width,X[0].height,gt.depth);for(let ft=0,zt=X.length;ft<zt;ft++)if(F=X[ft],R.format!==is)if(Dt!==null)if(q){if(rt)if(R.layerUpdates.size>0){let kt=up(F.width,F.height,R.format,R.type);for(let Nt of R.layerUpdates){let de=F.data.subarray(Nt*kt/F.data.BYTES_PER_ELEMENT,(Nt+1)*kt/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Nt,F.width,F.height,1,Dt,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,F.width,F.height,gt.depth,Dt,F.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,E,F.width,F.height,gt.depth,0,F.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,F.width,F.height,gt.depth,Dt,Zt,F.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,E,F.width,F.height,gt.depth,0,Dt,Zt,F.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{q&&tt&&e.texStorage2D(n.TEXTURE_2D,St,E,X[0].width,X[0].height);for(let ft=0,zt=X.length;ft<zt;ft++)F=X[ft],R.format!==is?Dt!==null?q?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,F.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,E,F.width,F.height,0,F.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,Zt,F.data):e.texImage2D(n.TEXTURE_2D,ft,E,F.width,F.height,0,Dt,Zt,F.data)}else if(R.isDataArrayTexture)if(q){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,E,gt.width,gt.height,gt.depth),rt)if(R.layerUpdates.size>0){let ft=up(gt.width,gt.height,R.format,R.type);for(let zt of R.layerUpdates){let kt=gt.data.subarray(zt*ft/gt.data.BYTES_PER_ELEMENT,(zt+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,gt.width,gt.height,1,Dt,Zt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,E,gt.width,gt.height,gt.depth,0,Dt,Zt,gt.data);else if(R.isData3DTexture)q?(tt&&e.texStorage3D(n.TEXTURE_3D,St,E,gt.width,gt.height,gt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,E,gt.width,gt.height,gt.depth,0,Dt,Zt,gt.data);else if(R.isFramebufferTexture){if(tt)if(q)e.texStorage2D(n.TEXTURE_2D,St,E,gt.width,gt.height);else{let ft=gt.width,zt=gt.height;for(let kt=0;kt<St;kt++)e.texImage2D(n.TEXTURE_2D,kt,E,ft,zt,0,Dt,Zt,null),ft>>=1,zt>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==ft){ft.appendChild(gt),u.add(R),ft.onpaint=de=>{let Qe=de.changedElements;for(let Mn of u)Qe.includes(Mn.image)&&(Mn.needsUpdate=!0)},ft.requestPaint();return}let zt;try{zt=ft.getElementImageDefaultSize(gt)}catch(de){if(de.name!=="InvalidStateError")throw de;ft.requestPaint();return}let kt=Math.ceil(zt.width),Nt=Math.ceil(zt.height);if(kt===0||Nt===0)return;(tt||O.__width!==kt||O.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=kt,O.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:kt,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(X.length>0){if(q&&tt){let ft=Jt(X[0]);e.texStorage2D(n.TEXTURE_2D,St,E,ft.width,ft.height)}for(let ft=0,zt=X.length;ft<zt;ft++)F=X[ft],q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Dt,Zt,F):e.texImage2D(n.TEXTURE_2D,ft,E,Dt,Zt,F);R.generateMipmaps=!1}else if(q){if(tt){let ft=Jt(gt);e.texStorage2D(n.TEXTURE_2D,St,E,ft.width,ft.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,E,Dt,Zt,gt);w(R)&&R.mipmapsAutoUpdate===!0&&_(bt),Lt.__version=Pt.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Ht(O,R,et){if(R.image.length!==6)return;let bt=ge(O,R),yt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+et);let Pt=i.get(yt);if(yt.version!==Pt.__version||bt===!0){e.activeTexture(n.TEXTURE0+et);let Lt=Te.getPrimaries(Te.workingColorSpace),dt=R.colorSpace===ks?null:Te.getPrimaries(R.colorSpace),gt=R.colorSpace===ks||Lt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Dt=R.isCompressedTexture||R.image[0].isCompressedTexture,Zt=R.image[0]&&R.image[0].isDataTexture,E=[];for(let Nt=0;Nt<6;Nt++)!Dt&&!Zt?E[Nt]=M(R.image[Nt],!0,s.maxCubemapSize):E[Nt]=Zt?R.image[Nt].image:R.image[Nt],E[Nt]=qt(R,E[Nt]);let F=E[0],X=r.convert(R.format,R.colorSpace),q=r.convert(R.type),tt=v(R.internalFormat,X,q,R.normalized,R.colorSpace),rt=R.isVideoTexture!==!0,St=Pt.__version===void 0||bt===!0,ft=yt.dataReady,zt=b(R,F);ie(n.TEXTURE_CUBE_MAP,R);let kt;if(R.isDepthTexture){if(tt=d(R.format===vs,R.type),St)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,F.width,F.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,F.width,F.height,0,X,q,null)}else if(Dt){rt&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,F.width,F.height);for(let Nt=0;Nt<6;Nt++){kt=E[Nt].mipmaps;for(let de=0;de<kt.length;de++){let Qe=kt[de];R.format!==is?X!==null?rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,Qe.width,Qe.height,X,Qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,tt,Qe.width,Qe.height,0,Qe.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,Qe.width,Qe.height,X,q,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,tt,Qe.width,Qe.height,0,X,q,Qe.data)}}}else{if(kt=R.mipmaps,rt&&St){kt.length>0&&zt++;let Nt=Jt(E[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Zt){rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,E[Nt].width,E[Nt].height,X,q,E[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,E[Nt].width,E[Nt].height,0,X,q,E[Nt].data);for(let de=0;de<kt.length;de++){let Mn=kt[de].image[Nt].image;rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,Mn.width,Mn.height,X,q,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,tt,Mn.width,Mn.height,0,X,q,Mn.data)}}else{rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,X,q,E[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,X,q,E[Nt]);for(let de=0;de<kt.length;de++){let Qe=kt[de];rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,X,q,Qe.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,tt,X,q,Qe.image[Nt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Pt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function K(O,R,et,bt,yt,Pt){let Lt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),gt=v(et.internalFormat,Lt,dt,et.normalized,et.colorSpace),Dt=i.get(R),Zt=i.get(et);if(Zt.__renderTarget=R,!Dt.__hasExternalTextures){let E=Math.max(1,R.width>>Pt),F=Math.max(1,R.height>>Pt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Pt,gt,E,F,R.depth,0,Lt,dt,null):e.texImage2D(yt,Pt,gt,E,F,0,Lt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,yt,Zt.__webglTexture,0,Gt(R)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,yt,Zt.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(O,R,et){if(n.bindRenderbuffer(n.RENDERBUFFER,O),R.depthBuffer){let bt=R.depthTexture,yt=bt&&bt.isDepthTexture?bt.type:null,Pt=d(R.stencilBuffer,yt),Lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(R),Pt,R.width,R.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(R),Pt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,O)}else{let bt=R.textures;for(let yt=0;yt<bt.length;yt++){let Pt=bt[yt],Lt=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),gt=v(Pt.internalFormat,Lt,dt,Pt.normalized,Pt.colorSpace);vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(R),gt,R.width,R.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(R),gt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,gt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(O,R,et){let bt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(R.depthTexture);yt.__renderTarget=R;let Pt=bt?R.depthTexture.image[0]:R.depthTexture.image;(!yt.__webglTexture||Pt.width!==R.width||Pt.height!==R.height)&&(Pt.width=R.width,Pt.height=R.height,R.depthTexture.needsUpdate=!0),bt?ut(R.depthTexture,0):mt(R.depthTexture,0);let Lt=yt.__webglTexture,dt=Gt(R),gt=bt?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Dt=R.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ms)vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Lt,0);else if(R.depthTexture.format===vs)vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(O){let R=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let bt=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),bt){let yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,bt.removeEventListener("dispose",yt)};bt.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=bt}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(et)for(let bt=0;bt<6;bt++)nt(R.__webglFramebuffer[bt],O,bt);else O.texture.mipmaps.length>0?nt(R.__webglFramebuffer[0],O,0):nt(R.__webglFramebuffer,O,0);else if(et){R.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[bt]),R.__webglDepthbuffer[bt]===void 0)R.__webglDepthbuffer[bt]=n.createRenderbuffer(),ct(R.__webglDepthbuffer[bt],O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Pt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ct(R.__webglDepthbuffer,O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(O,R,et){let bt=i.get(O);R!==void 0&&K(bt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&xt(O)}function Mt(O){let R=O.texture,et=i.get(O),bt=i.get(R);O.addEventListener("dispose",C),L(O);let yt=O.textures,Pt=O.isWebGLCubeRenderTarget===!0,Lt=yt.length>1;if(Lt||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=R.version,o.memory.textures++),Pt){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let gt=0;gt<R.mipmaps.length;gt++)et.__webglFramebuffer[dt][gt]=n.createFramebuffer()}else et.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)et.__webglFramebuffer[dt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let dt=0,gt=yt.length;dt<gt;dt++){let Dt=i.get(yt[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&vt(O)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<yt.length;dt++){let gt=yt[dt];et.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Dt=r.convert(gt.format,gt.colorSpace),Zt=r.convert(gt.type),E=v(gt.internalFormat,Dt,Zt,gt.normalized,gt.colorSpace,O.isXRRenderTarget===!0),F=Gt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,F,E,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)K(et.__webglFramebuffer[dt][gt],O,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else K(et.__webglFramebuffer[dt],O,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);w(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let dt=0,gt=yt.length;dt<gt;dt++){let Dt=yt[dt],Zt=i.get(Dt),E=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(E=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(E,Zt.__webglTexture),ie(E,Dt),K(et.__webglFramebuffer,O,Dt,n.COLOR_ATTACHMENT0+dt,E,0),w(Dt)&&_(E)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(dt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,bt.__webglTexture),ie(dt,R),R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)K(et.__webglFramebuffer[gt],O,R,n.COLOR_ATTACHMENT0,dt,gt);else K(et.__webglFramebuffer,O,R,n.COLOR_ATTACHMENT0,dt,0);w(R)?_(dt):R.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&xt(O)}function G(O){let R=O.textures;for(let et=0,bt=R.length;et<bt;et++){let yt=R[et];if(w(yt)&&yt.mipmapsAutoUpdate===!0){let Pt=T(O),Lt=i.get(yt).__webglTexture;e.bindTexture(Pt,Lt),_(Pt),e.unbindTexture()}}}let Kt=[];function Ut(O){if(O.samples>0){if(vt(O)===!1){let R=O.textures,et=O.width,bt=O.height,yt=n.COLOR_BUFFER_BIT,Pt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(O),dt=R.length>1;if(dt)for(let Dt=0;Dt<R.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<R.length;Dt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(R[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,et,bt,0,0,et,bt,yt,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Dt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Kt.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<R.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(R[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let R=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Gt(O){return Math.min(s.maxSamples,O.samples)}function vt(O){let R=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ae(O){let R=o.render.frame;h.get(O)!==R&&(h.set(O,R),O.update())}function qt(O,R){let et=O.colorSpace,bt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==Qa&&et!==ks&&(Te.getTransfer(et)===Oe?(bt!==is||yt!==yi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",et)),R}function Jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=Y,this.setTexture2D=mt,this.setTexture2DArray=at,this.setTexture3D=Ct,this.setTextureCube=ut,this.rebindTextures=Tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=vt,this.dispose=H}function ow(n,t){function e(i,s=ks){let r,o=Te.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===iu)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===jd)return n.RGB;if(i===is)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===ou)return n.RED;if(i===au)return n.RED_INTEGER;if(i===br)return n.RG;if(i===lu)return n.RG_INTEGER;if(i===cu)return n.RGBA_INTEGER;if(i===Ol||i===Bl||i===zl||i===kl)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hu||i===uu||i===fu||i===du)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===xu||i===_u||i===Hl||i===yu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return r.COMPRESSED_R11_EAC;if(i===_u)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hl)return r.COMPRESSED_RG11_EAC;if(i===yu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vu||i===Mu||i===bu||i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Au)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nu||i===Uu||i===Fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nu)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Bu||i===Gl||i===zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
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

}`,Mp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new cl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:aw,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bp=class extends gs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Mp,x={},M=e.getContextAttributes(),w=null,_=null,T=[],v=[],d=new pt,b=null,L=null,A=new ai;A.viewport=new Ze;let D=new ai;D.viewport=new Ze;let C=[A,D],I=new eu,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ko,T[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ko,T[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ko,T[Z]=mt),mt.getHandSpace()};function J(Z){let mt=v.indexOf(Z.inputSource);if(mt===-1)return;let at=T[mt];at!==void 0&&(at.update(Z.inputSource,Z.frame,c||o),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<T.length;Z++){let mt=v[Z];mt!==null&&(v[Z]=null,T[Z].disconnect(mt))}U=null,H=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(w),f=null,p=null,u=null,s=null,_=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(d.width,d.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Ct=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=M.stencil?vs:ms,Ct=M.stencil?Jr:ns);let At={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(At),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new _n(p.textureWidth,p.textureHeight,{format:is,type:yi,depthTexture:new Fs(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new _n(f.framebufferWidth,f.framebufferHeight,{format:is,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(Z){for(let mt=0;mt<Z.removed.length;mt++){let at=Z.removed[mt],Ct=v.indexOf(at);Ct>=0&&(v[Ct]=null,T[Ct].disconnect(at))}for(let mt=0;mt<Z.added.length;mt++){let at=Z.added[mt],Ct=v.indexOf(at);if(Ct===-1){for(let At=0;At<T.length;At++)if(At>=v.length){v.push(at),Ct=At;break}else if(v[At]===null){v[At]=at,Ct=At;break}if(Ct===-1)break}let ut=T[Ct];ut&&ut.connect(at)}}function V(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,at=Z.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),I.near=D.near=A.near=mt,I.far=D.far=A.far=at,(U!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,H=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ct=Z.parent,ut=I.cameras;V(I,Ct);for(let At=0;At<ut.length;At++)V(ut[At],Ct);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),k(Z,I,Ct)};function k(Z,mt,at){at===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return x[Z]};let B=null;function Y(Z,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ct=!1;at.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt],ge=null;if(f!==null)ge=f.getViewport(ie);else{let wt=u.getViewSubImage(p,ie);ge=wt.viewport,Wt===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let ht=C[Wt];ht===void 0&&(ht=new ai,ht.layers.enable(Wt),ht.viewport=new Ze,C[Wt]=ht),ht.matrix.fromArray(ie.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ie.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ge.x,ge.y,ge.width,ge.height),Wt===0&&(I.matrix.copy(ht.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(ht)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Wt=u.getDepthInformation(at[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt].camera;if(ie){let ge=x[ie];ge||(ge=new cl,x[ie]=ge);let ht=u.getCameraImage(ie);ge.sourceTexture=ht}}}}for(let at=0;at<T.length;at++){let Ct=v[at],ut=T[at];Ct!==null&&ut!==void 0&&ut.update(Ct,mt,c||o)}B&&B(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let it=new nx;it.setAnimationLoop(Y),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}},cw=new Fe,fx=new xe;fx.set(-1,0,0,0,1,0,0,0,1);function hw(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,lp(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&f(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===An&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===An&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uw(n,t,e,i){let s={},r={};function o(M,w){let _=w.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,w){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(M,T);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let w=n.createBuffer(),_=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],_=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,d=_.length;v<d;v++){let b=_[v];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)h(b[L],v,L,T);else h(b,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,_,T){if(p(M,w,_,T)===!0){let v=M.__offset,d=M.value;if(Array.isArray(d)){let b=0;for(let L=0;L<d.length;L++){let A=d[L],D=y(A,!0);u(A,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function u(M,w,_){typeof M=="number"||typeof M=="boolean"?w[_]=M:M.isMatrix3?(w[_]=M.elements[0],w[_+1]=M.elements[1],w[_+2]=M.elements[2],w[_+3]=0,w[_+4]=M.elements[3],w[_+5]=M.elements[4],w[_+6]=M.elements[5],w[_+7]=0,w[_+8]=M.elements[6],w[_+9]=M.elements[7],w[_+10]=M.elements[8],w[_+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-_),_):M.toArray(w,_)}function p(M,w,_,T){let v=M.value,d=w+"_"+_;if(Array.isArray(v)){T[d]===void 0&&(T[d]=[]);let b=T[d],L=!1;for(let A=0;A<v.length;A++)f(v[A],b,A)===!0&&(L=!0);return L}return f(v,T,d)}function f(M,w,_){if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:ArrayBuffer.isView(M)?w[_]=M.slice():w[_]=M.clone(),!0;{let T=w[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let w=M.uniforms,_=0,T=16;for(let d=0,b=w.length;d<b;d++){let L=Array.isArray(w[d])?w[d]:[w[d]];for(let A=0,D=L.length;A<D;A++){let C=L[A],I=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(w[d])||Array.isArray(C.value),H=_;for(let z=0,N=I.length;z<N;z++){let V=I[z],k=y(V,U),B=_%T,Y=B%k.boundary,it=B+Y;_+=Y,it!==0&&T-it<k.storage&&(_+=T-it),z===0&&(H=_),_+=k.storage}let J=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new J((_-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}let v=_%T;return v>0&&(_+=T-v),M.__size=_,M.__cache={},this}function y(M,w){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):le("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function dw(){return Ms===null&&(Ms=new ol(fw,16,16,br,Rn),Ms.name="DFG_LUT",Ms.minFilter=li,Ms.magFilter=li,Ms.wrapS=ds,Ms.wrapT=ds,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Xu=class{constructor(t={}){let{canvas:e=Sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=yi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=f,m=new Set([cu,lu,au]),x=new Set([yi,ns,ta,Jr,su,ru]),M=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,d=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,C=null,I=null,U=null,H=null;this._outputColorSpace=Sn;let J=0,z=0,N=null,V=-1,k=null,B=new Ze,Y=new Ze,it=null,Z=new Et(0),mt=0,at=e.width,Ct=e.height,ut=1,At=null,te=null,Wt=new Ze(0,0,at,Ct),ie=new Ze(0,0,at,Ct),ge=!1,ht=new ur,wt=new Dh,It=!1,Ht=!1,K=new Fe,ct=new $,nt=new Ze,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Mt(){return N===null?ut:1}let G=i;function Kt(P,j){return e.getContext(P,j)}let Ut,Gt,vt,ae,qt,Jt,O,R,et,bt,yt,Pt,Lt,dt,gt,Dt,Zt,E,F,X,q,tt,rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),G===null){let j="webgl2";if(G=Kt(j,P),G===null)throw Kt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(P){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ce("WebGLRenderer: "+P.message),P}function St(){Ut=new ES(G),Ut.init(),q=new ow(G,Ut),Gt=new dS(G,Ut,t,q),vt=new sw(G,Ut),Gt.reversedDepthBuffer&&p&&vt.buffers.depth.setReversed(!0),I=G.createFramebuffer(),U=G.createFramebuffer(),H=G.createFramebuffer(),ae=new AS(G),qt=new WE,Jt=new rw(G,Ut,vt,qt,Gt,q,ae),O=new SS(A),R=new T1(G),tt=new uS(G,R),et=new wS(G,R,ae,tt),bt=new CS(G,et,R,tt,ae),E=new RS(G,Gt,Jt),gt=new pS(qt),yt=new VE(A,O,Ut,Gt,tt,gt),Pt=new hw(A,qt),Lt=new $E,dt=new jE(Ut),Zt=new hS(A,O,vt,bt,g,l),Dt=new iw(A,bt,Gt),rt=new uw(G,ae,Gt,vt),F=new fS(G,Ut,ae),X=new TS(G,Ut,ae),ae.programs=yt.programs,A.capabilities=Gt,A.extensions=Ut,A.properties=qt,A.renderLists=Lt,A.shadowMap=Dt,A.state=vt,A.info=ae}y!==yi&&(L=new PS(y,e.width,e.height,a,s,r));let ft=new bp(A,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P===void 0||P===ut||(ut=P,this.setSize(at,Ct,!1))},this.getSize=function(P){return P.set(at,Ct)},this.setSize=function(P,j,lt=!0){if(ft.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}at=P,Ct=j,e.width=Math.floor(P*ut),e.height=Math.floor(j*ut),lt===!0&&(e.style.width=P+"px",e.style.height=j+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(at*ut,Ct*ut).floor()},this.setDrawingBufferSize=function(P,j,lt){at=P,Ct=j,ut=lt,e.width=Math.floor(P*lt),e.height=Math.floor(j*lt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(y===yi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(Wt)},this.setViewport=function(P,j,lt,st){P.isVector4?Wt.set(P.x,P.y,P.z,P.w):Wt.set(P,j,lt,st),vt.viewport(B.copy(Wt).multiplyScalar(Mt()).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,j,lt,st){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,j,lt,st),vt.scissor(Y.copy(ie).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(P){vt.setScissorTest(ge=P)},this.setOpaqueSort=function(P){At=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,lt=!0){let st=0;if(P){let ot=!1;if(N!==null){let Ot=N.texture.format;ot=m.has(Ot)}if(ot){let Ot=N.texture.type,jt=x.has(Ot),Bt=Zt.getClearColor(),Xt=Zt.getClearAlpha(),oe=Bt.r,pe=Bt.g,Re=Bt.b;jt?(M[0]=oe,M[1]=pe,M[2]=Re,M[3]=Xt,G.clearBufferuiv(G.COLOR,0,M)):(w[0]=oe,w[1]=pe,w[2]=Re,w[3]=Xt,G.clearBufferiv(G.COLOR,0,w))}else st|=G.COLOR_BUFFER_BIT}j&&(st|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),L!==null&&L.dispose(),Zt.dispose(),Lt.dispose(),dt.dispose(),Jt.dispose(),qt.dispose(),O.dispose(),bt.dispose(),et.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",me),ft.removeEventListener("sessionend",tn),ze.stop()};function zt(P){P.preventDefault(),nl("WebGLRenderer: Context Lost."),D=!0}function kt(){nl("WebGLRenderer: Context Restored."),D=!1;let P=ae.autoReset,j=Dt.enabled,lt=Dt.autoUpdate,st=Dt.needsUpdate,ot=Dt.type;St(),ae.autoReset=P,Dt.enabled=j,Dt.autoUpdate=lt,Dt.needsUpdate=st,Dt.type=ot}function Nt(P){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let j=P.target;j.removeEventListener("dispose",de),Qe(j)}function Qe(P){Mn(P),qt.remove(P)}function Mn(P){let j=qt.get(P).programs;j!==void 0&&(j.forEach(function(lt){yt.releaseProgram(lt)}),(P.isShaderMaterial||P.isNodeMaterial)&&yt.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,lt,st,ot,Ot){j===null&&(j=xt);let jt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Bt=qy(P,j,lt,st,ot);vt.setMaterial(st,jt);let Xt=lt.index,oe=1;if(st.wireframe===!0){if(Xt=et.getWireframeAttribute(lt),Xt===void 0)return;oe=2}let pe=lt.drawRange,Re=lt.attributes.position,ee=pe.start*oe,we=(pe.start+pe.count)*oe;Ot!==null&&(ee=Math.max(ee,Ot.start*oe),we=Math.min(we,(Ot.start+Ot.count)*oe)),Xt!==null?(ee=Math.max(ee,0),we=Math.min(we,Xt.count)):Re!=null&&(ee=Math.max(ee,0),we=Math.min(we,Re.count));let mn=we-ee;if(mn<0||mn===1/0)return;tt.setup(ot,st,Bt,lt,Xt);let en,Ye=F;if(Xt!==null&&(en=R.get(Xt),Ye=X,Ye.setIndex(en)),ot.isMesh)st.wireframe===!0?(vt.setLineWidth(st.wireframeLinewidth*Mt()),Ye.setMode(G.LINES)):Ye.setMode(G.TRIANGLES);else if(ot.isLine){let Zn=st.linewidth;Zn===void 0&&(Zn=1),vt.setLineWidth(Zn*Mt()),ot.isLineSegments?Ye.setMode(G.LINES):ot.isLineLoop?Ye.setMode(G.LINE_LOOP):Ye.setMode(G.LINE_STRIP)}else ot.isPoints?Ye.setMode(G.POINTS):ot.isSprite&&Ye.setMode(G.TRIANGLES);if(ot.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Zn=ot._multiDrawStarts,Qt=ot._multiDrawCounts,ri=ot._multiDrawCount,ke=Xt?R.get(Xt).bytesPerElement:1,Lr=qt.get(st).currentProgram.getUniforms();for(let Jn=0;Jn<ri;Jn++)Lr.setValue(G,"_gl_DrawID",Jn),Ye.render(Zn[Jn]/ke,Qt[Jn])}else if(ot.isInstancedMesh)Ye.renderInstances(ee,mn,ot.count);else if(lt.isInstancedBufferGeometry){let Zn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qt=Math.min(lt.instanceCount,Zn);Ye.renderInstances(ee,mn,Qt)}else Ye.render(ee,mn)};function sr(P,j,lt,st){C!==null&&P.isNodeMaterial&&C.setObject(st,P),It===!0&&gt.setState(P,lt,!1),P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,Rs(P,j,st),P.side=yr,P.needsUpdate=!0,Rs(P,j,st),P.side=Ne):Rs(P,j,st)}this.compile=function(P,j,lt=null){lt===null&&(lt=P),C!==null&&C.renderStart(P,j,lt),v=dt.get(lt),v.init(j),b.push(v),lt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),P!==lt&&P.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Ht=this.localClippingEnabled,It=gt.init(this.clippingPlanes,Ht),It===!0&&gt.setGlobalState(this.clippingPlanes,j),C!==null&&Dt.render(v.state.shadowsArray,lt,j);let st=new Set;return P.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let jt=0;jt<Ot.length;jt++){let Bt=Ot[jt];sr(Bt,lt,j,ot),st.add(Bt)}else sr(Ot,lt,j,ot),st.add(Ot)}),v=b.pop(),C!==null&&C.renderEnd(),st},this.compileAsync=function(P,j,lt=null){let st=this.compile(P,j,lt);return new Promise(ot=>{function Ot(){if(st.forEach(function(jt){let Xt=qt.get(jt).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete(jt)}),st.size===0){ot(P);return}setTimeout(Ot,10)}Ut.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Bi=null;function _e(P){Bi&&Bi(P)}function me(){ze.stop()}function tn(){ze.start()}let ze=new nx;ze.setAnimationLoop(_e),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(P){Bi=P,ft.setAnimationLoop(P),P===null?ze.stop():ze.start()},ft.addEventListener("sessionstart",me),ft.addEventListener("sessionend",tn),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;C!==null&&C.renderStart(P,j);let lt=ft.enabled===!0&&ft.isPresenting===!0,st=L!==null&&(N===null||lt)&&L.begin(A,N);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(j),j=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,j,N),v=dt.get(P,b.length),v.init(j),v.state.textureUnits=Jt.getTextureUnits(),b.push(v),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?wt.setFromArrayCamera(j):ht.setFromProjectionMatrix(K,ki,j.reversedDepth),Ht=this.localClippingEnabled,It=gt.init(this.clippingPlanes,Ht),T=Lt.get(P,d.length),T.init(),d.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let jt=A.xr.getDepthSensingMesh();jt!==null&&dn(jt,j,-1/0,A.sortObjects)}dn(P,j,0,A.sortObjects),T.finish(),C!==null&&C.updateLights(v.state.lightsArray),A.sortObjects===!0&&T.sort(At,te),Tt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Tt&&Zt.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),It===!0&&gt.beginShadows();let ot=v.state.shadowsArray;if(Dt.render(ot,P,j),It===!0&&gt.endShadows(),(st&&L.hasRenderPass())===!1){let jt=T.opaque,Bt=T.transmissive;if(v.setupLights(),j.isArrayCamera){let Xt=j.cameras;if(Bt.length>0)for(let oe=0,pe=Xt.length;oe<pe;oe++){let Re=Xt[oe];En(jt,Bt,P,Re)}Tt&&Zt.render(P);for(let oe=0,pe=Xt.length;oe<pe;oe++){let Re=Xt[oe];pn(T,P,Re,Re.viewport)}}else Bt.length>0&&En(jt,Bt,P,j),Tt&&Zt.render(P),pn(T,P,j)}N!==null&&z===0&&(Jt.updateMultisampleRenderTarget(N),Jt.updateRenderTargetMipmap(N)),st&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,j),tt.resetDefaultState(),V=-1,k=null,b.pop(),b.length>0?(v=b[b.length-1],Jt.setTextureUnits(v.state.textureUnits),It===!0&&gt.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,C!==null&&C.renderEnd()};function dn(P,j,lt,st){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let jt=j.isArrayCamera?wt:ht;if(!P.frustumCulled||P.intersectsFrustum(jt)){st&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);let Bt=bt.update(P),Xt=P.material;Xt.visible&&T.push(P,Bt,Xt,lt,nt.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let jt=j.isArrayCamera?wt:ht;if(!P.frustumCulled||P.intersectsFrustum(jt)){let Bt=bt.update(P),Xt=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),nt.copy(Bt.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Xt)){let oe=Bt.groups;for(let pe=0,Re=oe.length;pe<Re;pe++){let ee=oe[pe],we=Xt[ee.materialIndex];we&&we.visible&&T.push(P,Bt,we,lt,nt.z,ee,j)}}else Xt.visible&&T.push(P,Bt,Xt,lt,nt.z,null,j)}}}let Ot=P.children;for(let jt=0,Bt=Ot.length;jt<Bt;jt++)dn(Ot[jt],j,lt,st)}function pn(P,j,lt,st){let{opaque:ot,transmissive:Ot,transparent:jt}=P;v.setupLightsView(lt),It===!0&&gt.setGlobalState(A.clippingPlanes,lt),st&&vt.viewport(B.copy(st)),ot.length>0&&Ei(ot,j,lt),Ot.length>0&&Ei(Ot,j,lt),jt.length>0&&Ei(jt,j,lt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function En(P,j,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[st.id]===void 0){let ee=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[st.id]=new _n(1,1,{generateMipmaps:!0,type:ee?Rn:yi,minFilter:Zr,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Ot=v.state.transmissionRenderTarget[st.id],jt=st.viewport||B;Ot.setSize(jt.z*A.transmissionResolutionScale,jt.w*A.transmissionResolutionScale);let Bt=A.getRenderTarget(),Xt=A.getActiveCubeFace(),oe=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(Z),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),Tt&&Zt.render(lt);let pe=A.toneMapping;A.toneMapping=ys;let Re=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),It===!0&&gt.setGlobalState(A.clippingPlanes,st),Ei(P,lt,st),Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let we=0,mn=j.length;we<mn;we++){let en=j[we],{object:Ye,geometry:Zn,material:Qt,group:ri}=en;if(Qt.side===Ne&&Ye.layers.test(st.layers)){let ke=Qt.side;Qt.side=An,Qt.needsUpdate=!0,Nn(Ye,lt,st,Zn,Qt,ri),Qt.side=ke,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot))}A.setRenderTarget(Bt,Xt,oe),A.setClearColor(Z,mt),Re!==void 0&&(st.viewport=Re),A.toneMapping=pe}function Ei(P,j,lt){let st=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Ot=P.length;ot<Ot;ot++){let jt=P[ot],{object:Bt,geometry:Xt,group:oe}=jt,pe=jt.material;pe.allowOverride===!0&&st!==null&&(pe=st),Bt.layers.test(lt.layers)&&Nn(Bt,j,lt,Xt,pe,oe)}}function Nn(P,j,lt,st,ot,Ot){C!==null&&ot.isNodeMaterial&&C.setObject(P,ot),P.onBeforeRender(A,j,lt,st,ot,Ot),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ot.onBeforeRender(A,j,lt,st,P,Ot),ot.transparent===!0&&ot.side===Ne&&ot.forceSinglePass===!1?(ot.side=An,ot.needsUpdate=!0,A.renderBufferDirect(lt,j,st,ot,P,Ot),ot.side=yr,ot.needsUpdate=!0,A.renderBufferDirect(lt,j,st,ot,P,Ot),ot.side=Ne):A.renderBufferDirect(lt,j,st,ot,P,Ot),P.onAfterRender(A,j,lt,st,ot,Ot)}function cs(P){let j=0;for(let lt of P)lt.texture!==null&&j++;return j}function Rs(P,j,lt){j.isScene!==!0&&(j=xt);let st=qt.get(P),ot=v.state.lights,Ot=v.state.shadowsArray,jt=ot.state.version,Bt=yt.getParameters(P,ot.state,Ot,j,lt,v.state.lightProbeGridArray),Xt=yt.getProgramCacheKey(Bt),oe=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let pe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=O.get(P.envMap||st.environment,pe),st.envMapRotation=st.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,oe===void 0&&(P.addEventListener("dispose",de),oe=new Map,st.programs=oe,st.programVariants=new Map);let Re=oe.get(Xt);if(Re!==void 0){if(st.currentProgram===Re&&st.lightsStateVersion===jt)return jm(P,Bt),Re}else Bt.uniforms=yt.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,lt,Bt),P.onBeforeCompile(Bt,A),Re=yt.acquireProgram(Bt,Xt),oe.set(Xt,Re),st.uniforms=Bt.uniforms;let ee=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=gt.uniform),jm(P,Bt),st.needsLights=Zy(P),st.lightsStateVersion=jt,st.needsLights&&(ee.ambientLightColor.value=ot.state.ambient,ee.sunLights.value=ot.state.sun,ee.sunLightShadows.value=ot.state.sunShadow,ee.directionalLights.value=ot.state.directional,ee.directionalLightShadows.value=ot.state.directionalShadow,ee.spotLights.value=ot.state.spot,ee.spotLightShadows.value=ot.state.spotShadow,ee.rectAreaLights.value=ot.state.rectArea,ee.ltc_1.value=ot.state.rectAreaLTC1,ee.ltc_2.value=ot.state.rectAreaLTC2,ee.pointLights.value=ot.state.point,ee.pointLightShadows.value=ot.state.pointShadow,ee.hemisphereLights.value=ot.state.hemi,ee.sunShadowMatrix.value=ot.state.sunShadowMatrix,ee.sunShadowCascade.value=ot.state.sunShadowCascade,ee.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ee.spotLightMatrix.value=ot.state.spotLightMatrix,ee.spotLightMap.value=ot.state.spotLightMap,ee.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=cs(v.state.lightProbeGridArray),st.currentProgram=Re,st.uniformsList=null,Re}function td(P,j,lt,st,ot){let Ot=qt.get(P),jt=Ot.currentProgram.id+","+st+","+ot,Bt=Ot.programVariants.get(jt);return Bt===void 0?(Bt=Rs(P,j,lt),Ot.programVariants.set(jt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=ot),Bt}function Km(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=ia.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function jm(P,j){let lt=qt.get(P);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function qy(P,j,lt,st,ot){j.isScene!==!0&&(j=xt),Jt.resetTextureUnits();let Ot=j.fog,jt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?j.environment:null,Bt=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Te.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,oe=O.get(st.envMap||jt,Xt),pe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Re=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ee=!!lt.morphAttributes.position,we=!!lt.morphAttributes.normal,mn=!!lt.morphAttributes.color,en=ys;st.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(en=A.toneMapping);let Ye=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Zn=Ye!==void 0?Ye.length:0,Qt=qt.get(st),ri=v.state.lights;if(It===!0&&(Ht===!0||P!==k)){let nn=P===k&&st.id===V;gt.setState(st,P,nn)}let ke=!1,Lr=!1;st.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==ri.state.version||ot.isBatchedMesh&&Qt.batching===!1||!ot.isBatchedMesh&&Qt.batching===!0||ot.isBatchedMesh&&Qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Qt.instancing===!1||!ot.isInstancedMesh&&Qt.instancing===!0||ot.isSkinnedMesh&&Qt.skinning===!1||!ot.isSkinnedMesh&&Qt.skinning===!0||ot.isInstancedMesh&&Qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Qt.instancingMorph===!1&&ot.morphTexture!==null||Qt.envMap!==oe||st.fog===!0&&Qt.fog!==Ot||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==gt.numPlanes||Qt.numIntersection!==gt.numIntersection)||Qt.vertexAlphas!==pe||Qt.vertexTangents!==Re||Qt.morphTargets!==ee||Qt.morphNormals!==we||Qt.morphColors!==mn||Qt.morphTargetsCount!==Zn||Qt.numLightProbeGrids!==cs(v.state.lightProbeGridArray)?ke=!0:(Qt.outputColorSpace!==Bt||Qt.toneMapping!==en)&&(Lr=!0):(ke=!0,Qt.__version=st.version);let Jn=Qt.currentProgram;(ke===!0||Lr===!0)&&(Jn=Lr===!0?td(st,j,ot,Bt,en):Rs(st,j,ot),C&&st.isNodeMaterial&&C.onUpdateProgram(st,Jn,Qt));let Oc=!1,rr=!1,Dr=!1,Ue=Jn.getUniforms(),Un=Qt.uniforms;if(vt.useProgram(Jn.program)&&(Oc=!0,rr=!0,Dr=!0),st.id!==V&&(V=st.id,rr=!0),Oc||k!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(G,"projectionMatrix",P.projectionMatrix),Ue.setValue(G,"viewMatrix",P.matrixWorldInverse);let wn=Ue.map.cameraPosition;wn!==void 0&&wn.setValue(G,ct.setFromMatrixPosition(P.matrixWorld)),Gt.logarithmicDepthBuffer&&Ue.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ue.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,rr=!0,Dr=!0)}if(Qt.needsLights&&(ri.state.sunShadowMap.length>0&&Ue.setValue(G,"sunShadowMap",ri.state.sunShadowMap,Jt),ri.state.directionalShadowMap.length>0&&Ue.setValue(G,"directionalShadowMap",ri.state.directionalShadowMap,Jt),ri.state.spotShadowMap.length>0&&Ue.setValue(G,"spotShadowMap",ri.state.spotShadowMap,Jt),ri.state.pointShadowMap.length>0&&Ue.setValue(G,"pointShadowMap",ri.state.pointShadowMap,Jt)),ot.isSkinnedMesh){Ue.setOptional(G,ot,"bindMatrix"),Ue.setOptional(G,ot,"bindMatrixInverse");let nn=ot.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ue.setValue(G,"boneTexture",nn.boneTexture,Jt))}ot.isBatchedMesh&&(Ue.setOptional(G,ot,"batchingTexture"),Ue.setValue(G,"batchingTexture",ot._matricesTexture,Jt),Ue.setOptional(G,ot,"batchingIdTexture"),Ue.setValue(G,"batchingIdTexture",ot._indirectTexture,Jt),Ue.setOptional(G,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ue.setValue(G,"batchingColorTexture",ot._colorsTexture,Jt));let Yi=lt.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&E.update(ot,lt,Jn),(rr||Qt.receiveShadow!==ot.receiveShadow)&&(Qt.receiveShadow=ot.receiveShadow,Ue.setValue(G,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&j.environment!==null&&(Un.envMapIntensity.value=j.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=dw()),rr){if(Ue.setValue(G,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&Yy(Un,Dr),Ot&&st.fog===!0&&Pt.refreshFogUniforms(Un,Ot),Pt.refreshMaterialUniforms(Un,st,ut,Ct,v.state.transmissionRenderTarget[P.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let nn=_,wn=0;for(let hs of v.state.lightProbeGridArray)hs.texture!==null&&(nn.textures[wn]=hs.texture,nn.min[wn]=hs.boundingBox.min,nn.max[wn]=hs.boundingBox.max,nn.resolution[wn]=hs.resolution,nn.intensity[wn]=hs.intensity,wn++);for(let hs in nn)nn[hs].length=wn;Un.probesSH.value=nn.textures,Un.probesMin.value=nn.min,Un.probesMax.value=nn.max,Un.probesResolution.value=nn.resolution,Un.probesIntensity.value=nn.intensity}ia.upload(G,Km(Qt),Un,Jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(ia.upload(G,Km(Qt),Un,Jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ue.setValue(G,"center",ot.center),Ue.setValue(G,"modelViewMatrix",ot.modelViewMatrix),Ue.setValue(G,"normalMatrix",ot.normalMatrix),Ue.setValue(G,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let nn=st.uniformsGroups;for(let wn=0,hs=nn.length;wn<hs;wn++){let t0=nn[wn];rt.update(t0,Jn),rt.bind(t0,Jn)}}return Jn}function Yy(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Zy(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(P,j,lt){let st=qt.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),qt.get(P.texture).__webglTexture=j,qt.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let lt=qt.get(P);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,lt=0){N=P,J=j,z=lt;let st=null,ot=!1,Ot=!1;if(P){let Bt=qt.get(P);if(Bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(G.FRAMEBUFFER,Bt.__webglFramebuffer),B.copy(P.viewport),Y.copy(P.scissor),it=P.scissorTest,vt.viewport(B),vt.scissor(Y),vt.setScissorTest(it),V=-1;return}else if(Bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(Bt.__hasExternalTextures)Jt.rebindTextures(P,qt.get(P.texture).__webglTexture,qt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let pe=P.depthTexture;if(Bt.__boundDepthTexture!==pe){if(pe!==null&&qt.has(pe)&&(P.width!==pe.image.width||P.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}let Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let oe=qt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(oe[j])?st=oe[j][lt]:st=oe[j],ot=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?st=qt.get(P).__webglMultisampledFramebuffer:Array.isArray(oe)?st=oe[lt]:st=oe,B.copy(P.viewport),Y.copy(P.scissor),it=P.scissorTest}else B.copy(Wt).multiplyScalar(ut).round(),Y.copy(ie).multiplyScalar(ut).round(),it=ge;if(lt!==0&&(st=I),vt.bindFramebuffer(G.FRAMEBUFFER,st)&&vt.drawBuffers(P,st),vt.viewport(B),vt.scissor(Y),vt.setScissorTest(it),ot){let Bt=qt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,Bt.__webglTexture,lt)}else if(Ot){let Bt=j;for(let Xt=0;Xt<P.textures.length;Xt++){let oe=qt.get(P.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,oe.__webglTexture,lt,Bt)}}else if(P!==null&&lt!==0){let Bt=qt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bt.__webglTexture,lt)}V=-1};function Qm(P){let j=qt.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=Gt.textureFormatReadable(P.format),j.__typeReadable=Gt.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,lt,st,ot,Ot,jt,Bt=0){if(!(P&&P.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let oe=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let pe=P.textures[Bt],Re=pe.format,ee=pe.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let we=Qm(pe);if(we.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-st&&lt>=0&&lt<=P.height-ot&&G.readPixels(j,lt,st,ot,q.convert(Re),q.convert(ee),Ot)}finally{vt.bindFramebuffer(G.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(P,j,lt,st,ot,Ot,jt,Bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(j>=0&&j<=P.width-st&&lt>=0&&lt<=P.height-ot){let oe=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let pe=P.textures[Bt],Re=pe.format,ee=pe.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let we=Qm(pe);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,mn),G.bufferData(G.PIXEL_PACK_BUFFER,Ot.byteLength,G.STREAM_READ),G.readPixels(j,lt,st,ot,q.convert(Re),q.convert(ee),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(G.READ_FRAMEBUFFER,oe);let en=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await wg(G,en,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,mn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(mn),G.deleteSync(en),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,lt=0){let st=Math.pow(2,-lt),ot=Math.floor(P.image.width*st),Ot=Math.floor(P.image.height*st),jt=j!==null?j.x:0,Bt=j!==null?j.y:0;Jt.setTexture2D(P,0),vt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,lt,0,0,jt,Bt,ot,Ot),vt.unbindTexture()},this.copyTextureToTexture=function(P,j,lt=null,st=null,ot=0,Ot=0){let jt,Bt,Xt,oe,pe,Re,ee,we,mn,en=P.isCompressedTexture?P.mipmaps[Ot]:P.image;if(lt!==null)jt=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Xt=lt.isBox3?lt.max.z-lt.min.z:1,oe=lt.min.x,pe=lt.min.y,Re=lt.isBox3?lt.min.z:0;else{let Ue=Math.pow(2,-ot);jt=Math.floor(P.width*Ue),Bt=Math.floor(P.height*Ue),P.isDataArrayTexture?Xt=en.depth:P.isData3DTexture?Xt=Math.floor(en.depth*Ue):Xt=1,oe=0,pe=0,Re=0}st!==null?(ee=st.x,we=st.y,mn=st.z):(ee=0,we=0,mn=0);let Ye=q.convert(j.format),Zn=q.convert(j.type),Qt;j.isData3DTexture?(Jt.setTexture3D(j,0),Qt=G.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Jt.setTexture2DArray(j,0),Qt=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(j,0),Qt=G.TEXTURE_2D),vt.activeTexture(G.TEXTURE0),vt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),vt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),vt.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);let ri=vt.getParameter(G.UNPACK_ROW_LENGTH),ke=vt.getParameter(G.UNPACK_IMAGE_HEIGHT),Lr=vt.getParameter(G.UNPACK_SKIP_PIXELS),Jn=vt.getParameter(G.UNPACK_SKIP_ROWS),Oc=vt.getParameter(G.UNPACK_SKIP_IMAGES);vt.pixelStorei(G.UNPACK_ROW_LENGTH,en.width),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,en.height),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,oe),vt.pixelStorei(G.UNPACK_SKIP_ROWS,pe),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,Re);let rr=P.isDataArrayTexture||P.isData3DTexture,Dr=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Ue=qt.get(P),Un=qt.get(j),Yi=qt.get(Ue.__renderTarget),nn=qt.get(Un.__renderTarget);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Yi.__webglFramebuffer),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let wn=0;wn<Xt;wn++)rr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(P).__webglTexture,ot,Re+wn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,Ot,mn+wn)),G.blitFramebuffer(oe,pe,oe+jt,pe+Bt,ee,we,ee+jt,we+Bt,G.DEPTH_BUFFER_BIT,G.NEAREST);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ot!==0||P.isRenderTargetTexture||qt.has(P)){let Ue=qt.get(P),Un=qt.get(j);vt.bindFramebuffer(G.READ_FRAMEBUFFER,U),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let Yi=0;Yi<Xt;Yi++)rr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.__webglTexture,ot,Re+Yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ue.__webglTexture,ot),Dr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Un.__webglTexture,Ot,mn+Yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Un.__webglTexture,Ot),ot!==0?G.blitFramebuffer(oe,pe,oe+jt,pe+Bt,ee,we,ee+jt,we+Bt,G.COLOR_BUFFER_BIT,G.NEAREST):Dr?G.copyTexSubImage3D(Qt,Ot,ee,we,mn+Yi,oe,pe,jt,Bt):G.copyTexSubImage2D(Qt,Ot,ee,we,oe,pe,jt,Bt);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Dr?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Qt,Ot,ee,we,mn,jt,Bt,Xt,Ye,Zn,en.data):j.isCompressedArrayTexture?G.compressedTexSubImage3D(Qt,Ot,ee,we,mn,en.width,en.height,Xt,Ye,en.data):G.texSubImage3D(Qt,Ot,ee,we,mn,jt,Bt,Xt,Ye,Zn,en):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ot,ee,we,jt,Bt,Ye,Zn,en.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ot,ee,we,en.width,en.height,Ye,en.data):G.texSubImage2D(G.TEXTURE_2D,Ot,ee,we,jt,Bt,Ye,Zn,en);vt.pixelStorei(G.UNPACK_ROW_LENGTH,ri),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,Lr),vt.pixelStorei(G.UNPACK_SKIP_ROWS,Jn),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,Oc),Ot===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&G.generateMipmap(Qt),vt.unbindTexture()},this.initRenderTarget=function(P){qt.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){J=0,z=0,N=null,vt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Xi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var W=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ie=(n,t,e)=>n+(t-n)*e,Pe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),_t={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Sp=new Map;function Yu(n,t){let e=n+JSON.stringify(t||{});return Sp.has(e)||Sp.set(e,new Qn({color:n,flatShading:!0,...t})),Sp.get(e)}function ni(n,t,e,i,s=0,r=0,o=0,a){let l=new ne(new yn(n,t,e),Yu(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function dx(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var px=n=>{let t=new es(n);return t.colorSpace=Sn,new Ae({map:t})},mx="#10141c",gx="#ffffff";function aa(n,t,e,i=mx,s=gx){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),dx(r.getContext("2d"),0,0,r.height,n,i,s),new ne(new xi(t,e),px(r))}function xx(){let n=new Map,t=[];return{sign(e,i,s,r=mx,o=gx){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ne(new xi(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())dx(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=px(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function gn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Ep=null;function Vs(){if(Ep)return Ep;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ep=new es(n)}function Sr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_x(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][p]);let g=_x(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function _x(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let y=h.getComponent(p,g);a.setComponent(p+u,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var pw=new Float64Array(1),XR=new Int32Array(pw.buffer);var Je={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},vx={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},mw={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},wp=n=>n==="lesson"?mw:vx[n],ui=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],gw={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},xw={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function jr(n){let t=xw[n]||"rain",e=Je[n],i=gw[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function ql(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=ui[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=gn(Bn(n))(),o=Object.keys(Je).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=gn(Bn(n+"name")),[c,h]=Je[a].names,u=y=>y[Math.floor(l()*y.length)],p=`${u(c)} ${u(h)}`,f=Object.keys(vx),g=i?"classic":f[Math.floor(l()*f.length)];return{name:p,place:a,layout:g,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function he(n){return Sr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new Xe(h,3)),a}))}var re=(n,t,e,i=7)=>new Xn(n,t,e,i),He=(n,t,e=8)=>new mr(n,t,e),Ft=(n,t,e)=>new yn(n,t,e),Mi=(n,t=0)=>new Wi(n,t),Ws=(n,t)=>{let e=new $n(n,10,5);return e.scale(1,t/n*2,1),e},yx=(n,t,e,i)=>{let s=new mr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},_w=(n,t,e)=>{let i=new gi([new pt(-n/2,0),new pt(n/2,0),new pt(0,t)]),s=new Os(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},yw=()=>{let n=new gi([new pt(-2.1,0),new pt(.2,0),new pt(.2,5.6)]),t=new Os(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ss=new Ae({vertexColors:!0}),$i=n=>{let t=he(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Zu={woods:()=>[he([[re(.3,.45,2),7030572,0,1],[He(2.7,3.6),2256956,0,3.3],[He(2.1,3.2),2918471,0,4.9],[He(1.4,2.6),4629589,0,6.4]]),he([[re(.28,.4,2.6),7030572,0,1.3],[new Wi(2.1,0),6989882,0,3.9],[new Wi(1.5,0),9223234,1.1,4.8],[new Wi(1.3,0),5216828,-1.2,3.4]]),he([[new Fn(1.5),9147012,0,.6]])],desert:()=>[he([[re(.55,.65,5,8),4160850,0,2.5],[new $n(.55,8,4),4160850,0,5],[re(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[re(.36,.36,1.8),4951388,1.6,3.2],[new $n(.36,7,4),4951388,1.6,4.1],[re(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[re(.33,.33,1.3),4951388,-1.35,3.8]]),he([[re(1.9,2.4,3.2,7),11558975,0,1.6],[re(1.4,1.75,2.2,7),12875082,.2,4.2],[re(1.1,1.3,.7,7),9324084,.2,5.6]]),he([[new Fn(1.6),11888703,0,.5],[new Fn(.8),13206614,1.7,.2]])],highlands:()=>[he([[re(.25,.35,1.4),5917252,0,.7],[He(2.2,4.2,7),3036240,0,3],[He(1.6,3.2,7),3893344,0,4.9],[He(.95,2,7),15922943,0,6.2]]),he([[He(2.6,4.6,5),7831708,0,2.3],[He(1.15,2,5),16054271,0,3.75]]),he([[new Fn(1.7),9410476,0,.6],[new Fn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([re(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([yx(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[he([...n,...t,[Mi(.26),7031340,e(6)-.3,7.45,.2],[Mi(.26),7031340,e(6)+.15,7.4,-.25]]),he([[Mi(1.3,1),5085768,0,.7],[Mi(1,1),7189070,1.1,.5],[Mi(.3),16740241,.3,1.9,.5],[Mi(.26),16765788,1.3,1.4,.3],[Mi(.26),16740241,-.6,1.5,-.6]]),he([[new Fn(1.4),13218956,0,.4],[new Fn(.8),14469538,1.4,.1]])]},city:()=>[he([[Ft(1.8,.8,1.8),5857656,0,.4],[re(.16,.2,2.4,6),5522236,0,1.9],[Mi(1.35,1),4164188,0,3.8],[Mi(.9,1),5217644,.8,4.5]]),he([[re(.12,.16,6,6),3817560,0,3],[Ft(.5,3.2,1.5),1448492,0,5.2]]),he([[Ft(3.2,1.1,1.3),5660280,0,.5],[Ft(3.4,.2,1.5),8094882,0,1.1]]),$i([[Ft(.6,2.7,.12),16727972,0,5.2,.55],[Ft(.6,2.7,.12),3135743,0,5.2,-.55],[Ft(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[he([[re(.26,.42,2.8,6),5980216,0,1.4],[Mi(1.9,1),15967936,0,3.9],[Mi(1.4,1),16368597,1.4,4.3,.4],[Mi(1.35,1),15239854,-1.4,3.6,-.3],[Mi(1.1,1),16504803,.1,5.2,-.5]]),he([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[re(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[He(.55,1.5,4),9420894,t*1.2,i,e],[He(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),he([[Ft(1,.3,1),10133664,0,.15],[re(.2,.26,1.1,6),9080976,0,.8],[Ft(.8,.16,.8),10133664,0,1.4],[Ft(.14,.5,.14),9080976,.27,1.7,.27],[Ft(.14,.5,.14),9080976,-.27,1.7,.27],[Ft(.14,.5,.14),9080976,.27,1.7,-.27],[Ft(.14,.5,.14),9080976,-.27,1.7,-.27],[He(.85,.5,4),8225924,0,2.2]]),null,$i([[Ft(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[he([[re(.16,.4,4.6,6),2826790,0,2.3],[re(.07,.14,2,5),3484206,.75,3.5,0,-.9],[re(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[re(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),he([[re(.85,.95,4.6,6),4866896,0,2.3],[re(.75,.85,3.3,6),3946050,1.35,1.6,.4],[re(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[re(.65,.75,1.6,6),4537930,.4,.8,1.4]]),he([[new Fn(1.5),3813432,0,.5],[new Fn(.75),4865092,1.6,.2]]),null,$i([[Ws(2.5,.14),16734740,.3,.02],[Ws(1.5,.2),16752688,.5,.03]])],moon:()=>[he([[new Fn(1.7),9277854,0,.7],[new Fn(1.05),10725299,1.9,.35,.5],[new Fn(.7),7633030,-1.5,.25,.9]]),he([[He(.7,3.4,5),5925532,0,1.6],[He(.5,2.3,5),7044272,.8,1,.3,-.35],[He(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Fn(.9),7633030,0,.1,.6]]),he([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[He(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Ws(2.6,.1),5001310,0,.12]]),$i([[He(.3,1.45,5),8381439,0,2.62],[He(.2,.9,5),12033023,1.16,1.95,.3,-.35],[He(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[he([[re(.34,.75,6.4,7),6967094,0,3.2],[He(1,1.3,5),5915184,.4,.5,.3],[Ws(3.4,1),2323514,0,6.6],[Ws(2.6,.9),3117128,.7,7.6,.4],[Ws(1.7,.8),5615694,-.4,8.5,-.3],[re(.05,.05,3,4),5216828,2.2,5,.6],[re(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[re(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),he([[re(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[yx(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[He(.24,.9,5),16734794,0,2.7]]),he([[Ft(1.5,1.1,1.5),10132614,0,.5],[re(.55,.62,2.6,8),11184527,.1,2.2],[Ft(1.4,.4,1.4),9145976,.1,3.6],[Ft(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Ws(.95,.2),6266954,.1,3.82],[Ws(.8,.16),6266954,1.8,.72,.5]])]},Ju={woods:()=>({solid:he([[re(2.1,3.3,13,8),15327954,0,6.5],[re(2.5,2.5,.5,8),8016440,0,12.8],[He(2.6,3,8),10829871,0,14.6],[Ft(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ft(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ft(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:he([[re(3.4,5,10,8),11031866,0,5],[re(2.2,3,6,8),12875082,0,13],[new Fn(4.2),11558975,.4,19],[re(4.6,6,8,9),12083778,11,4,-3],[re(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:he([[Ft(9,4,7),8015412,0,2],[Ft(9.2,.5,7.2),6109734,0,4.1],[_w(10.4,3.6,8.6),15922943,0,4.3],[Ft(1.1,3.4,1.1),7171964,2.8,7,-1],[Ft(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:$i([[Ft(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ft(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:he([[re(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[re(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[re(2.3,2.3,.4,12),3095116,0,18.4],[He(1.7,1.7,12),13184820,0,21.4]]),glow:$i([[re(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:he([[new Tn(13,.35,6,40),8423592,0,17],[Ft(1,19,1),5857656,-4,8.6,1.6,-.42],[Ft(1,19,1),5857656,4,8.6,1.6,.42],[Ft(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ft(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:$i([[new Tn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ft(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:he([[Ft(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ft(t,2.4,t),n%2?15852752:15325376,0,e],[He(t*1.06,1.3,4),4020840,0,e+1.75],[Ft(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[re(.1,.16,3,5),14066748,0,18]]),glow:$i([0,1,2,3].map(n=>[Ft(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:he([[He(4.6,22,6),3090224,0,10.5],[He(3.4,14,6),3879484,5.6,6.6,1.5],[He(2.8,10,6),2761258,-4.6,4.6,2]]),glow:$i([[Ws(7.4,.3),16734740,.6,.1,.6],[Ft(.34,7,.3),16742946,.7,5,3.05,.12],[Ft(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:he([[new $n(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[re(6.3,6.6,1.2,14),9146790,0,.4],[new $n(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[re(3.8,4,1,12),9146790,9.4,.3,1.5],[re(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new $n(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[re(3,3.2,.9,12),9146790,-8.6,.3,2],[re(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[re(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ft(2.6,.16,.16),10133942,-3,11.5,-6.5],[re(.25,.35,5,6),10133942,12.6,2.5,-5],[re(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:$i([...[-2,-1,0,1,2].map(n=>[Ft(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ft(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ft(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Mi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:he([...[0,1,2,3,4].map(n=>[Ft(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ft(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ft(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ft(4.6,3.4,4.2),10132614,0,16.6],[Ft(5.4,.7,5),11907993,0,18.6],[Ft(1.6,2.4,.3),3095092,0,16.2,2.1],[re(.5,.7,1.6,7),9145976,-4.6,.9,12],[re(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:$i([[He(.5,1.3,6),16752688,-4.6,2.3,12],[He(.5,1.3,6),16752688,4.6,2.3,12],[Ft(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Mx=()=>he([[Ft(1.6,.7,4.6),16250094,0,.3],[Ft(1.7,.2,4.7),3108804,0,.62],[re(.07,.09,6.4,5),9071176,0,3.8,.3],[yw(),16777215,0,1]]);function bx(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=gn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new es(n);r.wrapS=r.wrapT=hr,r.colorSpace=Sn;let o=Object.assign(new Qn({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new yn(l,c+24,h),p=u.attributes.uv,f=u.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,f.getY(y)?.01:p.getX(y)*l/16,f.getY(y)?.01:p.getY(y)*(c+24)/32);u.translate(0,c/2-12,0);let g=y=>$i([[Ft(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ft(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ft(.3,.35,h+.5),y,l/2+.1,c-.6],[Ft(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ft(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var fe=8,ln=2,la=$,Tp=200,zn=(n,t)=>n.bank*Rt(t,-fe-1,fe+1),Sx=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function vw(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=gn(7),s=o=>(o+fe)/(fe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new es(t);return r.wrapS=r.wrapT=hr,r.colorSpace=Sn,r}var Xs=vw(),Qr=new _i({color:14673132,metalness:.8,roughness:.38,side:Ne}),qn=new Qn({vertexColors:!0,flatShading:!0}),Ap=new Ae({color:new Et(16767392).multiplyScalar(2.4)});function Rp(n,t){let e=new Ce,i=y=>Object.assign(y,{userData:{own:!0}}),s=new $n(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(y=>new Et(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let m=h.getY(y);m<110?o.lerpColors(c,l,Rt(m/110,0,1)):o.lerpColors(l,a,Rt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Yt(r,3)),e.add(new ne(s,i(new Ae({vertexColors:!0,side:An,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new la(190,115,600),p=new Vi(i(new Ci({map:Vs(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:ti,depthWrite:!1})));p.position.copy(u),p.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(p);let f=new ne(new pr(30,32),i(new Ae({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));f.position.copy(u),f.lookAt(0,0,0),n.storm||e.add(f);for(let y=0;y<(n.clear?0:12);y++){let m=y/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,w=new Vi(i(new Ci({map:Vs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(m)*x,M,Math.cos(m)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let y=[];for(let M=0;M<260;M++){let w=t()*Math.PI*2,_=.25+t()*1.2,T=740;y.push(Math.sin(w)*Math.cos(_)*T,Math.sin(_)*T,Math.cos(w)*Math.cos(_)*T)}let m=new ye;m.setAttribute("position",new Yt(y,3));let x=new dr(m,i(new Us({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let m=y.getContext("2d"),x=gn(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let T=0;T<9;T++){m.fillStyle=T%3?"#4fa564":"#c2a765",m.beginPath();let v=x()*256,d=x()*256;for(let b=0;b<9;b++){let L=b/9*6.283,A=14+x()*32;m.lineTo(v+Math.cos(L)*A*1.3,d+Math.sin(L)*A)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let T=0;T<16;T++){m.lineWidth=3+x()*8;let v=x()*256,d=x()*256;m.beginPath(),m.moveTo(v,d),m.quadraticCurveTo(v+24,d-10,v+30+x()*44,d+4),m.stroke()}let M=m.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=M,m.fillRect(0,0,256,256);let w=new es(y);w.colorSpace=Sn;let _=new Vi(Object.assign(new Ci({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));_.position.set(-190,205,610),_.scale.setScalar(150),e.add(_)}if(n.peak){let{x:y,r:m,h:x,color:M,top:w,glow:_}=n.peak,T=.72,v=A=>new Et(A).lerp(c,_?.14:.32),d=(A,D,C,I,U,H=1)=>{let J=new ne(new Xn(D,A,I-C,18,1,!0),i(new Ae({color:_&&H>1?new Et(U).multiplyScalar(H):v(U),fog:!1})));J.position.set(y,(C+I)/2-45,590),e.add(J)},b=_?26:8,L=A=>m+(b-m)*(1-(1-A)**1.7);for(let A=0;A<6;A++)d(L(A/6),L((A+1)/6),x*A/6,x*(A+1)/6,!_&&(A+1)/6>T?w:M);if(_){d(b-1,b-5,x-1,x+3,w,2.4);let A=new Vi(i(new Ci({map:Vs(),color:w,fog:!1,transparent:!0,opacity:.55,blending:ti,depthWrite:!1})));A.position.set(y,x-30,560),A.scale.set(230,170,1),e.add(A)}}function g(y,m,x,M){let w=[],_=[],T=[],v=[],b=(I,U,H,J)=>{w.push(Math.sin(I)*H,U,Math.cos(I)*H),_.push(J.r,J.g,J.b)};for(let I=0;I<84;I++){let U=I/84*Math.PI*2,H=U+Math.PI*2/84*(.7+t()*.3),J=m*(.3+t()**2*.7)-25;b(U,-70,y,M),b(H,-70,y,M),b(H,J,y,x),b(U,-70,y,M),b(H,J,y,x),b(U,J,y,x);for(let z=0;z<9;z++){let N=U+(H-U)*(.12+t()*.76),V=-20+t()*(J+14);if(V>J-5)continue;T.push(Math.sin(N)*(y-3),V,Math.cos(N)*(y-3));let k=new Et(t()<.7?16765066:t()<.5?8378623:16748496);v.push(k.r,k.g,k.b)}}let L=new ye;L.setAttribute("position",new Yt(w,3)),L.setAttribute("color",new Yt(_,3));let A=new ne(L,i(new Ae({vertexColors:!0,fog:!1,side:Ne})));A.frustumCulled=!1,e.add(A);let D=new ye;D.setAttribute("position",new Yt(T,3)),D.setAttribute("color",new Yt(v,3));let C=new dr(D,i(new Us({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));C.frustumCulled=!1,e.add(C)}return n.hills.forEach((y,m)=>{let x=660-m*55,M=96,w=[],_=[],T=new Et(y).lerp(c,[.5,.28,.08][m]),v=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][m]):null,d=(n.tall||[150,100,55])[m],b=[];if(n.skyline)return g(x,d,T,T.clone().lerp(c,.3));for(let D=0;D<M;D++)b.push((D%2?.35+t()*.3:.65+t()*.35)*d*(.75+.25*Math.sin(D*.37+m*2)));for(let D=0;D<M;D++){let C=D/M*Math.PI*2,I=(D+1)/M*Math.PI*2,U=b[D],H=b[(D+1)%M],J=(B,Y)=>[Math.sin(B)*x,Y,Math.cos(B)*x],z=(B,Y)=>B.forEach((it,Z)=>{w.push(...it),_.push(Y[Z].r,Y[Z].g,Y[Z].b)}),N=T.clone().lerp(c,.35);z([J(C,-70),J(I,-70),J(I,H-25)],[N,N,T]),z([J(C,-70),J(I,H-25),J(C,U-25)],[N,T,T]);let V=b[(D+M-1)%M],k=I-C;if(v&&U>d*.62&&U>=V&&U>=H){let B=(Y,it)=>[Math.sin(Y)*(x-2),it,Math.cos(Y)*(x-2)];z([B(C,U-25),B(C-k*.55,U+(V-U)*.55-25),B(C+k*.55,U+(H-U)*.55-25)],[v,v,v])}}let L=new ye;L.setAttribute("position",new Yt(w,3)),L.setAttribute("color",new Yt(_,3));let A=new ne(L,i(new Ae({vertexColors:!0,fog:!1,side:Ne})));A.frustumCulled=!1,e.add(A)}),e}function Mw(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([Ap,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.deleteAttribute("uv"),u.applyMatrix4(h.matrixWorld);let p=h.material.color,f=u.attributes.position.count,g=new Float32Array(f*3);for(let m=0;m<f;m++)g.set([p.r,p.g,p.b],m*3);u.setAttribute("color",new Xe(g,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(u),h.geometry.dispose(),h.removeFromParent()}for(let[h,u]of a){let p=new ne(Sr(u),qn);p.castShadow=!0,h.add(p),u.forEach(f=>f.dispose())}let c=new Map;for(let h of r){let u=t(l.setFromMatrixPosition(h.matrixWorld).z),p=u.id+"|"+h.material.id;c.has(p)||c.set(p,{into:u,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:u,list:p}of c.values())h.add(new ne(Sr(p),u)),p.forEach(f=>f.dispose())}function Cp(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Xs&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function Ex(n,t){let e=[new la(0,0,-60),new la(0,0,0),new la(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var wx=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},Tx=391;function Ax(n){let{base:t,layout:e,mirror:i}=ql(n),s=gn(Bn(t));for(let r=0;r<Tx;r++)s();return wx(Ex(s,wp(e)),i)}function Rx(n,t,e){Cp(n,e);let i=new Ce,s=new Ce;i.add(s),n.add(i);let r=new Map,o=(E,F=i)=>{let X=(F===s?"x":"w")+Math.floor(E/Tp);if(!r.has(X)){let q=new Ce;q.userData.z=(Math.floor(E/Tp)+.5)*Tp,F.add(q),r.set(X,q)}return r.get(X)},{name:a,place:l,layout:c,old:h,mirror:u,storm:p,base:f}=ql(t),g=p?jr(l):Je[l],y=wp(c),m=gn(Bn(f)),x=gn(Bn(f+"scenery")),M=gn(Bn(f+"features"));for(let E=0;E<Tx;E++)m();let w=Rp(g,x);n.add(w),n.fog=new zr(g.fog,g.haze||.0023);let _=wx(Ex(m,y),u),T=new Yo(_,!1,"centripetal"),v=Math.floor(T.getLength()/ln),d=[];for(let E=0;E<=v;E++){let F=E/v,X=T.getPointAt(F),q=T.getTangentAt(F).setY(0).normalize();d.push({pos:X,t:q,r:new la(q.z,0,-q.x),patch:!1,lift:0,curve:0,bank:0})}for(let E=3;E<v-3;E++)d[E].curve=Pe(Math.atan2(d[E-3].t.x,d[E-3].t.z),Math.atan2(d[E+3].t.x,d[E+3].t.z))/(6*ln);let b=24,L=v-40,A=L-b,D=E=>Math.floor(b+A*E);for(let E=0;E<6&&!y.plain;E++){let F=D(.08+E*.15+m()*.05);for(let X=F;X<F+30;X++)d[X]&&(d[X].patch=!0)}for(let E=0;E<y.ramps;E++){let F=D(.14+E*.9/y.ramps+m()*.03);for(let X=0;X<8;X++)d[F+X].lift=2.6*(X+1)/8}d.forEach(E=>E.y=E.pos.y+E.lift);let C=[1,2,3,4].map(E=>D(E/5)+10),I=[];for(let E=0;E<60&&!h&&I.length<y.tunnels;E++){let F=D(.07+M()*.8),X=F+34+Math.floor(M()*26);if(!(X>L-40||C.some(q=>q>F-10&&q<X+10)||I.some(q=>F<q.b+70&&X>q.a-70))&&!d.slice(F-14,X+20).some(q=>q.lift||Math.abs(q.curve)>.02)){I.push({a:F,b:X});for(let q=F;q<=X;q++)d[q].tunnel=!0}}let U=(E,F=0)=>I.some(X=>E>X.a-F&&E<X.b+F),H=[];if(g.river)for(let E=0;E<4;E++){let F=D(.03+E*.24+M()*.05);H.push({from:F,to:Math.min(v-4,F+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let J=(E,F,X)=>X>12&&X<24&&H.some(q=>q.side===F&&E>q.from-3&&E<q.to+3),z=(E,F)=>E.map((X,q)=>{let tt=0,rt=0;for(let St=Math.max(0,q-F);St<=Math.min(v,q+F);St++)tt+=E[St],rt++;return tt/rt}),N=z(d.map(E=>E.curve),8).map((E,F)=>d.slice(Math.max(0,F-6),F+12).some(X=>X.lift)||F<b+10?0:Rt(-E*6.5,-.12,.12));z(N,5).forEach((E,F)=>d[F].bank=E);let V=(E,F,X,q,tt,rt,St,ft=!0,zt=0,kt=v)=>{let Nt=[],de=[],Qe=[],Mn=new Et,sr=St===Xs;for(let me=zt;me<kt;me++){let tn=d[me],ze=d[me+1],dn=(Nn,cs,Rs)=>[Nn.pos.x+Nn.r.x*cs,(rt&&!(ze.lift<tn.lift)?Nn.y:Nn.pos.y)+zn(Nn,cs)+Rs,Nn.pos.z+Nn.r.z*cs],pn=[dn(tn,E,X),dn(tn,F,q),dn(ze,F,q),dn(tn,E,X),dn(ze,F,q),dn(ze,E,X)];Mn.set(tt(me));for(let Nn of pn)Nt.push(...Nn),de.push(Mn.r,Mn.g,Mn.b);let En=me*ln/(fe*2),Ei=(me+1)*ln/(fe*2);Qe.push(0,En,1,En,1,Ei,0,En,1,Ei,0,Ei)}let Bi=new ye;Bi.setAttribute("position",new Yt(Nt,3)),Bi.setAttribute("color",new Yt(de,3)),Bi.setAttribute("uv",new Yt(Qe,2)),Bi.computeVertexNormals();let _e=new ne(Bi,St?.isMaterial?St:Object.assign(new Qn({vertexColors:!0,side:Ne,map:sr?Xs:null}),{userData:{own:!sr}}));sr&&(_e.material.userData.own=!0),_e.receiveShadow=ft,_e.frustumCulled=!1,i.add(_e)},k=g.storm==="rain"?Object.assign(new _i({vertexColors:!0,side:Ne,map:Xs,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,B=E=>k?new Et(E).multiplyScalar(.62):E;V(fe,-fe,0,0,E=>B(d[E].lift?4033535:d[E].patch?g.patch:g.road),!0,k||Xs),V(.16,-.16,.03,.03,E=>E%6<3&&!d[E].patch&&!d[E].lift?16774872:d[E].patch?g.patch:g.road,!0);for(let E of[-1,1]){let F=(q,tt,rt,St,ft,zt=!0)=>E>0?V(tt,q,St,rt,ft,zt):V(-q,-tt,rt,St,ft,zt);F(fe-.5,fe-.2,.035,.035,q=>d[q].patch?g.patch:15922423);let X=q=>q%2?16250094:14689836;F(fe-.05,fe+.2,.02,.18,X),F(fe+.2,fe+.62,.18,.18,X),F(fe+.62,fe+.82,.18,0,X),F(fe+.82,fe+1.3,-.02,-.02,()=>3948359),F(fe+1.3,26,-.05,-3,()=>g.ground,!1),F(26,80,-3,-28,()=>g.ground,!1),F(80,130,-28,-52,()=>g.ground,!1);for(let[q,tt]of[[.42,.62],[.74,.94]])V(E*(fe+.98),E*(fe+.98),q,tt,()=>16777215,!0,Qr,!1)}let Y=g.sea&&Object.assign(new Wr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),it=new ne(new xi(6e3,6e3),Y||Yu(g.ground));it.rotation.x=-Math.PI/2,it.position.set(0,g.sea?g.sea.y:-58,1200),it.userData.keep=!0,i.add(it);let Z=E=>Object.assign(new Ae({color:new Et(g.river.color).multiplyScalar(g.river.glow*E),side:Ne}),{userData:{own:!0}});for(let{from:E,to:F,side:X}of H){let q=tt=>-.05-(tt-fe-1.3)/16.7*2.95;V(X*14.5,X*21.5,q(14.5)+.06,q(21.5)+.06,()=>16777215,!1,Z(.55),!1,E,F),V(X*16,X*20,q(16)+.1,q(20)+.1,()=>16777215,!1,Z(1),!1,E,F)}for(let{a:E,b:F}of I){for(let _e of[-1,1])V(_e*(fe+.8),_e*10.6,.01,.01,()=>4870504,!1,null,!0,E,F);let X=12,q=[],tt=[],rt=new Et,St=(_e,me,tn,ze,dn,pn=0)=>{let En=d[_e],Ei=me/X*Math.PI,Nn=Math.cos(Ei)*(tn+pn),cs=En.pos.y+dn+Math.sin(Ei)*(ze+pn);return[En.pos.x+En.r.x*Nn,cs,En.pos.z+En.r.z*Nn]},ft=(_e,me,tn,ze,dn)=>{q.push(..._e,...me,...tn,..._e,...tn,...ze),rt.set(dn);for(let pn=0;pn<6;pn++)tt.push(rt.r,rt.g,rt.b)},zt=Array.from({length:F-E+3},()=>Array.from({length:X+1},()=>M()*2.6)),kt=new Et(g.ground).multiplyScalar(g.dim?1.25:.82),Nt=kt.clone().multiplyScalar(.86);for(let _e=E;_e<F;_e+=2)for(let me=0;me<X;me++){let tn=Math.min(F,_e+2),ze=_e-E,dn=tn-E;ft(St(_e,me,10.4,9.5,-1.2),St(_e,me+1,10.4,9.5,-1.2),St(tn,me+1,10.4,9.5,-1.2),St(tn,me,10.4,9.5,-1.2),ze/2%6<1?9147832:5857919),ft(St(_e,me,16,14.5,-4,zt[ze][me]),St(_e,me+1,16,14.5,-4,zt[ze][me+1]),St(tn,me+1,16,14.5,-4,zt[dn][me+1]),St(tn,me,16,14.5,-4,zt[dn][me]),(ze/2+me)%2?kt:Nt)}for(let _e of[E,F])for(let me=0;me<X;me++)ft(St(_e,me,10.4,9.5,-1.2),St(_e,me+1,10.4,9.5,-1.2),St(_e,me+1,16,14.5,-4,zt[_e-E][me+1]),St(_e,me,16,14.5,-4,zt[_e-E][me]),4870248);let de=new ye;de.setAttribute("position",new Yt(q,3)),de.setAttribute("color",new Yt(tt,3)),de.computeVertexNormals();let Qe=new ne(de,Object.assign(new Qn({vertexColors:!0,side:Ne}),{userData:{own:!0}}));Qe.castShadow=!0,i.add(Qe);let Mn=[],sr=(_e,me,tn,ze,dn)=>{let pn=(Rs,td)=>St(Rs,td,dn,dn-.9,-1.2),En=pn(_e,me),Ei=pn(_e,ze),Nn=pn(tn,ze),cs=pn(tn,me);Mn.push(...En,...Ei,...Nn,...En,...Nn,...cs)};for(let _e=E;_e<F;_e+=2)for(let[me,tn]of[[2.6,2.7],[X-2.7,X-2.6]])sr(_e,me,Math.min(F,_e+2),tn,10.25);for(let _e of[E,F]){let me=d[_e],tn=_e===E?-.08:.08;for(let ze=0;ze<X;ze++){let dn=En=>(En[0]+=me.t.x*tn,En[2]+=me.t.z*tn,En),pn=[St(_e,ze,10.4,9.5,-1.2),St(_e,ze+1,10.4,9.5,-1.2),St(_e,ze+1,10.8,9.9,-1.2),St(_e,ze,10.8,9.9,-1.2)].map(dn);Mn.push(...pn[0],...pn[1],...pn[2],...pn[0],...pn[2],...pn[3])}}let Bi=new ye;Bi.setAttribute("position",new Yt(Mn,3)),i.add(new ne(Bi,Object.assign(new Ae({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ne}),{userData:{own:!0}})))}let mt=new rn,at=(E,F,X,{parent:q=i,shadow:tt=!1}={})=>{let rt=new Map;for(let St of X){let ft=o(St.v.z,q);rt.has(ft)||rt.set(ft,[]),rt.get(ft).push(St)}for(let[St,ft]of rt){let zt=new ts(E,F,ft.length);ft.forEach((kt,Nt)=>{mt.position.copy(kt.v),mt.rotation.set(0,kt.rot||0,0),mt.scale.setScalar(kt.sc||1),mt.updateMatrix(),zt.setMatrixAt(Nt,mt.matrix)}),zt.castShadow=tt,zt.computeBoundingSphere(),St.add(zt)}},Ct=(E,F,X)=>E.pos.y+zn(E,X*Math.min(F,fe+1))-(F<26?.05+(F-fe-1.3)/16.7*2.95:F<80?3+(F-26)/54*25:28+(F-80)/50*24),ut=(E,F=fe+5)=>d.every((X,q)=>q%4||(X.pos.x-E.x)**2+(X.pos.z-E.z)**2>(X.tunnel?Math.max(F,21):F)**2),At=E=>!g.sea||E.y>g.sea.y+1.5,te=[];for(let E=0;E<v;E+=3)for(let F of[-1,1]){if(m()<.25)continue;let X=13+m()*40,q=d[E],tt=q.pos.clone().addScaledVector(q.r,F*X);if(!ut(tt))continue;tt.y=Ct(q,X,F);let rt={v:tt,sc:.7+m()*.8,rot:m()*7};At(tt)&&!J(E,F,X)&&te.push(rt)}let[Wt,ie,ge,ht,wt]=Zu[l](),It=te.filter((E,F)=>F%5);at(Wt,qn,It.filter((E,F)=>F%3),{shadow:!0}),at(ie,qn,It.filter((E,F)=>!(F%3)),{shadow:!0}),at(ge,qn,te.filter((E,F)=>!(F%5))),ht&&at(ht,Ss,It.filter((E,F)=>!(F%3))),wt&&at(wt,Ss,te.filter((E,F)=>!(F%5)));let Ht=[];for(let E=0;E<v;E+=2)for(let F of[-1,1]){let X=34+x()*60,q=d[E],tt=q.pos.clone().addScaledVector(q.r,F*X).addScaledVector(q.t,x()*4);if(!ut(tt))continue;tt.y=Ct(q,X,F);let rt={v:tt,sc:.9+x()*1.1,rot:x()*7};At(tt)&&!g.towers&&Ht.push(rt)}if(at(Wt,qn,Ht.filter((E,F)=>F%3),{parent:s}),at(ie,qn,Ht.filter((E,F)=>!(F%3)),{parent:s}),ht&&at(ht,Ss,Ht.filter((E,F)=>!(F%3)),{parent:s}),g.towers){let E=[[],[],[]],F=q=>Math.min(...d.map((tt,rt)=>rt%3?1/0:Math.hypot(tt.pos.x-q.x,tt.pos.z-q.z))),X=[];for(let q=4;q<v;q+=9)for(let tt of[-1,1])for(let rt of[25,48,72]){let St=d[q],ft=rt+M()*9,zt=St.pos.clone().addScaledVector(St.r,tt*ft);if(M()<.12||F(zt)<21||X.some(Nt=>(Nt.x-zt.x)**2+(Nt.z-zt.z)**2<400))continue;zt.y=Ct(St,ft,tt),X.push(zt);let kt=rt===25?M()<.75?0:1:Math.floor(M()*3);E[kt].push({v:zt,rot:Math.atan2(St.t.x,St.t.z),tone:Math.floor(M()*3),far:rt>60})}bx().forEach(({geo:q,material:tt,frames:rt},St)=>{at(q,tt,E[St].filter(ft=>!ft.far)),at(q,tt,E[St].filter(ft=>ft.far),{parent:s}),rt.forEach((ft,zt)=>at(ft,Ss,E[St].filter(kt=>kt.tone===zt)))})}let K=Ju[l](),ct=[];for(let E=0;E<24&&ct.length<3;E++){let F=D(.06+E%3*.3+M()*.24),X=M()<.5?1:-1,q=d[F],tt=K.off+M()*6,rt=q.pos.clone().addScaledVector(q.r,X*tt);rt.y=Ct(q,tt,X)-.6,!(!ut(rt,K.off-12)||!At(rt)||ct.some(St=>St.v.distanceTo(rt)<250))&&ct.push({v:rt,rot:Math.atan2(-q.r.x*X,-q.r.z*X),sc:K.grow||1})}if(at(K.solid,qn,ct,{shadow:!0}),K.glow&&at(K.glow,Ss,ct),g.sea){let E=[];for(let F=10;F<v;F+=26)for(let X of[-1,1]){let q=d[F],tt=q.pos.clone().addScaledVector(q.r,X*(105+M()*90));tt.y=g.sea.y;let rt={v:tt,rot:M()*7,sc:1.2+M()*1.4};ut(tt,95)&&E.push(rt)}at(Mx(),qn,E)}let nt=[];for(let E=0;E<v;E+=2)for(let F of[-1,1]){let X=fe+2.4+x()*5,q=d[E],tt=q.pos.clone().addScaledVector(q.r,F*X).addScaledVector(q.t,x()*4);tt.y=Ct(q,X,F);let rt={v:tt,sc:.22+x()*.3,rot:x()*7};!U(E,3)&&!J(E,F,X)&&nt.push(rt)}at(he([[He(.9,1.6,5),g.tuft[0],0,.7],[He(.7,1.1,5),g.tuft[1],.7,.5]]),qn,nt,{parent:s});let xt=[],Tt=[],Mt=[];for(let E=8;E<v-4;E+=15){if(U(E,2))continue;let F=d[E],X=E/15%2<1?1:-1,q=Math.atan2(F.t.x,F.t.z)+(X>0?0:Math.PI),tt=F.pos.clone().addScaledVector(F.r,X*(fe+2.1));tt.y=F.y-F.lift+zn(F,X*(fe+1))-.1,xt.push([E,X,3]),Tt.push({v:tt,rot:q}),Mt.push({v:tt.clone().addScaledVector(F.r,-X*1.7).add(new la(0,6.35,0)),rot:q})}at(he([[re(.1,.16,6.5,6),4870236,0,3.25],[Ft(1.9,.1,.1),4870236,-.9,6.5],[Ft(.66,.12,.36),2895928,-1.7,6.46]]),qn,Tt),at(Ft(.5,.07,.26),Ap,Mt);let G=[];for(let E=0;E<=v;E+=2)for(let F of[-1,1]){let X=d[E],q=X.pos.clone().addScaledVector(X.r,F*(fe+1.04));q.y=(E&&d[E-1].lift>X.lift?X.pos.y:X.y)+zn(X,F*(fe+1))+.42,G.push({v:q,rot:Math.atan2(X.t.x,X.t.z)})}at(Ft(.12,1.06,.16),Yu(5660009),G);let Kt=xx(),Ut=(E,F,X,q=7.6)=>{let tt=d[E],rt=new Ce,St=fe+1.7;xt.push([E,1,3],[E,-1,3]);for(let zt of[-St,St])ni(.55,q+3,.55,5857648,zt,(q-3)/2,0,rt),ni(1.2,.5,1.2,2764600,zt,.1,0,rt);for(let zt of[q-.2,q+2.1])ni(St*2+.55,.22,.3,5857648,0,zt,.12,rt);for(let zt=-St+1.2;zt<St-1;zt+=2.4){let kt=ni(.12,2.6,.12,7634317,zt,q+.95,.2,rt);kt.rotation.z=Math.round(zt/2.4)%2?.75:-.75}let ft=Kt.sign(F,fe*2-1,2.1,"#11141d","#ffffff");ft.position.set(0,q+.95,-.14),ft.rotation.y=Math.PI,rt.add(ft),ni(fe*2-.7,.22,.12,X,0,q+2,-.14,rt),ni(fe*2-.7,.22,.12,X,0,q-.1,-.14,rt);for(let zt of[-6,-2,2,6]){let kt=new ne(new yn(.5,.14,.2),Ap);kt.position.set(zt,q-.38,-.1),rt.add(kt)}rt.position.set(tt.pos.x,tt.y,tt.pos.z),rt.lookAt(rt.position.clone().add(tt.t)),i.add(rt)};for(let E=150,F=0;E<v-60;E+=190,F++){if(d[E].lift||U(E,8)||C.some(tt=>Math.abs(tt-E)<30))continue;let[X,q]=Sx[F%Sx.length];Ut(E,X,q)}let Gt=[],vt=[b+6,b+20,L-20,L-6];for(let E of vt)for(let F of[-1,1]){let X=d[E],q=new Ce;xt.push([E,F,8]);for(let rt=0;rt<5;rt++)ni(1.7,1+rt*.8,14,rt%2?10134453:8555680,F*rt*1.7,(1+rt*.8)/2,0,q);for(let rt of[-7,0,7])ni(.22,9,.22,5857648,F*8.2,4.5,rt,q);let tt=ni(7.6,.24,15,E<b+14?4033535:15025467,F*5,9,0,q);tt.rotation.z=F*.12,q.position.copy(X.pos).addScaledVector(X.r,F*(fe+3.6)),q.position.y-=1,q.rotation.y=Math.atan2(X.t.x,X.t.z),i.add(q);for(let rt=0;rt<3;rt++)for(let St=-6;St<=6;St+=1.5){let ft=X.pos.clone().addScaledVector(X.r,F*(fe+3.6+rt*2)).addScaledVector(X.t,St+m()*.5);ft.y=X.pos.y+1+rt,Gt.push({v:ft,sc:1,rot:m()*7,row:rt})}}let ae=[15025467,4033535,15906852,15922423].map(E=>he([[Ft(.36,.48,.24),E,0,.24],[new Wi(.15,0),13209446,0,.64]])),qt=[];for(let E of vt)for(let F of[-1,1])for(let X=0;X<5;X++)for(let q=-6.6;q<=6.6;q+=.8){if(x()<.25)continue;let tt=d[E],rt=tt.pos.clone().addScaledVector(tt.r,F*(fe+3.6+X*1.7)).addScaledVector(tt.t,q);rt.y=tt.pos.y+X*.8,qt.push({v:rt,rot:Math.atan2(tt.t.x,tt.t.z),shirt:Math.floor(x()*4)})}ae.forEach((E,F)=>at(E,qn,qt.filter(X=>X.shirt===F),{parent:F<2?i:s}));let Jt=[],O=[];for(let E=30;E<v-30;E+=4){let F=d[E];if(Math.abs(F.curve)<.014||U(E,4))continue;let X=F.curve>0?-1:1,q=F.pos.clone().addScaledVector(F.r,X*(fe+2.4));q.y=F.y+zn(F,X*(fe+1))-.2,Jt.push({v:q}),xt.push([E,X,3]),E%12<4&&O.push({i:E,outside:X})}let R=()=>{let E=new Tn(.55,.24,5,9);return E.rotateX(Math.PI/2),E};at(he([[R(),1513759,0,.25],[R(),15264752,0,.72],[R(),1513759,0,1.19]]),qn,Jt,{shadow:!0});for(let{i:E,outside:F}of O){let X=d[E],q=Kt.sign(X.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");q.position.copy(X.pos).addScaledVector(X.r,F*(fe+3.3)),q.position.y+=2.2+zn(X,F*(fe+1)),q.rotation.y=Math.atan2(X.t.x,X.t.z)+Math.PI,i.add(q)}let et=[Xi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let E=55,F=0;E<L-10;E+=85,F++){if(U(E,6))continue;let X=d[E],q=F%2?1:-1,tt=new Ce;ni(.3,4,.3,2764600,-4,2,0,tt),ni(.3,4,.3,2764600,4,2,0,tt);let rt=Kt.sign(et[F%et.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,tt.add(rt),ni(10.2,3,.1,2764600,0,5.2,.07,tt),tt.position.copy(X.pos).addScaledVector(X.r,q*(fe+7)),tt.position.y-=1.2,tt.lookAt(tt.position.clone().add(X.t)),i.add(tt),xt.push([E,q,5])}Ut(b,Xi.gameName.toUpperCase(),"#3d8bff"),C.forEach((E,F)=>Ut(E,"CHECKPOINT "+(F+1),"#ff7a1a")),Ut(L,"FINISH","#3d8bff");let bt=(E,F,X,q)=>{let tt=d[F];E.position.copy(tt.pos).addScaledVector(tt.r,X),E.position.y=Math.max(tt.y,d[F+2].y)+zn(tt,X)+q,E.rotation.order="YXZ",E.rotation.set(0,Math.atan2(tt.t.x,tt.t.z),Math.atan(tt.bank)),i.add(E)},yt=new gi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(E=>new pt(...E))),Pt=[],Lt=Object.assign(new Ae({color:new Et(3528447).multiplyScalar(2.4),side:Ne}),{userData:{own:!0}});for(let E=0;E<9;E++){let F=D(.05+E*.105+m()*.03),X=d[F];if(X.lift||d[F+6].lift)continue;let q=Rt(X.curve*260,-4,4),tt=new Ce;for(let rt=0;rt<3;rt++){let St=new ne(new Vr(yt),Lt);St.rotation.x=Math.PI/2,St.position.z=rt*2-2,tt.add(St)}bt(tt,F,q,.12),Pt.push({i:F,x:tt.position.x,z:tt.position.z})}let dt=[.65,1.3].flatMap(E=>[0,1,2,3,4,5].map(F=>[Ft(.4,.42,.2),F%2?16250094:14689836,-1+F*.4,E,0])),gt=[-1,1].flatMap(E=>[[Ft(.14,1.55,.14),2764600,E,.78,.14],[Ft(.3,.1,.8),2764600,E,.05,.14],[Ft(.22,.22,.22),16757279,E,1.66,.14]]),Dt=[],Zt=he([...dt,...gt]);for(let E=0;E<10&&!y.plain;E++){let F=D(.1+E*.088+m()*.02),X=d[F];if(d.slice(F-25,F+8).some(rt=>rt.lift||rt.tunnel)||C.some(rt=>Math.abs(rt-F)<8))continue;let q=(X.curve>0?-1:X.curve<0||m()<.5?1:-1)*(2.5+m()*3),tt=new ne(Zt,qn);tt.castShadow=!0,tt.position.copy(X.pos).addScaledVector(X.r,q),tt.position.y=X.y+zn(X,q),tt.rotation.y=Math.atan2(X.t.x,X.t.z),tt.userData.moving=!0,i.add(tt),Dt.push({i:F,x:tt.position.x,z:tt.position.z,y:tt.position.y,off:q,mesh:tt})}return Kt.paint(),Mw(i,o,[Lt,Kt.surface]),{id:t,name:a,layout:c,S:d,n:v,start:b,finish:L,cps:C,pads:Pt,hazards:Dt,tunnels:I,biome:g,biomeName:l,mirror:u,wet:k,beside:xt,world:i,sky:w,extra:s,slices:[...r.values()]}}var Ku=[0,45,85,125,165,205],Cx=Math.PI*.75,bw=Math.PI*2.25;function ju(n){let t=1;for(;t<Ku.length&&n>=Ku[t];)t++;let e=Ku[t-1],i=Ku[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function Ix(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=ju(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,p=s/2,f=Math.min(i,s)/2-9,g=m=>Cx+(bw-Cx)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,p,f+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,M=x<r;t.beginPath(),t.arc(u,p,f,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=g(r);return t.beginPath(),t.moveTo(u+Math.cos(y)*f*.68,p+Math.sin(y)*f*.68),t.lineTo(u+Math.cos(y)*(f+5),p+Math.sin(y)*(f+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Ip=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Yl=["","Bronze","Silver","Gold"],Sw=["","\u{1F949}","\u{1F948}","\u{1F947}"],Qu=3528447,Ew=11889663,ww=16761375,Pp={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Ip},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Zl=(n,t)=>t==null||!t?0:n.medals.filter(e=>Pp[n.kind].low?t<=e:t>=e).length;function Px(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(B,Y)=>[Math.sin(B)*Y,Math.cos(B)*Y],h=(B,Y,it,Z)=>Array.from({length:Z},(mt,at)=>c(Y+(it-Y)*(at+1)/Z,B)),u=(B,Y,it,Z)=>Array.from({length:Z},(mt,at)=>c(s[B],Y+(it-Y)*(at+1)/Z));function p(B,Y,it){let Z=[],mt=B;for(let at=0;at<it;at++){mt+=.2;let Ct=c(mt,Y);for(let ut=0;ut<40;ut++){let[At,te]=c(mt+t.random()*.06,Y+(at%2?1:-1)*(12+t.random()*34));if(r(At,te,9)){Ct=[At,te];break}}Z.push(Ct)}return Z}let f=t.trials({arc:h,spoke:u,wild:p,ring:e,S:s,TURN:l}).map((B,Y)=>({id:`trial${Y}`,kind:"trial",...B}));for(let B of f){let[Y,it]=B.route[0],[Z,mt]=B.from,at=Math.atan2(Y-Z,it-mt),Ct=[Z,mt];t:for(let ut=0;ut<60;ut+=4)for(let At of B.open?[0,6,-6]:[i+4.5,-i-4.5]){let te=Z-Math.sin(at)*ut+Math.cos(at)*At,Wt=mt-Math.cos(at)*ut-Math.sin(at)*At;if(r(te,Wt,5)){Ct=[te,Wt];break t}}[B.px,B.pz]=Ct,B.h=Math.atan2(Y-B.px,it-B.pz),B.x=B.px-Math.sin(B.h)*14,B.z=B.pz-Math.cos(B.h)*14}t.zones.forEach(([B,Y,it=e],Z)=>{let[mt,at]=c(B-34/it,it);f.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:B,to:Y,r:it,x:mt,z:at,h:B-34/it+Math.PI/2});for(let Ct of[-i+.5,i-.5])o(Array.from({length:21},(ut,At)=>c(B+(Y-B)*At/20,it+Ct)),.4,.07,Ew);for(let Ct of[B,Y])m("DRIFT ZONE",...c(Ct,it),Ct+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((B,Y)=>{let[it,Z]=c(B.a,40);f.push({id:`trap${Y}`,kind:"trap",name:t.trapNames[Y],medals:[190,225,245],x:it,z:Z,h:B.a})});{let B=t.ramp;f.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:B.x-Math.sin(B.dir)*70,z:B.z-Math.cos(B.dir)*70,h:B.dir})}let g=B=>Object.assign(B,{userData:{own:!0}}),y=(B,Y=1)=>g(new Ae({color:new Et(B).multiplyScalar(1.6),transparent:Y<1,opacity:Y,depthWrite:Y>=1,side:Ne}));function m(B,Y,it,Z,mt,at,Ct,ut){let At=new Ce,te=t.steel,Wt=mt/2-.3;for(let ge of[-Wt,Wt]){let ht=new ne(new yn(ut?.5:.16,at,ut?.5:.16),te);ht.position.set(ge,at/2,0),At.add(ht)}let ie=aa(B,mt,ut?2:1.1,"#11141d",Ct);ie.position.y=at,ie.material.side=Ne,At.add(ie),At.position.set(Y,0,it),At.rotation.y=Z+Math.PI,n.add(At)}let x=new vl(3.1,4,36),M=new Xn(.5,.5,26,8,1,!0),w=y(Qu),_=y(Qu,.2);for(let B of f)if(B.kind==="trial"){let Y=new ne(x,w),it=new ne(M,_);Y.rotation.x=-Math.PI/2,Y.position.set(B.px,.08,B.pz),it.position.set(B.px,13,B.pz),n.add(Y,it),m("TIME TRIAL",B.px+Math.sin(B.h)*5,B.pz+Math.cos(B.h)*5,B.h,4.4,3.4,"#35d6ff")}let T=new Tn(i-.6,.26,8,40),v=new Xn(.6,.6,60,8,1,!0),d=[1,.3].map((B,Y)=>{let it=new Ce,Z=y(Qu,B);return it.add(new ne(T,Z)),Y||it.add(new ne(v,_)),it.children[0].position.y=1.6,it.visible=!1,it.userData.skin=Z,n.add(it),it});function b(){d.forEach((B,Y)=>{let it=D&&D.route[C+Y];if(B.visible=!!it,!it)return;let Z=D.route[C+Y-1]||[D.px,D.pz];B.position.set(it[0],0,it[1]),B.rotation.y=Math.atan2(it[0]-Z[0],it[1]-Z[1]),B.userData.skin.color.set(C+Y===D.route.length-1?ww:Qu).multiplyScalar(1.6)})}let L=()=>{let B=_t.get("events"+a);return B&&typeof B=="object"?B:{}},A=B=>B.kind==="trap"?_t.get(`trap${a}${B.id.slice(4)}`):B.kind==="jump"?_t.get("jump"+a):L()[B.id],D=null,C=0,I=0,U=null,H=0,J=null,z={};function N(){let B=_t.get("eventWins")||{},Y=Object.fromEntries(f.map(it=>[t.id+"/"+it.id,Zl(it,z[it.id])]).filter(([it,Z])=>Z>(B[it]||0)));Object.keys(Y).length&&_t.set("eventWins",{...B,...Y})}z=Object.fromEntries(f.map(B=>[B.id,A(B)])),N();function V(B,Y){let it=z[B.id],Z=Pp[B.kind],mt=!it||(Z.low?Y<it:Y>it),at=Zl(B,Y),Ct=Zl(B,it);mt&&((B.kind==="trial"||B.kind==="drift")&&_t.set("events"+a,{...L(),[B.id]:+Y.toFixed(2)}),z[B.id]=Y,N());let ut=at<3?`${Yl[at+1]} is ${Z.show(B.medals[at])}`:"";return{text:`${Sw[at]} ${Z.show(Y)}${mt&&it?"  NEW BEST":""}`.trim(),more:`${B.name}. ${at?`${Yl[at]} medal. `:""}${ut}`,secs:2.4,tone:at?1040:520,medal:at,fresh:at>Ct}}let k=()=>{D=null,U=null,b()};return{events:f,stop:k,get target(){return D?{x:D.route[C][0],z:D.route[C][1],name:C===D.route.length-1?"Finish":`Gate ${C+1}`}:null},get line(){if(D){let B=[...D.medals].reverse().find(Y=>I<=Y);return`\u23F1\uFE0F ${Ip(I)}   Gate ${C+1} of ${D.route.length}${B?`   ${Yl[D.medals.indexOf(B)+1]} ${Ip(B)}`:""}`}if(U){let B=U.medals.find(Y=>H<Y);return`\u{1F300} ${Math.round(H)} points${B?`   ${Yl[U.medals.indexOf(B)+1]} ${B}`:"   Gold!"}`}return""},table:()=>f.map(B=>{let Y=z[B.id],it=Zl(B,Y),Z=Pp[B.kind];return{...B,icon:Z.icon,word:Z.word,medal:it,best:Y?Z.show(Y):"",want:it<3?`${Yl[it+1]}: ${Z.show(B.medals[it])}`:"Gold won"}}),won:()=>f.filter(B=>Zl(B,z[B.id])).length,record(B,Y){let it=f.find(mt=>mt.id===B);return V(it,Y)},update(B,Y,it){if(it)return null;let Z=f.find(At=>At.kind==="trial"&&Math.hypot(B.x-At.px,B.z-At.pz)<4.2)||null,mt=Z&&Z!==J;if(J=Z,mt)return D=Z,C=0,I=0,U=null,b(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(D){I+=Y;let[At,te]=D.route[C];if(Math.hypot(B.x-At,B.z-te)<i+1){if(C++,C<D.route.length)return b(),{tone:700+C*20};let Wt=D,ie=I;return k(),V(Wt,ie)}return I>D.medals[0]*1.6+8?(k(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let at=Math.hypot(B.x,B.z),Ct=(Math.atan2(B.x,B.z)+l*2)%l,ut=f.find(At=>At.kind==="drift"&&Math.abs(at-At.r)<i+6&&((Ct-At.from)%l+l)%l<At.to-At.from)||null;if(ut&&!U)return U=ut,H=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(U&&ut===U)B.drifting&&!B.air&&(H+=Math.abs(Math.sin(Rt(B.lead,-1.2,1.2)))*Math.hypot(B.vx,B.vz)*Y*10);else if(U){let At=U,te=H;if(U=null,te>20)return V(At,te)}return null}}}var Lx=3.4,Tw=26,Dx=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],ss={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},Aw={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Lp=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=re(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Dp=(n,t,e)=>[[Ft(1.5,.18,.06),16774088,0,e,n],[Ft(1.5,.18,.06),16726576,0,e,-t]],Rw=[()=>he([[Ft(1.8,.62,4),16777215,0,.72],[Ft(1.6,.58,2.2),1778224,0,1.3,-.35],[Ft(1.5,.12,1.8),16777215,0,1.62,-.4],...Dp(2.02,2.02,.78),...Lp(.82,1.25)]),()=>he([[Ft(1.95,1.75,4.6),16777215,0,1.4],[Ft(1.75,.62,.1),1778224,0,1.75,2.3],[Ft(1.99,.5,1),1778224,0,1.75,1.35],...Dp(2.33,2.33,.8),...Lp(.86,1.5)]),()=>he([[Ft(1.9,.6,4.9),16777215,0,.85],[Ft(1.7,.75,1.6),1778224,0,1.45,.45],[Ft(1.6,.12,1.4),16777215,0,1.86,.4],[Ft(1.5,.1,1.9),2764602,0,1.17,-1.4],...Dp(2.47,2.47,.9),...Lp(.86,1.55)])];function Nx(n,t,e){let i=Math.PI*2,s=(C,I)=>[Math.sin(C)*I,Math.cos(C)*I],r=(C,I,U)=>{let H=Math.ceil(Math.abs(U-I)*C/3);return Array.from({length:H},(J,z)=>s(I+(U-I)*z/H,C))},o=(C,I,U)=>{let H=Math.ceil(Math.abs(U-I)/3);return Array.from({length:H},(J,z)=>s(C,I+(U-I)*z/H))};function a(C){let I=C.length,U=V=>C[(V+I)%I],H=C.map((V,k)=>{let[B,Y]=U(k-1),[it,Z]=U(k+1),mt=Math.hypot(it-B,Z-Y)||1;return[V[0]-(Z-Y)/mt*Lx,V[1]+(it-B)/mt*Lx]});for(let V=0;V<3;V++)H=H.map((k,B)=>{let Y=[0,0];for(let it=-3;it<=3;it++){let Z=H[(B+it+I)%I];Y[0]+=Z[0]/7,Y[1]+=Z[1]/7}return Y});let J=H.map((V,k)=>Math.hypot(H[(k+1)%I][0]-V[0],H[(k+1)%I][1]-V[1])||.01),z=H.map((V,k)=>Math.atan2(H[(k+1)%I][0]-V[0],H[(k+1)%I][1]-V[1])),N=z.map((V,k)=>Math.abs(Pe(z[(k+I-2)%I],z[(k+2)%I]))/(J[k]*4));return{pts:H,len:J,h:z,bend:N,N:I}}let l=t.spokes,c=[];for(let C of t.rings)c.push(a(r(C,0,i)),a(r(C,i,0)));l.forEach((C,I)=>{let U=l[I+1]??l[0]+i,H=[...o(C,0,t.ring),...r(t.ring,C,U),...o(U,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,u=new rn,p=21,f=Rw.map(C=>{let I=new ts(C(),qn,p/3);return I.castShadow=!0,I.frustumCulled=!1,n.add(I),I}),g=Array.from({length:p},(C,I)=>{let U=I%3,H=Math.floor(I/3),J=c[I%c.length];return f[U].setColorAt(H,new Et(Dx[Math.floor(h()*Dx.length)])),{kind:U,slot:H,road:J,at:h()*J.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9}}),y=e.map((C,I)=>({rival:C,road:c[I*2%c.length],at:(I+.5)/3*c[I*2%c.length].N,v:0,top:24+I*2,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9,calm:0,near:0})),m=[...g,...y],x=(C,I)=>{for(;I>0;){let U=Math.floor(C.at)%C.road.N,H=(1-C.at%1)*C.road.len[U];if(I<H){C.at+=I/C.road.len[U];break}I-=H,C.at=Math.floor(C.at)+1,C.at>=C.road.N&&(C.at-=C.road.N)}};function M(C){let{pts:I,h:U,N:H}=C.road,J=Math.floor(C.at)%H,z=C.at%1,N=I[J],V=I[(J+1)%H];C.x=Ie(N[0],V[0],z)+C.knock[0],C.z=Ie(N[1],V[1],z)+C.knock[1],C.h=U[J]+Pe(U[J],U[(J+1)%H])*z}for(let C of m)M(C);let w=(C,I)=>{let U=Math.floor(C.at),H=99;for(let J=0;J<14;J++)H=Math.min(H,Math.sqrt(I/Math.max(1e-4,C.road.bend[(U+J)%C.road.N])+J*3*14));return H},_=null,T=null,v=4,d=new Ce;{let C=(H,J)=>Object.assign(new Ae({color:new Et(16761375).multiplyScalar(J),transparent:H<1,opacity:H,depthWrite:H>=1,side:Ne}),{userData:{own:!0}}),I=new ne(new Tn(6.4,.26,8,40),C(1,1.6)),U=new ne(new Xn(.7,.7,70,8,1,!0),C(.22,1.4));I.position.y=1.6,U.position.y=35,d.add(I,U),d.visible=!1,n.add(d)}function b(C){let{road:I}=C,U=[],H=Math.floor(C.at),J=0;for(;U.length<ss.rings;)J+=I.len[H%I.N],H++,J>=ss.length*(U.length+1)/ss.rings&&U.push({x:I.pts[H%I.N][0],z:I.pts[H%I.N][1],h:I.h[H%I.N],after:J});for(let z of U)z.after=J-z.after;_={c:C,count:3,clock:0,route:U,next:0,left:J,mine:J},L(),T={text:`DUEL: ${C.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let L=()=>{let C=_.route[_.next];d.position.set(C.x,0,C.z),d.rotation.y=C.h,d.visible=!0};function A(C){_=null,d.visible=!1,v=ss.rest,T=C||T}function D(C,I,U){let H=_?.c===C&&_.count<=0,J=Math.sin(C.h),z=Math.cos(C.h);if(H)return Math.min(w(C,52),Aw[C.rival.name]*(1-Rt((_.mine-_.left)/1400,-.05,.07)));let N=Math.min(C.top,w(C,9));if(_?.c===C)return Math.min(w(C,30),Math.max(N,Math.min(38,U)));let V=!1;for(let k of[...m,{x:I.x,z:I.z,v:U,h:I.h,me:!0}]){if(k===C||k.size<.5)continue;let B=k.x-C.x,Y=k.z-C.z,it=B*J+Y*z;if(it<0||it>Tw||Math.abs(B*z-Y*J)>2.3)continue;let Z=Math.cos(Pe(C.h,k.h));!k.me&&Z<.4||(N=Math.min(N,Math.max(0,k.v*Z)+Math.max(0,it-8)*.9),k.me&&it<12&&U<3&&(V=!0))}return C.blocked=V,N}return{solids:(C,I)=>m.filter(U=>U.size>.9&&Math.abs(U.x-C)<14&&Math.abs(U.z-I)<14).map(U=>({x:U.x,z:U.z,r:1.15,car:U})),bump(C,I,U){C.knock[0]=Rt(C.knock[0]-I*.9,-2,2),C.knock[1]=Rt(C.knock[1]-U*.9,-2,2),C.calm||(C.v*=.7),C.calm=2},get target(){if(!_)return null;let{x:C,z:I}=_.route[_.next];return{x:C,z:I,name:_.next===ss.rings-1?"Finish":`Ring ${_.next+1}`}},get line(){if(!_)return"";if(_.count>0)return`\u{1F3C1} Duel with ${_.c.rival.name}`;let C=Math.round(_.left-_.mine);return`\u{1F3C1} ${Math.round(_.mine)} m to go, ${C<0?"behind":"ahead"} by ${Math.abs(C)} m`},get busy(){return!!_||v>ss.rest-3},get duel(){return _},cars:g,cruisers:y,get dots(){return e[0].car.visible?y.map(C=>({x:C.x,z:C.z,paint:C.rival.paint})):[]},get heard(){return m.filter(C=>C.size>.5)},stop:()=>{_&&A({text:"",more:"Duel called off",tone:300})},summon(C,I){let U=y[C],H=0,J=1e9;return U.road.pts.forEach((z,N)=>{let V=(z[0]-I.x)**2+(z[1]-I.z)**2;V<J&&(J=V,H=N)}),U.at=H,M(U),v=0,U},update(C,I,U){let H=Math.hypot(C.vx,C.vz),J=Math.sin(C.h),z=Math.cos(C.h),N=!1;for(let k of m){let B=k.x-C.x,Y=k.z-C.z;if(Math.abs(B)>20||Math.abs(Y)>20||k.size<.9){k.side=9;continue}let it=B*J+Y*z,Z=Math.abs(B*z-Y*J);k.side>0&&k.side<9&&it<=0&&Z<3.5&&Z>1.9&&!k.calm&&H>27&&H-k.v*Math.cos(Pe(C.h,k.h))>14&&(N=!0),k.side=it>0?Math.min(8,it):0,it<0&&(k.side=-1)}if(_){let k=_,B=Math.ceil(k.count);if(gate=k.route[k.next],off=Math.hypot(C.x-gate.x,C.z-gate.z),k.mine=off+gate.after,k.count>0)k.count-=I,k.count<=0?T={text:"GO",secs:.8,tone:990}:Math.ceil(k.count)<B&&(T={text:String(Math.ceil(k.count)),secs:.8,tone:440});else{k.clock+=I;let Y=k.c.rival.name;off<ss.reach&&k.next<ss.rings-1?(k.next++,L(),T={tone:700+k.next*60}):off<ss.reach?A({text:"YOU WIN!",more:`You beat ${Y} by ${Math.max(1,Math.round(k.left))} m`,secs:2.2,tone:1040,won:!0}):k.left<=0?A({text:`${Y.toUpperCase()} WINS`,more:`You were ${Math.round(k.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||k.clock>90)&&A({text:"",more:`${Y} drove off`,tone:300})}}else if(U){v=Math.max(0,v-I);for(let k of y){let B=Math.hypot(k.x-C.x,k.z-C.z);if(k.near=!v&&k.size>.9&&B<ss.near&&H>9&&Math.abs(Pe(k.h,C.h))<1?k.near+I:0,k.near>ss.wait){k.near=0,b(k);break}}}let V=T;return T=null,V||(N?{near:!0}:null)},frame(C,I,U,H,J){let z=Math.hypot(C.vx,C.vz);for(let N of m){let V=U(N)&&!(H&&N.slot>3),k=Math.hypot(N.x-C.x,N.z-C.z);V&&N.size<.05&&k<60&&I||(N.size=Rt(N.size+(V?1:-1)*I*3,0,1));let B=D(N,C,z),Y=_?.c===N&&_.count<=0;N.calm=Math.max(0,(N.calm||0)-I);let it=N.calm&&!Y?Math.min(B,3):B;N.push=Rt((it-N.v)*3,-24,Y?19:6),N.v=Math.max(0,N.v+N.push*I),x(N,N.v*I),Y&&(_.left-=N.v*I);for(let ut of[0,1])N.knock[ut]*=Math.exp(-I*.9);let Z=N.h;if(M(N),N.turn=I?Pe(Z,N.h)/I:0,N.blocked&&k<14?(N.stuck+=I,N.stuck>1.6&&(N.stuck=-5,J())):N.stuck>0?N.stuck=0:N.stuck=Math.min(0,N.stuck+I),!N.rival){u.position.set(N.x,0,N.z),u.rotation.set(0,N.h,0),u.scale.setScalar(Math.max(.001,N.size)),u.updateMatrix(),f[N.kind].setMatrixAt(N.slot,u.matrix);continue}let{car:mt}=N.rival,at=mt.userData;mt.visible=N.size>.02,mt.position.set(N.x,0,N.z),mt.scale.setScalar(Math.max(.02,N.size)),mt.rotation.set(0,N.h,0),N.rival.v=N.v,at.body.rotation.z=Rt(N.v*N.turn/42,-1,1)*.085,at.body.rotation.x=-Rt(N.push/36,-1,1)*.065;let Ct=N.push<-7;at.halo.visible=Ct,at.brake.emissiveIntensity=Ct?3.4:2;for(let ut of at.wheels)ut.spin.rotation.x+=N.v*I/.52,ut.front&&(ut.hub.rotation.y=Rt(N.turn*.5,-.4,.4));for(let ut of at.flames)ut.visible=Y&&N.push>5,ut.visible&&ut.scale.set(1,1,.7+Math.random()*.5)}for(let N of f)N.instanceMatrix.needsUpdate=!0;d.children[0].rotation.y+=I*.8}}}var Es=520,bi=300,Er=7,Jl=160,$s=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Kl={roam:{names:["woods","desert","highlands"],sky:()=>Je.desert,seed:"free-roam",save:"",rings:[bi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Je.coast,peak:Je.volcano.peak}),seed:"isles",save:"-isles",rings:[bi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Je.coast.sea.color}},tf=16761375,ef=Math.PI*2/3,Cw={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*ef+.38,n*ef+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*ef+.38,n*ef+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},Iw=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),jl=(n,t)=>Math.floor(Iw(n,t)/(Math.PI*2/3))%3;function Pw(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of $s){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,bi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var Lw=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=$s[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),kn={len:16,width:10,high:3,soft:2.5};function Dw(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>kn.len+kn.soft||a>kn.width/2+kn.soft)continue;let l=o<=kn.len?o/kn.len:1-(o-kn.len)/kn.soft;return kn.high*l*Rt((kn.width/2+kn.soft-a)/kn.soft,0,1)}return 0}function Ux(n,t,e="roam",i=()=>{},s=[]){Cp(n,t);let r=Kl[e]||Kl.roam,o=r.names,a=Lw(r),l=r.save,c=(K,ct)=>Pw(r.rings,K,ct),h=(K,ct)=>Dw(a,K,ct),u=$s[r.lake.region]+r.lake.turn,p={x:Math.sin(u)*r.lake.far,z:Math.cos(u)*r.lake.far,r:r.lake.r},f=new Ce,g=new Ce;f.add(g),n.add(f);let y=gn(Bn(r.seed)),m=r.sky(),x=Rp(m,gn(5));n.add(x),n.fog=new zr(m.fog,.0023);let M=K=>Object.assign(K,{userData:{own:!0}}),w=(K,ct,nt=!1)=>{let xt=new ne(K,ct);return xt.receiveShadow=nt,f.add(xt),xt},_=(K,ct,nt,xt)=>{let Tt=new ye;return Tt.setAttribute("position",new Yt(K,3)),Tt.setAttribute("color",new Yt(ct,3)),nt&&Tt.setAttribute("uv",new Yt(nt,2)),Tt.computeVertexNormals(),w(Tt,M(new Qn({vertexColors:!0,side:Ne,map:xt||null})),!0)};{let K=[],ct=[],nt=o.map(Ut=>new Et(Je[Ut].ground)),xt=new Et,Tt=180,Mt=[0,40,90,150,220,290,360,440,530,r.sea?560:720],G=Ut=>{let Gt=(Ut/(Math.PI*2/3)%3+3)%3,vt=Math.floor(Gt),ae=Gt-vt;return xt.copy(nt[vt]),ae<.06?xt.lerp(nt[(vt+2)%3],.5-ae/.12):ae>.94&&xt.lerp(nt[(vt+1)%3],.5-(1-ae)/.12),[xt.r,xt.g,xt.b]},Kt=(Ut,Gt)=>[Math.sin(Ut)*Gt,-.02,Math.cos(Ut)*Gt];for(let Ut=0;Ut<Tt;Ut++){let Gt=Ut/Tt*Math.PI*2,vt=(Ut+1)/Tt*Math.PI*2;for(let ae=0;ae<Mt.length-1;ae++)for(let[qt,Jt]of[[Gt,Mt[ae]],[vt,Mt[ae+1]],[vt,Mt[ae]],[Gt,Mt[ae]],[Gt,Mt[ae+1]],[vt,Mt[ae+1]]])K.push(...Kt(qt,Jt)),ct.push(...G(qt))}if(_(K,ct),r.sea){let Ut=w(new pr(3e3,40),M(new Wr({color:r.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let T=(K,ct,nt,xt,Tt)=>{let Mt=[],G=[],Kt=[],Ut=new Et(xt),Gt=0;for(let vt=0;vt<K.length-1;vt++){let[ae,qt]=K[vt],[Jt,O]=K[vt+1],R=Math.hypot(Jt-ae,O-qt),et=(O-qt)/R*ct,bt=-(Jt-ae)/R*ct;for(let[yt,Pt,Lt,dt]of[[ae+et,qt+bt,0,Gt],[ae-et,qt-bt,1,Gt],[Jt-et,O-bt,1,Gt+R],[ae+et,qt+bt,0,Gt],[Jt-et,O-bt,1,Gt+R],[Jt+et,O+bt,0,Gt+R]])Mt.push(yt,nt,Pt),G.push(Ut.r,Ut.g,Ut.b),Kt.push(Lt,dt/16);Gt+=R}_(Mt,G,Kt,Tt)},v=r.rings.map(K=>Array.from({length:145},(ct,nt)=>[Math.sin(nt/144*Math.PI*2)*K,Math.cos(nt/144*Math.PI*2)*K])),d=[...v,...$s.map(K=>[[0,0],[Math.sin(K)*bi,Math.cos(K)*bi]])];d.forEach((K,ct)=>{if(T(K,Er,.02+ct*.002,5858432,Xs),ct>=v.length)for(let nt=14;nt<bi-14;nt+=9){let[xt,Tt]=K[1],Mt=nt/bi,G=(nt+4)/bi;T([[xt*Mt,Tt*Mt],[xt*G,Tt*G]],.16,.05,16774872)}});for(let K of v)T(K,.16,.05,16774872);let b=w(new pr(p.r,48),M(new _i({color:r.lake.color||Je[r.lake.place].patch,roughness:.15,metalness:.4})),!0);b.rotation.x=-Math.PI/2,b.position.set(p.x,.04,p.z);let L=new Map,A=new Map,D=new rn,C=(K,ct,nt)=>Math.floor(K/nt)+","+Math.floor(ct/nt),I=(K,ct,nt)=>{let xt=(nt===g?"x":"w")+C(K,ct,Jl);if(!L.has(xt)){let Tt=new Ce;Tt.userData={x:(Math.floor(K/Jl)+.5)*Jl,z:(Math.floor(ct/Jl)+.5)*Jl},nt.add(Tt),L.set(xt,Tt)}return L.get(xt)},U=(K,ct,{parent:nt=f,shadow:xt=!1,material:Tt=qn}={})=>{let Mt=new Map;for(let G of ct){let Kt=I(G.x,G.z,nt);Mt.has(Kt)||Mt.set(Kt,[]),Mt.get(Kt).push(G)}for(let[G,Kt]of Mt){let Ut=new ts(K,Tt,Kt.length);Kt.forEach((Gt,vt)=>{D.position.set(Gt.x,0,Gt.z),D.rotation.set(0,Gt.rot||0,0),D.scale.setScalar(Gt.sc||1),D.updateMatrix(),Ut.setMatrixAt(vt,D.matrix)}),Ut.castShadow=xt,Ut.computeBoundingSphere(),G.add(Ut)}},H=o.map(()=>[[],[],[],[]]),J=o.map(K=>Je[K].thick),z=(K,ct)=>a.some(nt=>Math.hypot(K-nt.x-Math.sin(nt.dir)*24,ct-nt.z-Math.cos(nt.dir)*24)<52);for(let K=-Es;K<Es;K+=21)for(let ct=-Es;ct<Es;ct+=21){let nt=K+y()*17,xt=ct+y()*17,Tt=Math.hypot(nt,xt),Mt=y(),G=.7+y()*.7,Kt=y()*7;if(Tt>Es-8||Tt<36||c(nt,xt).d<Er+7||Math.hypot(nt-p.x,xt-p.z)<p.r+5||z(nt,xt)||Mt<.3)continue;let Ut=jl(nt,xt),Gt=Mt<.55?3:Mt<.72?0:Mt<.88?1:2;if(H[Ut][Gt].push({x:nt,z:xt,sc:G,rot:Kt}),Gt===3)continue;let vt=C(nt,xt,20);A.has(vt)||A.set(vt,[]),A.get(vt).push({x:nt,z:xt,r:J[Ut][Gt]*G})}o.forEach((K,ct)=>{let[nt,xt,Tt,Mt,G]=Zu[K](),Kt=H[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)<bi),Ut=H[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)>=bi);for(let Gt of Kt){let vt=C(Gt.x,Gt.z,20);A.has(vt)||A.set(vt,[]),A.get(vt).push({x:Gt.x,z:Gt.z,r:J[ct][0]*Gt.sc})}U(nt,[...H[ct][0],...Kt],{shadow:!0}),U(nt,Ut,{parent:g}),U(xt,H[ct][1],{shadow:!0}),U(Tt,H[ct][2]),Mt&&U(Mt,H[ct][1],{material:Ss}),G&&U(G,H[ct][2],{material:Ss})});let N=Array.from({length:360},(K,ct)=>({x:Math.sin(ct/360*Math.PI*2)*(Es+2),z:Math.cos(ct/360*Math.PI*2)*(Es+2),rot:ct/360*Math.PI*2}));U(he([[Ft(.4,1.4,.4),14689836,0,.7],[Ft(9,.2,.1),16250094,0,1]]),N);for(let K of a){let ct=kn.width+kn.soft*2,nt=kn.len+kn.soft,xt=new xi(ct,nt,Math.round(ct/1.25),Math.round(nt/1.25)).toNonIndexed(),Tt=xt.attributes.position,Mt=[];for(let G=0;G<Tt.count;G++){let Kt=Tt.getX(G),Ut=Tt.getY(G)+nt/2,Gt=K.x+Math.sin(K.dir)*Ut+Math.cos(K.dir)*Kt,vt=K.z+Math.cos(K.dir)*Ut-Math.sin(K.dir)*Kt;Tt.setXYZ(G,Gt,h(Gt,vt)+.06,vt);let ae=new Et(Math.abs(Kt)>kn.width/2||Ut>kn.len?16742938:4033535);Mt.push(ae.r,ae.g,ae.b)}xt.setAttribute("color",new Yt(Mt,3)),xt.computeVertexNormals(),w(xt,M(new Qn({vertexColors:!0,side:Ne})),!0)}let V=$s.map((K,ct)=>{let nt=new Ce,xt=185;for(let Mt of[-Er-1.2,Er+1.2]){let G=new ne(new yn(.6,8,.6),Qr);G.position.set(Mt,4,0),nt.add(G)}let Tt=aa("SPEED TRAP",Er*2+3,2.2,"#11141d","#ffd21f");return Tt.position.y=8,Tt.material.side=Ne,nt.add(Tt),nt.position.set(Math.sin(K)*xt,0,Math.cos(K)*xt),nt.rotation.y=K+Math.PI,f.add(nt),{k:ct,a:K,far:xt}}),k=new Set((_t.get("wheels"+l)||[]).filter(K=>Number.isInteger(K))),B=[];for(let[K,ct]of $s.entries()){B.push([Math.sin(ct)*80,Math.cos(ct)*80,1.3],[Math.sin(ct)*265,Math.cos(ct)*265,1.3]);let nt=ct+Math.PI/3;B.push([Math.sin(nt)*bi,Math.cos(nt)*bi,1.3]);let xt=a[K*r.ramps.length];B.push([xt.x+Math.sin(xt.dir)*30,xt.z+Math.cos(xt.dir)*30,3.6])}for(B.push([p.x,p.z,1.3]);B.length<24;){let K=y()*Math.PI*2,ct=90+y()*(Es-140),nt=Math.sin(K)*ct,xt=Math.cos(K)*ct;c(nt,xt).d>25&&!z(nt,xt)&&!(A.get(C(nt,xt,20))||[]).some(Tt=>Math.hypot(Tt.x-nt,Tt.z-xt)<Tt.r+4)&&B.push([nt,xt,1.3])}o.forEach((K,ct)=>{let nt=Ju[K]();for(let xt=0;xt<200;xt++){let Tt=$s[ct]+(y()-.5)*1.7,Mt=70+y()*190,G=Math.sin(Tt)*Mt,Kt=Math.cos(Tt)*Mt,Ut=c(G,Kt),Gt=Ut.d>24&&!z(G,Kt)&&Math.hypot(G-p.x,Kt-p.z)>p.r+14&&!B.some(([qt,Jt])=>Math.hypot(qt-G,Jt-Kt)<18);for(let qt=-1;qt<=1&&Gt;qt++)for(let Jt=-1;Jt<=1;Jt++)(A.get(C(G+qt*20,Kt+Jt*20,20))||[]).some(O=>Math.hypot(O.x-G,O.z-Kt)<9+O.r)&&(Gt=!1);if(!Gt&&xt<199)continue;let vt=[{x:G,z:Kt,rot:Math.atan2(Ut.x-G,Ut.z-Kt)}];U(nt.solid,vt,{shadow:!0}),nt.glow&&U(nt.glow,vt,{material:Ss});let ae=C(G,Kt,20);A.has(ae)||A.set(ae,[]),A.get(ae).push({x:G,z:Kt,r:5});break}});let Y=new Xn(.35,.35,30,8,1,!0),it=he([[new Tn(.8,.22,8,20),tf],[new $n(.22,8,6),tf],...[0,1,2,3,4].map(K=>{let ct=K/5*Math.PI*2,nt=Ft(.14,.75,.14);return nt.rotateZ(ct),[nt,tf,-Math.sin(ct)*.38,Math.cos(ct)*.38]})]),Z=M(new Ae({color:new Et(1.8,1.8,1.8),vertexColors:!0})),mt=M(new Ae({color:tf,transparent:!0,opacity:.22,depthWrite:!1,blending:ti,side:Ne})),at=B.map(([K,ct,nt],xt)=>{let Tt=new Ce,Mt=new ne(it.clone(),Z),G=new ne(Y,mt);return Mt.position.y=nt,G.position.y=nt+17,Tt.add(Mt,G),Tt.position.set(K,0,ct),Tt.visible=!k.has(xt),f.add(Tt),{n:xt,x:K,y:nt,z:ct,group:Tt,spinner:Mt}});it.dispose();let Ct=(K,ct,nt)=>{if(Math.hypot(K,ct)>Es-12||z(K,ct))return!1;for(let xt=-1;xt<=1;xt++)for(let Tt=-1;Tt<=1;Tt++)if((A.get(C(K+xt*20,ct+Tt*20,20))||[]).some(Mt=>Math.hypot(Mt.x-K,Mt.z-ct)<Mt.r+nt))return!1;return!0},ut=Px(f,{...Cw[Kl[e]?e:"roam"],id:Kl[e]?e:"roam",ring:bi,half:Er,spokes:$s,free:Ct,pave:T,steel:Qr,save:l,random:gn(Bn(r.seed+" events")),traps:V,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),At=Nx(f,{rings:r.rings,ring:bi,spokes:$s,random:gn(Bn(r.seed+" traffic"))},s),te={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Wt={...m},ie=new Et,ge=0,ht=null,wt=null,It=0,Ht=null;return{id:Kl[e]?e:"roam",roam:!0,S:[te],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Wt,biomeName:o[0],placeAt:K=>o[jl(K.x,K.z)],world:f,sky:x,extra:g,wheels:at,found:k,roads:d,lake:p,edge:Es,heightAt:h,events:ut,traffic:At,count:()=>`${k.size}/${at.length} wheels, ${ut.won()}/${ut.events.length} events`,surface(K){ge=jl(K.x,K.z);let ct=Math.hypot(K.x-p.x,K.z-p.z)<p.r,nt=Je[o[ge]];te.patch=ct||c(K.x,K.z).d>Er+.5&&Math.hypot(K.x,K.z)>18,Wt.grip=ct?r.lake.grip:nt.patchName==="ice"?4.2:nt.grip,Wt.patchName=ct?r.lake.word:nt.patchName==="ice"?"snow":nt.patchName,Wt.dust=nt.dust},near(K,ct){let nt=[],xt=Math.floor(K/20),Tt=Math.floor(ct/20);for(let Mt=-1;Mt<=1;Mt++)for(let G=-1;G<=1;G++){let Kt=A.get(`${xt+Mt},${Tt+G}`);Kt&&nt.push(...Kt)}return nt.push(...At.solids(K,ct)),nt},nearestRoad:(K,ct)=>c(K,ct),update(K,ct){let nt=ut.update(K,ct,At.busy),xt=At.update(K,ct,!ut.line);nt=nt||xt;for(let Mt of at)!k.has(Mt.n)&&Math.hypot(Mt.x-K.x,Mt.z-K.z)<3.2&&Math.abs(K.y+1-Mt.y)<3&&(k.add(Mt.n),_t.set("wheels"+l,[...k]),Mt.group.visible=!1,nt={text:k.size===at.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${k.size}/${at.length}`,secs:2,tone:880});let Tt=Math.round(Math.hypot(K.vx,K.vz)*3.6);for(let Mt of V){let G=K.x*Math.sin(Mt.a)+K.z*Math.cos(Mt.a),Kt=Math.abs(K.x*Math.cos(Mt.a)-K.z*Math.sin(Mt.a));if(ht&&Kt<Er+1&&(ht[Mt.k]-Mt.far)*(G-Mt.far)<0&&Tt>40){let Ut=_t.get("trap"+l+Mt.k)||0;Tt>Ut&&_t.set("trap"+l+Mt.k,Tt),nt=ut.record("trap"+Mt.k,Tt)}}if(ht=V.map(Mt=>K.x*Math.sin(Mt.a)+K.z*Math.cos(Mt.a)),K.air&&!wt&&(wt={x:K.x,z:K.z,t:0}),wt&&K.air&&(wt.t+=ct),wt&&!K.air){let Mt=Math.round(Math.hypot(K.x-wt.x,K.z-wt.z));if(wt.t>.45&&Mt>=5){let G=_t.get("jump"+l)||0;Mt>G&&_t.set("jump"+l,Mt),nt=ut.record("jump",Mt)}wt=null}return nt},moved(){ht=null,wt=null,ut.stop(),At.stop()},frame(K,ct,nt,xt,Tt){At.frame(K,ct,()=>!nt&&!ut.target,xt,Tt),It+=ct;let Mt=Je[o[jl(K.x,K.z)]].air;Mt!==Ht&&(Ht=Mt,i(Mt));for(let G of at)G.spinner.rotation.y=It*2+G.n;for(let G of L.values())G.visible=Math.hypot(G.userData.x-K.x,G.userData.z-K.z)<430;n.fog.color.lerp(ie.set(Je[o[jl(K.x,K.z)]].fog),Math.min(1,ct*1.5))}}}var Nw="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Fx=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>Nw[n%32]).join(""),Np=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Up=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Ql="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",g3=new RegExp(`^(?:roam|roam-isles|${Ql})$`);var to=40,Uw=.045;function Ox(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let p=new Float32Array(to*12),f=new Float32Array(to*16),g=[];for(let M=0;M<to-1;M++)for(let w of[0,2]){let _=M*4+w;g.push(_,_+1,_+5,_,_+5,_+4)}let y=new ye;y.setIndex(g),y.setAttribute("position",new Xe(p,3)),y.setAttribute("color",new Xe(f,4));let m=new ne(y,new Ae({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ne,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:u,ribbon:m,geo:y,pos:p,col:f,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=Uw,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>to-1&&l.trail.shift());let p=[...l.trail,c],f=new Et(c.colour);for(let g=0;g<to;g++){let y=p[Math.max(0,g-(to-p.length))],m=Rt((g-(to-p.length))/p.length,0,1),x=2.2,M=y.x-Math.sin(y.h)*x,w=y.z-Math.cos(y.h)*x,_=.3+m*.55,T=Math.cos(y.h)*_,v=-Math.sin(y.h)*_;l.pos.set([M-T,y.y+.75,w-v,M+T,y.y+.75,w+v,M,y.y+.45,w,M,y.y+1.15,w],g*12);for(let d=0;d<4;d++)l.col.set([f.r,f.g,f.b,m*.8],(g*4+d)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let p of i.keys())l.some(f=>f.id===p)||o(p);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let p of l){let f=i.get(p.id)||r(p.id);a(f,p,h),s.set(p.x,p.y+2.7,p.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,y=Math.max(1,Math.abs(s.z)),m=s.x/(y*u*t.aspect),x=g?-1:s.y/(y*u),M=g?"\u25BC ":m<-.92?"\u25C0 ":m>.92?"\u25B6 ":"";m=Rt(m,-.86,.86),x=Rt(x,-.62,.7),f.tag.style.transform=`translate(-50%,-100%) translate(${((m+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let w=Math.hypot(p.x-c.x,p.z-c.z),_=`${M}${p.name} ${w<100?Math.round(w):Math.round(w/10)*10} m`;_!==f.said&&(f.said=_,f.text.textContent=_),f.dot.style.background=p.colour,f.tag.style.opacity=w<9&&!M?.35:1}}}}var Bx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",zx=280,qs={go:.15,side:.25,turn:.06,high:.3};function Fp(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(zx,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],f=h%1,g=Ie(u[0],p[0],f),y=Ie(u[1],p[1],f),m=Ie(u[2],p[2],f),x=u[3]+Pe(u[3],p[3])*f,M=1/0,w=o;for(let D=Math.max(0,o-10);D<=Math.min(i.length-1,o+45);D++){let C=(i[D].pos.x-g)**2+(i[D].pos.z-m)**2;C<M&&(M=C,w=D)}o=w;let _=i[o],T=g-_.pos.x,v=m-_.pos.z,d=T*_.r.x+v*_.r.z,b=Rt(Math.round(((o-s)*ln+T*_.t.x+v*_.t.z-a)/qs.go),0,255);a+=b*qs.go;let L=y-_.pos.y-zn(_,d)-(T*_.t.x+v*_.t.z)*Fw(i,o),A=b*65536+Rt(Math.round(d/qs.side)+32,0,63)*1024+Rt(Math.round(Pe(Math.atan2(_.t.x,_.t.z),x)/qs.turn)+16,0,31)*32+Rt(Math.round(L/qs.high),0,31);for(let D of[262144,4096,64,1])l+=Bx[Math.floor(A/D)%64]}return l}var Fw=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/ln:0;function Op(n,t,e){if(n.length%4||n.length<40||n.length>zx*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+Bx.indexOf(u),0);o+=Math.floor(c/65536)*qs.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*qs.side,turn:(Math.floor(c/32)%32-16)*qs.turn,high:c%32*qs.high})}let a=(l,c,h)=>{let[u,p,f,g]=[c-1,c,c+1,c+2].map(y=>r[Rt(y,0,r.length-1)][l]);return p+.5*h*(f-u+h*(2*u-5*p+4*f-g+h*(3*(p-f)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),p=h-u,f=Rt(s+a("gone",u,p)/ln,0,i.length-1.001),g=Math.floor(f),y=f-g,m=i[g],x=i[g+1],M=Rt(a("side",u,p),-8,8),w=Math.atan2(m.t.x,m.t.z),_=T=>Ie(m.pos[T]+m.r[T]*M,x.pos[T]+x.r[T]*M,y);return[_("x"),Ie(m.pos.y,x.pos.y,y)+zn(m,M)+Math.max(0,Ie(r[u].high,r[u+1].high,p)),_("z"),w+Pe(w,Math.atan2(x.t.x,x.t.z))*y+Ie(r[u].turn,r[u+1].turn,p)]})}var wr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>na.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},Bp=Object.keys(wr),Ow=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${Bp.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${wr[n].glsl};`).join(`
`)}
  return 0.0;
}
`;function kx(n){let t={uPattern:{value:0},uSecond:{value:new Et(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Ow).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );`)},t}var Hx=(n,t,e)=>{n.uPattern.value=Math.max(0,Bp.indexOf(t)),n.uSecond.value.set(e)},Gx=(n,t,e,i)=>wr[Bp[n.uPattern.value]].look(t,e,i);var Bw=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},rf=n=>Object.assign(new Ml(n),{onBeforeCompile:Bw}),zw=(n,t)=>new Ae({color:new Et(n).multiplyScalar(t)}),Vx=rf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),nf=rf({color:14278374,metalness:1,roughness:.18}),kw=new _i({color:1316379,metalness:.2,roughness:.6}),Wx=new _i({color:1052948,roughness:.85}),Hw=zw(16773583,2.3),Gw=new _i({color:14100014,roughness:.4});function sf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=na.clamp((t-r)/(a-r),0,1),p=a-r,f=(l-s)/Math.max(.001,a-i)*p,g=(h-o)/Math.max(.001,c-r)*p,y=u*u,m=y*u;return(2*m-3*y+1)*o+(m-2*y+u)*f+(-2*m+3*y)*l+(m-y)*g}}var Me=-2.16,We=2.3,Yx={Comet:{width:[[Me,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[We,.8]],shoulder:[[Me,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[We,.47]],deck:[[Me,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[We,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Me,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[We,.96]],shoulder:[[Me,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[We,.72]],deck:[[Me,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[We,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Me,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[We,.6]],shoulder:[[Me,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[We,.4]],deck:[[Me,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[We,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Me,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[We,1]],shoulder:[[Me,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[We,.8]],deck:[[Me,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[We,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Me,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[We,.72]],shoulder:[[Me,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[We,.52]],deck:[[Me,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[We,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Me,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[We,.74]],shoulder:[[Me,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[We,.74]],deck:[[Me,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[We,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Me,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[We,1]],shoulder:[[Me,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[We,.9]],deck:[[Me,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[We,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},Vw=n=>({width:sf(n.width),shoulder:sf(n.shoulder),deck:sf(n.deck)}),Ys=.46,ha=[[1.36,.99],[-1.32,1.05]];function Ww(n){let t=.32;for(let[e]of ha){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Ys+Math.sqrt(s*s-i*i)))}return t}function Xw({width:n,shoulder:t,deck:e},i){let s=n(i),r=Ww(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function ca(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,p)=>{for(let f=e;f<=i;f++)r.push(n[p][f][0]*c,n[p][f][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let p=0;p<a-1;p++){let f=h+u*a+p,g=f+1,y=f+a,m=y+1;c>0?o.push(f,g,y,g,m,y):o.push(f,y,g,g,y,m)}}let l=new ye;return l.setAttribute("position",new Yt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Xx(n,t,e){let i=new gi([...n.map(([r,o])=>new pt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new pt(-r,o))]),s=new Vr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function $x(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Fe().compose(new $(i,s,r),new Gi().setFromEuler(new Ai(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Sr(e)]))}}}var ue=(n,t,e)=>new yn(n,t,e),vn=(n,t,e=16,i=n)=>new Xn(n,i,t,e),$w={};function qw(n){let t=Yx[n],e=Vw(t),{width:i,deck:s}=e,r=$x(),o=[];for(let v=0;v<=72;v++)o.push(Me+(We-Me)*v/72);let a=o.map(v=>Xw(e,v));r.add("trim",ca(a,o,0,3)),r.add("paint",ca(a,o,3,9)),r.add("paint",Xx(a[0],Me,!1)),r.add("paint",Xx(a.at(-1),We,!0));let l=sf(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let d=l(v),b=s(v)-.02,L=Math.max(0,d-b),A=Math.min(1,L/.5);return[[.86-.06*A,b],[.84-.26*A,b+L*.9],[(.84-.26*A)*.86,b+L*.975],[0,b+L]]});r.add("glass",ca(h,c,0,1)),r.add("paint",ca(h,c,1,2));let u=t.front-.72;r.add("paint",ca(h,c,2,3,v=>v>t.glassTail&&v<u)),r.add("glass",ca(h,c,2,3,v=>v<=t.glassTail||v>=u));for(let v of[-1,1]){let d=Math.max(t.glassTail+.1,-.62),b=s(d);r.add("paint",ue(.05,l(d)-b,.11),v*.71,(l(d)+b)/2-.02,d,0,0,v*.42);for(let L of[-.62,.62])r.add("trim",ue(.012,.42,.018),v*(i(L)+.003),.66,L,0,0,v*-.04);r.add("chrome",ue(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let p=i(2.2),f=s(We)-.43;if(r.add("trim",ue(p*1.85,.05,.24),0,.29,2.2),r.add("trim",ue(p*1.1,.1+f*.7,.05),0,.38+f*.3,2.31),n==="Pebble"){for(let v of[-1,1])r.add("chrome",vn(.2,.1,20),v*.56,.82,2.14,Math.PI/2-.12),r.add("head",vn(.155,.1,20),v*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",ue(.5,.03,.03),0,.62,2.32),r.add("chrome",ue(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",ue(p*1.8,.2,.04),0,s(We)-.13,2.3);for(let v of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",vn(.115,.05,18),v,s(We)-.13,2.32,Math.PI/2),r.add("head",vn(.09,.05,18),v,s(We)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",ue(.74,.014,.03),0,s(We)+v,2.325)}else if(n==="Wisp")r.add("head",ue(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",ue(.56,.04,.24),v*p/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",ue(.46,.045,.085),v*p/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",ue(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",ue(.05,.035,.5),v*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let d=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",ue(.2,.035,.05),v*(b-.14),d-.03,t.front-.28),r.add("paint",ue(.14,.085,.1),v*b,d,t.front-.28,0,v*.2)}let g=i(Me),y=s(Me)-.16;if(r.add("trim",ue(g*1.8,.26,.05),0,y-.02,Me-.015),n==="Badger"||n==="Pebble")for(let v of[-1,1])for(let d of[0,.15])r.add("brake",vn(.075,.05,16),v*(g-.2),y-.08+d,Me-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let d=0;d<3;d++)r.add("brake",ue(.15,.16,.04),v*(g-.2-d*.2),y,Me-.045);else{if(r.add("brake",ue(g*1.67,.085,.04),0,y+.02,Me-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",ue(.3,.05,.04),v,y-.08,Me-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",vn(.07,.05,16),v*.62,y-.1,Me-.04,Math.PI/2)}r.add("chrome",ue(.44,.12,.02),0,y-.085,Me-.05),r.add("trim",ue(.34,.05,.02),0,y-.085,Me-.055),r.add("trim",ue(1.7,.14,.3),0,.36,Me+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",ue(.035,.13,.36),v,.31,Me);for(let v of[-.55,.55])r.add("chrome",vn(.095,.2),v,.47,Me-.04,Math.PI/2),r.add("trim",vn(.068,.02),v,.47,Me-.145,Math.PI/2);for(let[v,d]of ha)for(let b of[-1,1])r.add("trim",vn(.25,.04,20),b*(d+.08),Ys,v,0,0,Math.PI/2),r.add("caliper",ue(.07,.14,.2),b*(d+.125),Ys+.15,v);if(n==="Comet"){let v=new gi;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let d=new Os(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});d.translate(0,0,-1.04),d.rotateY(-Math.PI/2),r.add("paint",d,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",ue(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",ue(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",ue(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",ue(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ue(1,.05,.09),0,1.57,.02);for(let d of[-.36,-.12,.12,.36])r.add("trim",ue(.19,.14,.09),d,1.65,.02),r.add("head",ue(.14,.09,.02),d,1.65,.07);for(let d of[-1,1])r.add("trim",ue(.36,.32,.04),d*1.02,.3,-1.92);let v=new Tn(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[d]of ha)for(let b of[-1,1])r.add("trim",v,b*(i(d)-.01),Ys-.02,d)}else if(n==="Thumper"){let v=(d,b,L)=>{for(let A of[-1,1])for(let D=0;D<16;D++){let C=d+(b-d)*D/16,I=d+(b-d)*(D+1)/16,U=L(C),H=L(I);r.add("trim",ue(.2,.012,Math.hypot(I-C,H-U)+.012),A*.2,(U+H)/2+.034,(C+I)/2,-Math.atan2(H-U,I-C))}};v(t.front,We-.06,s),v(t.glassTail,u,d=>l(d)-.03),r.add("paint",ue(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ue(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ue(2,.07,.26),0,s(Me)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ue(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",ue(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",ue(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let v of[-1,1])r.add("chrome",ue(.04,.04,.9),v*.42,1.98,-.3);for(let v of[-.62,0])r.add("chrome",ue(.88,.03,.04),0,2,v);r.add("caliper",ue(.66,.22,.44),0,2.12,-.32);for(let v of[-1,1])r.add("trim",ue(.05,.235,.455),v*.2,2.12,-.32);r.add("trim",vn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Wi(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let d of[-1,1])r.add("paint",ue(.1,.34,1.5),d*1.03,1.05,-1.38),r.add("trim",ue(.13,.04,1.52),d*1.03,1.235,-1.38);r.add("paint",ue(2,.34,.09),0,1.05,-2.1),r.add("trim",ue(1.94,.03,1.42),0,.925,-1.38);for(let d of[-1,1])r.add("trim",vn(.05,.72,10),d*.82,1.52,-.86),r.add("trim",vn(.045,.95,10),d*.82,1.45,-1.18,.72);r.add("trim",vn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let d of[-.54,-.18,.18,.54])r.add("trim",vn(.12,.1,14),d,1.98,-.86,Math.PI/2),r.add("head",vn(.095,.1,14),d,1.98,-.84,Math.PI/2);for(let d of[-.42,.42])r.add("chrome",vn(.04,.62,10),d,.62,2.44);for(let d of[.4,.66,.92])r.add("chrome",vn(.04,d>.9?.9:1.5,10),0,d,2.45,0,0,Math.PI/2);r.add("trim",vn(.05,.95,10),1,1.42,.78),r.add("trim",ue(.13,.13,.16),1,1.9,.82);let v=new Tn(.64,.07,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[d]of ha)for(let b of[-1,1])r.add("trim",v,b*(i(d)-.01),Ys-.02,d);r.add("caliper",vn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Tn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let v=new gi;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let d=new Os(v,{depth:.05,bevelEnabled:!1});d.translate(0,0,-.025),d.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",d,b*.9,.96,-1.65),r.add("paint",vn(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Ys,-.08],[Ys,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,d])=>new pt(v,d)),x=new yl(m,24);x.rotateZ(Math.PI/2);let M=$x(),w=t.spokes,_=new Tn(.29,.035,8,24);_.rotateY(Math.PI/2);for(let v of[-1,1]){M.add("rim",_,v*.19);for(let d=0;d<w*2;d++){let b=(Math.floor(d/2)/w+(d%2?.2:-.2)/w)*Math.PI*2;M.add("rim",ue(.035,.27,.15/w+.006),v*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}M.add("rim",vn(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let T=(v,d)=>{let b=new mr(v,d,12,1,!0);return b.translate(0,d/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:T(.2,2),flameInner:T(.11,1.1)}}var Zx=(n,t)=>new Ae({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:ti,depthWrite:!1,side:Ne}),Yw=Zx(16742942,1.8),Zw=Zx(4175103,2.6),Jw=new Ci({map:Vs(),color:16722462,transparent:!0,opacity:0,blending:ti,depthWrite:!1});function zp(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=rf({color:t,metalness:.75,roughness:.24,envMap:nf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var qx=85,Kw=new Qn({vertexColors:!0});function jw(n,t,e,i){let s=i.uSecond.value,r=new Et,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new Et,c=(u,p,f=0,g=0,y=0,m=1)=>{let x=u.index?u.toNonIndexed():u.clone(),M=x.attributes.position.count,w=new Float32Array(M*3);l.set(p);for(let _=0;_<M;_++)l.toArray(w,_*3);if(p===e)for(let _=0,T=x.attributes.position;_<M;_++)r.copy(l).lerp(s,Gx(i,T.getX(_),T.getY(_),T.getZ(_))).toArray(w,_*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(f,g,y),x.setAttribute("color",new Xe(w,3)),a.push(x)};for(let[u,p]of Object.entries(n.body))o[u]!==void 0&&c(p,o[u],0,t.lift,0);for(let[u,p]of ha)for(let f of[-1,1]){let g=[f*p,Ys*t.wheel,u,t.wheel];c(n.tyre,1052948,...g),c(n.rim,13225430,...g)}let h=new ne(Sr(a).scale(t.size||1,t.size||1,t.size||1),Kw);return h.castShadow=!0,h.visible=!1,a.forEach(u=>u.dispose()),h}function kp(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?qx-10:qx);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function tc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),Hx(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Tr(n=15659509,t=!1,e="Comet"){let i=Yx[e],s=$w[e]||=qw(e),r=new Ce,o=new Ce,a=i.size||1;r.add(o);let l=new Ce;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=rf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=kx(c),u=new _i({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:kw,glass:Vx,chrome:nf,head:Hw,brake:u,caliper:Gw,rubber:Wx};for(let[x,M]of Object.entries(s.body)){let w=new ne(M,p[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let f=[],g=[];for(let[x,M]of ha)for(let w of[-1,1]){let _=new Ce,T=new Ce;_.position.set(w*M*a,Ys*i.wheel*a,x*a),_.scale.setScalar(i.wheel*a),_.add(T);let v=new ne(s.tyre,Wx);v.castShadow=!0;let d=new ne(s.rim,nf);g.push(d),T.add(v,d),r.add(_),f.push({hub:_,spin:T,front:x>0})}let y=[];for(let x of[-.55,.55]){let M=new Ce;M.position.set(x,.47,Me-.14),M.visible=!1,M.add(new ne(s.flameOuter,Yw),new ne(s.flameInner,Zw)),l.add(M),y.push(M)}let m=new Vi(Jw.clone());if(m.position.set(0,s.lamp,Me-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new Ae({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(M=>{M.isMesh&&(M.material=x,M.castShadow=M.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>jw(s,i,c.color,h),body:o,wheels:f,rims:g,flames:y,halo:m,skin:c,brake:u,shiny:[c,Vx,nf]},r}var rs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},eo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Hp={Bronze:1,Silver:2,Gold:3},no=()=>{let n=_t.get("tour");return n&&typeof n=="object"?n:{}},Jx=(n,t)=>{let e=Hp[n]||0;e>(_t.get("rank")||0)&&_t.set("rank",e);let i=no();t.startsWith("tour-")&&e>(i[t]||0)&&_t.set("tour",{...i,[t]:e})},Gp=n=>Object.keys(Hp).find(t=>Hp[t]===n)||"",Qw=()=>(_t.get("wheels")?.length||0)+(_t.get("wheels-isles")?.length||0),Vp=n=>{let t=rs[n].need;if(!t)return!0;let e=Object.values(no());return Qw()>=t.wheels||t.medal&&(_t.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Kx=n=>{let t=rs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Wp=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function jx(n){return Wp.map(t=>{let e=Tr(t.paint,!1,t.body);return tc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Qx(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*ln));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*ln));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+ln/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s],tT(r,t,a,o)}}var of=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function tT(n,t,e,i){let{S:s}=t,r=s.length,o=of(s.map((f,g)=>Rt(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+f.curve*180,-5.5,5.5)),3);for(let f of t.hazards){let g=o[f.i]>=f.off?1:-1,y=3.2;if(Math.abs(o[f.i]-f.off)>y)continue;let m=Math.abs(f.off+g*y)<6?f.off+g*y:f.off-g*y;for(let x=-30;x<=22;x++){let M=f.i+x;if(M<0||M>=r)continue;let w=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Ie(o[M],m,w*w*(3-2*w))}}let a=s.map((f,g)=>[f.pos.x+f.r.x*o[g],f.pos.z+f.r.z*o[g]]),l=a.map((f,g)=>{let y=a[Math.min(g,r-2)],m=a[Math.min(g,r-2)+1];return Math.atan2(m[0]-y[0],m[1]-y[1])}),c=of(l.map((f,g)=>g?Pe(l[g-1],f)/ln:0),3),h=of(c.map((f,g)=>Math.sign(f)*.34*Rt((e[g]*e[g]*Math.abs(f)/(n.corner*i)-.62)/.3,0,1)),5),u=of(e.map((f,g)=>g<r-1?(e[g+1]**2-f*f)/(2*ln):0),2),p=[];for(let f=1;f<r-1;f++)s[f].lift-s[f+1].lift>1&&p.push({at:n.times[f],y:s[f].y,up:(s[f].y-s[f-1].y)/ln*e[f]});n.plan={line:o,h:l,bend:c,slip:h,push:u,v:e,jumps:p,pull:t.biome.gravity||30}}function af(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let u=(h.i-i)*ln,p=Math.sign(u)*Rt((Math.abs(u)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let f=0,g=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let m=y===c?y.side:y.plan.line[y.i]+y.dodge,x=g+h.dodge-m;y!==h&&Math.abs(h.i-y.i)*ln<5.5&&Math.abs(x)<2.7&&(f+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(f?f*5:-h.dodge*.8)*e,-6-g,6-g)}lf(h,t)}}function lf(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Ie(m[s],m[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,u=n.car.userData;n.x=Ie(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ie(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Ie(r.y,o.lift<r.lift-1?r.y:o.y,c)+zn(r,h),f=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/ln;n.air=!1;for(let m of a.jumps){let x=i-m.at,M=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&M>p&&(p=M,f=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let g=a.h[s]+Pe(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(f),g+n.slip,n.air?0:Math.atan(r.bank)),u.body.rotation.z=Rt(n.v*n.v*y/42,-1,1)*.085,u.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,u.brake.emissiveIntensity=n.braking?3.4:2,u.halo.visible=n.braking;for(let m of u.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=Rt(y*9-n.slip*1.1,-.5,.5))}var fi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],ec={Relaxed:.93,Normal:1,Expert:1.05},t_=[10,7,5,3],io="You",Xp=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([io,...Wp.map(e=>e.name)].map(e=>[e,0])),last:[]}),cf=n=>`tour-${fi[n.k].tracks[n.race]}${fi[n.k].how||""}`,ua=n=>n.race>=fi[n.k].tracks.length,eT={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function e_(n,t){let[e,i]=eT[t.medal],s=gn(Bn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*ec[n.level]}function n_(n,t){t.forEach((e,i)=>{n.points[e]+=t_[i]}),n.last=t,n.race++,_t.set("cupNow",ua(n)?null:n)}var $p=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:t_[n.last.indexOf(t)]||0})),so=()=>{let n=_t.get("cups");return n&&typeof n=="object"?n:{}};function i_(n,t){let e=so(),i=fi[n.k].name;t<(e[i]||9)&&_t.set("cups",{...e,[i]:t})}function hf(){let n=_t.get("cupNow"),t=n&&fi[n.k]&&ec[n.level]&&Xp(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ua(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var qp={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function s_(n){let t=so(),e=hf();return fi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?jr(ui[u-1][1]):Je[ui[u-1][1]]).emoji} ${ui[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${qp[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var r_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],nT=[14723374,12174550,12154431];function o_(n){let t=null,e=0,i=new $;function s(){t=new Ce,r_.slice(0,3).forEach(({x:o,h:a},l)=>{ni(3.7,a,5.6,1778227,o,a/2,0,t),ni(3.8,.12,5.7,nT[l],o,a-.04,0,t);let c=aa(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:u,car:p},f)=>{let{x:g,h:y,z:m=0}=r_[f],x=new $(g,y+.02,m).applyAxisAngle(new $(0,1,0),c).add(t.position);u?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var nc=20,uf=["TV","Chase","Low","Above","Free"],a_=["roadside","low","roadside","above","front","roadside","chase","circle"],h_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],l_=10,c_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function u_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,p=0,f=0,g=new $,y=new $;function m(_,T,v){let d=Math.max(0,T),b=1/0;for(let L=d;L<=Math.min(t.n,v);L++){let A=t.S[L].pos,D=(A.x-_[0])**2+(A.z-_[2])**2;D<b&&(b=D,d=L)}return d}let x=(_,T=_.i)=>{let v=t.S[T];return(_.x-v.pos.x)*v.r.x+(_.z-v.pos.z)*v.r.z};function M(_){let T=n.position,v=m([T.x,0,T.z],_.i-10,_.i+10),d=t.S[v],b=x(T,v),L=b-Rt(b,-fe-.3,fe+.3);T.x-=d.r.x*L,T.z-=d.r.z*L,T.y=Math.max(T.y,d.y+zn(d,b)+.5)}function w(_,T,v){h-=v;let d=c==="roadside"&&_.i>f&&Math.hypot(g.x-_.x,g.z-_.z)>46;if(h>0&&!d)return c;let b=L=>t.S.slice(_.i,_.i+L).some(A=>A.tunnel);if(c=a_[l++%a_.length],h=4.2+l*7%5*.4,u=_.h,c==="roadside"){let L=_.i+Math.round(Rt(T*1.5,24,88)/ln),A=l%4<2?1:-1,D=0,C=0;for(let I=0;I<24&&!C;I++){let U=L+(I>>1)*2,H=I%2?-A:A;!t.beside.some(([J,z,N])=>z===H&&Math.abs(J-U)<=N)&&!t.S.slice(Math.max(0,U-30),U+4).some(J=>J.lift)&&(D=U,C=H)}if(!C||D>t.n-3||b(D-_.i+14))c="low";else{let I=t.S[D],U=C*(fe+2.6);g.set(I.pos.x+I.r.x*U,I.pos.y+zn(I,U)+1.8+l%3*.9,I.pos.z+I.r.z*U),f=D,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/nc)},load(_){({track:t,path:e,tape:i=null,hits:s=[]}=_),l=0,this.seek(0)},seek(_){r=Rt(_,0,this.length),a=0,h=0;let T=Math.floor(r*nc);o=i?i[T][0]:m(e[T],0,t.n)},play(_){return this.paused?!1:r>=this.length?(a+=_)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+_*this.speed),!1)},pose(_,T){let v=Math.min(e.length-2,Math.floor(r*nc)),d=Rt(r*nc-v,0,1),b=N=>e[Rt(N,0,e.length-1)],[L,A,D,C]=[v-1,v,v+1,v+2].map(b),I=Math.hypot(D[0]-A[0],D[2]-A[2])>12;_.x=I?A[0]:c_(L[0],A[0],D[0],C[0],d),_.z=I?A[2]:c_(L[2],A[2],D[2],C[2],d),_.y=I?A[1]:Ie(A[1],D[1],d),_.h=A[3]+Pe(A[3],D[3])*d;let U=r>=this.length||I?0:nc;if(_.vx=(D[0]-A[0])*U,_.vz=(D[2]-A[2])*U,_.vy=(D[1]-A[1])*U,!i)return _.i=o=m(A,o-2,o+12),_.drifting=_.air=!1,_.boost=_.steer=_.charge=0,null;let H=i[v],J=i[v+1]||H,z=N=>Ie(H[N],J[N],d);return _.i=H[0],_.drifting=!!H[1],_.boost=H[2],_.air=!!H[3],_.steer=z(4),_.charge=H[5],_.lead=z(6),T.roll=z(7),T.pitch=z(8),T.y=z(9),_.drifting&&(_.h-=_.steer*.2),H.slice(l_).map((N,V)=>z(l_+V))},hitsSoFar:()=>s.filter(_=>_.at<=r),film(_,T){let v=Math.hypot(_.vx,_.vz),d=n.aspect<1?1.35:1;u+=Pe(u,_.h)*(1-Math.exp(-7*T)),p+=T*.3;let b=(D,C,I)=>n.position.set(_.x+Math.sin(D)*C*d,_.y+I,_.z+Math.cos(D)*C*d),L=50;y.set(_.x,_.y+.8,_.z);let A=this.shot==="TV"?w(_,v,T):this.shot.toLowerCase();if(A==="roadside")n.position.copy(g),L=Rt(Math.atan(5.5*d/Math.max(4,g.distanceTo(y)))*115,12,62);else if(A==="chase")b(u+Math.PI,7.4,2.7),y.y+=.5,L=62;else if(A==="low")b(u+Math.PI*(x(_)>0?1.2:.8),5,.75),y.x+=Math.sin(_.h)*3,y.z+=Math.cos(_.h)*3,L=66;else if(A==="front")b(u+.35,6.4,1.3),L=56;else if(A==="above")b(u+Math.PI*.85,19,15),L=44;else if(A==="circle")b(p,9.5,2.6),L=52;else{let{yaw:D,up:C,far:I}=this.free,U=Math.cos(C)*I;n.position.set(_.x+Math.sin(D)*U,_.y+.7+Math.sin(C)*I,_.z+Math.cos(D)*U)}["chase","low","front","circle"].includes(A)&&M(_),n.lookAt(y),n.fov=L,n.updateProjectionMatrix()}}}async function f_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(f=>s.toBlob(f,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(f){if(f.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var fa={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},d_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,p_=()=>Object.fromEntries(Object.entries(fa).map(([n,[,t]])=>[n,[...t]])),Li=p_();{let n=_t.get("keys");n&&Object.keys(fa).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>d_.test(e)))&&(Li=Object.fromEntries(Object.keys(fa).map(t=>[t,n[t].slice(0,2)])))}var ff=n=>Object.keys(Li).find(t=>Li[t].includes(n));function m_(n,t){if(!d_.test(t))return!1;let e=Li[n][0],i=ff(t);return i===n?Li[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Li[i]=Li[i].filter(s=>s!==t),Li[i].length||(Li[i]=[e])),Li[n][0]=t),_t.set("keys",Li),!0}function g_(){Li=p_(),_t.drop(n=>n==="keys")}var x_=null,__=async()=>{try{x_=await navigator.keyboard?.getLayoutMap?.()}catch{}},Yp={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},iT=n=>(!Yp[n]||Yp[n].length===1&&!n.startsWith("Arrow"))&&x_?.get(n)?.toUpperCase()||Yp[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Hn=n=>[...new Set(Li[n].map(iT))];var v_="BOOTSPRINT1.",ro=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,df=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},da=(n,t,e=()=>!1)=>{let i={...df(n)};for(let[s,r]of Object.entries(df(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&ro(r)&&(i[s]=ro(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Zp=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),pf={tour:da,stats:da,eventWins:da,cups:(n,t)=>da(n,t,()=>!0),events:(n,t)=>da(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>da(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Zp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Zp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Zp(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!ro(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])pf[n]=(t,e)=>ro(e)?ro(t)?Math.max(t,e):e:t;var sT=new RegExp(`^(?:${Ql})$`);async function M_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var y_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},rT=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function b_(){let n={best:{}};for(let e in pf){let i=_t.get(e);i!==null&&(n[e]=i)}for(let e of _t.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=_t.get(e);ro(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return v_+(typeof CompressionStream=="function"?"z"+y_(await M_(t,new CompressionStream("deflate-raw"))):"p"+y_(t))}async function S_(n){let t=new RegExp(`${v_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=rT(t[2]);if(t[1]==="z"&&(s=await M_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=df(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in pf)if(e[s]!==void 0&&e[s]!==null){let r=pf[s](_t.get(s),e[s]);r!=null&&_t.set(s,r)}let i=0;for(let[s,r]of Object.entries(df(e.best)).slice(0,1e3)){if(!sT.test(s)||!Array.isArray(r)||!r.every(ro)||r[0]<20||r.length>8)continue;let o=_t.get("best4."+s);o&&o.time<=r[0]||(_t.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var di=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),w_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Yn=()=>w_(new Date),oT=()=>{let n=new Date;return n.setDate(n.getDate()-1),w_(n)};function Jp(){let n=_t.get("streak");return n&&(n.day===Yn()||n.day===oT())?n.n|0:0}function T_(){let n=_t.get("streak");if(n?.day===Yn())return n.n|0;let t=Jp()+1;return _t.set("streak",{day:Yn(),n:t}),t}function A_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function R_(n){let t=new RegExp(`^#race=(${Ql}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Kp(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function C_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var pa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},E_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function I_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",f=[`\u{1F525} ${E_(l,"drift boost")}`,c?`\u{1F4A5} ${E_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${pa[r||""]} ${di(s)}, ${o} place`,a.map(g=>pa[g]).join(""),f.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var D_=n=>{let t=_t.get(n);return t&&typeof t=="object"?t:{}},ma=D_("stats"),gf=D_("goals"),ga=!1;function xf(){let n=Yn();return gf.day!==n&&(gf={day:n,n:{},done:[]}),gf}function xn(n,t=1){let e=xf();ma[n]=(ma[n]||0)+t,e.n[n]=(e.n[n]||0)+t,ga=!0}function ic(n,t){let e=xf();t>(ma[n]||0)&&(ma[n]=t,ga=!0),t>(e.n[n]||0)&&(e.n[n]=t,ga=!0)}function Js(){!ga||Js.off||(ga=!1,_t.set("stats",ma),_t.set("goals",gf))}function jp(){ga=!1,Js.off=!0}var $e=n=>ma[n]||0,Zs=n=>n===1?"":"s",P_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Zs(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Zs(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Zs(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Zs(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Zs(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Zs(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Zs(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Zs(n)} in free roam`,[1,2]],...Object.entries(Je).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Zs(e)} in ${t.label}`,[1,2]])];function _f(){let n=xf(),t=gn(Bn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=P_[Math.floor(t()*P_.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function Qp(){let n=_f().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)xf().done.push(t.i),xn("stars");return n.length&&Js(),n}var oo=()=>Math.floor($e("stars")),aT=()=>(_t.get("wheels")?.length||0)+(_t.get("wheels-isles")?.length||0),mf=(n,t=1)=>Object.entries(no()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,L_=()=>Object.values(so()).filter(n=>n===1).length,lT=[["\u{1F3C1}","First Finish","Finish a race",()=>$e("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>$e("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>$e("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>$e("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>$e("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>$e("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>$e("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>$e("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>$e("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>$e("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>$e("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${ui.length} tracks`,()=>mf(""),ui.length],["\u{1F947}","Golden",`Win gold on all ${ui.length} tracks`,()=>mf("",3),ui.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>mf("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>mf("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",L_,1],["\u{1F451}","Clean Sweep",`Win all ${fi.length} cups`,L_,fi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",aT,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(_t.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>$e("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>$e("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>$e("duels"),10]],sc=()=>lT.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function tm(){let n=_t.get("badges")||[],t=sc().filter(e=>e.won&&!n.includes(e.name));return t.length&&_t.set("badges",[...n,...t.map(e=>e.name)]),t}function N_(){_t.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of _t.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=_t.get(e);i?.path&&_t.set(e,{time:i.time,splits:i.splits})}}var cT={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},rc=[56,20,56],U_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},hT=U_.rain.drops,uT=120,em=30,nm=1400;function F_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(V,k)=>{let B=Math.random()*Math.PI*2,Y=4+Math.random()*7;i.set([Math.cos(B)*Y,Math.sin(B)*Y*.65,k],V*3)};for(let V=0;V<70;V++)r(V,-5-Math.random()*40);let o=new ye;o.setAttribute("position",new Xe(s,3));let a=new fr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Hr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:uT},()=>{let V=new Vi(new Ci({map:Vs(),transparent:!0,depthWrite:!1}));return V.visible=!1,n.add(V),{m:V,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new xi(.38,1);h.rotateX(-Math.PI/2);let u=new ts(h,new Ae({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),nm);u.frustumCulled=!1,u.count=0,n.add(u);let p=[null,null],f=new rn,g=new $,y=new Float32Array(em*6),m=new ye;m.setAttribute("position",new Xe(y,3));let x=new Hr(m,new fr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:ti}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:em},()=>({p:new $,v:new $,life:0})),w=0,_=0,T=0,v=420,d=Float32Array.from({length:v*4},()=>Math.random()),b=new Float32Array(v*3),L=new ye;L.setAttribute("position",new Xe(b,3));let A=new Us({map:Vs(),transparent:!0,depthWrite:!1,opacity:.85}),D=new dr(L,A);D.frustumCulled=!1,D.visible=!1,n.add(D);let C=null,I=0,U=new Float32Array(hT*6),H=new ye;H.setAttribute("position",new Xe(U,3));let J=new Hr(H,new fr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));J.frustumCulled=!1,J.visible=!1,n.add(J);let z=null,N=(V,k)=>(V%k+k)%k;return{air(V){if(z=U_[V]||null,z&&J.material.color.set(z.color).multiplyScalar(z.bright),C=cT[V]||null,!C)return;let[k,B,,,Y,it]=C;A.color.set(k).multiplyScalar(it?2:1),A.size=B*2,A.blending=it?ti:vr,A.needsUpdate=!0,L.setDrawRange(0,Y)},drift(V,k,B,Y){if(J.visible=!!z&&B,I+=V,J.visible){let{box:ut,up:At,speed:te,drift:Wt,tail:ie}=z,ge=Math.floor(z.drops*(Y?.4:1)),ht=[k.x,k.y+At,k.z];H.setDrawRange(0,ge*2);for(let wt=0;wt<ge;wt++){let It=d[wt*2%d.length],Ht=d[(wt*2+1)%d.length],K=d[wt*3%d.length],ct=te*(1+It*.32),nt=[It*97*ut[0]/44+I*Wt[0],Ht*61*ut[1]/22-I*ct,K*83*ut[2]/44+I*Wt[1]];for(let xt=0;xt<3;xt++)nt[xt]=ht[xt]+N(nt[xt]-ht[xt],ut[xt])-ut[xt]/2;U.set([nt[0],nt[1],nt[2],nt[0]+ie[0],nt[1]+ie[1],nt[2]+ie[2]],wt*6)}H.attributes.position.needsUpdate=!0}if(D.visible=!!C&&B,!D.visible)return;let[,,it,Z,mt,,at=0]=C,Ct=[k.x,k.y+2,k.z];for(let ut=0;ut<mt;ut++){let At=d[ut*4],te=d[ut*4+1],Wt=d[ut*4+2],ie=.7+d[ut*4+3]*.6,ge=[At*rc[0]+I*at*ie+Math.sin(I*ie+At*40)*Z,te*rc[1]-I*it*ie,Wt*rc[2]+Math.cos(I*ie*.8+Wt*40)*Z];for(let ht=0;ht<3;ht++)b[ut*3+ht]=Ct[ht]+N(ge[ht]-Ct[ht],rc[ht])-rc[ht]/2}L.attributes.position.needsUpdate=!0},puff(V,k,B,Y,it=0,Z=1,mt=0,at=.7,Ct=2,ut=.6,At=.65){let te=c[w++%c.length];te.m.position.set(V,k,B),te.m.scale.setScalar(ut),te.m.material.color.set(Y),te.m.visible=!0,te.v.set(it,Z,mt),te.life=te.max=at,te.grow=Ct,te.alpha=At},mark(V,k,B,Y){g.set(k,B+.06,Y);let it=p[V];if(!it||it.distanceTo(g)>6){p[V]=g.clone();return}let Z=it.distanceTo(g);Z<.7||(f.position.copy(it).lerp(g,.5),f.lookAt(g),f.scale.set(1,1,Z*1.05),f.updateMatrix(),u.setMatrixAt(_++%nm,f.matrix),u.count=Math.min(_,nm),u.instanceMatrix.needsUpdate=!0,it.copy(g))},lift(){p[0]=p[1]=null},spark(V,k,B,Y,it){let Z=M[T++%em];Z.p.set(V,k,B),Z.v.set(Y+(Math.random()-.5)*9,2+Math.random()*5,it+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(V=>{V.life=0,V.m.visible=!1}),M.forEach(V=>V.life=0),_=u.count=0,this.lift()},streak(V,k,B){if(a.opacity=B,l.visible=B>.01,!!l.visible){for(let Y=0;Y<70;Y++){i[Y*3+2]+=k*V*1.4,i[Y*3+2]>-3&&r(Y,-35-Math.random()*10);let it=i[Y*3],Z=i[Y*3+1],mt=i[Y*3+2];s.set([it,Z,mt,it,Z,mt-k*.06],Y*6)}o.attributes.position.needsUpdate=!0}},update(V){for(let k of c)k.life<=0||(k.life-=V,k.m.position.addScaledVector(k.v,V),k.m.scale.addScalar(k.grow*V),k.m.material.opacity=Math.max(0,k.life/k.max)*k.alpha,k.m.visible=k.life>0);M.forEach((k,B)=>{k.life>0&&(k.life-=V,k.v.y-=22*V,k.p.addScaledVector(k.v,V));let Y=k.life>0?.025:0;y.set([k.p.x,k.p.y,k.p.z,k.p.x-k.v.x*Y,k.p.y-k.v.y*Y,k.p.z-k.v.z*Y],B*6)}),m.attributes.position.needsUpdate=!0}}}function O_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(f,g,y,m)=>{t.save(),t.translate(f,g),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(f,g,y){let m=w=>i/2-(w-f.x)*h,x=w=>s/2-(w-f.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[w,_]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=_;for(let T of c.roads)t.beginPath(),T.forEach(([v,d],b)=>b?t.lineTo(m(v),x(d)):t.moveTo(m(v),x(d))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let _=m(w.px??w.x),T=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&_>-5&&_<i+5&&T>-5&&T<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(_,T,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let v=0;v<=8;v++){let d=w.from+(w.to-w.from)*v/8;t.lineTo(m(Math.sin(d)*w.r),x(Math.cos(d)*w.r))}t.stroke()}}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(m(M.x),7,i-7),Rt(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let _=Rt(m(w.x),5,i-5),T=Rt(x(w.z),5,s-5),v=_===m(w.x)&&T===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(_,T,v?3.6:2,0,Math.PI*2),t.fill()}for(let w of y)t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(m(w.x),7,i-7),Rt(x(w.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,f.h,g)}return{load(f){if(c=f.roam?f:null,c)return;let g=f.S.slice(f.start,f.finish).map(b=>b.pos),y=g.map(b=>b.x),m=g.map(b=>b.z),x=Math.min(...y),M=Math.max(...y),w=Math.min(...m),_=Math.max(...m),T=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,_-w));a=b=>i/2-(b.x-(x+M)/2)*T,l=b=>s/2-(b.z-(w+_)/2)*T;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[b,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=b,v.strokeStyle=L,v.beginPath(),g.forEach((A,D)=>D?v.lineTo(a(A),l(A)):v.moveTo(a(A),l(A))),v.stroke();let d=g.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(d)-5,l(d)-3,10,6)},draw(f,g,y){if(c)return p(f,y,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of g)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(f),l(f),f.h,y)}}}var Ge,Di,dc,ac,lc,cc,im,sm,rm,hc,om,am,lm,cm,hm,uc,fc,yf,Si={muted:!!_t.get("muted"),volume:Rt(_t.get("volume")??.7,0,1)};function vf(n){Object.assign(Si,n),_t.set("muted",Si.muted),_t.set("volume",Si.volume),Di&&(Di.gain.value=Si.muted?0:Si.volume*1.4)}var Gn=(n,t,...e)=>{let i=n==="gain"?Ge.createGain():Ge.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},oc=()=>{let n=Ge.createBufferSource();return n.buffer=dc,n.loop=!0,n.start(),n};function um(){if(Ge)return void(Ge.state==="suspended"&&Ge.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ge=new n,Di=Gn("gain",{}),Di.connect(Ge.destination),vf({}),cc=Gn("lowpass",{frequency:600}),im=Gn("gain",{gain:0}),cc.connect(im).connect(Di),ac=Ge.createOscillator(),ac.type="sawtooth",ac.connect(cc),ac.start(),lc=Ge.createOscillator(),lc.type="square";let t=Gn("gain",{gain:.35});lc.connect(t).connect(cc),lc.start(),uc=Ge.createOscillator(),uc.type="sawtooth",fc=Gn("gain",{gain:0}),yf=Ge.createStereoPanner?.(),uc.connect(Gn("lowpass",{frequency:900})).connect(fc),(yf?fc.connect(yf):fc).connect(Di),uc.start(),dc=Ge.createBuffer(1,Ge.sampleRate,Ge.sampleRate);let e=dc.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;sm=Gn("bandpass",{frequency:1250,Q:14}),rm=Gn("bandpass",{frequency:2100,Q:18}),hc=Gn("gain",{gain:0}),oc().connect(sm).connect(hc),oc().connect(rm).connect(hc),hc.connect(Di),om=Gn("gain",{gain:0}),oc().connect(Gn("highpass",{frequency:2600})).connect(om).connect(Di),lm=Gn("bandpass",{frequency:500,Q:.7}),am=Gn("gain",{gain:0}),oc().connect(lm).connect(am).connect(Di),hm=Gn("bandpass",{frequency:2400,Q:.4}),cm=Gn("gain",{gain:0}),oc().connect(hm).connect(cm).connect(Di)}var B_=()=>({ac:Ge,master:Di,noise:dc,silent:Si.muted||!Si.volume});function on(n,t=.15,e=.08){if(!Ge||Si.muted)return;let i=Ge.createOscillator(),s=Gn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ge.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ge.currentTime+t),i.connect(s).connect(Di),i.start(),i.stop(Ge.currentTime+t)}function z_(){if(!Ge||Si.muted)return;let n=Ge.currentTime,t=Ge.createBufferSource(),e=Gn("bandpass",{Q:1.3}),i=Gn("gain",{gain:0});t.buffer=dc,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Di),t.start(n),t.stop(n+.95)}function Mf(n,t=99,e=0,i=0,s=0){if(!Ge)return;let r=Ge.currentTime,{gear:o,rpm:a}=ju(i*3.6);uc.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),fc.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),yf?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function k_(n,t){Ge&&(hm.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ge.currentTime,.1),cm.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ge.currentTime,.15))}function bf(n,t=0,e=0,i=!1,s=!1){if(!Ge)return;n||Mf(!1);let r=Ge.currentTime,o=(h,u,p=.04)=>h.setTargetAtTime(u,r,p),{gear:a,rpm:l}=ju(t*3.6),c=42+l*118+a*6+(i?22:0);o(ac.frequency,c),o(lc.frequency,c*.5),o(cc.frequency,380+l*900),o(im.gain,n?.04+l*.02:0),o(sm.frequency,1150+e*250+Math.random()*120),o(rm.frequency,2e3+Math.random()*220),o(hc.gain,n?e*.5:0,.05),o(om.gain,n&&s?.07:0,.02),o(lm.frequency,400+t*10),o(am.gain,n?i?.09:t*6e-4:0,.08)}var pc=[0,2,3,5,7,8,10],H_=[0,2,4,5,7,9,11],G_=[0,2,3,5,7,9,10],Sf={woods:{bpm:124,key:45,scale:pc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:G_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:pc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:H_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:pc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:H_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:pc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:G_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:pc,chords:[0,6,3,4],warm:1,swing:.12}},fT=n=>440*2**((n-69)/12);function pm(n,t,e){let i=(m,x)=>{let M=n.createGain();return M.gain.value=m,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,M,w,_,T,v,d=0,b=0,L=.006)=>{let A=n.createOscillator(),D=n.createBiquadFilter(),C=i(0);if(A.type=m,A.frequency.value=x,A.detune.value=b,D.type="lowpass",D.Q.value=1.2,D.frequency.automationRate="k-rate",D.frequency.setValueAtTime(T,M),D.frequency.exponentialRampToValueAtTime(Math.max(90,T*.35),M+w),C.gain.setValueAtTime(1e-4,M),C.gain.linearRampToValueAtTime(_,M+L),C.gain.setValueAtTime(_,M+Math.max(L,w*.55)),C.gain.exponentialRampToValueAtTime(1e-4,M+w),A.connect(D).connect(C).connect(v),d){let I=i(d,a);C.connect(I)}A.start(M),A.stop(M+w+.02)},u=(m,x,M,w,_)=>{let T=n.createBufferSource(),v=n.createBiquadFilter(),d=i(0);T.buffer=e,v.type=w,v.frequency.value=_,d.gain.setValueAtTime(M,m),d.gain.exponentialRampToValueAtTime(1e-4,m+x),T.connect(v).connect(d).connect(o),T.start(m,m*7.3%.5),T.stop(m+x+.02)},p=(m,x)=>{let M=n.createOscillator(),w=i(0);M.frequency.setValueAtTime(150,m),M.frequency.exponentialRampToValueAtTime(46,m+.11),w.gain.setValueAtTime(x,m),w.gain.exponentialRampToValueAtTime(1e-4,m+.24),M.connect(w).connect(o),M.start(m),M.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},f=null,g="";function y(m){let x=gn(Bn("tune "+m)),M=()=>{let T=2+Math.floor(x()*4);return Array.from({length:16},(v,d)=>x()>(d%4===0?.85:d%2===0?.5:.14)?null:(T=Rt(T+Math.floor(x()*5)-2,0,9),T))},[w,_]=[M(),M()];f=[w,w,_,w],g=m,f.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,M,w,_){w!==g&&y(w);let T=Sf[M]||Sf.woods,v=60/T.bpm,d=m%16,b=Math.floor(m/16),L=T.chords[b%4];a.delayTime.setValueAtTime(v*.75,x),d%2&&(x+=T.swing*v/4);let A=(I,U=0)=>fT(T.key+12*U+T.scale[(I%7+7)%7]+12*Math.floor(I/7)),D=[0,2,4,5,7,9,11];if(d===0)for(let I of[0,2,4])for(let U of[-7,7])h("sawtooth",A(L+I,1),x,v*3.95,.022,620*T.warm+_*700,r,0,U,.12);(_>.1||d%2===0)&&h("square",A(L+[0,2,4,7][f.picks[d]],2),x,v*.3,_>.1?.024:.016,(900+_*1500)*T.warm,r,.5),_>.1&&(d%2===0&&h("sawtooth",A(L,d%8===6?1:0),x,v*.42,.1,340+_*260,r),u(x,d%4===2?.09:.03,d%4===2?.05:.022,"highpass",8200)),_>.3&&(d%4===0&&p(x,.42),d%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),b%4===3&&d>12&&u(x,.08,.04+(d-12)*.02,"bandpass",1500));let C=f[b%4][d];if(_>.6&&C!==null&&b%8<4+(_>.85?4:0)){let I=A(L+D[C%7]%7+(C>6?7:0),2);h("triangle",I,x,v*.85,.06,2600,s,.45),h("sawtooth",I,x,v*.7,.014,1900*T.warm,s,.3,6)}},beat:m=>60/(Sf[m]||Sf.woods).bpm/4}}var ao={volume:Rt(_t.get("music")??.5,0,1)},Ef=null,wf=null,xa=null,fm=0,_a=0,dm={place:"woods",seed:"",heat:0,muffled:!1};function mm(n){ao.volume=Rt(n,0,1),_t.set("music",ao.volume),wf&&(wf.gain.value=ao.volume*1.1)}function V_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=B_();if(s){if(Ef||(xa=s.createBiquadFilter(),xa.type="lowpass",xa.frequency.value=12e3,wf=s.createGain(),xa.connect(wf).connect(r),Ef=pm(s,xa,o),mm(ao.volume)),dm.muffled!==i&&xa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),dm.place!==n&&(fm=Math.ceil(fm/16)*16),dm={place:n,seed:t,heat:e,muffled:i},a||!ao.volume||document.hidden||s.state!=="running"){_a=0;return}for(_a<s.currentTime&&(_a=s.currentTime+.05);_a<s.currentTime+.2;)Ef.step(fm++,_a,n,t,e),_a+=Ef.beat(n)}}function W_(n){let t=_t.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Hn("gas").join(" or ")} just before GO`,drift:`Tap ${Hn("drift")[0]}${l?` or ${Hn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Hn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,W("#tip").textContent=o?i[o]:"",W("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,_t.set("learned2",t))},hide:()=>r("")}}var lo=[{title:"Speed up",keys:()=>`Hold ${Hn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Hn("left").join(" or ")} and right with ${Hn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Hn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:"Go faster than 80 km/h first, and keep steering the same way.",need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Hn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Hn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],dT=14,pT=1.3;function X_({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=lo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},lo[e]?.begin?.(l)};return{get at(){return e},steps:lo.length,did(l){i&&i[l]++},update(l,c,h,u){if(e<0&&a(h),e>=lo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=lo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=lo[e],f=p.need(c,i)&&i.secs>1.2,g=f?"Nice!":o(u)+(p.help&&i.secs>dT?" "+p.help:"");g!==r&&(r=g,W("#lesson").className=f?"good":"",W("#lessonStep").textContent=`${e+1} of ${lo.length}: ${p.title}`,W("#lessonText").textContent=g),f&&(s=pT,n(e))}}}function $_(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mT=new Xr(-1,1,1,-1,0,1),gm=class extends ye{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},gT=new gm,Ar=class{constructor(t){this._mesh=new ne(gT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Tf=class extends Ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof On?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new On({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ar(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mc=class extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Af=class extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new pt);this._width=i.width,this._height=i.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tf(ya),this.copyPass.material.blending=Bs,this.timer=new Al}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mc!==void 0&&(o instanceof mc?i=!0:o instanceof Af&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cf=class extends Ni{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var q_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var va=class n extends Ni{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new _n(r,o,{type:Rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new _n(r,o,{type:Rn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=q_;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new On({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(ya.uniforms),this.blendMaterial=new On({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,premultipliedAlpha:!0,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ae,this._fsQuad=new Ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new On({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};va.BlurDirectionX=new pt(1,0);va.BlurDirectionY=new pt(0,1);var gc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var If=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gs.clone(gc.uniforms),this.material=new Jo({name:gc.name,uniforms:this.uniforms,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader}),this._fsQuad=new Ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ll&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xm=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Y_=n=>xm.filter(([t,e],i)=>!i||xm[i-1][0]!==t||Math.min(n,xm[i-1][1])!==Math.min(n,e));function Z_(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Pf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},co=["shadows","glow","shake","particles"];function J_(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function K_({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=_=>({level:_,...Pf[_],shake:s}),o=_t.get("gfx"),a=o&&Pf[o.level]&&co.every(_=>typeof o[_]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(co.map(_=>[_,o[_]]))}:r(J_()),h=null,u=()=>Math.floor(Date.now()/864e5),p=7,f=null;function g(){let _=Y_(devicePixelRatio||1),T=_t.get("autogfx"),v=T&&u()-T.day<p?_.findIndex(([L,A])=>L===T.level&&A===T.sharp):-1,d=v>=0?v:_.findIndex(L=>L[0]===J_()),b=([L,A])=>Object.assign(c,r(L),{sharp:A});b(_[d]),f=v>=0&&T.settled?null:Z_(_,d,(L,A)=>{b(L),_t.set("autogfx",{level:L[0],sharp:L[1],settled:A,day:u()}),M()})}a||g();let y=null,m=null;function x(){y=new Rf(n,new _n(1,1,{type:Rn,samples:4}));let _=new va(new pt(256,256),.55,.4,1.75),T=_.materialHighPassFilter;T.fragmentShader=T.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),T.fragmentShader=T.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Cf(t,e)),y.addPass(_),y.addPass(new If)}function M(){let _=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(_),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(_),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let w=()=>{l=!0,_t.set("gfx",Object.fromEntries(["level",...co].map(_=>[_,c[_]])))};return{settings:c,watch(_){h=_,_(c)},get chosen(){return l},get match(){return co.every(_=>_==="shake"||c[_]===Pf[c.level][_])?c.level:""},pick(_){Object.assign(c,Pf[_],{level:_}),w(),M()},toggle(_,T){c[_]=T,w(),M()},automatic(){l=!1,_t.set("gfx",null),_t.set("autogfx",null),g(),M()},report(_){return!l&&!!f?.report(_)},reflections(_){let T=new kr,[v,d,b]=_.sky.map(N=>new Et(N)),L=new Et(_.ground),A=new Et,D=new $n(20,32,24),C=D.attributes.position,I=[];for(let N=0;N<C.count;N++){let V=C.getY(N)/20;V<0?A.copy(L).multiplyScalar(.45):V<.25?A.lerpColors(b,d,V*4):A.lerpColors(d,v,Math.min(1,(V-.25)*2)),I.push(A.r,A.g,A.b)}D.setAttribute("color",new Yt(I,3)),T.add(new ne(D,new Ae({vertexColors:!0,side:An})));let U=(N,V)=>new Ae({color:new Et(N).multiplyScalar(V)}),H=new ne(new $n(2.6,12,8),U(_.sun,6));H.position.set(8,6,16),T.add(H);for(let N of[-12,12]){let V=new ne(new yn(.5,1.6,22),U(16777215,2));V.position.set(N,9,0),T.add(V)}let J=new sa(n),z=J.fromScene(T,.02);return J.dispose(),T.traverse(N=>{N.geometry?.dispose(),N.material?.dispose()}),m?.dispose(),m=z,m.texture},render(){c.glow?y.render():n.render(t,e)}}}var qe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},_m={roll:[95,11],pitch:[120,13],heave:[190,13]},ir;try{ir=new Xu({canvas:W("#game"),antialias:!0})}catch(n){throw W("#nogl").hidden=!1,n}ir.shadowMap.enabled=!0;ir.shadowMap.type=$r;ir.toneMapping=Yr;ir.toneMappingExposure=1;Xs.anisotropy=ir.capabilities.getMaxAnisotropy();var Ln=new kr,Se=new ai(62,1,.5,1600),Em=new Sl(14478591,5591103,2.3);Ln.add(Em);Ln.add(new Tl(16765600,.35));var ls=new wl(16763024,3.3);Object.assign(ls.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ls.shadow.bias=-4e-4;ls.shadow.normalBias=.03;ls.shadow.radius=1.5;Ln.add(ls,ls.target);var un=K_({renderer:ir,scene:Ln,camera:Se,sun:ls}),Pn=matchMedia("(prefers-reduced-motion: reduce)").matches,uy=O_(W("#map")),_T=Ix(W("#tach")),Oi=rs[_t.get("car")]&&Vp(_t.get("car"))?_t.get("car"):"Comet",Vn=Tr(16777215,!1,Oi);Vn.rotation.order="YXZ";var fy=Tr(16777215,!0);Ln.add(Vn,fy);var Ee=jx(Ln),Ke=F_(Ln,Se),ii={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},wm={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Tm=n=>fi.find(t=>t.prize===n),Wf=n=>!Tm(n)||so()[Tm(n).name]===1,er=ii[_t.get("paint")]&&Wf(_t.get("paint"))?_t.get("paint"):"White",dy=()=>sc().filter(n=>n.won).length,yT=n=>dy()>=wr[n].need,wa=wr[_t.get("pattern")]&&yT(_t.get("pattern"))?_t.get("pattern"):"Plain",Sc=ii[_t.get("second")]&&Wf(_t.get("second"))?_t.get("second"):"Blue",Pa=(n=ii[er],t=wa,e=ii[Sc])=>tc(Vn,n,t,e);Pa();var je={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Am=1/3,si=matchMedia("(pointer: coarse)").matches,Ir=W_(si),vT=n=>{si&&!Pn&&navigator.vibrate?.(n)},as=_t.get("auto")??si,zf=_t.get("help")??!0,tr=_t.get("brakeDrift")??!0,Fi=R_(location.hash),Q=null,$t="menu",Rc={boosts:0,crashes:0},S,Pr,Ec,Ui,Le=0,Ve=0,ws=0,Ta=0,Rm=0,As=0,Ma=null,kf=new $,Wn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ba=0,yc=0,vc=0,Ff=0,ym=0,j_=0,js=0,Mc=0,bc=0,wc=0,Q_=0,Om=!1,se=null,Cc=null,Rr=new Map,MT=Ox(Ln,Se,W("#tags")),qi=null,Tc=()=>se||qi?[]:Ee,La=()=>se?[...se.peers.values()].filter(n=>n.p&&n.k===Q.id):[],Cm=0,pi=(n,t=1.4)=>{W("#msg").textContent=n,Rm=t},Dc=n=>"best4."+n;_t.drop(n=>/^best[23]?\./.test(n));var py=[-1.05,1.05];function Bm(n){if(Q?.id===n)return;Q=n.startsWith("roam")?Ux(Ln,Q,n,e=>Ke.air(e),Ee):Rx(Ln,n,Q),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[Q.biome.storm]||Q.biome.air),Q.roam||Qx(Ee,Q);for(let e of Ee)e.car.visible=!Q.roam&&!se,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!Q.roam),uy.load(Q),ls.color.set(Q.biome.light),Em.color.set(Q.biome.fill[0]),Em.groundColor.set(Q.biome.fill[1]),ls.intensity=3.3*(Q.biome.dim||1);let t=Cc=un.reflections(Q.biome);for(let e of Rr.values())Wm(e,t);for(let e of[Vn,...Ee.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Qr.envMap=t,Qr.needsUpdate=!0,Q.wet&&(Q.wet.envMap=t,Q.wet.envMapIntensity=.8),my(un.settings)}function my({detail:n}){Q&&(Q.extra.visible=n);for(let t of[Vn,...Ee.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}un.watch(my);function Ua(n){let t=Q.S[n];S={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Wn)Wn[e]=0;wc=0,kf.set(S.x-t.t.x*9,S.y+4.2,S.z-t.t.z*9),js=S.h,Mc=0,ba=S.y,yc=vc=Ff=0}var De=null,Xf=o_(Ln),mi=null;function bT(){let n=Fi?.id===Q.id?Fi.ghost:null,t=Object.keys(rs)[n?.car],e=Object.keys(ii)[n?.paint];mi&&(Ln.remove(mi.car),mi=null);let i=t&&e&&Op(n.run,Fi.time,Q);i&&(mi={path:i,colour:e,car:Tr(ii[e],!0,t)},Ln.add(mi.car))}function Dn(n){um(),Bm(n),De&&n!==cf(De)&&(De=null);for(let t of Ee)t.form=De?e_(De,t):1;Xf.hide(),bT(),Zf(),Lm++,gy(n==="lesson"),Ui=Q.roam?null:_t.get(Dc(n)),Rc={boosts:0,crashes:0},W("#split").textContent="",Pr=[],Yf=[],km=[],Ec=[],Le=0,Ve=Q.roam||qi?0:3,ws=0,Ta=Q.start,Ma=null,As=0,Ua(Q.roam?0:Q.start-3),Ke.clear(),Q.roam||af(Ee,Q,0),Uc(),nr=0;for(let t of Ee)Q.roam||(t.car.visible=!se&&!qi),t.ahead=!1;$t="race",an(null),W("#where").textContent=Q.roam?"":(De?`Race ${De.race+1} of ${fi[De.k].tracks.length}: `:"")+Q.name+qf(Q),Q.roam?(Q.moved(),pi("Find the gold wheels",2.2)):qi||pi("3",1),on(440)}function gy(n){document.body.classList.toggle("lesson",n),qi=n?X_({done:()=>{on(660,.12),on(880,.25)},over:()=>{_t.set("lesson",!0),Fa(),an("taught")}}):null}function ST(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;Ua(Q.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),ws=0,Ta=Q.start,Pr=[],Yf=[],Le=0,pi("Round again",1)}function xy(n,t,e){let{nitro:i}=S;Ua(0),Object.assign(S,{x:n,z:t,h:e,nitro:i}),js=e,kf.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),Q.moved(),Ke.clear()}function $f(){let{nitro:n,x:t,z:e}=S;if(Q.roam){let i=Q.nearestRoad(t,e);xy(i.x,i.z,i.h)}else Ua(Ta);S.nitro=n,qi?.did("reset"),on(220),pi(Q.roam?"Back on the road":"Back to checkpoint")}var os=(n,t="")=>{S.boost=Math.max(S.boost,n),S.punch=1,t&&pi(t,.9),ty[t]&&xn(ty[t]),z_()},ty={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Nc(){if(!($t!=="race"||Ve>0)){if(S.nitro<Am-.001){pi("DRIFT TO FILL NITRO",.7),on(150,.08);return}S.nitro=Math.max(0,S.nitro-Am),Ir.learn("nitro"),qi?.did("nitro"),os(Math.min(2.6,Math.max(0,S.boost)+1.3),"NITRO")}}function Lf(n){let t=S.charge;S.drifting=!1,S.charge=0,S.latch=0,!(!n||t<qe.longDrift)&&(Ir.learn("drift"),qi?.did("boost"),Rc.boosts++,t>2.4?os(1.7,"MEGA BOOST"):t>1.7?os(1.2,"SUPER BOOST"):os(.8,"BOOST"))}function Uc(){for(let n of Q.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(Q.S[n.i].t.x,Q.S[n.i].t.z),0)}var nr=0,_y=()=>1+(se?La().filter(n=>n.p[6]>S.i).length:Ee.filter(n=>n.i>S.i).length),Aa=n=>n+(["th","st","nd","rd"][n]||"th");function ET(){if(se)return"";let n=Ee.filter(i=>i.i>S.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Ee].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[S.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function vm(n,t,e,[i,s],r){Wn[t]+=((e-Wn[n])*i-Wn[t]*(Pn?2*Math.sqrt(i):s))*r,Wn[n]+=Wn[t]*r}function yy(n,t,e){if(S.y>t+.25||S.air&&S.y+S.vy*n>t){S.air=!0,S.airTime+=n,S.vy-=(Q.biome.gravity||30)*n,S.y=Math.max(t,S.y+S.vy*n);return}if(S.air&&S.airTime>.25){if(un.settings.particles)for(let i=0;i<10;i++)Ke.spark(S.x,S.y+.2,S.z,S.vx*.6,S.vz*.6);on(90,.2),As=.35,Wn.yV-=Math.min(3.4,-S.vy*.22),Wn.pitchV+=Math.min(.7,-S.vy*.05),Math.abs(Pe(S.h,e))<.25&&S.airTime>.45&&os(.6,"CLEAN LANDING")}S.air=!1,S.airTime=0,S.vy=Rt((t-S.y)/n,-20,15),S.y=t}function vy(n){vm("roll","rollV",Rt(S.latG/42,-1,1)*.085,_m.roll,n),vm("pitch","pitchV",-Rt(S.longG/36,-1,1)*.065,_m.pitch,n),vm("y","yV",S.air?.06:-Math.min(.05,Math.abs(S.longG)*.0012),_m.heave,n)}function wT(n,t){let e=(r,o,a)=>{S.x+=r*a,S.z+=o*a;let l=S.vx*r+S.vz*o;if(l>=0)return;let c=Math.hypot(S.vx,S.vz);S.vx-=r*l,S.vz-=o*l;let h=Math.hypot(S.vx,S.vz),u=c*(1-Rt((-l-4)/80,0,.35));h>1&&h<u&&(S.vx*=u/h,S.vz*=u/h),(t||c>8)&&(S.h+=Math.sign(Pe(S.h,Math.atan2(h>1?S.vx:o,h>1?S.vz:-r)))*3*n),-l>9&&S.scrape<=0&&(on(110,.12),As=Math.min(.5,-l/40),S.scrape=.25)};for(let r of Q.near(S.x,S.z)){let o=S.x-r.x,a=S.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;if(l<c&&l>.01&&S.y<2.5){let h=r.car?Math.sin(r.car.h)*r.car.v:0,u=r.car?Math.cos(r.car.h)*r.car.v:0;S.vx-=h,S.vz-=u,e(o/l,a/l,c-l),S.vx+=h,S.vz+=u,r.car&&Q.traffic.bump(r.car,o/l,a/l)}}let i=Math.hypot(S.x,S.z);i>Q.edge&&e(-S.x/i,-S.z/i,i-Q.edge),yy(n,Q.heightAt(S.x,S.z),Math.atan2(S.vx,S.vz)),vy(n);let s=Q.update(S,n);s?.near?os(.45,"NEAR MISS"):s&&(s.text&&pi(s.text,s.secs),s.more&&Ra(s.more),on(s.tone,.2),s.medal&&xn("events"),s.won&&(xn("duels"),nr=1.2,os(1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>on(r,.18),120+o*110))),s.fresh&&(s.medal===3&&(nr=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>on(r,.18),120+o*110)))),S.wrong=0}function My(n){if(Ve>0){let N=je.gas||as&&si&&je.drift;N&&Ma===null&&(Ma=Ve),N||(Ma=null);let V=Math.ceil(Ve);Ve-=n,Math.ceil(Ve)<V&&(pi(Ve>0?String(Math.ceil(Ve)):"GO",.8),on(Ve>0?440:880,.25),Ve<=0&&Ma!==null&&Ma<.7&&(os(1.1,"PERFECT START"),Ir.learn("start")));return}Le+=n,S.hurt-=n,S.boost-=n,S.scrape-=n,S.tap-=n,S.punch=Math.max(0,S.punch-n*2.5);let t=je.gas||as&&!je.brake;Q.roam&&Q.surface(S);let{S:e,biome:i,roam:s}=Q,r=e[S.i],o=Math.sin(S.h),a=Math.cos(S.h),l=S.vx*o+S.vz*a,c=S.vx*a-S.vz*o,h=Math.hypot(S.vx,S.vz),u=Math.atan2(S.vx,S.vz),p=S.boost>0,f=S.draft>.3,g=rs[Oi],y=qe.top+g.top+(p?qe.boostExtra:0)+(f?6:0),m=Rt((je.left?1:0)-(je.right?1:0)+(je.axis||0),-1,1),x=Math.abs(m)>.2?Math.sign(m):0;if(S.steer+=(m-S.steer)*Math.min(1,n*10),S.air)S.yaw=S.steer*.7,S.lead=0,S.h+=S.yaw*n;else{if(!S.drifting&&(je.drift||je.brake&&tr||S.tap>0)&&x!==0&&l>qe.driftFrom&&(S.drifting=!0,S.latch=x,S.kick=.16,S.loose=0,S.charge=0),S.drifting&&(je.drift&&x!==0&&(S.latch=x),S.loose=x===S.latch||je.drift?0:S.loose+n,l<14?Lf(!1):S.loose>(x===-S.latch?.12:.25)&&Lf(!0)),S.drifting&&Math.abs(S.steer)>.3){let at=n*(.6+.4*Math.abs(S.steer)),Ct=S.charge;S.charge+=at,S.nitro=Math.min(1,S.nitro+at*qe.fill*(g.fill||1)),Ct<qe.longDrift&&S.charge>=qe.longDrift&&on(990,.09,.05)}let N=S.drifting;t&&(l<-.5?l+=qe.brake*n:l+=(qe.accel*g.accel*(1-Rt(l/y,0,1)**2.2)+1)*n),p&&l<y&&(l=Math.min(y,l+30*n)),f&&t&&(l+=7*n),je.brake&&(l-=(l>1?N?9:qe.brake:l>-12?14:0)*n),!t&&!je.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(Q.n,S.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[S.i].t.x*o+e[S.i].t.z*a));let V=r.patch?i.grip*g.loose:qe.grip*g.grip*(i.slick||1);N&&(V=Math.min(V,qe.driftGrip));let k=c*(1-Math.exp(-V*n));if(c-=k,N){let at=Math.max(0,l)*Math.tan(qe.slip),Ct=Math.abs(c)-at;Ct>0&&(c=Math.sign(c)*at,k+=Math.sign(k)*Ct),l+=Math.abs(k)*.55}let B=Rt(l/12,-1,1);t&&l>=-.5&&B<.4&&(B=.4);let Y=S.steer*(N?qe.driftTurn:qe.turn)*B/(1+Math.max(0,l-24)*.013);if(S.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,N&&(s||(Y+=(e[Math.min(Q.n,S.i+6)].curve*Math.max(0,l)-Y)*qe.assist),Y-=Math.sign(S.lead)*Math.max(0,Math.abs(S.lead)-.3)*qe.steady),zf&&!s&&!N){let at=e[Math.min(Q.n,S.i+5)].t,Ct=Pe(Math.atan2(at.x,at.z),S.h);Math.sign(Ct)===Math.sign(Y)&&Math.abs(Ct)<1.5&&(Y*=Rt(1-(Math.abs(Ct)-.22)/.3,0,1))}let it=Ie(qe.turnInSlow,qe.turnInFast,Rt(Math.abs(l)/qe.top,0,1));S.yaw+=(Y-S.yaw)*(1-Math.exp(-it*n));let Z=S.yaw;N&&S.kick>0&&(Z+=S.latch*qe.kick,S.kick-=n);let mt=Pe(Math.atan2(r.t.x,r.t.z),S.h);!s&&N&&Math.abs(mt)>1.05&&Math.sign(Z)===Math.sign(mt)&&(Z=S.yaw=0),S.h+=Z*n}S.vx=o*l+a*c,S.vz=a*l-o*c,S.x+=S.vx*n,S.z+=S.vz*n;let M=Math.hypot(S.vx,S.vz),w=S.air||Ve>0?0:Rt((M-h)/n,-45,45),_=S.air||h<3?0:Rt(M*Pe(u,Math.atan2(S.vx,S.vz))/n,-45,45);if(S.longG+=(w-S.longG)*Math.min(1,n*14),S.latG+=(_-S.latG)*Math.min(1,n*14),s)return wT(n,t);let T=S.i,v=1/0;for(let N=Math.max(0,S.i-8);N<=Math.min(Q.n,S.i+12);N++){let V=(e[N].pos.x-S.x)**2+(e[N].pos.z-S.z)**2;V<v&&(v=V,T=N)}S.i=T;let d=e[T],b=Math.atan2(d.t.x,d.t.z),L=(S.x-d.pos.x)*d.r.x+(S.z-d.pos.z)*d.r.z,A=(S.x-d.pos.x)*d.t.x+(S.z-d.pos.z)*d.t.z,D=fe-.55;if(S.rub=Math.max(0,S.rub-n*.8),Math.abs(L)>D){let N=Math.sign(L),V=L-N*D;S.x-=d.r.x*V,S.z-=d.r.z*V;let k=S.vx*d.r.x+S.vz*d.r.z;if(k*N>0){let B=Math.hypot(S.vx,S.vz),Y=Math.abs(k),it=S.vx*d.t.x+S.vz*d.t.z,Z=Math.sign(it)||(Math.cos(Pe(S.h,b))<0?-1:1);it=Z*Math.max(Math.abs(it),B*(1-Rt((Y-4)/80,0,qe.railHit))),S.rub=Math.min(1,S.rub+n*2.6),it-=Z*Math.max(0,Math.abs(it)-qe.railSpeed)*S.rub**1.5*qe.railDrag*n,S.vx=d.t.x*it,S.vz=d.t.z*it;let mt=b+(Z<0&&B>12?Math.PI:0),at=Pe(S.h,mt),Ct=N*(Math.sin(S.h)*d.r.x+Math.cos(S.h)*d.r.z)>.05;Y>7&&Ct?S.h+=at*.7:(Ct||B<8)&&(t||B>8)&&(S.h+=Math.sign(at)*Math.min(Math.abs(at),2.8*n)),Y>9&&S.scrape<=0&&(on(110,.12),As=Math.min(.5,Y/40)),Y>22&&S.drifting&&Lf(!1)}Math.hypot(S.vx,S.vz)>8&&(S.scrape=.12,un.settings.particles&&Math.random()<n*90&&Ke.spark(S.x+d.r.x*N*.9,S.y+.5,S.z+d.r.z*N*.9,S.vx*.5,S.vz*.5)),L=N*D}if(T===0&&A<0){S.x-=d.t.x*A,S.z-=d.t.z*A,S.vx=S.vz=0;let N=Pe(S.h,b);t&&(S.h+=Math.sign(N)*Math.min(Math.abs(N),2.8*n))}let C=e[Rt(T+(A>=0?1:-1),0,Q.n)],I=Rt(Math.abs(A)/ln,0,1),U=(Math.abs(C.lift-d.lift)>1?d.y:d.y+(C.y-d.y)*I)+zn({bank:d.bank+(C.bank-d.bank)*I},L);yy(n,U,b),vy(n);for(let N of Q.pads)!S.air&&Math.hypot(N.x-S.x,N.z-S.z)<3&&S.boost<.9&&os(1.1,"BOOST PAD");for(let N of Q.hazards){let V=Math.hypot(N.x-S.x,N.z-S.z),k=S.y-N.y<1.6;if(!N.hit&&k&&V<2.3){N.hit=!0,N.fly={x:S.vx*.7,y:9,z:S.vz*.7},km.push({at:Le,hz:N,fly:{...N.fly}});let B=rs[Oi].tough?.85:.55;S.vx*=B,S.vz*=B,S.hurt=1,S.boost=0,Lf(!1),As=.6,Rc.crashes++,pi("CRASH!"),on(70,.35,.14),vT(60)}else if(!N.hit&&!N.passed&&S.i>N.i&&(N.passed=!0,k&&V<4.2&&Math.hypot(S.vx,S.vz)>30&&(os(.45,"NEAR MISS"),un.settings.particles)))for(let B=0;B<9;B++)Ke.spark((S.x+N.x)/2,S.y+.5+Math.random(),(S.z+N.z)/2,S.vx*.7,S.vz*.7)}af(Ee,Q,n,S.i,se?null:S);for(let N of Tc())N.i>S.i+2?N.ahead=!0:N.ahead&&S.i>N.i+2&&(N.ahead=!1,xn("passed"),pi(`Passed ${N.name}!`,.9),on(600,.12));let H=!1;for(let N of Tc()){let V=(N.x-S.x)*o+(N.z-S.z)*a,k=Math.abs((N.x-S.x)*a-(N.z-S.z)*o);V>3&&V<18&&k<2.2&&l>30&&(H=!0)}let J=S.draft;S.draft=H?S.draft+n:Math.max(0,S.draft-n*2),J<=.3&&S.draft>.3&&pi("SLIPSTREAM",.8),S.draft>1.6&&(os(.9,"SLINGSHOT"),S.draft=0);for(let N of Tc()){let V=S.x-N.x,k=S.z-N.z,B=Math.hypot(V,k);if(B<2.5&&B>.01&&Math.abs(S.y-N.car.position.y)<2){let Y=(2.5-B)*.5;S.x+=V/B*Y,S.z+=k/B*Y,As=Math.max(As,.12)}}if(qi){if(T>=Q.cps[ws]&&(Ta=Q.cps[ws++]),qi.update(n,{speed:Math.hypot(S.vx,S.vz),steer:S.steer,drifting:S.drifting},S,{touch:si,auto:as,pad:Om}),$t!=="race")return}else if(ws<Q.cps.length&&T>=Q.cps[ws]){Ta=Q.cps[ws];let N=Ui?.splits?.[ws];Ec.push(Le),ws++,pi(`Checkpoint ${ws} \xB7 ${Aa(_y())}`);let V=Le-(N||Ee[0].times[Ta]),k=V<0;if(W("#split").textContent=`${k?"\u2212":"+"}${Math.abs(V).toFixed(2)}`,!N){let B=document.createElement("span");B.textContent=" to gold",W("#split").append(B)}W("#split").className=k?"gain":"loss",Cm=3,on(k?780:560)}S.wrong=Math.abs(Pe(S.h,b))>2&&Math.hypot(S.vx,S.vz)>3?S.wrong+n:0,S.wrong>1&&pi(si?"WRONG WAY":`WRONG WAY  (${Hn("reset")[0]} to reset)`,.3);let z=Math.floor(Le*20);for(;Pr.length<=z;)Pr.push([+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2),+Vm().toFixed(3)]),Yf.push(h_(S,Wn,Ee));T>=Q.finish&&(qi?ST():TT())}var qf=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),zm="",Hf="";function TT(){$t="done",Sy=1.5;let n=!Ui||Le<Ui.time,t=1+(se?La().filter(u=>u.time&&u.timeOn===Q.id&&u.time<Le).length:Ee.filter(u=>u.i>=Q.finish).length);n&&_t.set(Dc(Q.id),{time:Le,splits:Ec,path:Pr});let e=Ee.find(u=>Le<=u.finishTime)?.medal;Jx(e,Q.id),xn("races"),xn("in-"+Q.biomeName),t===1&&xn("wins"),e&&xn("medals"),e==="Gold"&&xn("golds"),Rc.crashes||xn("clean"),Q.biome.storm&&xn("storm"),Q.mirror&&xn("mirror"),Q.id===Yn()&&(xn("daily"),_t.get("streak")?.day!==Yn()&&xn("days"));let i=[...Ee].reverse().find(u=>u.finishTime<Le);nr=1.6,W("#resTitle").textContent=e&&!De?`${e} medal, ${Aa(t)} place`:`${Aa(t)} place`,W("#resTime").textContent=di(Le);let s=Ui&&Math.abs(Le-Ui.time)<.005;W("#resNote").textContent=s?`Exactly your best (${di(Ui.time)})`:n?Ui?`New best, ${(Ui.time-Le).toFixed(2)} s faster`:"First finish on this track":`+${(Le-Ui.time).toFixed(2)} s off your best (${di(Ui.time)})`,W("#resGoal").textContent=i?`Only ${(Le-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",W("#resMedals").replaceChildren(...Ee.map(u=>Ry(u,Le<=u.finishTime,`${u.medal}
${di(u.finishTime)}`)));let r=C_(Ec,Le,Ee,[...Q.cps,Q.finish]);W("#resPace").textContent=r.map(u=>pa[u]).join(" "),W("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),W("#resWhere").textContent=`${Je[Q.biomeName].emoji} ${Q.name}${qf(Q)}`,De&&n_(De,[{name:io,at:Le},...Ee.map(u=>({name:u.name,at:Le+(u.finishTime-u.clock)/u.form}))].sort((u,p)=>u.at-p.at).map(u=>u.name)),IT(),AT();let o=A_(Ec,Le,Ui);W("#resSplits").replaceChildren(...o.map((u,p)=>{let f=document.createElement("li"),g=Math.abs(u)<.005;return f.className=g?"":u<0?"gain":"loss",f.textContent=`Part ${p+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,f})),W("#resSplits").hidden=!o.length;let a=Q.id===Yn()?T_():0;W("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Fi?.id===Q.id?Le-Fi.time:null;W("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Kp(Q.id,Le);zm=I_({game:Xi.gameName,id:Q.id,name:Q.name,emoji:Q.biome.emoji,time:Le,medal:e,place:Aa(t),pace:r,...Rc,days:a,link:c});let h=(u,p)=>Object.keys(u).indexOf(p).toString(36);Hf=Q.id&&Kp(Q.id,Le,`${h(rs,Oi)}${h(ii,er)}${Fp(Pr,Le,Q)}`),W("#shareGhost").textContent="Send my ghost",W("#shareGhost").hidden=!Hf,W("#share").textContent="Share result",se&&se.done(Q.id,+Le.toFixed(2)),Dm(),an("results"),[523,659,784].forEach((u,p)=>setTimeout(()=>on(u,.2),p*130))}var Mm=0,Df=0,ey=0;function by(n){if($t!=="race"||Ve>0)return;let t=Math.hypot(S.vx,S.vz),e=t*n/1e3;if(xn("km",e),xn("secs",n),Q.roam&&xn("roamKm",e),ic("top",t*3.6),S.drifting&&!S.air?(Mm+=n,xn("drift",n),ic("longDrift",Mm)):S.drifting||(Mm=0),S.air?(Df+=n,Df>.25&&xn("air",n),ic("longAir",Df)):Df=0,(ey-=n)<0){ey=1;for(let i of Qp())Ra(`\u2B50 Goal done: ${i.text}`,!0)}}var Im=0,Ra=(n,t=!1)=>{W("#toast").textContent=n,Im=4,t&&on(1040,.18,.05)};function AT(){let n=[...Qp().map(t=>`\u2B50 Goal done: ${t.text}`),...tm().map(t=>`${t.icon} New badge: ${t.name}`)];W("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),W("#resNews").hidden=!n.length,Js()}var fn="",Yf=[],km=[],Cr=null,Sy=0,Be=u_(Se);Pn&&(Be.shot="Chase");var Ey=0;function wy(n,t={path:Pr,tape:Yf,hits:km,time:Le}){if(n!=="photo"&&!Cr){if(t.path.length<40)return;Ey=t.time,Cr={car:{...S},clocks:Ee.map(e=>e.clock),aside:Ee.map(e=>e.dodge)},Be.load({track:Q,...t}),Ke.clear(),Uc(),nr=0}fn=n}function Zf(){Cr&&(Object.assign(S,Cr.car),Ee.forEach((n,t)=>{n.clock=Cr.clocks[t],n.dodge=Cr.aside[t],Q.roam||lf(n,Q)}),Ke.clear()),fn="",Cr=null,Be.paused=!1}function RT(n){Be.play(n)&&(Ke.clear(),Uc());let t=Be.pose(S,Wn);Ee.forEach((e,i)=>{e.clock=t?t[i]:Be.time,e.dodge=t?t[i+Ee.length]:0,lf(e,Q)});for(let{hz:e,fly:i}of Be.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});fn==="watch"&&document.activeElement!==W("#filmAt")&&(W("#filmAt").value=Be.time),W("#filmTime").textContent=di(Be.time)}function Hm(n,t){wy(n,t),fn===n&&(W("#film").dataset.how=n,W("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",W("#filmAt").max=Be.length,W("#filmNote").textContent="Drag the picture to look around",Fc(),an("film"))}function Gm(){if(fn==="photo")return fn="",an("pause");if($t==="menu")return Fa(),zy(),an("records");Pn||se?Zf():fn="back",an("results")}function Fc(){W("#filmPlay").textContent=Be.paused?"Play":"Pause",W("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Be.speed]}`,W("#filmShot").textContent=`Camera: ${Be.shot}`}var CT=()=>{fn==="watch"&&Be.shot!=="Free"&&(Be.shot="Free",Be.free.yaw=Math.atan2(Se.position.x-S.x,Se.position.z-S.z),Fc())},Of=(n,t,e=1)=>{CT();let i=Be.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function IT(){W("#resCup").hidden=!De,W("#again").textContent=De?ua(De)?"To the podium":"Next race":"Race again",De&&(W("#resCupName").textContent=`${fi[De.k].name}, ${ua(De)?"final points":`after race ${De.race} of ${fi[De.k].tracks.length}`}`,W("#resCupList").replaceChildren(...$p(De).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===io&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function Ty(n){let t=hf();if(se){W("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}De=t?.k===n?t:Xp(n,W("#cupLevel").value),Dn(cf(De))}function PT(){let n=$p(De),t=1+n.findIndex(o=>o.name===io),{name:e,prize:i}=fi[De.k],s=so()[e]===1;Zf(),i_(De,t),_t.set("cupLevel",De.level),$t="podium";let r=Xf.show(Q,n.map(o=>o.name===io?{me:!0}:{car:Ee.find(a=>a.name===o.name).car}));Object.assign(S,{x:r.x,y:r.y,z:r.z,h:r.h,i:Q.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),bc=0;for(let o in Wn)Wn[o]=0;Ke.clear(),nr=t<4?6:0,W("#podTitle").textContent=`${qp[t]||"\u{1F3C1}"} ${Aa(t)} in the ${e}`,W("#podText").textContent=t===1?s?`You won it again, on ${De.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,W("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===io&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),W("#podAgain").onclick=(o=>()=>Ty(o))(De.k),De=null,Ny(),an("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>on(o,.3),a*170))}function Ay(){W("#cupList").replaceChildren(...s_(Ty)),W("#cupLevel").value=ec[_t.get("cupLevel")]?_t.get("cupLevel"):"Normal",W("#cupNote").textContent=hf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Ry(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Vm=(n=S)=>n.h+(n.drifting?n.steer*.2:0);function Wm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=un.settings.detail?1:0}function LT(n,t){let e=new Set;for(let a of fn&&fn!=="photo"?[]:La()){let l=Rr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(Ln.remove(l),l=null),l||(l=Tr(ii[a.paint],!1,a.car),l.userData.kind=a.car,Ln.add(l),Rr.set(a.id,l),Cc&&Wm(l,Cc),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,tc(l,ii[a.paint],a.pattern,ii[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&zp(l,eo[a.rims][0]));let[h,u,p,f,g,y]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+g*m,M=p+y*m,w=Math.hypot(x-l.position.x,M-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ie(l.position.x,x,w),Ie(l.position.y,u,w),Ie(l.position.z,M,w)),l.rotation.y+=Pe(l.rotation.y,f)*w;for(let _ of l.userData.wheels)_.spin.rotation.x+=Math.hypot(g,y)*n/.52;e.add(a.id)}let i=$t==="race"||$t==="paused"||$t==="done",s=mi?.car.visible?[{id:"ghost",name:"Their ghost",colour:wm[mi.colour],x:mi.car.position.x,y:mi.car.position.y,z:mi.car.position.z,h:mi.car.rotation.y}]:[],r=Q.roam&&$t==="race"&&(Q.events.target||Q.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];MT.update(i&&(!fn||fn==="photo")?La().map(a=>{let l=Rr.get(a.id);return{id:a.id,name:Da(a),colour:wm[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],S,n);for(let[a,l]of Rr)l.visible=e.has(a)&&$t!=="menu",(se&&!se.peers.has(a)||!se)&&(Ln.remove(l),Rr.delete(a))}function Da(n){let t=i=>`${i.paint} ${i.car}`,e=se?[{id:se.id,paint:er,car:Oi},...se.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function Cy(){let n=document.createElement("li");n.textContent=`You: ${Da({id:se?.id,paint:er,car:Oi})}`;let t=se&&[...se.peers.values()].find(e=>e.k);W("#mpFollow").hidden=!t,W("#mpWins").textContent=Iy(),t&&(W("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),W("#mpList").replaceChildren(n,...se?[...se.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Da(e)}`,i}):[])}var Ca={},Pm=0,Lm=0,Iy=()=>se&&Object.keys(Ca).length?`Wins so far: you: ${Ca.me||0}${[...se.peers.values()].map(n=>`, ${Da(n)}: ${Ca[n.id]||0}`).join("")}`:"";function Dm(){let n=se&&!Q.roam?[...se.peers.values()].filter(e=>e.time&&e.timeOn===Q.id):[];if(W("#resFriends").hidden=!n.length,!(se&&!Q.roam&&$t==="done"?La().some(e=>!(e.time&&e.timeOn===Q.id)):!0)&&n.length&&Pm!==Lm&&!n.some(e=>e.counted)){Pm=Lm;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Le.toFixed(2)?e.id:"me";Ca[i]=(Ca[i]||0)+1}W("#resWins").textContent=Iy();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!se;W("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Da(e)}: ${di(e.time)}`,i}))}var DT=(n=Cr?.car||S)=>({k:$t==="menu"||!n?"":Q.id,p:n?[n.x,n.y,n.z,Vm(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ts(n){let t=!!(Xi.multiplayer.url&&Xi.multiplayer.key),e=_t.get("mpAge");W("#mpWho").hidden=!t,W("#mpAge").hidden=!t||e!==null,W("#mpOut").hidden=!t||!!se||e!==!0,W("#mpIn").hidden=!se,W("#mpRoom").textContent=se?se.code:"",n!==void 0?W("#mpNote").textContent=n:t?e===!1&&(W("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):W("#mpNote").textContent="Playing with friends isn't switched on yet.",Cy()}var ny=null,Nm=0,Sa=null,NT=()=>ny||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{ny=null,e.remove(),t()},document.head.append(e)});async function Py(n){if(_t.get("mpAge")!==!0)return;Ly(),Ts("Joining\u2026");let t=++Nm,e;try{e=await NT()}catch{return Ts("Can't load the friends part of the game. Check your connection and try again.")}t!==Nm||se||(se=e.joinRoom(Xi.multiplayer,n,{paint:er,car:Oi,pattern:wa,second:Sc,rims:uo},{paint:Object.keys(ii),car:Object.keys(rs),pattern:Object.keys(wr),second:Object.keys(ii),rims:Object.keys(eo)},DT,{players(){Cy()},go(i){$t==="race"&&Q.id===i&&!Q.roam||Dn(i)},done(){$t==="done"&&Dm()},news(i,s){Ra(`${Da(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Up[s]}`}`),on(s==="out"?330:740,.1,.05),$t==="done"&&Dm()},status(i){i==="full"?(se=null,Ts(`That room is full (${4} players).`)):Ts(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Sa?Ra("Connection to your friends lost. Trying again\u2026"):i==="in"&&Sa===!1&&Ra("Back with your friends"),i==="in"?Sa=!0:Sa&&(Sa=!1)}}),Ts("Joining\u2026"))}function Ly(){Nm++,Sa=null,Ca={},Pm=0;let n=se;se=null,n?.leave(),Ts("")}function iy(n,t){let e=Math.max(0,Le-Vf)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=($t==="race"||$t==="paused")&&Ve<=0&&!!r,n.visible&&(n.position.set(Ie(s[0],r[0],o),Ie(s[1],r[1],o),Ie(s[2],r[2],o)),n.rotation.y=s[3]+Pe(s[3],r[3])*o)}function UT(n,t,e,i){if(Q.roam)return Math.atan((Q.heightAt(n+e*1.4,t+i*1.4)-Q.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=Q.S[Math.max(0,S.i-1)],r=Q.S[Math.min(Q.n,S.i+1)];return s.lift>r.lift+1?wc:Math.atan((r.y-s.y)/(2*ln))*(s.t.x*e+s.t.z*i)}function FT(n,t){if(!Q.roam)for(let e of Tc()){let i=Math.abs(e.i-S.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&$t==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Pn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!un.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of py)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,Q.S[e.i].patch?Q.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Ic(n,t){let e=Math.hypot(S.vx,S.vz),i=$t==="race"||!!fn,s=S.boost>0&&i,r=Math.sin(S.h),o=Math.cos(S.h),a=Vn.userData;Vn.position.set(S.x,S.y,S.z),Vn.rotation.y=Vm();let l=Pn?.5:1;a.body.rotation.z=Rt(Wn.roll,-.12,.12)*l,a.body.rotation.x=Rt(Wn.pitch+(S.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(Wn.y,-.22,.1)*l;for(let z of Q.hazards)z.fly&&z.hit&&$t!=="paused"&&(z.mesh.position.x+=z.fly.x*n,z.mesh.position.y+=z.fly.y*n,z.mesh.position.z+=z.fly.z*n,z.fly.y-=24*n,z.mesh.rotation.x+=9*n,z.mesh.position.y<-60&&(z.fly=null));let c=je.brake&&$t==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,bc=Ie(bc,S.air?0:Math.atan(Q.S[S.i].bank),Math.min(1,n*10)),Vn.rotation.z=bc,wc=Ie(wc,S.air?Math.atan(S.vy/Math.max(20,e))*.6:UT(S.x,S.z,r,o),Math.min(1,n*14)),Vn.rotation.x=-wc;for(let z of a.flames)z.visible=s,s&&z.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Pn?1:.75+Math.random()*.6);let{particles:h,shake:u}=un.settings,p=!!Q.biome.storm,f=!Q.roam&&!!Q.S[S.i].tunnel;for(let z of a.wheels)z.spin.rotation.x+=e*n/.52,z.front&&(z.hub.rotation.y=Rt(S.steer*.42-(S.drifting?S.lead*.9:0),-.5,.5));if(i&&!S.air&&Ve<=0){let z=!S.drifting&&Math.abs(S.steer)>.8&&e>32;if(py.forEach((N,V)=>{let k=S.x-r*1.32+o*N,B=S.z-o*1.32-r*N,Y=S.y+Math.sin(bc)*N;S.drifting&&Ke.mark(V,k,Y,B),h&&(S.drifting?(Math.random()<n*40&&Ke.puff(k,Y+.35,B,S.charge>2.4?16743092:S.charge>1.7?16755797:S.charge>=qe.longDrift?8837375:16053752,-S.vx*.1,1.4,-S.vz*.1,.7,2.5,.7,.42),S.charge>=qe.longDrift&&Math.random()<n*14&&Ke.spark(k,Y+.1,B,S.vx*.55,S.vz*.55)):p&&e>16&&!Q.S[S.i].tunnel?Math.random()<n*e*.5&&Ke.puff(k,Y+.25,B,Q.biome.dust,S.vx*.35,1.6,S.vz*.35,.5,3,.4,.3):Q.S[S.i].patch&&e>10?Math.random()<n*25&&Ke.puff(k,Y+.3,B,Q.biome.dust,-S.vx*.08,1,-S.vz*.08):z&&Math.random()<n*40&&Ke.puff(k,Y+.25,B,14672874,S.vx*.6,.7,S.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(je.gas||as)&&!je.brake)for(let N of[-.55,.55])Math.random()<n*10&&Ke.puff(S.x-r*2.45+o*N,S.y+.47,S.z-o*2.45-r*N,11449792,S.vx*.86,.4,S.vz*.86,.24,1.2,.2,.3)}if((!S.drifting||S.air||!i)&&Ke.lift(),Ke.streak(n,e,Pn||$t!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,S.draft>.1?.8:0)),nr>0&&!Pn&&h){nr-=n;for(let z=0;z<3;z++)Ke.puff(S.x+r*12+(Math.random()-.5)*14,S.y+6+Math.random()*3,S.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Se.position,!f&&!Pn&&(h||!!Q.biome.storm),!h);let g=$t==="race"||fn==="watch"&&!Be.paused;if(k_(g||$t==="menu"?Q.biome.storm:"",f),p&&h&&i&&Ve<=0){for(let z of Tc())if(Math.abs(z.i-S.i)<45&&Math.random()<n*14){let N=Q.S[z.i].t;Ke.puff(z.x-N.x*1.6,z.car.position.y+.4,z.z-N.z*1.6,Q.biome.dust,N.x*14,1.8,N.z*14,.55,3.4,.5,.3)}}$t!=="paused"&&FT(n,i&&Ve<=0),iy(fy,Ui?.path),mi&&iy(mi.car,mi.path);let y=Se.aspect<1?1.3:1,m=ho==="Far"?1.6:1,x=(8.4+(s&&!Pn?1.2:0))*y*m,M=S.drifting?S.h+Pe(S.h,Math.atan2(S.vx,S.vz))*.5:S.h;if(Pn||$t!=="race")js=M,Mc=0;else for(let z=n;z>0;z-=.01){let N=Math.min(.01,z);Mc+=(Pe(js,M)*200-Mc*24)*N,js+=Mc*N}let w=new $(S.x-Math.sin(js)*x,S.y+3.35*y*m,S.z-Math.cos(js)*x);kf.lerp(w,1-Math.exp(-11*n)),Se.position.copy(kf);let _=S.vx*o-S.vz*r,T=!Pn&&$t==="race";for(let z=n;z>0;z-=.01){let N=Math.min(.01,z);Ff+=(((T?Rt(-_*.09,-1.7,1.7):0)-vc)*55-Ff*11)*N,vc+=Ff*N,yc+=((S.y+(T?Wn.y*2.2:0)-ba)*110-yc*15)*N,ba+=yc*N}T||(ba=S.y,yc=0),Se.position.x+=Math.cos(js)*vc,Se.position.z-=Math.sin(js)*vc,Se.position.y=ba+3.35*y*m,As=Math.max(0,As-n*1.6);let v=u?As+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(Se.position.x+=(Math.random()-.5)*v,Se.position.y+=(Math.random()-.5)*v,Se.lookAt(S.x+r*6,Ie(S.y,ba,.5)+1.5,S.z+o*6),ho==="Bonnet"&&$t!=="menu"){let z=Math.sin(M),N=Math.cos(M);Se.position.set(S.x+z*.8,S.y+1.62,S.z+N*.8),Se.position.x+=(Math.random()-.5)*v*.4,Se.position.y+=(Math.random()-.5)*v*.4,Se.lookAt(S.x+z*14,S.y+1.1,S.z+N*14)}if($t==="podium")Xf.film(Se,n);else if(Xm){Ea+=Pn?0:n*.35;let z=Se.aspect<1?9.5:7.4;Se.position.set(S.x+Math.sin(S.h+Ea)*z,S.y+2.3,S.z+Math.cos(S.h+Ea)*z),Se.lookAt(S.x,S.y+.75,S.z)}else if($t==="menu"){Ea+=Pn?0:n*.13;let z=S.h+Math.sin(Ea)*.55-.35,N=Se.aspect<1?17:13;Se.position.set(S.x+r*3+Math.sin(z)*N,S.y+2.6,S.z+o*3+Math.cos(z)*N),Se.lookAt(S.x+r*3,S.y+1.1,S.z+o*3)}Fy(fn!=="watch"&&["podium","menu","done"].includes($t)),ym=Ie(ym,Pn||$t!=="race"?0:Rt(Wn.roll,-.1,.1)*.45,Math.min(1,n*6)),Se.rotateZ(-ym);let d=Pn?64:62+Rt(e/qe.top,0,1.2)**1.5*17+(s?7+S.punch*9:0);Se.fov=Ie(Se.fov,d,Math.min(1,n*(s&&S.punch>.5?10:5))),Se.updateProjectionMatrix(),fn&&Be.film(S,n),LT(n,performance.now()),Q.sky.position.set(Se.position.x,0,Se.position.z),Q.roam&&Q.frame(S,$t==="paused"?0:n,!!se,un.settings.level==="low",()=>{on(392,.35,.05),on(494,.35,.05)});for(let z of Ee)z.car.visible&&kp(z.car,Se);for(let z of Rr.values())z.visible&&kp(z,Se);for(let z of Q.slices)z.visible=z.userData.z-S.z>-350&&z.userData.z-S.z<750;ls.position.set(S.x-38,S.y+44,S.z-28),ls.target.position.set(S.x,S.y,S.z),W("#time").textContent=di(Le);let b=Q.roam?Q.events.line||Q.traffic.line:"";W("#event").textContent!==b&&(W("#event").textContent=b),Cm>0&&(Cm-=n)<=0&&(W("#split").textContent="");let L=W("#lights"),A=$t==="race"&&!Q.roam&&Le<.8?Ve>0?String(3-Math.ceil(Ve)+1):"go":"";L.dataset.n!==A&&(L.dataset.n=A),L.classList.toggle("now",Ve>0&&Ve<.7);let D=Math.round(e*3.6);W("#speed").textContent=D,W("#gear").textContent=_T.draw(D,s,n),W("#place").textContent=Q.roam?Q.count():Aa(_y()),(j_-=n)<=0&&(j_=.2,W("#gap").textContent=$t==="race"&&Ve<=0&&!Q.roam?ET():""),W("#progress").style.width=Rt((S.i-Q.start)/(Q.finish-Q.start),0,1)*100+"%";let C=S.nitro>=Am-.001&&$t==="race"&&Ve<=0;W("#charge").style.width=S.nitro*100+"%",W("#meter").classList.toggle("ready",C),W("#tNitro").classList.toggle("ready",C);let I=C?si?"NITRO READY":Om?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Hn("nitro")[0].toUpperCase()}`:"NITRO";W("#meterName").textContent!==I&&(W("#meterName").textContent=I),W("#rush").classList.toggle("on",s&&!Pn);let U=0,H=Rt(Math.round(e*1.8/ln),25,70);for(let z=S.i+8;z<Math.min(Q.n,S.i+H);z++)if(Math.abs(Q.S[z].curve)>.016){U=Math.sign(Q.S[z].curve);break}($t!=="race"||Ve>0)&&(U=0),U!==Q_&&(Q_=U,W("#turn").textContent=U?U>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",U&&on(U>0?700:760,.07,.045)),$t==="race"&&!qi?Ir.update({counting:Ve>0,bend:U,speed:e,drifting:S.drifting,ready:S.charge>=qe.longDrift,nitro:C}):Ir.hide(),uy.draw(S,se?La().map(z=>({x:z.p[0],z:z.p[2],paint:parseInt(wm[z.paint].slice(1),16)})):Q.roam?Q.traffic.dots:Ee,ii[er]);let J=S.drifting&&!S.air?Rt(.35+Math.abs(Pe(S.h,Math.atan2(S.vx,S.vz)))*1.2,0,1):0;bf(g,e,J,s,$t==="race"&&S.scrape>0),OT(g&&Ve<=0,n,r,o),Dy()}var xc=0;function OT(n,t,e,i){let s=99,r=null,o=se?[...Rr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(S.vx,S.vz)})):Q.roam?Q.traffic.heard:Ee.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-S.x,c.z-S.z);h<s&&(s=h,r=c)}if(!r||!n){Mf(!1),xc=0;return}let a=r.x-S.x,l=r.z-S.z;Mf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,xc&&t>0&&Math.abs(xc-s)<6?(xc-s)/t:0),xc=s}var _c=0;function Dy(){let n=Q.roam?.3:Rt((S.i-Q.start)/(Q.finish-Q.start),0,1),t=$t==="podium"?.9:$t==="paused"?_c:$t!=="race"?0:Ve>0?.2:S.boost>0||S.charge>1?1:n>.8?.9:.4+n*.4;_c+=(t-_c)*(t>_c?.05:.01),V_(Q.roam?Q.placeAt(S):Q.biomeName,Q.id,_c,$t==="paused")}function an(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&W(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Xm&&HT(n==="garage"),n==="title"&&Q&&BT()}function BT(){let n=_t.get(Dc(Q.id)),t=Fi?.id===Q.id,e=n&&Ee.find(r=>n.time<=r.finishTime)?.medal,i=Je[Q.biomeName];W("#trackName").textContent=`${i.emoji} ${Q.id===Yn()?"Today: ":""}${Q.name}, ${i.label}${qf(Q)}`,W("#bestLine").textContent=n?`Your best on this track: ${di(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",W("#titleMedals").replaceChildren(...Ee.map(r=>Ry(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${di(r.finishTime)}`)));let s=Jp();W("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",W("#challenge").hidden=!t,t&&(W("#challenge").textContent=`You've been challenged: beat ${di(Fi.time)} on this track.${Fi.ghost?" Their ghost will race you.":""}`),W("#daily").textContent=t?"Race the challenge":"Race today's track",W("#lessonOpen").hidden=t||$e("races")>0||!!_t.get("lesson"),W("#toToday").hidden=!t||Q.id===Yn()}function Fa(){Zf(),Js(),$t="menu",De=null,gy(!1),Xf.hide(),Bm(Fi?.id||Yn()),Ua(Q.start-3),Le=0,Ke.clear(),af(Ee,Q,0),Uc(),nr=0,an("title")}var Jf=()=>{if($t==="race"){Js(),$t="paused";for(let n in je)je[n]=!1;an("pause")}},Kf=()=>{$t==="paused"&&($t="race",an(null))};document.title=`${Xi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Xi.gameName);var Ny=()=>W("#paints").replaceChildren(...Object.entries(ii).map(([n,t])=>{let e=document.createElement("button"),i=Wf(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===er),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Pa(t),W("#paintNote").textContent=i?"":`Win the ${Tm(n).name} to unlock ${n} paint.`,!!i){er=n,_t.set("paint",n),se?.change({paint:n});for(let s of W("#paints").children)s.ariaPressed=String(s===e)}},e}));Ny();var zT=()=>{let n=dy();W("#patterns").replaceChildren(...Object.entries(wr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===wa),i.onclick=()=>{if(Pa(void 0,t),W("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){wa=t,_t.set("pattern",t),se?.change({pattern:wa}),W("#seconds").hidden=t==="Plain";for(let r of W("#patterns").children)r.ariaPressed=String(r===i)}},i})),W("#seconds").hidden=wa==="Plain",W("#seconds").replaceChildren(...Object.entries(ii).filter(([t])=>Wf(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Sc),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Sc=t,_t.set("second",t),Pa(),se?.change({second:Sc});for(let s of W("#seconds").children)s.ariaPressed=String(s===i)},i}))},uo=eo[_t.get("rims")]&&oo()>=eo[_t.get("rims")][1]?_t.get("rims"):"Chrome",jf=n=>{(n!=="Chrome"||Vn.userData.rimSkin)&&zp(Vn,eo[n][0])},kT=()=>W("#rims").replaceChildren(...Object.entries(eo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=oo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===uo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(jf(n),W("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${oo()}. Daily goals earn them.`,!!s){uo=n,_t.set("rims",n),se?.change({rims:uo});for(let r of W("#rims").children)r.ariaPressed=String(r===i)}},i}));jf(uo);function Uy(){W("#cars").replaceChildren(...Object.entries(rs).map(([n,t])=>{let e=document.createElement("button"),i=Vp(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Oi),e.onclick=()=>{if(!i){$m(n),sy(n),W("#carNote").textContent=Kx(n);return}GT(n),Uy(),W("#cars [aria-pressed=true]").focus()},e})),sy(Oi)}function sy(n){let t=rs[n];W("#carNote").textContent=t.about,W("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Xm=!1,Ea=0;function HT(n){Xm=n,Ea=.6;for(let t of Ee)t.car.visible=!n&&!Q?.roam&&!se;n?(Uy(),kT(),zT(),W("#paintNote").textContent=W("#rimNote").textContent=W("#patternNote").textContent=""):($m(Oi),Pa(),jf(uo))}function Fy(n){if(!n){Se.view?.enabled&&Se.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=W(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return Fy(!1);t>e?Se.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Se.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function GT(n){$m(n),n!==Oi&&(Oi=n,_t.set("car",n),se?.change({car:n}))}var ry=Oi;function $m(n){if(n===ry)return;ry=n;let t=Vn;Vn=Tr(ii[er],!1,n),Vn.position.copy(t.position),Vn.rotation.copy(t.rotation),Pa(),jf(uo),Ln.remove(t),Ln.add(Vn),Cc&&Wm(Vn,Cc),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Bf=["Chase","Far","Bonnet"],ho=Bf.includes(_t.get("view"))?_t.get("view"):"Chase",Oy=()=>{W("#view").textContent=`Camera: ${ho}`};function By(){ho=Bf[(Bf.indexOf(ho)+1)%Bf.length],_t.set("view",ho),Oy(),$t==="race"&&pi(`${ho} camera`,.8)}W("#view").onclick=By;Oy();W("#daily").onclick=()=>Dn(Fi?.id||Yn());W("#roam").onclick=()=>Dn("roam");W("#isles").onclick=()=>Dn("roam-isles");W("#tourOpen").onclick=()=>{qm(),an("tour")};W("#podDone").onclick=()=>{Fa(),Ay(),an("cups")};W("#garageOpen").onclick=()=>an("garage");W("#cupsOpen").onclick=()=>{Ay(),an("cups")};W("#cupLevel").append(...Object.keys(ec).map(n=>new Option(n,n)));W("#cupLevel").onchange=n=>_t.set("cupLevel",n.target.value);W("#recordsOpen").onclick=()=>{zy(),an("records")};function zy(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};W("#starCount").textContent=`You have ${oo()} star${oo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,W("#goalList").replaceChildren(..._f().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;W("#totals").replaceChildren(...[["Races",$e("races")],["First places",$e("wins")],["Distance",`${$e("km").toFixed($e("km")<10?1:0)} km`],["Time driving",e($e("secs"))],["Top speed",`${Math.floor($e("top"))} km/h`],["Longest drift",`${$e("longDrift").toFixed(1)} s`],["Longest jump",`${$e("longAir").toFixed(1)} s`],["Near misses",$e("near")],["Rivals passed",$e("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=sc();W("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,W("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=_t.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=no(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];W("#bestNone").hidden=!!o.length,W("#bestRuns").replaceChildren(...o.map(a=>{let l=_t.get(Dc(a)),c=ql(a),h=n("li",""),u=`${c.name}${qf({mirror:c.mirror,biome:c.storm?jr(c.place):{}})}`;h.append(n("span",`${Je[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?pa[Gp(r[a])]+" ":""}${di(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${u}`,p.onclick=()=>Dn(a),h.append(p),l.path){let f=n("button","Watch");f.ariaLabel=`Watch ${u}`,f.onclick=()=>{Bm(a),Ua(Q.start),Hm("watch",{path:l.path,time:l.time})},h.append(f)}return h}))}var Gf=!1,Pc=!1,oy=()=>(Gf?"m":"")+(Pc?"s":"");W("#tourMirror").onclick=()=>{Gf=!Gf,qm()};W("#tourStorm").onclick=()=>{Pc=!Pc,qm()};function qm(){let n=no(),t=Object.fromEntries(ui.map((e,i)=>`tour-${i+1}${oy()}`).filter(e=>n[e]).map(e=>[e,n[e]]));W("#tourMirror").ariaPressed=String(Gf),W("#tourStorm").ariaPressed=String(Pc),W("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${ui.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,W("#tourList").replaceChildren(...ui.map(([e,i],s)=>{let r=`tour-${s+1}${oy()}`,o=document.createElement("button"),a=_t.get(Dc(r)),l=Gp(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",VT(c,r),h.textContent=`${(Pc?jr(i):Je[i]).emoji} ${e}`,u.textContent=a?`${l?pa[l]+" ":""}${di(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${Je[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{se?.go(r),Dn(r)},o}))}function VT(n,t){let e=Ax(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,u-h),f=y=>o/2-(y.x-(l+c)/2)*p,g=y=>o/2-(y.z-(h+u)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=m,i.beginPath(),i.moveTo(f(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(f(e[x]),g(e[x]),(f(e[x])+f(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(f(e.at(-1))-5,g(e.at(-1))-5,10,10)}W("#mpOpen").onclick=()=>{an("mp"),Ts(""),Ts()};W("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));W("#ageGo").onclick=()=>{let n=+W("#ageMonth").value,t=+W("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){W("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);_t.set("mpAge",i>=13),W("#ageYear").value="",W("#ageMonth").value="",W("#mpNote").textContent="",Ts(),W("#mp h2").focus()};W("#mpCreate").onclick=()=>Py(Fx());var ky=()=>{let n=Np(W("#mpCode").value);n?Py(n):W("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};W("#mpJoin").onclick=ky;W("#mpCode").onkeydown=n=>{n.key==="Enter"&&ky()};W("#mpLeave").onclick=Ly;W("#mpFollow").onclick=()=>{let n=se&&[...se.peers.values()].find(t=>t.k);n&&Dn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Up.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(se){se.say(e),Ra(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));W("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${se.code}`:se.code;try{await navigator.clipboard.writeText(t),W("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{W("#mpNote").textContent=t}};W("#mpTrack").append(new Option("Today's track",""),...ui.map(([n,t],e)=>new Option(`${Je[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>W("#mpTrack").value?W("#mpTrack").value+(W("#mpMirror").checked?"m":"")+(W("#mpStorm").checked?"s":""):Yn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])W(n).onclick=()=>{let e=t();se?.go(e),Dn(e)};addEventListener("pagehide",()=>{Js(),se?.leave()});W("#toToday").onclick=()=>{Fi=null,Fa()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Dn("lesson");W("#taughtRace").onclick=()=>Dn(Yn());W("#random").onclick=()=>Dn("practice-"+Math.random().toString(36).slice(2,8));var Ym=()=>De?ua(De)?PT():Dn(cf(De)):(se?.go(Q.id),Dn(Q.id));W("#again").onclick=Ym;W("#restart").onclick=()=>Dn(Q.id);W("#resume").onclick=Kf;async function Hy(n,t){if(si&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{W("#resNote").textContent=t}}W("#watch").onclick=()=>{Be.paused=!1,Hm("watch")};W("#events").onclick=()=>{WT(),an("eventList")};W("#eventsBack").onclick=()=>an("pause");function WT(){W("#eventRows").replaceChildren(...Q.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{xy(n.x,n.z,n.h),Kf(),pi(n.name,1.6)},t.append(e,i,r),t}))}W("#photo").onclick=()=>{Be.shot="Free",Be.free.yaw=S.h+2.6,Hm("photo")};W("#filmBack").onclick=Gm;W("#filmPlay").onclick=()=>{Be.paused=!Be.paused,Fc()};W("#filmSpeed").onclick=()=>{Be.speed={1:.5,.5:.25,.25:1}[Be.speed],Fc()};W("#filmShot").onclick=()=>{Be.shot=uf[(uf.indexOf(Be.shot)+1)%uf.length],Fc()};W("#filmAt").oninput=n=>{Be.seek(+n.target.value),Ke.clear(),Uc()};W("#filmSnap").onclick=async()=>{un.render();let n=[Xi.gameName,Q.name+(Q.mirror?" (mirrored)":""),fn==="watch"&&di(Ey)].filter(Boolean).join(", ");W("#filmNote").textContent=await f_(ir.domElement,n,`boot-sprint-${Q.id}.png`,si)};{let n=new Map,t=W("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Of(-r*.008,o*.006):n.size===2&&Of(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Of(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}W("#share").onclick=n=>Hy(n.currentTarget,zm);W("#shareGhost").onclick=n=>Hy(n.currentTarget,Hf);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Fa():an(n.dataset.go));W("#mute").textContent=Si.muted?"Sound off":"Sound on";W("#mute").onclick=n=>{vf({muted:!Si.muted}),n.currentTarget.textContent=Si.muted?"Sound off":"Sound on",n.currentTarget.blur()};var ay=document.querySelectorAll("input.vol");for(let n of ay)n.value=Math.round(Si.volume*100),n.oninput=()=>{vf({volume:n.value/100});for(let t of ay)t.value=n.value},n.onchange=()=>on(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(ao.volume*100),n.oninput=()=>{mm(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,um,{capture:!0});W("#auto").checked=as;W("#steerHelp").checked=zf;W("#brakeDrift").checked=tr;W("#auto").onchange=n=>{Zm(n.target.checked),_t.set("auto",as)};W("#steerHelp").onchange=n=>{zf=n.target.checked,_t.set("help",zf)};W("#brakeDrift").onchange=n=>{tr=n.target.checked,_t.set("brakeDrift",tr),Ir.words(si,as,tr)};function Zm(n){as=n,W("#auto").checked=n,document.body.classList.toggle("auto",n),Ir.words(si,as,tr)}Zm(as);W("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Jf()};function Qf(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===un.match);for(let n of co)W("#gfx-"+n).checked=un.settings[n];W("#gfxAuto").hidden=!un.chosen,W("#gfxNote").textContent=un.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${un.settings.level[0].toUpperCase()+un.settings.level.slice(1)}. It steps down if the race runs slowly.`}var Gy=()=>{Qf(),an("gfx")},Jm=()=>an($t==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=Gy;W("#gfxBack").onclick=Jm;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{un.pick(n.dataset.preset),Qf()};for(let n of co)W("#gfx-"+n).onchange=t=>{un.toggle(n,t.target.checked),Qf()};W("#gfxAuto").onclick=()=>{un.automatic(),Qf(),W("#gfxBack").focus()};var fo=null;function po(n=""){W("#keyRows").replaceChildren(...Object.entries(fa).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Hn(t).join(" or "),o.textContent=fo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{fo=t,po(`Press the new key for "${e}". Esc cancels.`),W(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),W("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Hn(t.dataset.key).join(" or ");Ir.words(si,as,tr)}function XT(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=fo,e=fa[t][0];fo=null,n.code==="Escape"?po("Nothing changed."):po(m_(t,n.code)?`"${e}" is now ${Hn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),W(`#keyRows [data-action=${t}]`).focus()}W("#keysOpen").onclick=()=>{po(),an("keys")};W("#keysReset").onclick=()=>{fo=null,g_(),po("The keys are back to how they started.")};W("#keysBack").onclick=W("#savesBack").onclick=()=>{fo=null,Gy()};po();__().then(()=>po());var Um=!1;W("#savesOpen").onclick=()=>{Um=!1,W("#wipe").textContent="Delete everything saved",W("#saveNote").textContent="",W("#saveText").value="",an("saves")};W("#saveCopy").onclick=async()=>{Js();let n=await b_();W("#saveText").value=n;try{await navigator.clipboard.writeText(n),W("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{W("#saveText").select(),W("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};W("#saveLoad").onclick=async()=>{let n=await S_(W("#saveText").value);if(n<0)return void(W("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");W("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,jp(),setTimeout(()=>location.reload(),1400)};W("#wipe").onclick=()=>{if(!Um){Um=!0,W("#wipe").textContent="Press again to delete it all",W("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}jp(),_t.drop(()=>!0),location.reload()};var Vy=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(W("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Gm():e&&n.target!==W("#filmAt")?(n.preventDefault(),Of(...e)):n.code==="Space"&&fn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),W("#filmPlay").click());return}if(fo)return void XT(n);if(n.code==="Escape")return W("#gfx").classList.contains("on")?Jm():void($t==="paused"?Kf():Jf());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if($t==="done")return Ym();if($t==="menu"&&W("#title").classList.contains("on"))return Dn(Fi?.id||Yn())}if($t!=="race"&&$t!=="done")return;let t=ff(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!(De&&$t==="done"))return Dn(Q.id);if($t==="race"){if(t==="camera")return By();if(t==="reset"&&Ve<=0)return $f();if(t==="nitro"){n.preventDefault(),n.repeat||Nc();return}Vy.includes(t)&&(je[t]=!0,n.preventDefault(),si&&Wy(!1),!n.repeat&&(t==="drift"||t==="brake"&&tr)&&(S.tap=.2))}}});addEventListener("keyup",n=>{let t=ff(n.code);Vy.includes(t)&&(je[t]=!1)});addEventListener("blur",Jf);addEventListener("contextmenu",n=>{$t==="race"&&n.preventDefault()});function Wy(n){n===si&&document.body.classList.contains("touch")===n||(si=n,document.body.classList.toggle("touch",n),Zm(_t.get("auto")??n))}si&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Wy(!0)},{capture:!0});var $T=$_(je,n=>{if(W("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Gm();return}n==="pause"?W("#gfx").classList.contains("on")?Jm():$t==="paused"?Kf():Jf():n==="reset"&&$t==="race"&&Ve<=0?$f():n==="nitro"?Nc():n==="ok"&&($t==="done"||$t==="menu"&&W("#title").classList.contains("on"))&&($t==="done"?Ym():Dn(Fi?.id||Yn()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),je[n.dataset.k]=e,e&&S&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&tr)&&(S.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var mo=W("#steer"),Fm=mo.querySelectorAll("b"),Lc=null,Xy=n=>{let t=mo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);je.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Fm[0].classList.toggle("on",je.axis>0),Fm[1].classList.toggle("on",je.axis<0)},qT=n=>{if(n.pointerId===Lc){Lc=null,je.axis=0;for(let t of Fm)t.classList.remove("on")}};mo.addEventListener("pointerdown",n=>{n.preventDefault(),Lc=n.pointerId,mo.setPointerCapture?.(Lc),Xy(n)});mo.addEventListener("pointermove",n=>{n.pointerId===Lc&&Xy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])mo.addEventListener(n,qT);mo.addEventListener("contextmenu",n=>n.preventDefault());W("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Nc()});W("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());W("#tNitro").onclick=n=>{n.detail===0&&Nc()};W("#tReset").onclick=()=>{$t==="race"&&Ve<=0&&$f()};var Nf=0,Uf=0;function YT(n){$t==="race"&&(++Nf<=0||(Uf+=Math.min(1,n),!(Nf<120&&Uf<3)&&(Nf=un.report(Nf/Uf)?-30:0,Uf=0)))}var Ia=!!_t.get("fps"),bm=0,Sm=performance.now();W("#fps").hidden=!Ia;W("#gfx-fps").checked=Ia;W("#gfx-fps").onchange=n=>{Ia=n.target.checked,_t.set("fps",Ia),W("#fps").hidden=!Ia};function ZT(n){bm++,!(n-Sm<500)&&(Ia&&(W("#fps").textContent=`${Math.round(bm*1e3/(n-Sm))} fps`),bm=0,Sm=n)}var Na=1/120,ly=performance.now(),Ac=0,Vf=0,cy=0,Ks=null,Qs=Ee.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function JT(){Ks={P:S,x:S.x,y:S.y,z:S.z,h:S.h},Ee.forEach((n,t)=>Qs[t].from.copy(Qs[t].to)),My(Na),by(Na),Ee.forEach((n,t)=>{Qs[t].to.copy(n.car.position),Qs[t].from.distanceToSquared(Qs[t].to)>16&&Qs[t].from.copy(Qs[t].to)})}function KT(n,t){if($t!=="race"||Ks?.P!==S||Math.hypot(S.x-Ks.x,S.z-Ks.z)>4)return Vf=0,Ic(n,t);let e=Ac/Na,{x:i,y:s,z:r,h:o}=S;Vf=Na-Ac,S.x=Ie(Ks.x,i,e),S.y=Ie(Ks.y,s,e),S.z=Ie(Ks.z,r,e),S.h=Ks.h+Pe(Ks.h,o)*e,Q.roam||Ee.forEach((a,l)=>a.car.position.lerpVectors(Qs[l].from,Qs[l].to,e)),Ic(n,t),Object.assign(S,{x:i,y:s,z:r,h:o})}function $y(n){let t=(n-ly)/1e3,e=Math.min(.1,t);for(ly=n,Ac+=e,Om=$T(),YT(t),ZT(n);Ac>=Na;)$t==="race"&&JT(),Ac-=Na;$t==="done"&&!fn&&!se&&!Pn&&(Sy-=e)<0&&wy("back"),fn==="photo"?(Ic(0,n),bf(!1,0)):fn?(RT(e),Ic(Be.paused?0:e*Be.speed,n)):$t!=="paused"?KT(e,n):(bf(!1,0),Dy()),Rm>0&&(Rm-=e)<=0&&(W("#msg").textContent=""),Im>0&&(Im-=e)<=0&&(W("#toast").textContent=""),($t!=="paused"||fn||(cy-=e)<=0)&&(un.render(),cy=1/6),requestAnimationFrame($y)}N_();tm();Fa();var hy=location.hash.startsWith("#room=")&&Np(location.hash);hy&&(W("#mpCode").value=hy,an("mp"),Ts(Xi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame($y);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:je,step:n=>{My(n),by(n)},start:Dn,rivals:Ee,nitro:Nc,get P(){return S},get track(){return Q},get state(){return $t},get clock(){return Le},gfx:un,skip:()=>{Ve=0},respawn:$f,get share(){return zm},get ghostLink(){return Hf},get guest(){return mi},get rec(){return Pr},packGhost:Fp,unpackGhost:Op,makeBand:pm,get cup(){return De},add:xn,most:ic,goals:_f,badges:sc,total:$e,stars:oo,reel:Be,get film(){return fn},get late(){return Vf},camera:Se,renderer:ir,scene:Ln,draw:Ic});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
