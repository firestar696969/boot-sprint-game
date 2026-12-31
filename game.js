(()=>{var em=0,uf=1,nm=2;var pr=1,im=2,go=3,Gs=0,hn=1,Ue=2,ds=0,Vs=1,wn=2,ff=3,df=4,sm=5;var mr=100,rm=101,om=102,am=103,lm=104,cm=200,hm=201,um=202,fm=203,pf=204,mf=205,dm=206,pm=207,mm=208,gm=209,xm=210,_m=211,vm=212,ym=213,Mm=214,cc=0,hc=1,uc=2,Jr=3,fc=4,dc=5,pc=6,mc=7,Da=0,Sm=1,bm=2,$i=0,Na=1,Ua=2,Fa=3,gr=4,Oa=5,Ba=6,za=7;var gf=300,ps=301,Ws=302,ka=303,Ha=304,Ns=1e3,ki=1001,gc=1002,$e=1003,Wc=1004;var xf=1005;var Nn=1006,Em=1007;var xr=1008;var qn=1009,_f=1010,vf=1011,xo=1012,Xc=1013,Ii=1014,Fn=1015,un=1016,qc=1017,Yc=1018,_r=1020,yf=35902,Mf=35899,Sf=1021,bf=1022,Pi=1023,Gi=1026,Zi=1027,$c=1028,Zc=1029,Xs=1030,Jc=1031;var Kc=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,jc=35840,Qc=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,qa=37490,ah=37491,lh=37808,ch=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,_h=37818,vh=37819,yh=37820,Mh=37821,Sh=36492,bh=36494,Eh=36495,Th=36283,wh=36284,Ya=36285,Ah=36286;var sa=2300,xc=2301,ac=2302,ju=2303,Qu=2400,tf=2401,ef=2402;var Tm=3200;var _o=0,wm=1,ms="",ln="srgb",ra="srgb-linear",oa="linear",Ie="srgb";var lc=7680;var Am=519,Rm=512,Cm=513,Im=514,Ef=515,Pm=516,Lm=517,Tf=518,wf=519,Af=35044;var Rf="300 es",fi=2e3,Kr=2001;function cx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var hx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hx.Float16Array=Float16Array);function ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=aa("canvas");return n.style.display="block",n}var up={},jr=null;function la(...n){let t="THREE."+n.shift();jr?jr("log",t,...n):console.log(t,...n)}function Nm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=Nm(n);let t="THREE."+n.shift();if(jr)jr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=Nm(n);let t="THREE."+n.shift();if(jr)jr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function di(...n){let t=n.join(" ");t in up||(up[t]=!0,te(...n))}function Um(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fm={[cc]:cc,[uc]:pc,[fc]:fc,[Jr]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:Jr},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,ta=Math.PI/180,Qr=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function Cf(n,t){return(n%t+t)%t}function fx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function dx(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function px(n,t,e,i){return ea(n,t,1-Math.exp(-e*i))}function mx(n,t=1){return t-Math.abs(Cf(n,t*2)-t)}function gx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _x(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vx(n,t){return n+Math.random()*(t-n)}function yx(n){return n*(.5-Math.random())}function Mx(n){n!==void 0&&(fp=n);let t=fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sx(n){return n*ta}function bx(n){return n*Qr}function Ex(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Tx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function $a(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Pf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ch={DEG2RAD:ta,RAD2DEG:Qr,generateUUID:gs,clamp:ue,euclideanModulo:Cf,mapLinear:fx,inverseLerp:dx,lerp:ea,damp:px,pingpong:mx,smoothstep:gx,smootherstep:xx,randInt:_x,randFloat:vx,randFloatSpread:yx,seededRandom:Mx,degToRad:Sx,radToDeg:bx,isPowerOfTwo:Ex,ceilPowerOfTwo:Tx,floorPowerOfTwo:$a,setQuaternionFromProperEuler:wx,normalize:Pf,denormalize:If},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==m){let d=l*f+c*p+h*m+u*v;d<0&&(f=-f,p=-p,m=-m,v=-v,d=-d);let x=1-a;if(d<.9995){let M=Math.acos(d),T=Math.sin(M);x=Math.sin(x*M)/T,a=Math.sin(a*M)/T,l=l*x+f*a,c=c*x+p*a,h=h*x+m*a,u=u*x+v*a}else{l=l*x+f*a,c=c*x+p*a,h=h*x+m*a,u=u*x+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-a*p,t[e+2]=c*m+h*p+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tu.copy(this).projectOnVector(t),this.sub(Tu)}reflect(t){return this.sub(Tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tu=new B,dp=new pi,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],v=s[0],d=s[3],x=s[6],M=s[1],T=s[4],S=s[7],A=s[2],y=s[5],g=s[8];return r[0]=o*v+a*M+l*A,r[3]=o*d+a*T+l*y,r[6]=o*x+a*S+l*g,r[1]=c*v+h*M+u*A,r[4]=c*d+h*T+u*y,r[7]=c*x+h*S+u*g,r[2]=f*v+p*M+m*A,r[5]=f*d+p*T+m*y,r[8]=f*x+p*S+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wu.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wu.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wu=new ae,pp=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var xe=Ax();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pr,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pr===void 0&&(Pr=aa("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,to=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Au(s[o].image)):r.push(Au(s[o]))}else r=Au(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Au(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Cx=0,Ru=new B,Un=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ki,s=ki,r=Nn,o=xr,a=Pi,l=qn,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=gs(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=gf;Un.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],v=l[2],d=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(p+1)/2,A=(x+1)/2,y=(h+f)/4,g=(u+v)/4,b=(m+d)/4;return T>S&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=y/i,r=g/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((d-m)*(d-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(d-m)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new to(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,m,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,m,v,d)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,m,v,d){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=p,x[7]=m,x[11]=v,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ix,t,Px)}lookAt(t,e,i){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Is.crossVectors(i,Kn),Is.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Is.crossVectors(i,Kn)),Is.normalize(),wl.crossVectors(Kn,Is),s[0]=Is.x,s[4]=wl.x,s[8]=Kn.x,s[1]=Is.y,s[5]=wl.y,s[9]=Kn.y,s[2]=Is.z,s[6]=wl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],v=i[6],d=i[10],x=i[14],M=i[3],T=i[7],S=i[11],A=i[15],y=s[0],g=s[4],b=s[8],P=s[12],R=s[1],N=s[5],L=s[9],D=s[13],G=s[2],H=s[6],V=s[10],$=s[14],W=s[3],q=s[7],j=s[11],ct=s[15];return r[0]=o*y+a*R+l*G+c*W,r[4]=o*g+a*N+l*H+c*q,r[8]=o*b+a*L+l*V+c*j,r[12]=o*P+a*D+l*$+c*ct,r[1]=h*y+u*R+f*G+p*W,r[5]=h*g+u*N+f*H+p*q,r[9]=h*b+u*L+f*V+p*j,r[13]=h*P+u*D+f*$+p*ct,r[2]=m*y+v*R+d*G+x*W,r[6]=m*g+v*N+d*H+x*q,r[10]=m*b+v*L+d*V+x*j,r[14]=m*P+v*D+d*$+x*ct,r[3]=M*y+T*R+S*G+A*W,r[7]=M*g+T*N+S*H+A*q,r[11]=M*b+T*L+S*V+A*j,r[15]=M*P+T*D+S*$+A*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],v=t[7],d=t[11],x=t[15],M=l*p-c*f,T=a*p-c*u,S=a*f-l*u,A=o*p-c*h,y=o*f-l*h,g=o*u-a*h;return e*(v*M-d*T+x*S)-i*(m*M-d*A+x*y)+s*(m*T-v*A+x*g)-r*(m*S-v*y+d*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],v=t[13],d=t[14],x=t[15],M=e*a-i*o,T=e*l-s*o,S=e*c-r*o,A=i*l-s*a,y=i*c-r*a,g=s*c-r*l,b=h*v-u*m,P=h*d-f*m,R=h*x-p*m,N=u*d-f*v,L=u*x-p*v,D=f*x-p*d,G=M*D-T*L+S*N+A*R-y*P+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(a*D-l*L+c*N)*H,t[1]=(s*L-i*D-r*N)*H,t[2]=(v*g-d*y+x*A)*H,t[3]=(f*y-u*g-p*A)*H,t[4]=(l*R-o*D-c*P)*H,t[5]=(e*D-s*R+r*P)*H,t[6]=(d*S-m*g-x*T)*H,t[7]=(h*g-f*S+p*T)*H,t[8]=(o*L-a*R+c*b)*H,t[9]=(i*R-e*L-r*b)*H,t[10]=(m*y-v*S+x*M)*H,t[11]=(u*S-h*y-p*M)*H,t[12]=(a*P-o*N-l*b)*H,t[13]=(e*N-i*P+s*b)*H,t[14]=(v*T-m*A-d*M)*H,t[15]=(h*A-u*T+f*M)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,m=r*u,v=o*h,d=o*u,x=a*u,M=l*c,T=l*h,S=l*u,A=i.x,y=i.y,g=i.z;return s[0]=(1-(v+x))*A,s[1]=(p+S)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(f+x))*y,s[6]=(d+M)*y,s[7]=0,s[8]=(m+T)*g,s[9]=(d-M)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Lr.set(s[0],s[1],s[2]).length(),a=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===fi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Kr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===fi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Kr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lr=new B,Ei=new Re,Ix=new B(0,0,0),Px=new B(1,1,1),Is=new B,wl=new B,Kn=new B,gp=new Re,xp=new pi,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xp.setFromEuler(this),this.setFromQuaternion(xp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lx=0,_p=new B,Dr=new pi,is=new Re,Al=new B,Vo=new B,Dx=new B,Nx=new pi,vp=new B(1,0,0),yp=new B(0,1,0),Mp=new B(0,0,1),Sp={type:"added"},Ux={type:"removed"},Nr={type:"childadded",child:null},Cu={type:"childremoved",child:null},Iu=!0,Pu=!0,Ze=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Qn,i=new pi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ae}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Iu,this.matrixWorldAutoUpdate=Pu,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(vp,t)}rotateY(t){return this.rotateOnAxis(yp,t)}rotateZ(t){return this.rotateOnAxis(Mp,t)}translateOnAxis(t,e){return _p.copy(t).applyQuaternion(this.quaternion),this.position.add(_p.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vp,t)}translateY(t){return this.translateOnAxis(yp,t)}translateZ(t){return this.translateOnAxis(Mp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Al.copy(t):Al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Vo,Al,this.up):is.lookAt(Al,Vo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(is),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sp),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ux),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sp),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,Dx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pu=t}};Ze.DEFAULT_UP=new B(0,1,0);var Ce=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,i),x=this._getHandJoint(c,v);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Cf(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lu(o,r,t+1/3),this.g=Lu(o,r,t),this.b=Lu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Om[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return xe.workingToColorSpace(Tn.copy(this),t),Math.round(ue(Tn.r*255,0,255))*65536+Math.round(ue(Tn.g*255,0,255))*256+Math.round(ue(Tn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=ln){xe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(nr),Ti.s===0&&(Ti.h=nr.h),nr.s===0&&(nr.h=Ti.h);let i=ea(Ti.h,nr.h,e),s=ea(Ti.s,nr.s,e),r=ea(Ti.l,nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Et;Et.NAMES=Om;var ar=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new B,ss=new B,Du=new B,rs=new B,Ur=new B,Fr=new B,bp=new B,Nu=new B,Uu=new B,Fu=new B,Ou=new Be,Bu=new Be,zu=new Be,no=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),ss.subVectors(i,e),Du.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(ss),l=wi.dot(Du),c=ss.dot(ss),h=ss.dot(Du),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ou.setScalar(0),Bu.setScalar(0),zu.setScalar(0),Ou.fromBufferAttribute(t,e),Bu.fromBufferAttribute(t,i),zu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ou,r.x),o.addScaledVector(Bu,r.y),o.addScaledVector(zu,r.z),o}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),ss.subVectors(t,e),wi.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ur.subVectors(s,i),Fr.subVectors(r,i),Nu.subVectors(t,i);let l=Ur.dot(Nu),c=Fr.dot(Nu);if(l<=0&&c<=0)return e.copy(i);Uu.subVectors(t,s);let h=Ur.dot(Uu),u=Fr.dot(Uu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ur,o);Fu.subVectors(t,r);let p=Ur.dot(Fu),m=Fr.dot(Fu);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Fr,a);let d=h*m-p*u;if(d<=0&&u-h>=0&&p-m>=0)return bp.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(bp,a);let x=1/(d+v+f);return o=v*x,a=f*x,e.copy(i).addScaledVector(Ur,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wo),Cl.subVectors(this.max,Wo),Or.subVectors(t.a,Wo),Br.subVectors(t.b,Wo),zr.subVectors(t.c,Wo),!ku(Ox,Or,Br,zr,Cl)))return!1;Ps.subVectors(Br,Or),Ls.subVectors(zr,Br),ir.subVectors(Or,zr);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-ir.z,ir.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,ir.z,0,-ir.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-ir.y,ir.x,0];return ku(e,Or,Br,zr,Cl)?(Il.crossVectors(Ps,Ls),e=[Il.x,Il.y,Il.z],ku(e,Or,Br,zr,Cl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new B,new B,new B,new B,new B,new B,new B,new B],Ai=new B,Rl=new Wi,Or=new B,Br=new B,zr=new B,Ps=new B,Ls=new B,ir=new B,Wo=new B,Cl=new B,Il=new B,sr=new B,Ox=[1,0,0,0,1,0,0,0,1];function ku(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){sr.fromArray(n,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=i.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new B,Pl=new ut,Bx=0,We=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Af,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pl.fromBufferAttribute(this,e),Pl.applyMatrix3(t),this.setXY(e,Pl.x,Pl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var io=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var so=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},zx=new Wi,Xo=new B,Hu=new B,Xi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Hu)),this.expandByPoint(Xo.copy(t.center).sub(Hu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kx=0,ui=new Re,Gu=new Ze,kr=new B,jn=new Wi,qo=new Wi,Bi=new B,Ll=new B,Dl=new B,fe=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cx(t)?so:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Gu.lookAt(t),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ll.addVectors(this.boundingBox.min,jn.min),Dl.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Ll),this.boundingBox.expandByPoint(Dl)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ll.addVectors(jn.min,qo.min),Dl.addVectors(jn.max,qo.max),jn.expandByPoint(Ll),jn.expandByPoint(Dl)):(jn.expandByPoint(qo.min),jn.expandByPoint(qo.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bi.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(t,c),Bi.add(kr)),s=Math.max(s,i.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new B,l[P]=new B;let h=new B,u=new B,f=new B,p=new ut,m=new ut,v=new ut,d=new B,x=new B;function M(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),u.sub(h),f.sub(h),m.sub(p),v.sub(p);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(L),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),a[P].add(d),a[R].add(d),a[N].add(d),l[P].add(x),l[R].add(x),l[N].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,R=T.length;P<R;++P){let N=T[P],L=N.start,D=N.count;for(let G=L,H=Math.min(t.count,L+D);G<H;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new B,A=new B,y=new B,g=new B;function b(P){y.fromBufferAttribute(s,P),g.copy(y);let R=a[P];S.copy(R),S.sub(y.multiplyScalar(y.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),A.crossVectors(g,R);let L=A.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,R=i.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let x=0;x<h;x++)f[m++]=c[p++]}return new We(f,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ep(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ep(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ep(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ln=new B,ro=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.data.array)}},Vu=new B,Hx=new B,Gx=new ae,Ri=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vu.subVectors(i,e).cross(Hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gx.getNormalMatrix(t),s=this.coplanarPoint(Vu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vx=0,ti=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Vs,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mi=class extends ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,Yo=new B,Gr=new B,Vr=new B,Wr=new ut,$o=new ut,Bm=new Re,Nl=new B,Zo=new B,Ul=new B,Tp=new ut,Wu=new ut,wp=new ut,Ci=class extends Ze{constructor(t=new mi){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ua(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new ro(i,3,0,!1)),Hr.setAttribute("uv",new ro(i,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Bm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Fl(Nl.set(-.5,-.5,0),Vr,o,Gr,s,r),Fl(Zo.set(.5,-.5,0),Vr,o,Gr,s,r),Fl(Ul.set(.5,.5,0),Vr,o,Gr,s,r),Tp.set(0,0),Wu.set(1,0),wp.set(1,1);let a=t.ray.intersectTriangle(Nl,Zo,Ul,!1,Yo);if(a===null&&(Fl(Zo.set(-.5,.5,0),Vr,o,Gr,s,r),Wu.set(0,1),a=t.ray.intersectTriangle(Nl,Ul,Zo,!1,Yo),a===null))return;let l=t.ray.origin.distanceTo(Yo);l<t.near||l>t.far||e.push({distance:l,point:Yo.clone(),uv:no.getInterpolation(Yo,Nl,Zo,Ul,Tp,Wu,wp,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fl(n,t,e,i,s,r){Wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?($o.x=r*Wr.x-s*Wr.y,$o.y=s*Wr.x+r*Wr.y):$o.copy(Wr),n.copy(t),n.x+=$o.x,n.y+=$o.y,n.applyMatrix4(Bm)}var as=new B,Xu=new B,Ol=new B,Bl=new B,oo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xu.copy(t).add(e).multiplyScalar(.5),Ol.copy(e).sub(t).normalize(),Bl.copy(this.origin).sub(Xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ol),a=Bl.dot(this.direction),l=-Bl.dot(Ol),c=Bl.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xu).addScaledVector(Ol,f),p}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=e.x-o.x,v=e.y-o.y,d=e.z-o.z,x=i.x-o.x,M=i.y-o.y,T=i.z-o.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(h),g,b,P,R,N,L,D,G,H,V,$,W;if(S>=A&&S>=y?(P=l,L=u,H=m,W=x,l>=0?(g=c,b=h,R=f,N=p,D=v,G=d,V=M,$=T):(g=h,b=c,R=p,N=f,D=d,G=v,V=T,$=M)):A>=y?(P=c,L=f,H=v,W=M,c>=0?(g=h,b=l,R=p,N=u,D=d,G=m,V=T,$=x):(g=l,b=h,R=u,N=p,D=m,G=d,V=x,$=T)):(P=h,L=p,H=d,W=T,h>=0?(g=l,b=c,R=u,N=f,D=m,G=v,V=x,$=M):(g=c,b=l,R=f,N=u,D=v,G=m,V=M,$=x)),P===0)return null;let q=g/P,j=b/P,ct=1/P,pt=R-q*L,zt=N-j*L,rt=D-q*H,xt=G-j*H,_t=V-q*W,Nt=$-j*W,Tt=_t*xt-Nt*rt,Yt=pt*Nt-zt*_t,we=rt*zt-xt*pt;if(s){if(Tt<0||Yt<0||we<0)return null}else if((Tt<0||Yt<0||we<0)&&(Tt>0||Yt>0||we>0))return null;let Ht=Tt+Yt+we;if(Ht===0)return null;let re=ct*(Tt*L+Yt*H+we*W);return(Ht>0?re<0:re>0)?null:this.at(re/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ap=new Re,rr=new oo,zl=new Xi,Rp=new B,kl=new B,Hl=new B,Gl=new B,Cp=new B,Ip=new B,Pp=new B,Vl=new ut,Wl=new ut,Xl=new ut,qu=new Be,ql=new Be,Lp=new B,Yl=new B,oe=class extends Ze{constructor(t=new fe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ql.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(qu.fromBufferAttribute(o[c],e),a?ql.addScaledVector(qu,u):ql.addScaledVector(qu.sub(i),u))}i.add(ql)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(zl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(zl,Rp)===null||rr.origin.distanceToSquared(Rp)>(t.far-t.near)**2))&&(Ap.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Ap),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let d=f[m],x=o[d.materialIndex],M=Math.max(d.start,p.start),T=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let S=M,A=T;S<A;S+=3){let y=a.getX(S),g=a.getX(S+1),b=a.getX(S+2);s=$l(this,x,t,i,c,h,u,y,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=m,x=v;d<x;d+=3){let M=a.getX(d),T=a.getX(d+1),S=a.getX(d+2);s=$l(this,o,t,i,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let d=f[m],x=o[d.materialIndex],M=Math.max(d.start,p.start),T=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let S=M,A=T;S<A;S+=3){let y=S,g=S+1,b=S+2;s=$l(this,x,t,i,c,h,u,y,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=m,x=v;d<x;d+=3){let M=d,T=d+1,S=d+2;s=$l(this,o,t,i,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Wx(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Gs,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:n}}function $l(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,kl),n.getVertexAttribute("position",l,Hl),n.getVertexAttribute("position",c,Gl);let h=Wx(n,t,e,i,kl,Hl,Gl,Lp);if(h){let u=new B;no.getBarycoord(Lp,kl,Hl,Gl,u),s&&(n.getVertexAttribute("uv",a,Vl),n.getVertexAttribute("uv",l,Wl),n.getVertexAttribute("uv",c,Xl),h.uv=new ut().addScaledVector(Vl,u.x).addScaledVector(Wl,u.y).addScaledVector(Xl,u.z)),r&&(n.getVertexAttribute("uv1",a,Vl),n.getVertexAttribute("uv1",l,Wl),n.getVertexAttribute("uv1",c,Xl),h.uv1=new ut().addScaledVector(Vl,u.x).addScaledVector(Wl,u.y).addScaledVector(Xl,u.z)),o&&(n.getVertexAttribute("normal",a,Cp),n.getVertexAttribute("normal",l,Ip),n.getVertexAttribute("normal",c,Pp),h.normal=new B().addScaledVector(Cp,u.x).addScaledVector(Ip,u.y).addScaledVector(Pp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};no.getNormal(kl,Hl,Gl,f.normal),h.face=f,h.barycoord=u}return h}var fa=class extends Un{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Re,Dp=new Re,Zl=[],Np=new Wi,Xx=new Re,Jo=new oe,Ko=new Xi,cs=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Np.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Ko.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Dp.multiplyMatrices(i,Xr),Jo.matrixWorld=Dp,Jo.raycast(t,Zl);for(let o=0,a=Zl.length;o<a;o++){let l=Zl[o];l.instanceId=r,l.object=this,e.push(l)}Zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,$c,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},or=new Xi,qx=new ut(.5,.5),Jl=new B,Us=class{constructor(t=new Ri,e=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],v=r[9],d=r[10],x=r[11],M=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,x-m,A-M).normalize(),s[1].setComponents(c+o,p+h,x+m,A+M).normalize(),s[2].setComponents(c+a,p+u,x+v,A+T).normalize(),s[3].setComponents(c-a,p-u,x-v,A-T).normalize(),i)s[4].setComponents(l,f,d,S).normalize(),s[5].setComponents(c-l,p-f,x-d,A-S).normalize();else if(s[4].setComponents(c-l,p-f,x-d,A-S).normalize(),e===fi)s[5].setComponents(c+l,p+f,x+d,A+S).normalize();else if(e===Kr)s[5].setComponents(l,f,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=qx.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Up=new Re,Mc=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(Up,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var cr=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sc=new B,bc=new B,Fp=new Re,jo=new oo,Kl=new Xi,Yu=new B,Op=new B,Ec=class extends Ze{constructor(t=new fe,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Sc.fromBufferAttribute(e,s-1),bc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sc.distanceTo(bc);t.setAttribute("lineDistance",new Vt(i,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;Fp.copy(s).invert(),jo.copy(t.ray).applyMatrix4(Fp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,d=m-1;v<d;v+=c){let x=h.getX(v),M=h.getX(v+1),T=jl(this,t,jo,l,x,M,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(m-1),d=h.getX(p),x=jl(this,t,jo,l,v,d,m-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=p,d=m-1;v<d;v+=c){let x=jl(this,t,jo,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=jl(this,t,jo,l,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Sc.fromBufferAttribute(a,s),bc.fromBufferAttribute(a,r),e.distanceSqToSegment(Sc,bc,Yu,Op)>i)return;Yu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yu);if(!(c<t.near||c>t.far))return{distance:c,point:Op.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bp=new B,zp=new B,lo=class extends Ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Bp.fromBufferAttribute(e,s),zp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bp.distanceTo(zp);t.setAttribute("lineDistance",new Vt(i,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hs=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kp=new Re,nf=new oo,Ql=new Xi,tc=new B,Fs=class extends Ze{constructor(t=new fe,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;kp.copy(s).invert(),nf.copy(t.ray).applyMatrix4(kp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,v=p;m<v;m++){let d=c.getX(m);tc.fromBufferAttribute(u,d),Hp(tc,d,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,v=p;m<v;m++)tc.fromBufferAttribute(u,m),Hp(tc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hp(n,t,e,i,s,r,o){let a=nf.distanceSqToPoint(n);if(a<e){let l=new B;nf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends Un{constructor(t=[],e=ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends Un{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Un{constructor(t,e,i=Ii,s,r,o,a=$e,l=$e,c,h=Gi,u=1){if(h!==Gi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new to(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends us{constructor(t,e=Ii,i=ps,s,r,o=$e,a=$e,l,c=Gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(v,d,x,M,T,S,A,y,g,b,P){let R=S/g,N=A/b,L=S/2,D=A/2,G=y/2,H=g+1,V=b+1,$=0,W=0,q=new B;for(let j=0;j<V;j++){let ct=j*N-D;for(let pt=0;pt<H;pt++){let zt=pt*R-L;q[v]=zt*M,q[d]=ct*T,q[x]=G,c.push(q.x,q.y,q.z),q[v]=0,q[d]=0,q[x]=y>0?1:-1,h.push(q.x,q.y,q.z),u.push(pt/g),u.push(1-j/b),$+=1}}for(let j=0;j<b;j++)for(let ct=0;ct<g;ct++){let pt=f+ct+H*j,zt=f+ct+H*(j+1),rt=f+(ct+1)+H*(j+1),xt=f+(ct+1)+H*j;l.push(pt,zt,xt),l.push(zt,rt,xt),W+=6}a.addGroup(p,W,P),p+=W,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class n extends fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class n extends fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,v=[],d=i/2,x=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(p,2));function M(){let S=new B,A=new B,y=0,g=(e-t)/i;for(let b=0;b<=r;b++){let P=[],R=b/r,N=R*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,G=D*l+a,H=Math.sin(G),V=Math.cos(G);A.x=N*H,A.y=-R*i+d,A.z=N*V,u.push(A.x,A.y,A.z),S.set(H,g,V).normalize(),f.push(S.x,S.y,S.z),p.push(D,1-R),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=v[P][b],N=v[P+1][b],L=v[P+1][b+1],D=v[P][b+1];(t>0||P!==0)&&(h.push(R,N,D),y+=3),(e>0||P!==r-1)&&(h.push(N,L,D),y+=3)}c.addGroup(x,y,0),x+=y}function T(S){let A=m,y=new ut,g=new B,b=0,P=S===!0?t:e,R=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,d*R,0),f.push(0,R,0),p.push(.5,.5),m++;let N=m;for(let L=0;L<=s;L++){let G=L/s*l+a,H=Math.cos(G),V=Math.sin(G);g.x=P*V,g.y=d*R,g.z=P*H,u.push(g.x,g.y,g.z),f.push(0,R,0),y.x=H*.5+.5,y.y=V*.5*R+.5,p.push(y.x,y.y),m++}for(let L=0;L<s;L++){let D=A+L,G=N+L;S===!0?h.push(G,G+1,D):h.push(G+1,G,D),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bs=class n extends gi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class n extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new B,S=new B,A=new B;for(let y=0;y<e.length;y+=3)p(e[y+0],T),p(e[y+1],S),p(e[y+2],A),l(T,S,A,M)}function l(M,T,S,A){let y=A+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let P=M.clone().lerp(S,b/y),R=T.clone().lerp(S,b/y),N=y-b;for(let L=0;L<=N;L++)L===0&&b===y?g[b][L]=P:g[b][L]=P.clone().lerp(R,L/N)}for(let b=0;b<y;b++)for(let P=0;P<2*(y-b)-1;P++){let R=Math.floor(P/2);P%2===0?(f(g[b][R+1]),f(g[b+1][R]),f(g[b][R])):(f(g[b][R+1]),f(g[b+1][R+1]),f(g[b+1][R]))}}function c(M){let T=new B;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(M),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let M=new B;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let S=d(M)/2/Math.PI+.5,A=x(M)/Math.PI+.5;o.push(S,1-A)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],S=o[M+2],A=o[M+4],y=Math.max(T,S,A),g=Math.min(T,S,A);y>.9&&g<.1&&(T<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,T){let S=M*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function m(){let M=new B,T=new B,S=new B,A=new B,y=new ut,g=new ut,b=new ut;for(let P=0,R=0;P<r.length;P+=9,R+=6){M.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),y.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(M).add(T).add(S).divideScalar(3);let N=d(A);v(y,R+0,M,N),v(g,R+2,T,N),v(b,R+4,S,N)}}function v(M,T,S,A){A<0&&M.x===1&&(o[T]=M.x-1),S.x===0&&S.z===0&&(o[T]=A/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Gn=class n extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new Re;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends co{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Gp=new B,Vp=new B,$u=new Lf,Zu=new Lf,Ju=new Lf,ho=class extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vp.subVectors(s[0],s[1]).add(s[0]),c=Vp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Gp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),$u.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,d),Zu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,d),Ju.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,d)}else this.curveType==="catmullrom"&&($u.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ju.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set($u.calc(l),Zu.calc(l),Ju.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Yx(n,t){let e=1-n;return e*e*t}function $x(n,t){return 2*(1-n)*n*t}function Zx(n,t){return n*n*t}function na(n,t,e,i){return Yx(n,t)+$x(n,e)+Zx(n,i)}function Jx(n,t){let e=1-n;return e*e*e*t}function Kx(n,t){let e=1-n;return 3*e*e*n*t}function jx(n,t){return 3*(1-n)*n*n*t}function Qx(n,t){return n*n*n*t}function ia(n,t,e,i,s){return Jx(n,t)+Kx(n,e)+jx(n,i)+Qx(n,s)}var xa=class extends ei{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wc=class extends ei{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends ei{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ei{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends ei{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends ei{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Wp(a,l.x,c.x,h.x,u.x),Wp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},sf=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:ho,CubicBezierCurve:xa,CubicBezierCurve3:wc,EllipseCurve:co,LineCurve:_a,LineCurve3:Ac,QuadraticBezierCurve:va,QuadraticBezierCurve3:Rc,SplineCurve:ya}),Cc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new sf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _a(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new va(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new xa(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new co(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vn=class extends Ma{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function t_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=r_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Sa(r,o,e,a,l,c,0),o}function zm(n,t,e,i,s){let r;if(s===g_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Xp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Xp(o/i|0,n[o],n[o+1],r);return r&&uo(r,r.next)&&(Ea(r),r=r.next),r}function hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(uo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&h_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?n_(n,i,s,r):e_(n)){t.push(l.i,n.i,c.i),Ea(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=i_(hr(n),t),Sa(n,t,e,i,s,r,2)):o===2&&s_(n,t,e,i,s,r):Sa(hr(n),t,e,i,s,r,1);break}}}function e_(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Qo(s,a,r,l,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function n_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),d=Math.max(h,u,f),x=rf(p,m,t,e,i),M=rf(v,d,t,e,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=x&&S&&S.z<=M;){if(T.x>=p&&T.x<=v&&T.y>=m&&T.y<=d&&T!==s&&T!==o&&Qo(a,h,l,u,c,f,T.x,T.y)&&Ye(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=p&&S.x<=v&&S.y>=m&&S.y<=d&&S!==s&&S!==o&&Qo(a,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=x;){if(T.x>=p&&T.x<=v&&T.y>=m&&T.y<=d&&T!==s&&T!==o&&Qo(a,h,l,u,c,f,T.x,T.y)&&Ye(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=d&&S!==s&&S!==o&&Qo(a,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function i_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!uo(i,s)&&Hm(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),Ea(e),Ea(e.next),e=n=s),e=e.next}while(e!==n);return hr(e)}function s_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d_(o,a)){let l=Gm(o,a);o=hr(o,o.next),l=hr(l,l.next),Sa(o,t,e,i,s,r,0),Sa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function r_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=zm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(f_(c))}s.sort(o_);for(let r=0;r<s.length;r++)e=a_(s[r],e);return e}function o_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function a_(n,t){let e=l_(n,t);if(!e)return t;let i=Gm(e,n);return hr(i,i.next),hr(e,e.next)}function l_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(uo(n,e))return e;do{if(uo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&km(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&c_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function c_(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function h_(n,t,e,i){let s=n;do s.z===0&&(s.z=rf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u_(s)}function u_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function rf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function f_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function km(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&km(n,t,e,i,s,r,o,a)}function d_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!p_(n,t)&&(ba(n,t)&&ba(t,n)&&m_(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||uo(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function uo(n,t){return n.x===t.x&&n.y===t.y}function Hm(n,t,e,i){let s=nc(Ye(n,t,e)),r=nc(Ye(n,t,i)),o=nc(Ye(e,i,n)),a=nc(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&ec(n,e,t)||r===0&&ec(n,i,t)||o===0&&ec(e,n,i)||a===0&&ec(e,t,i))}function ec(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function nc(n){return n>0?1:n<0?-1:0}function p_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function m_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gm(n,t){let e=of(n.i,n.x,n.y),i=of(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Xp(n,t,e,i){let s=of(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var af=class{static triangulate(t,e,i=2){return t_(t,e,i)}},Hi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];qp(t),Yp(i,t);let o=t.length;e.forEach(qp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Yp(i,e[l]);let a=af.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Yp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fs=class n extends fe{constructor(t=new Vn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:x_,T,S=!1,A,y,g,b;if(x){T=x.getSpacedPoints(h),S=!0,f=!1;let k=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,k),y=new B,g=new B,b=new B}f||(d=0,p=0,m=0,v=0);let P=a.extractPoints(c),R=P.shape,N=P.holes;!Hi.isClockWise(R)&&(R=R.reverse());for(let k=0,Q=N.length;k<Q;k++){let J=N[k];Hi.isClockWise(J)&&(N[k]=J.reverse())}function D(k){let J=10000000000000001e-36,at=k[0];for(let nt=1;nt<=k.length;nt++){let vt=nt%k.length,mt=k[vt],Dt=mt.x-at.x,Ut=mt.y-at.y,It=Dt*Dt+Ut*Ut,z=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(at.x),Math.abs(at.y)),ee=J*z*z;if(It<=ee){k.splice(vt,1),nt--;continue}at=mt}}D(R),N.forEach(D);let G=N.length,H=R;for(let k=0;k<G;k++){let Q=N[k];R=R.concat(Q)}function V(k,Q,J){return Q||ne("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(Q,J)}let $=R.length;function W(k,Q,J){let at,nt,vt,mt=k.x-Q.x,Dt=k.y-Q.y,Ut=J.x-k.x,It=J.y-k.y,z=mt*mt+Dt*Dt,ee=mt*It-Dt*Ut;if(Math.abs(ee)>Number.EPSILON){let Kt=Math.sqrt(z),ce=Math.sqrt(Ut*Ut+It*It),Mt=Q.x-Dt/Kt,Pe=Q.y+mt/Kt,$t=J.x-It/ce,jt=J.y+Ut/ce,I=(($t-Mt)*It-(jt-Pe)*Ut)/(mt*It-Dt*Ut);at=Mt+mt*I-k.x,nt=Pe+Dt*I-k.y;let _=at*at+nt*nt;if(_<=2)return new ut(at,nt);vt=Math.sqrt(_/2)}else{let Kt=!1;mt>Number.EPSILON?Ut>Number.EPSILON&&(Kt=!0):mt<-Number.EPSILON?Ut<-Number.EPSILON&&(Kt=!0):Math.sign(Dt)===Math.sign(It)&&(Kt=!0),Kt?(at=-Dt,nt=mt,vt=Math.sqrt(z)):(at=mt,nt=Dt,vt=Math.sqrt(z/2))}return new ut(at/vt,nt/vt)}let q=[];for(let k=0,Q=H.length,J=Q-1,at=k+1;k<Q;k++,J++,at++)J===Q&&(J=0),at===Q&&(at=0),q[k]=W(H[k],H[J],H[at]);let j=[],ct,pt=q.concat();for(let k=0,Q=G;k<Q;k++){let J=N[k];ct=[];for(let at=0,nt=J.length,vt=nt-1,mt=at+1;at<nt;at++,vt++,mt++)vt===nt&&(vt=0),mt===nt&&(mt=0),ct[at]=W(J[at],J[vt],J[mt]);j.push(ct),pt=pt.concat(ct)}let zt;if(d===0)zt=Hi.triangulateShape(H,N);else{let k=[],Q=[];for(let J=0;J<d;J++){let at=J/d,nt=p*Math.cos(at*Math.PI/2),vt=m*Math.sin(at*Math.PI/2)+v;for(let mt=0,Dt=H.length;mt<Dt;mt++){let Ut=V(H[mt],q[mt],vt);Yt(Ut.x,Ut.y,-nt),at===0&&k.push(Ut)}for(let mt=0,Dt=G;mt<Dt;mt++){let Ut=N[mt];ct=j[mt];let It=[];for(let z=0,ee=Ut.length;z<ee;z++){let Kt=V(Ut[z],ct[z],vt);Yt(Kt.x,Kt.y,-nt),at===0&&It.push(Kt)}at===0&&Q.push(It)}}zt=Hi.triangulateShape(k,Q)}let rt=zt.length,xt=m+v;for(let k=0;k<$;k++){let Q=f?V(R[k],pt[k],xt):R[k];S?(g.copy(A.normals[0]).multiplyScalar(Q.x),y.copy(A.binormals[0]).multiplyScalar(Q.y),b.copy(T[0]).add(g).add(y),Yt(b.x,b.y,b.z)):Yt(Q.x,Q.y,0)}for(let k=1;k<=h;k++)for(let Q=0;Q<$;Q++){let J=f?V(R[Q],pt[Q],xt):R[Q];S?(g.copy(A.normals[k]).multiplyScalar(J.x),y.copy(A.binormals[k]).multiplyScalar(J.y),b.copy(T[k]).add(g).add(y),Yt(b.x,b.y,b.z)):Yt(J.x,J.y,u/h*k)}for(let k=d-1;k>=0;k--){let Q=k/d,J=p*Math.cos(Q*Math.PI/2),at=m*Math.sin(Q*Math.PI/2)+v;for(let nt=0,vt=H.length;nt<vt;nt++){let mt=V(H[nt],q[nt],at);Yt(mt.x,mt.y,u+J)}for(let nt=0,vt=N.length;nt<vt;nt++){let mt=N[nt];ct=j[nt];for(let Dt=0,Ut=mt.length;Dt<Ut;Dt++){let It=V(mt[Dt],ct[Dt],at);S?Yt(It.x,It.y+T[h-1].y,T[h-1].x+J):Yt(It.x,It.y,u+J)}}}_t(),Nt();function _t(){let k=s.length/3;if(f){let Q=0,J=$*Q;for(let at=0;at<rt;at++){let nt=zt[at];we(nt[2]+J,nt[1]+J,nt[0]+J)}Q=h+d*2,J=$*Q;for(let at=0;at<rt;at++){let nt=zt[at];we(nt[0]+J,nt[1]+J,nt[2]+J)}}else{for(let Q=0;Q<rt;Q++){let J=zt[Q];we(J[2],J[1],J[0])}for(let Q=0;Q<rt;Q++){let J=zt[Q];we(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}i.addGroup(k,s.length/3-k,0)}function Nt(){let k=s.length/3,Q=0;Tt(H,Q),Q+=H.length;for(let J=0,at=N.length;J<at;J++){let nt=N[J];Tt(nt,Q),Q+=nt.length}i.addGroup(k,s.length/3-k,1)}function Tt(k,Q){let J=k.length;for(;--J>=0;){let at=J,nt=J-1;nt<0&&(nt=k.length-1);for(let vt=0,mt=h+d*2;vt<mt;vt++){let Dt=$*vt,Ut=$*(vt+1),It=Q+at+Dt,z=Q+nt+Dt,ee=Q+nt+Ut,Kt=Q+at+Ut;Ht(It,z,ee,Kt)}}}function Yt(k,Q,J){l.push(k),l.push(Q),l.push(J)}function we(k,Q,J){re(k),re(Q),re(J);let at=s.length/3,nt=M.generateTopUV(i,s,at-3,at-2,at-1);he(nt[0]),he(nt[1]),he(nt[2])}function Ht(k,Q,J,at){re(k),re(Q),re(at),re(Q),re(J),re(at);let nt=s.length/3,vt=M.generateSideWallUV(i,s,nt-6,nt-3,nt-2,nt-1);he(vt[0]),he(vt[1]),he(vt[3]),he(vt[1]),he(vt[2]),he(vt[3])}function re(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function he(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return __(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sf[s.type]().fromJSON(s)),new n(i,t.options)}},x_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],v=t[r*3],d=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(f,1-m),new ut(v,1-x)]:[new ut(a,1-l),new ut(h,1-u),new ut(p,1-m),new ut(d,1-x)]}};function __(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class n extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ta=class n extends fe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new ut,p=new B,m=new B,v=new B,d=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:d=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,p.x=x*1,p.y=-d,p.z=x*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,p.x=x*1,p.y=-d,p.z=x*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let M=0;M<=e;M++){let T=i+M*h*s,S=Math.sin(T),A=Math.cos(T);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*S,u.y=t[y].y,u.z=t[y].x*A,o.push(u.x,u.y,u.z),f.x=M/e,f.y=y/(t.length-1),a.push(f.x,f.y);let g=l[3*y+0]*S,b=l[3*y+1],P=l[3*y+0]*A;c.push(g,b,P)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){let S=T+M*t.length,A=S,y=S+t.length,g=S+t.length+1,b=S+1;r.push(A,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],m=[],v=[],d=[];for(let x=0;x<h;x++){let M=x*f-o;for(let T=0;T<c;T++){let S=T*u-r;m.push(S,-M,0),v.push(0,0,1),d.push(T/a),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let T=M+c*x,S=M+c*(x+1),A=M+1+c*(x+1),y=M+1+c*x;p.push(T,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class n extends fe{constructor(t=new Vn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,m=f.holes;Hi.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,x=m.length;d<x;d++){let M=m[d];Hi.isClockWise(M)===!0&&(m[d]=M.reverse())}let v=Hi.triangulateShape(p,m);for(let d=0,x=m.length;d<x;d++){let M=m[d];p=p.concat(M)}for(let d=0,x=p.length;d<x;d++){let M=p[d];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let d=0,x=v.length;d<x;d++){let M=v[d],T=M[0]+u,S=M[1]+u,A=M[2]+u;i.push(T,S,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return v_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function v_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Wn=class n extends fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,p=[],m=[],v=[],d=[];for(let x=0;x<=i;x++){let M=[],T=x/i,S=o+T*a,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=s+P*r;u.x=-y*Math.cos(R),u.y=A,u.z=y*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(P+g,1-T),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let T=h[x][M+1],S=h[x][M],A=h[x+1][M],y=h[x+1][M+1];(x!==0||o>0)&&p.push(T,S,y),(x!==i-1||l<Math.PI)&&p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class n extends fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,p=new B,m=new B;for(let v=0;v<=i;v++){let d=o+v/i*a;for(let x=0;x<=s;x++){let M=x/s*r;p.x=(t+e*Math.cos(d))*Math.cos(M),p.y=(t+e*Math.cos(d))*Math.sin(M),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let d=1;d<=s;d++){let x=(s+1)*v+d-1,M=(s+1)*(v-1)+d-1,T=(s+1)*(v-1)+d,S=(s+1)*v+d;l.push(x,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if($p(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if($p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=vr(n[e]);for(let s in i)t[s]=i[s]}return t}function $p(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function y_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var xs={clone:vr,merge:An},M_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M_,this.fragmentShader=S_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=y_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wa=class extends si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},fr=class extends ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xn=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ic=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:r=t,a=2*e-i;break;case ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tf:o=t,l=2*i-e;break;case ef:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),v=m*m,d=v*m,x=-f*d+2*f*v-f*m,M=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*m+1,T=(-1-p)*d+(1.5+p)*v+.5*m,S=p*d-p*v;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+M*o[c+A]+T*o[l+A]+S*o[u+A];return r}},Dc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Nc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uc=class extends zs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),v=1-m;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*m;return r}let f=a*2,p=t-1;for(let m=0;m!==a;++m){let v=o[c+m],d=o[l+m],x=p*f+m*2,M=u[x],T=u[x+1],S=t*f+m*2,A=h[S],y=h[S+1],g=E_(i,e,M,A,s);r[m]=Vm(g,v,T,y,d)}return r}};function Vm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function b_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function E_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Vm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=b_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ic(t.settings)&&(i.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case ac:e=this.InterpolantFactoryMethodSmooth;break;case ju:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return ju}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ic(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ic(this.settings)&&(Jp(this.settings.inTangents,t),Jp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ux(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Jp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=xc;var ks=class extends ri{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=sa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="color";var Oc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";var Bc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Aa=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ri{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=sa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wm=new kc,Hc=class{constructor(t){this.manager=t!==void 0?t:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends po{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ku=new Re,Kp=new B,jp=new B,Gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kp),jp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sc=new B,rc=new pi,zi=new B,Ca=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sc,rc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(sc,rc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new B,Qp=new ut,tm=new ut,Dn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Qp,tm),e.subVectors(tm,Qp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dr=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lf=class extends Gc{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new lf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Pa=class extends po{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Yr=-90,$r=1,mo=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Yr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Yr,$r,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Yr,$r,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Yr,$r,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Yr,$r,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Yr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},La=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=T_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function T_(){this._document.hidden===!1&&this.reset()}var Nf="\\[\\]\\.:\\/",w_=new RegExp("["+Nf+"]","g"),Uf="[^"+Nf+"]",A_="[^"+Nf.replace("\\.","")+"]",R_=/((?:WC+[\/:])*)/.source.replace("WC",Uf),C_=/(WCOD+)?/.source.replace("WCOD",A_),I_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),L_=new RegExp("^"+R_+C_+I_+P_+"$"),D_=["material","materials","bones","map"],oc=["__proto__","constructor","prototype"],cf=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w_,"")}static parseTrackName(t){let e=L_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);D_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(oc.includes(i)||oc.includes(e.objectIndex)||oc.includes(s)||oc.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=cf;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var hf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ff(n,t,e,i){let s=N_(i);switch(e){case Sf:return n*t;case $c:return n*t/s.components*s.byteLength;case Zc:return n*t/s.components*s.byteLength;case Xs:return n*t*2/s.components*s.byteLength;case Jc:return n*t*2/s.components*s.byteLength;case bf:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case Kc:return n*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case eh:return Math.max(n,16)*Math.max(t,8)/4;case jc:case th:return Math.max(n,8)*Math.max(t,8)/2;case nh:case ih:case rh:case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sh:case qa:case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sh:case bh:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Th:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N_(n){switch(n){case qn:case _f:return{byteLength:1,components:1};case xo:case vf:case un:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Ii:case Xc:case Fn:return{byteLength:4,components:1};case yf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let v=f[p],d=f[m];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,f[p]=d)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){let d=f[m];n.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var k_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H_=`#ifdef USE_ALPHAHASH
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
#endif`,G_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,Y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$_=`#ifdef USE_BATCHING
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
#endif`,Z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q_=`#ifdef USE_IRIDESCENCE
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
#endif`,tv=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cv=`#define PI 3.141592653589793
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
} // validated`,hv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ANISOTROPY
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,Ov=`uniform sampler2D dfgLUT;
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
}`,Bv=`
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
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
#endif`,ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ey=`float getShadowMask() {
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
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform float backgroundBlurriness;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Yy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#define LAMBERT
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define MATCAP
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
}`,sM=`#define MATCAP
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
}`,rM=`#define NORMAL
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
}`,oM=`#define NORMAL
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
}`,aM=`#define PHONG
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
}`,lM=`#define PHONG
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
}`,cM=`#define STANDARD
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
}`,hM=`#define STANDARD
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
}`,uM=`#define TOON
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
}`,fM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 color;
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
}`,xM=`uniform float rotation;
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
}`,_M=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:k_,alphahash_pars_fragment:H_,alphamap_fragment:G_,alphamap_pars_fragment:V_,alphatest_fragment:W_,alphatest_pars_fragment:X_,aomap_fragment:q_,aomap_pars_fragment:Y_,batching_pars_vertex:$_,batching_vertex:Z_,begin_vertex:J_,beginnormal_vertex:K_,bsdfs:j_,iridescence_fragment:Q_,bumpmap_pars_fragment:tv,clipping_planes_fragment:ev,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:sv,color_fragment:rv,color_pars_fragment:ov,color_pars_vertex:av,color_vertex:lv,common:cv,defaultnormal_vertex:hv,displacementmap_pars_vertex:uv,displacementmap_vertex:fv,emissivemap_fragment:dv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:xv,envmap_common_pars_fragment:_v,envmap_pars_fragment:vv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Pv,envmap_vertex:Mv,fog_vertex:Sv,fog_pars_vertex:bv,fog_fragment:Ev,fog_pars_fragment:Tv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Av,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Iv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Ov,lights_fragment_begin:Bv,lights_fragment_maps:zv,lights_fragment_end:kv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Vv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:$v,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:jv,morphcolor_vertex:Qv,morphnormal_vertex:ty,morphtarget_pars_vertex:ey,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:sy,normal_pars_fragment:ry,normal_pars_vertex:oy,normal_vertex:ay,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:fy,opaque_fragment:dy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:xy,dithering_pars_fragment:_y,roughnessmap_fragment:vy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:My,shadowmap_pars_vertex:Sy,shadowmap_vertex:by,shadowmask_pars_fragment:Ey,skinbase_vertex:Ty,skinning_pars_vertex:wy,skinning_vertex:Ay,skinnormal_vertex:Ry,specularmap_fragment:Cy,specularmap_pars_fragment:Iy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:Ny,uv_pars_fragment:Uy,uv_pars_vertex:Fy,uv_vertex:Oy,worldpos_vertex:By,background_vert:zy,background_frag:ky,backgroundCube_vert:Hy,backgroundCube_frag:Gy,cube_vert:Vy,cube_frag:Wy,depth_vert:Xy,depth_frag:qy,distance_vert:Yy,distance_frag:$y,equirect_vert:Zy,equirect_frag:Jy,linedashed_vert:Ky,linedashed_frag:jy,meshbasic_vert:Qy,meshbasic_frag:tM,meshlambert_vert:eM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:sM,meshnormal_vert:rM,meshnormal_frag:oM,meshphong_vert:aM,meshphong_frag:lM,meshphysical_vert:cM,meshphysical_frag:hM,meshtoon_vert:uM,meshtoon_frag:fM,points_vert:dM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:xM,sprite_frag:_M},Ka=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:ds});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=Nn),new mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Lh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mo(1,10,null),this._boxMesh=new oe(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ps||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dh(n,t,e){return new Ka(n,{minFilter:xr,generateMipmaps:t,type:un,colorSpace:ra,depthBuffer:e})}function Mo(n,t,e){return new xn({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:hn,blending:ds,depthTest:!1,depthWrite:!1})}function Xm(n){return Mo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(n){return Mo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vM=256,Ym=256,yM=512,zf=class{constructor(t){this._cubeMapGenerator=new Lh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($a(6/r),16),vM),a=Math.min(2*o,Ym),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Dh(o,!1,!1),i.texture.minFilter=Nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=MM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),Ym),yM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function MM(){return Mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ki={basic:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:An([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:An([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:An([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:An([Ft.points,Ft.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:An([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:An([Ft.common,Ft.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:An([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:An([Ft.sprite,Ft.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:An([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:An([Ft.lights,Ft.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ki.physical={uniforms:An([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Ih={r:0,b:0,g:0},SM=new Re,dg=new ae;dg.set(-1,0,0,0,1,0,0,0,1);function bM(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,m=null;function v(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ps||g===Ws||g===ka||g===Ha)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(A):y=t.get(y)}return y}function d(A){let y=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new zf(n)),g.renderTarget=m.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(A){let y=!1,g=v(A);g===null?T(o,a):g&&g.isColor&&(T(g,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new oe(new cn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:vr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(SM.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dg),c.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ie,(h!==g||u!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new oe(new ni(2,2),new xn({name:"BackgroundMaterial",uniforms:vr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ie,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,y){A.getRGB(Ih,Df(n)),e.buffers.color.setClear(Ih.r,Ih.g,Ih.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:x,addToRenderList:M,dispose:S}}function EM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,L,D,G,H){let V=!1,$=u(N,G,D,L);r!==$&&(r=$,c(r.object)),V=p(N,G,D,H),V&&m(N,G,D,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(N,L,D,G),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,L,D,G){let H=G.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let $=N.isInstancedMesh===!0?N.id:0,W=V[$];W===void 0&&(W={},V[$]=W);let q=W[D.id];q===void 0&&(q={},W[D.id]=q);let j=q[H];return j===void 0&&(j=f(l()),q[H]=j),j}function f(N){let L=[],D=[],G=[];for(let H=0;H<e;H++)L[H]=0,D[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:G,object:N,attributes:{},index:null}}function p(N,L,D,G){let H=r.attributes,V=L.attributes,$=0,W=D.getAttributes();for(let q in W)if(W[q].location>=0){let ct=H[q],pt=V[q];if(pt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor)),ct===void 0||ct.attribute!==pt||pt&&ct.data!==pt.data)return!0;$++}return r.attributesNum!==$||r.index!==G}function m(N,L,D,G){let H={},V=L.attributes,$=0,W=D.getAttributes();for(let q in W)if(W[q].location>=0){let ct=V[q];ct===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor));let pt={};pt.attribute=ct,ct&&ct.data&&(pt.data=ct.data),H[q]=pt,$++}r.attributes=H,r.attributesNum=$,r.index=G}function v(){let N=r.newAttributes;for(let L=0,D=N.length;L<D;L++)N[L]=0}function d(N){x(N,0)}function x(N,L){let D=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,G[N]===0&&(n.enableVertexAttribArray(N),G[N]=1),H[N]!==L&&(n.vertexAttribDivisor(N,L),H[N]=L)}function M(){let N=r.newAttributes,L=r.enabledAttributes;for(let D=0,G=L.length;D<G;D++)L[D]!==N[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function T(N,L,D,G,H,V,$){$===!0?n.vertexAttribIPointer(N,L,D,H,V):n.vertexAttribPointer(N,L,D,G,H,V)}function S(N,L,D,G){v();let H=G.attributes,V=D.getAttributes(),$=L.defaultAttributeValues;for(let W in V){let q=V[W];if(q.location>=0){let j=H[W];if(j===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ct=j.normalized,pt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let rt=zt.buffer,xt=zt.type,_t=zt.bytesPerElement,Nt=xt===n.INT||xt===n.UNSIGNED_INT||j.gpuType===Xc;if(j.isInterleavedBufferAttribute){let Tt=j.data,Yt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,we=j.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Ht=0;Ht<q.locationSize;Ht++)x(q.location+Ht,Tt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ht=0;Ht<q.locationSize;Ht++)d(q.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Ht=0;Ht<q.locationSize;Ht++)T(q.location+Ht,pt/q.locationSize,xt,ct,Yt*_t,(we+pt/q.locationSize*Ht)*_t,Nt)}else{if(j.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)x(q.location+Tt,j.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)d(q.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Tt=0;Tt<q.locationSize;Tt++)T(q.location+Tt,pt/q.locationSize,xt,ct,pt*_t,pt/q.locationSize*Tt*_t,Nt)}}else if($!==void 0){let ct=$[W];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(q.location,ct);break;case 3:n.vertexAttrib3fv(q.location,ct);break;case 4:n.vertexAttrib4fv(q.location,ct);break;default:n.vertexAttrib1fv(q.location,ct)}}}}M()}function A(){P();for(let N in i){let L=i[N];for(let D in L){let G=L[D];for(let H in G){let V=G[H];for(let $ in V)h(V[$].object),delete V[$];delete G[H]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let D in L){let G=L[D];for(let H in G){let V=G[H];for(let $ in V)h(V[$].object),delete V[$];delete G[H]}}delete i[N.id]}function g(N){for(let L in i){let D=i[L];for(let G in D){let H=D[G];if(H[N.id]===void 0)continue;let V=H[N.id];for(let $ in V)h(V[$].object),delete V[$];delete H[N.id]}}}function b(N){for(let L in i){let D=i[L],G=N.isInstancedMesh===!0?N.id:0,H=D[G];if(H!==void 0){for(let V in H){let $=H[V];for(let W in $)h($[W].object),delete $[W];delete H[V]}delete D[G],Object.keys(D).length===0&&delete i[L]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:d,disableUnusedAttributes:M}}function TM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Pi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==qn&&g!==Fn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:x,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:y}}function AM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ri,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,x=n.get(u);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let M=r?0:i,T=M*4,S=x.clippingState||null;l.value=S,S=h(m,f,T,p);for(let A=0;A!==T;++A)S[A]=e[A];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,m!==!0||d===null){let x=p+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<x)&&(d=new Float32Array(x));for(let T=0,S=p;T!==v;++T,S+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var $m=256,RM=3,CM=20,pg=256,mg=16,IM=3,PM=new B,LM=new Et,yo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=PM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(LM));let d=new mo(i,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($m,$a(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Ws?this._setSize(t.image.length===0?$m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Dh(t,!1,!1),i=Math.log2(t)-RM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=DM(),this._integrationMaterial=NM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-IM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(pg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=UM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function DM(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function NM(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function UM(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CM}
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
	`)}function FM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ka||p===Ha)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Ka(m.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===ka||p===Ha,v=p===ps||p===Ws;if(m||v){let d=e.get(f),x=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new yo(n)),d=m?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let M=f.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new yo(n)),d=m?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,p){return p===ka?f.mapping=ps:p===Ha&&(f.mapping=Ws),f}function l(f){let p=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function OM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&di("WebGLRenderer: "+i+" extension not supported."),s}}}function BM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let d in v)t.update(v[d],n.ARRAY_BUFFER)}function u(m){let v=m.index,d=m.attributes.position,x=0;if(d===void 0)return;let M=v!==null?v.count:d.count-1,T=d.count>=65535?so:io,S=new T(Math.ceil(M/3)*6,1),A=S.array;if(v!==null){let g=v.array;x=v.version;for(let b=0,P=0;b<M;b+=3){let R=g[b+0],N=g[b+1],L=g[b+2];A[P++]=R,A[P++]=N,A[P++]=N,A[P++]=L,A[P++]=L,A[P++]=R}}else{x=d.version;for(let g=0,b=0;g<M;g+=3){let P=g+0,R=g+1,N=g+2;A[b++]=P,A[b++]=R,A[b++]=R,A[b++]=N,A[b++]=N,A[b++]=P}}S.version=x;let y=r.get(m);y&&t.remove(y),r.set(m,S)}function f(m){let v=r.get(m);if(v){let d=m.index;d!==null&&v.version<d.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function zM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let v=0;for(let d=0;d<p;d++)v+=f[d];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function HM(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let P=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*A*4*u),g=new ca(y,S,A,u);g.type=Fn,g.needsUpdate=!0;let b=T*4;for(let R=0;R<u;R++){let N=d[R],L=x[R],D=M[R],G=S*A*4*R;for(let H=0;H<N.count;H++){let V=H*b;p===!0&&(s.fromBufferAttribute(N,H),y[G+V+0]=s.x,y[G+V+1]=s.y,y[G+V+2]=s.z,y[G+V+3]=0),m===!0&&(s.fromBufferAttribute(L,H),y[G+V+4]=s.x,y[G+V+5]=s.y,y[G+V+6]=s.z,y[G+V+7]=0),v===!0&&(s.fromBufferAttribute(D,H),y[G+V+8]=s.x,y[G+V+9]=s.y,y[G+V+10]=s.z,y[G+V+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new ut(S,A)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function GM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var VM={[Na]:"LINEAR_TONE_MAPPING",[Ua]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[gr]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[Oa]:"CUSTOM_TONE_MAPPING"};function WM(n,t,e,i,s,r){let o=new tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,u),p=new dr(-1,1,1,-1,0,1),m=null,v=null,d=!1,x,M=null,T=[],S=!1,A=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(y,g)}},this.setEffects=function(y){T=y,S=T.length>0&&T[0].isRenderPass===!0;let g=o.width,b=o.height;T.length>0&&a===null&&(a=new tn(g,b,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new tn(g,b,{type:un,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new us(g,b),r===!0&&(c.format=Zi,c.type=_r)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(g,b),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,g){if(d||y.toneMapping===$i&&T.length===0)return!1;if(M=g,g!==null){let b=g.width,P=g.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return S===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=x,d=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let P=o,R=a;for(let N=0;N<T.length;N++){let L=T[N];L.enabled!==!1&&(L.render(y,R,P,b),L.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,u.defines={},xe.getTransfer(m)===Ie&&(u.defines.SRGB_TRANSFER="");let N=VM[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(M),y.render(f,p),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var gg=new Un,xg=new us(1,1),_g=new pa(1),vg=new ca,yg=new yc,Mg=new da,Zm=[],Jm=[],Km=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function So(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uh(n,t){let e=Jm[t];e===void 0&&(e=new Int32Array(t),Jm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function XM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function $M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function ZM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Qm.set(i),n.uniformMatrix2fv(this.addr,!1,Qm),dn(e,i)}}function JM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),dn(e,i)}}function KM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Km.set(i),n.uniformMatrix4fv(this.addr,!1,Km),dn(e,i)}}function jM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function QM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function tS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function eS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function nS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function sS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function rS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function Fh(n){return n.version===0&&(n.compareFunction=wf,n.needsUpdate=!0),n}function oS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fh(xg):r=gg,e.setTexture2D(t||r,s)}function aS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yg,s)}function lS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fh(_g):r=Mg,e.setTextureCube(t||r,s)}function cS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vg,s)}function hS(n){switch(n){case 5126:return XM;case 35664:return qM;case 35665:return YM;case 35666:return $M;case 35674:return ZM;case 35675:return JM;case 35676:return KM;case 5124:case 35670:return jM;case 35667:case 35671:return QM;case 35668:case 35672:return tS;case 35669:case 35673:return eS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return oS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}function uS(n,t){n.uniform1fv(this.addr,t)}function fS(n,t){let e=So(t,this.size,2);n.uniform2fv(this.addr,e)}function dS(n,t){let e=So(t,this.size,3);n.uniform3fv(this.addr,e)}function pS(n,t){let e=So(t,this.size,4);n.uniform4fv(this.addr,e)}function mS(n,t){let e=So(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gS(n,t){let e=So(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xS(n,t){let e=So(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _S(n,t){n.uniform1iv(this.addr,t)}function vS(n,t){n.uniform2iv(this.addr,t)}function yS(n,t){n.uniform3iv(this.addr,t)}function MS(n,t){n.uniform4iv(this.addr,t)}function SS(n,t){n.uniform1uiv(this.addr,t)}function bS(n,t){n.uniform2uiv(this.addr,t)}function ES(n,t){n.uniform3uiv(this.addr,t)}function TS(n,t){n.uniform4uiv(this.addr,t)}function wS(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fh(xg):o=gg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function AS(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yg,r[o])}function RS(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fh(_g):o=Mg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function CS(n,t,e){let i=this.cache,s=t.length,r=Uh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vg,r[o])}function IS(n){switch(n){case 5126:return uS;case 35664:return fS;case 35665:return dS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return xS;case 5124:case 35670:return _S;case 35667:case 35671:return vS;case 35668:case 35672:return yS;case 35669:case 35673:return MS;case 5125:return SS;case 36294:return bS;case 36295:return ES;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return AS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return CS}}var kf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hS(e.type)}},Hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IS(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Of=/(\w+)(\])?(\[|\.)?/g;function tg(n,t){n.seq.push(t),n.map[t.id]=t}function PS(n,t,e){let i=n.name,s=i.length;for(Of.lastIndex=0;;){let r=Of.exec(i),o=Of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tg(e,c===void 0?new kf(a,n,t):new Hf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Gf(a),tg(e,u)),e=u}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);PS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function eg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var LS=37297,DS=0;function NS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ng=new ae;function US(n){xe._getMatrix(ng,xe.workingColorSpace,n);let t=`mat3( ${ng.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ig(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+NS(n.getShaderSource(t),a)}else return r}function FS(n,t){let e=US(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OS={[Na]:"Linear",[Ua]:"Reinhard",[Fa]:"Cineon",[gr]:"ACESFilmic",[Ba]:"AgX",[za]:"Neutral",[Oa]:"Custom"};function BS(n,t){let e=OS[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ph=new B;function zS(){xe.getLuminanceCoefficients(Ph);let n=Ph.x.toFixed(4),t=Ph.y.toFixed(4),e=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function HS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function GS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ja(n){return n!==""}function sg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var VS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(n){return n.replace(VS,WS)}function WS(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vf(e)}var XS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function og(n){return n.replace(XS,qS)}function qS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ag(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var YS={[pr]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function $S(n){return YS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZS={[Ws]:"ENVMAP_MODE_REFRACTION"};function JS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ZS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KS={[Da]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function jS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KS[n.combine]||"ENVMAP_BLENDING_NONE"}function QS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$S(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=JS(e),u=jS(e),f=kS(e),p=HS(r),m=s.createProgram(),v,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ja).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ja).join(`
`),d.length>0&&(d+=`
`)):(v=[ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),d=[ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?de.tonemapping_pars_fragment:"",e.toneMapping!==$i?BS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,FS("linearToOutputTexel",e.outputColorSpace),zS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),o=Vf(o),o=sg(o,e),o=rg(o,e),a=Vf(a),a=sg(a,e),a=rg(a,e),o=og(o),a=og(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=x+v+o,T=x+d+a,S=eg(s,s.VERTEX_SHADER,M),A=eg(s,s.FRAGMENT_SHADER,T);s.attachShader(m,S),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(A)||"",G=N.trim(),H=L.trim(),V=D.trim(),$=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,A);else{let q=ig(s,S,"vertex"),j=ig(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+q+`
`+j)}else G!==""?te("WebGLProgram: Program Info Log:",G):(H===""||V==="")&&(W=!1);W&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:H,prefix:v},fragmentShader:{log:V,prefix:d}})}s.deleteShader(S),s.deleteShader(A),g=new vo(s,m),b=GS(s,m)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,LS)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=DS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var t1=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xf(t),e.set(t,i)),i}},Xf=class{constructor(t){this.id=t1++,this.code=t,this.usedTimes=0}};function e1(n){return n===Xs||n===qa||n===Ya}function n1(n,t,e,i,s,r){let o=new ha,a=new Wf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,b,P,R,N,L){let D=R.fog,G=N.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=t.get(g.envMap||H,V),W=f[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=j!==void 0?j.length:0,pt=0;G.morphAttributes.position!==void 0&&(pt=1),G.morphAttributes.normal!==void 0&&(pt=2),G.morphAttributes.color!==void 0&&(pt=3);let zt,rt,xt,_t;if(W){let St=Ki[W];zt=St.vertexShader,rt=St.fragmentShader}else{zt=g.vertexShader,rt=g.fragmentShader;let St=a.getVertexShaderStage(g),Zt=a.getFragmentShaderStage(g);a.update(g,St,Zt),xt=St.id,_t=Zt.id}let Nt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Yt=N.isInstancedMesh===!0,we=N.isBatchedMesh===!0,Ht=!!g.map,re=!!g.matcap,he=!!$,k=he&&$.isPMREMTexture===!0,Q=!!g.aoMap,J=!!g.lightMap,at=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,vt=!!g.displacementMap,mt=!!g.emissiveMap,Dt=!!g.metalnessMap,Ut=!!g.roughnessMap,It=g.anisotropy>0,z=g.clearcoat>0,ee=g.diffuseRoughness>0,Kt=g.dispersion>0,ce=g.retroreflectivity>0,Mt=g.iridescence>0,Pe=g.sheen>0,$t=g.transmission>0,jt=It&&!!g.anisotropyMap,I=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,C=z&&!!g.clearcoatRoughnessMap,F=ee&&!!g.diffuseRoughnessMap,U=Mt&&!!g.iridescenceMap,Z=Mt&&!!g.iridescenceThicknessMap,K=Pe&&!!g.sheenColorMap,Y=Pe&&!!g.sheenRoughnessMap,it=!!g.specularMap,dt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,O=$t&&!!g.transmissionMap,ht=$t&&!!g.thicknessMap,gt=!!g.gradientMap,yt=!!g.alphaMap,wt=g.alphaTest>0,At=!!g.alphaHash,bt=!!g.extensions,ot=$i;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Gt=k?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Rt={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:zt,fragmentShader:rt,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:we,batchingColor:we&&N._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&N.instanceColor!==null,instancingMorph:Yt&&N.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ht,matcap:re,envMap:he,envMapMode:he&&$.mapping,envMapPMREM:k,envMapMaxLod:k?Gt.length-1:null,envMapSize:k?Gt[0].width:null,aoMap:Q,lightMap:J,bumpMap:at,normalMap:nt,displacementMap:vt,emissiveMap:mt,normalMapObjectSpace:nt&&g.normalMapType===wm,normalMapTangentSpace:nt&&g.normalMapType===_o,packedNormalMap:nt&&g.normalMapType===_o&&e1(g.normalMap.format),metalnessMap:Dt,roughnessMap:Ut,anisotropy:It,anisotropyMap:jt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:_,clearcoatRoughnessMap:C,diffuseRoughness:ee,diffuseRoughnessMap:F,dispersion:Kt,retroreflection:ce,iridescence:Mt,iridescenceMap:U,iridescenceThicknessMap:Z,sheen:Pe,sheenColorMap:K,sheenRoughnessMap:Y,specularMap:it,specularColorMap:dt,specularIntensityMap:Ct,transmission:$t,transmissionMap:O,thicknessMap:ht,gradientMap:gt,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:yt,alphaTest:wt,alphaHash:At,combine:g.combine,mapUv:Ht&&p(g.map.channel),aoMapUv:Q&&p(g.aoMap.channel),lightMapUv:J&&p(g.lightMap.channel),bumpMapUv:at&&p(g.bumpMap.channel),normalMapUv:nt&&p(g.normalMap.channel),displacementMapUv:vt&&p(g.displacementMap.channel),emissiveMapUv:mt&&p(g.emissiveMap.channel),metalnessMapUv:Dt&&p(g.metalnessMap.channel),roughnessMapUv:Ut&&p(g.roughnessMap.channel),anisotropyMapUv:jt&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:U&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:it&&p(g.specularMap.channel),specularColorMapUv:dt&&p(g.specularColorMap.channel),specularIntensityMapUv:Ct&&p(g.specularIntensityMap.channel),transmissionMapUv:O&&p(g.transmissionMap.channel),thicknessMapUv:ht&&p(g.thicknessMap.channel),alphaMapUv:yt&&p(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||It),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Ht||yt),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ie,decodeVideoTextureEmissive:mt&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Ie,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ue,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&g.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(d(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=f[g.type],P;if(b){let R=Ki[b];P=xs.clone(R.uniforms)}else P=g.uniforms;return P}function T(g,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new QS(n,b,g,s),c.push(P),h.set(b,P)),P}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function i1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function lg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,v,d,x){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:x},n[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=m,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=d,M.group=x),t++,M}function l(f,p,m,v,d,x,M){M.reversedDepth===!0&&(d=-d);let T=a(f,p,m,v,d,x);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(f,p,m,v,d,x){let M=a(f,p,m,v,d,x);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,p){e.length>1&&e.sort(f||s1),i.length>1&&i.sort(p||lg),s.length>1&&s.sort(p||lg)}function u(){for(let f=t,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function r1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cg,n.set(i,[o])):s>=r.length?(o=new cg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Et};break;case"SpotLight":e={position:new B,direction:new B,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function a1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var l1=0;function c1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h1(n){let t=new o1,e=a1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Re,o=new Re;function a(c){let h=0,u=0,f=0,p=0,m=0,v=0,d=0,x=0,M=0,T=0,S=0,A=0,y=0,g=0,b=0,P=0;c.sort(c1);for(let N=0,L=c.length;N<L;N++){let D=c[N],G=D.color,H=D.intensity,V=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*H,u+=G.g*H,f+=G.b*H;else if(D.isSunLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=$;let ct=q.getViewportCount();for(let pt=0;pt<ct;pt++)i.sunShadowMatrix[v+pt]=q.getMatrix(pt),i.sunShadowCascade[v+pt]=q._cascadeData[pt];v+=ct,m++}i.sun[p]=W,p++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=D.shadow.matrix,A++}i.directional[d]=W,d++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(G).multiplyScalar(H),W.distance=V,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[M]=W;let q=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[M]=q.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=$,g++}M++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(G).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=W,T++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let q=D.shadow,j=e.get(D);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=D.shadow.matrix,y++}i.point[x]=W,x++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[S]=W,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==y||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=d,i.spot.length=M,i.rectArea.length=T,i.point.length=x,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=d,R.pointLength=x,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=y,R.numSpotShadows=g,R.numSpotMaps=b,i.version=l1++)}function l(c,h){let u=0,f=0,p=0,m=0,v=0,d=0,x=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),u++}else if(S.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(S.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),d++}}}return{setup:a,setupView:l,state:i}}function hg(n){let t=new h1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hg(n),t.set(s,[a])):r>=o.length?(a=new hg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`,p1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],m1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ug=new Re,Za=new B,Bf=new B;function g1(n,t,e){let i=new Us,s=new ut,r=new ut,o=new Be,a=new Ic,l=new Pc,c={},h=e.maxTextureSize,u={[Gs]:hn,[hn]:Gs,[Ue]:Ue},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:f1,fragmentShader:d1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let x=this.type;this.render=function(y,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===im&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ds),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=x!==this.type;D&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=y.length;G<H;G++){let V=y[G],$=V.shadow;if($===void 0){te("WebGLShadowMap:",V,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let W=$.getFrameExtents();s.multiply(W),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,$.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||D===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===go){if(V.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new tn(s.x,s.y,{format:Xs,type:un,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),$.map.texture.name=V.name+".shadowMap",$.map.depthTexture=new us(s.x,s.y,Fn),$.map.depthTexture.name=V.name+".shadowMapDepth",$.map.depthTexture.format=Gi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$e,$.map.depthTexture.magFilter=$e}else V.isPointLight?($.map=new Ka(s.x),$.map.depthTexture=new pa(s.x,Ii)):($.map=new tn(s.x,s.y),$.map.depthTexture=new us(s.x,s.y,Ii)),$.map.depthTexture.name=V.name+".shadowMap",$.map.depthTexture.format=Gi,this.type===pr?($.map.depthTexture.compareFunction=q?Tf:Ef,$.map.depthTexture.minFilter=Nn,$.map.depthTexture.magFilter=Nn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$e,$.map.depthTexture.magFilter=$e);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let j=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();V.isPointLight!==!0&&$.updateMatrices(V,b);let ct=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let pt=0;pt<j;pt++){let zt=$.getCamera(pt);if(V.isPointLight){let rt=$.camera,xt=$.matrix,_t=V.distance||rt.far;_t!==rt.far&&(rt.far=_t,rt.updateProjectionMatrix()),Za.setFromMatrixPosition(V.matrixWorld),rt.position.copy(Za),Bf.copy(rt.position),Bf.add(p1[pt]),rt.up.copy(m1[pt]),rt.lookAt(Bf),rt.updateMatrixWorld(),xt.makeTranslation(-Za.x,-Za.y,-Za.z),ug.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ug,rt.coordinateSystem,rt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,pt),n.clear();else{pt===0&&(n.setRenderTarget($.map),n.clear());let rt=$.getViewport(pt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),L.viewport(o)}i=$.getFrustum(pt),S(g,b,zt,V,ct,this.type)}$.isPointLightShadow!==!0&&this.type===go&&M($,b),$.needsUpdate=!1}x=this.type,d.needsUpdate=!1,n.setRenderTarget(P,R,N)};function M(y,g){let b=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new tn(s.x,s.y,{format:Xs,type:un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,b,p,v,null)}function T(y,g,b,P){let R=null,N=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=R.uuid,D=g.uuid,G=c[L];G===void 0&&(G={},c[L]=G);let H=G[D];H===void 0&&(H=R.clone(),G[D]=H,g.addEventListener("dispose",A)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,P===go?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=b}return R}function S(y,g,b,P,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===go)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let G=t.update(y),H=y.material;if(Array.isArray(H)){let V=G.groups;for(let $=0,W=V.length;$<W;$++){let q=V[$],j=H[q.materialIndex];if(j&&j.visible){let ct=T(y,j,P,N);y.onBeforeShadow(n,y,g,b,G,ct,q),n.renderBufferDirect(b,null,G,ct,y,q),y.onAfterShadow(n,y,g,b,G,ct,q)}}}else if(H.visible){let V=T(y,H,P,N);y.onBeforeShadow(n,y,g,b,G,V,null),n.renderBufferDirect(b,null,G,V,y,null),y.onAfterShadow(n,y,g,b,G,V,null)}}let D=y.children;for(let G=0,H=D.length;G<H;G++)S(D[G],g,b,P,R,N)}function A(y){y.target.removeEventListener("dispose",A);for(let b in c){let P=c[b],R=y.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function x1(n,t){function e(){let O=!1,ht=new Be,gt=null,yt=new Be(0,0,0,0);return{setMask:function(wt){gt!==wt&&!O&&(n.colorMask(wt,wt,wt,wt),gt=wt)},setLocked:function(wt){O=wt},setClear:function(wt,At,bt,ot,Gt){Gt===!0&&(wt*=ot,At*=ot,bt*=ot),ht.set(wt,At,bt,ot),yt.equals(ht)===!1&&(n.clearColor(wt,At,bt,ot),yt.copy(ht))},reset:function(){O=!1,gt=null,yt.set(-1,0,0,0)}}}function i(){let O=!1,ht=!1,gt=null,yt=null,wt=null;return{setReversed:function(At){if(ht!==At){let bt=t.get("EXT_clip_control");At?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ht=At;let ot=wt;wt=null,this.setClear(ot)}},getReversed:function(){return ht},setTest:function(At){At?Tt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(At){gt!==At&&!O&&(n.depthMask(At),gt=At)},setFunc:function(At){if(ht&&(At=Fm[At]),yt!==At){switch(At){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=At}},setLocked:function(At){O=At},setClear:function(At){wt!==At&&(wt=At,ht&&(At=1-At),n.clearDepth(At))},reset:function(){O=!1,gt=null,yt=null,wt=null,ht=!1}}}function s(){let O=!1,ht=null,gt=null,yt=null,wt=null,At=null,bt=null,ot=null,Gt=null;return{setTest:function(Rt){O||(Rt?Tt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Rt){ht!==Rt&&!O&&(n.stencilMask(Rt),ht=Rt)},setFunc:function(Rt,St,Zt){(gt!==Rt||yt!==St||wt!==Zt)&&(n.stencilFunc(Rt,St,Zt),gt=Rt,yt=St,wt=Zt)},setOp:function(Rt,St,Zt){(At!==Rt||bt!==St||ot!==Zt)&&(n.stencilOp(Rt,St,Zt),At=Rt,bt=St,ot=Zt)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Gt!==Rt&&(n.clearStencil(Rt),Gt=Rt)},reset:function(){O=!1,ht=null,gt=null,yt=null,wt=null,At=null,bt=null,ot=null,Gt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],v=null,d=!1,x=null,M=null,T=null,S=null,A=null,y=null,g=null,b=new Et(0,0,0),P=0,R=!1,N=null,L=null,D=null,G=null,H=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,W=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=W>=2);let j=null,ct={},pt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),rt=new Be().fromArray(pt),xt=new Be().fromArray(zt);function _t(O,ht,gt,yt){let wt=new Uint8Array(4),At=n.createTexture();n.bindTexture(O,At),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<gt;bt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(ht+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return At}let Nt={};Nt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(n.DEPTH_TEST),o.setFunc(Jr),nt(!1),vt(uf),Tt(n.CULL_FACE),J(ds);function Tt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Yt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function we(O,ht){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ht&&f[n.READ_FRAMEBUFFER]===ht?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ht),f[n.DRAW_FRAMEBUFFER]=ht,f[n.READ_FRAMEBUFFER]=ht,!0):f[O]===ht?!1:(n.bindFramebuffer(O,ht),f[O]=ht,!0)}function Ht(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function re(O,ht){let gt=m,yt=!1;if(O){gt=p.get(ht),gt===void 0&&(gt=[],p.set(ht,gt));let wt=O.textures;if(gt.length!==wt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let At=0,bt=wt.length;At<bt;At++)gt[At]=n.COLOR_ATTACHMENT0+At;gt.length=wt.length,yt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(gt)}function he(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let k={[mr]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};k[am]=n.MIN,k[lm]=n.MAX;let Q={[cm]:n.ZERO,[hm]:n.ONE,[um]:n.SRC_COLOR,[pf]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[dm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[mf]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[_m]:n.CONSTANT_COLOR,[vm]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function J(O,ht,gt,yt,wt,At,bt,ot,Gt,Rt){if(O===ds){d===!0&&(Yt(n.BLEND),d=!1);return}if(d===!1&&(Tt(n.BLEND),d=!0),O!==sm){if(O!==x||Rt!==R){if((M!==mr||A!==mr)&&(n.blendEquation(n.FUNC_ADD),M=mr,A=mr),Rt)switch(O){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFunc(n.ONE,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ff:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}T=null,S=null,y=null,g=null,b.set(0,0,0),P=0,x=O,R=Rt}return}wt=wt||ht,At=At||gt,bt=bt||yt,(ht!==M||wt!==A)&&(n.blendEquationSeparate(k[ht],k[wt]),M=ht,A=wt),(gt!==T||yt!==S||At!==y||bt!==g)&&(n.blendFuncSeparate(Q[gt],Q[yt],Q[At],Q[bt]),T=gt,S=yt,y=At,g=bt),(ot.equals(b)===!1||Gt!==P)&&(n.blendColor(ot.r,ot.g,ot.b,Gt),b.copy(ot),P=Gt),x=O,R=!1}function at(O,ht){O.side===Ue?Yt(n.CULL_FACE):Tt(n.CULL_FACE);let gt=O.side===hn;ht&&(gt=!gt),nt(gt),O.blending===Vs&&O.transparent===!1?J(ds):J(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;a.setTest(yt),yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){N!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),N=O)}function vt(O){O!==em?(Tt(n.CULL_FACE),O!==L&&(O===uf?n.cullFace(n.BACK):O===nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),L=O}function mt(O){O!==D&&($&&n.lineWidth(O),D=O)}function Dt(O,ht,gt){O?(Tt(n.POLYGON_OFFSET_FILL),(G!==ht||H!==gt)&&(G=ht,H=gt,o.getReversed()&&(ht=-ht,gt=-gt),n.polygonOffset(ht,gt))):Yt(n.POLYGON_OFFSET_FILL)}function Ut(O){O?Tt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function It(O){O===void 0&&(O=n.TEXTURE0+V-1),j!==O&&(n.activeTexture(O),j=O)}function z(O,ht,gt){gt===void 0&&(j===null?gt=n.TEXTURE0+V-1:gt=j);let yt=ct[gt];yt===void 0&&(yt={type:void 0,texture:void 0},ct[gt]=yt),(yt.type!==O||yt.texture!==ht)&&(j!==gt&&(n.activeTexture(gt),j=gt),n.bindTexture(O,ht||Nt[O]),yt.type=O,yt.texture=ht)}function ee(){let O=ct[j];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function I(){try{n.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function _(){try{n.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function C(){try{n.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function F(){try{n.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function U(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function Z(O,ht){u[O]!==ht&&(n.pixelStorei(O,ht),u[O]=ht)}function K(O){rt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function Y(O){xt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),xt.copy(O))}function it(O,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let yt=gt.get(O);yt===void 0&&(yt=n.getUniformBlockIndex(ht,O.name),n.uniformBlockBinding(ht,yt,yt),gt.set(O,yt))}function dt(O,ht,gt){let wt=c.get(ht).get(O);l[wt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,gt),l[wt]=gt)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ct={},f={},l={},p=new WeakMap,m=[],v=null,d=!1,x=null,M=null,T=null,S=null,A=null,y=null,g=null,b=new Et(0,0,0),P=0,R=!1,N=null,L=null,D=null,G=null,H=null,rt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Yt,bindFramebuffer:we,getBoundFramebuffer:Ht,drawBuffers:re,useProgram:he,setBlending:J,setMaterial:at,setFlipSided:nt,setCullFace:vt,setLineWidth:mt,setPolygonOffset:Dt,setScissorTest:Ut,activeTexture:It,bindTexture:z,unbindTexture:ee,compressedTexImage2D:Kt,compressedTexImage3D:ce,texImage2D:C,texImage3D:F,pixelStorei:Z,getParameter:U,updateUBOMapping:it,uniformBlockBinding:dt,texStorage2D:I,texStorage3D:_,texSubImage2D:Mt,texSubImage3D:Pe,compressedTexSubImage2D:$t,compressedTexSubImage3D:jt,scissor:K,viewport:Y,reset:Ct}}function _1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,_){return d?new OffscreenCanvas(I,_):aa("canvas")}function M(I,_,C){let F=1,U=jt(I);if((U.width>C||U.height>C)&&(F=C/Math.max(U.width,U.height)),F<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(F*U.width),K=Math.floor(F*U.height);f===void 0&&(f=x(Z,K));let Y=_?x(Z,K):f;return Y.width=Z,Y.height=K,Y.getContext("2d").drawImage(I,0,0,Z,K),te("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+Z+"x"+K+")."),Y}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),I;return I}function T(I){return I.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,_,C,F,U,Z=!1){if(I!==null){if(n[I]!==void 0)return n[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K;F&&(K=t.get("EXT_texture_norm16"),K||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=_;if(_===n.RED&&(C===n.FLOAT&&(Y=n.R32F),C===n.HALF_FLOAT&&(Y=n.R16F),C===n.UNSIGNED_BYTE&&(Y=n.R8),C===n.UNSIGNED_SHORT&&K&&(Y=K.R16_EXT),C===n.SHORT&&K&&(Y=K.R16_SNORM_EXT)),_===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(Y=n.R8UI),C===n.UNSIGNED_SHORT&&(Y=n.R16UI),C===n.UNSIGNED_INT&&(Y=n.R32UI),C===n.BYTE&&(Y=n.R8I),C===n.SHORT&&(Y=n.R16I),C===n.INT&&(Y=n.R32I)),_===n.RG&&(C===n.FLOAT&&(Y=n.RG32F),C===n.HALF_FLOAT&&(Y=n.RG16F),C===n.UNSIGNED_BYTE&&(Y=n.RG8),C===n.UNSIGNED_SHORT&&K&&(Y=K.RG16_EXT),C===n.SHORT&&K&&(Y=K.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(Y=n.RG8UI),C===n.UNSIGNED_SHORT&&(Y=n.RG16UI),C===n.UNSIGNED_INT&&(Y=n.RG32UI),C===n.BYTE&&(Y=n.RG8I),C===n.SHORT&&(Y=n.RG16I),C===n.INT&&(Y=n.RG32I)),_===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),C===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),C===n.UNSIGNED_INT&&(Y=n.RGB32UI),C===n.BYTE&&(Y=n.RGB8I),C===n.SHORT&&(Y=n.RGB16I),C===n.INT&&(Y=n.RGB32I)),_===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),C===n.UNSIGNED_INT&&(Y=n.RGBA32UI),C===n.BYTE&&(Y=n.RGBA8I),C===n.SHORT&&(Y=n.RGBA16I),C===n.INT&&(Y=n.RGBA32I)),_===n.RGB&&(C===n.UNSIGNED_SHORT&&K&&(Y=K.RGB16_EXT),C===n.SHORT&&K&&(Y=K.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),_===n.RGBA){let it=Z?oa:xe.getTransfer(U);C===n.FLOAT&&(Y=n.RGBA32F),C===n.HALF_FLOAT&&(Y=n.RGBA16F),C===n.UNSIGNED_BYTE&&(Y=it===Ie?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&K&&(Y=K.RGBA16_EXT),C===n.SHORT&&K&&(Y=K.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(I,_){let C;return I?_===null||_===Ii||_===_r?C=n.DEPTH24_STENCIL8:_===Fn?C=n.DEPTH32F_STENCIL8:_===xo&&(C=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ii||_===_r?C=n.DEPTH_COMPONENT24:_===Fn?C=n.DEPTH_COMPONENT32F:_===xo&&(C=n.DEPTH_COMPONENT16),C}function b(I,_){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==Nn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function P(I){let _=new WeakRef(I);i.get(I).__ref=_,m.add(_),v.register(I,_,_)}function R(I){let _=i.get(I).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function N(I){D(I.target)}function L(I){G(I.target)}function D(I){I.removeEventListener("dispose",N),R(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function G(I){I.removeEventListener("dispose",L),R(I),W(I)}function H(){for(let I of m){let _=I.deref();_!==void 0&&(_.isRenderTarget===!0?G(_):D(_))}m.clear(),u.clear()}function V(I){let _=i.get(I);if(_.__webglInit===void 0)return;let C=I.source,F=p.get(C);if(F){let U=F[_.__cacheKey];U.usedTimes--,U.usedTimes===0&&$(I),Object.keys(F).length===0&&p.delete(C)}i.remove(I)}function $(I){let _=i.get(I);n.deleteTexture(_.__webglTexture);let C=I.source,F=p.get(C);delete F[_.__cacheKey],o.memory.textures--}function W(I){let _=i.get(I);_.__depthDisposeCallback&&_.__depthDisposeCallback();let C=I.depthTexture;if(C&&C.renderTarget===I&&D(C),I.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(_.__webglFramebuffer[U]))for(let Z=0;Z<_.__webglFramebuffer[U].length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[U][Z]);else n.deleteFramebuffer(_.__webglFramebuffer[U]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[U])}else{if(Array.isArray(_.__webglFramebuffer))for(let U=0;U<_.__webglFramebuffer.length;U++)n.deleteFramebuffer(_.__webglFramebuffer[U]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let U=0;U<_.__webglColorRenderbuffer.length;U++)_.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[U]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=I.textures;for(let U=0,Z=F.length;U<Z;U++){let K=i.get(F[U]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(F[U])}i.remove(I)}let q=0;function j(){q=0}function ct(){return q}function pt(I){q=I}function zt(){let I=q;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function rt(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.mipmapsAutoUpdate),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function xt(I,_){let C=i.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&C.__version!==I.version){let F=I.image;if(F===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{J(C,I,_);return}}else I.isExternalTexture&&(C.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+_)}function _t(I,_){let C=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&C.__version!==I.version){J(C,I,_);return}else I.isExternalTexture&&(C.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+_)}function Nt(I,_){let C=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&C.__version!==I.version){J(C,I,_);return}e.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+_)}function Tt(I,_){let C=i.get(I);if(I.version>0&&C.__version!==I.version){at(C,I,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+_)}let Yt={[Ns]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},we={[$e]:n.NEAREST,[Wc]:n.NEAREST_MIPMAP_NEAREST,[xf]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Em]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},Ht={[Rm]:n.NEVER,[wf]:n.ALWAYS,[Cm]:n.LESS,[Ef]:n.LEQUAL,[Im]:n.EQUAL,[Tf]:n.GEQUAL,[Pm]:n.GREATER,[Lm]:n.NOTEQUAL};function re(I,_){let C=_.magFilter,F=_.minFilter;if(_.type===Fn&&_.format!==Gi&&_.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((C!==$e||F!==$e&&F!==Wc)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=$e,F=F!==$e&&F!==Nn&&_.mipmaps.length>0?Wc:$e),n.texParameteri(I,n.TEXTURE_WRAP_S,Yt[_.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Yt[_.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Yt[_.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,we[C]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,we[F]),_.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ht[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$e||_.minFilter!==xf&&_.minFilter!==xr||_.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function he(I,_){let C=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",N),P(_));let F=_.source,U=p.get(F);U===void 0&&(U={},p.set(F,U));let Z=rt(_);if(Z!==I.__cacheKey){U[Z]===void 0&&(U[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,C=!0),U[Z].usedTimes++;let K=U[I.__cacheKey];K!==void 0&&(U[I.__cacheKey].usedTimes--,K.usedTimes===0&&$(_)),I.__cacheKey=Z,I.__webglTexture=U[Z].texture}return C}function k(I,_,C){return Math.floor(Math.floor(I/C)/_)}function Q(I,_,C,F){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,C,F,_.data);else{Z.sort((Ct,O)=>Ct.start-O.start);let K=0;for(let Ct=1;Ct<Z.length;Ct++){let O=Z[K],ht=Z[Ct],gt=O.start+O.count,yt=k(ht.start,_.width,4),wt=k(O.start,_.width,4);ht.start<=gt+1&&yt===wt&&k(ht.start+ht.count-1,_.width,4)===yt?O.count=Math.max(O.count,ht.start+ht.count-O.start):(++K,Z[K]=ht)}Z.length=K+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Ct=0,O=Z.length;Ct<O;Ct++){let ht=Z[Ct],gt=Math.floor(ht.start/4),yt=Math.ceil(ht.count/4),wt=gt%_.width,At=Math.floor(gt/_.width),bt=yt,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At),e.texSubImage2D(n.TEXTURE_2D,0,wt,At,bt,ot,C,F,_.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function J(I,_,C){let F=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(F=n.TEXTURE_3D);let U=he(I,_),Z=_.source;e.bindTexture(F,I.__webglTexture,n.TEXTURE0+C);let K=i.get(Z);if(Z.version!==K.__version||U===!0){if(e.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ot=xe.getPrimaries(xe.workingColorSpace),Gt=_.colorSpace===ms?null:xe.getPrimaries(_.colorSpace),Rt=_.colorSpace===ms||ot===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let it=M(_.image,!1,s.maxTextureSize);it=$t(_,it);let dt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),O=y(_.internalFormat,dt,Ct,_.normalized,_.colorSpace,_.isVideoTexture);re(F,_);let ht,gt=_.mipmaps,yt=_.isVideoTexture!==!0,wt=K.__version===void 0||U===!0,At=Z.dataReady,bt=b(_,it);if(_.isDepthTexture)O=g(_.format===Zi,_.type),wt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,dt,Ct,null));else if(_.isDataTexture)if(gt.length>0){yt&&wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,gt[0].width,gt[0].height);for(let ot=0,Gt=gt.length;ot<Gt;ot++)ht=gt[ot],yt?At&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,ht.width,ht.height,dt,Ct,ht.data):e.texImage2D(n.TEXTURE_2D,ot,O,ht.width,ht.height,0,dt,Ct,ht.data);_.generateMipmaps=!1}else yt?(wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,it.width,it.height),At&&Q(_,it,dt,Ct)):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,dt,Ct,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){yt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,O,gt[0].width,gt[0].height,it.depth);for(let ot=0,Gt=gt.length;ot<Gt;ot++)if(ht=gt[ot],_.format!==Pi)if(dt!==null)if(yt){if(At)if(_.layerUpdates.size>0){let Rt=Ff(ht.width,ht.height,_.format,_.type);for(let St of _.layerUpdates){let Zt=ht.data.subarray(St*Rt/ht.data.BYTES_PER_ELEMENT,(St+1)*Rt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,St,ht.width,ht.height,1,dt,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,ht.width,ht.height,it.depth,dt,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,O,ht.width,ht.height,it.depth,0,ht.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,ht.width,ht.height,it.depth,dt,Ct,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,O,ht.width,ht.height,it.depth,0,dt,Ct,ht.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{yt&&wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,gt[0].width,gt[0].height);for(let ot=0,Gt=gt.length;ot<Gt;ot++)ht=gt[ot],_.format!==Pi?dt!==null?yt?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,O,ht.width,ht.height,0,ht.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?At&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,ht.width,ht.height,dt,Ct,ht.data):e.texImage2D(n.TEXTURE_2D,ot,O,ht.width,ht.height,0,dt,Ct,ht.data)}else if(_.isDataArrayTexture)if(yt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,O,it.width,it.height,it.depth),At)if(_.layerUpdates.size>0){let ot=Ff(it.width,it.height,_.format,_.type);for(let Gt of _.layerUpdates){let Rt=it.data.subarray(Gt*ot/it.data.BYTES_PER_ELEMENT,(Gt+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,it.width,it.height,1,dt,Ct,Rt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Ct,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,dt,Ct,it.data);else if(_.isData3DTexture)yt?(wt&&e.texStorage3D(n.TEXTURE_3D,bt,O,it.width,it.height,it.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Ct,it.data)):e.texImage3D(n.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,dt,Ct,it.data);else if(_.isFramebufferTexture){if(wt)if(yt)e.texStorage2D(n.TEXTURE_2D,bt,O,it.width,it.height);else{let ot=it.width,Gt=it.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,O,ot,Gt,0,dt,Ct,null),ot>>=1,Gt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ot){ot.appendChild(it),u.add(_),ot.onpaint=Zt=>{let ve=Zt.changedElements;for(let en of u)ve.includes(en.image)&&(en.needsUpdate=!0)},ot.requestPaint();return}let Gt;try{Gt=ot.getElementImageDefaultSize(it)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;ot.requestPaint();return}let Rt=Math.ceil(Gt.width),St=Math.ceil(Gt.height);if(Rt===0||St===0)return;(wt||I.__width!==Rt||I.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Rt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Rt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(yt&&wt){let ot=jt(gt[0]);e.texStorage2D(n.TEXTURE_2D,bt,O,ot.width,ot.height)}for(let ot=0,Gt=gt.length;ot<Gt;ot++)ht=gt[ot],yt?At&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,dt,Ct,ht):e.texImage2D(n.TEXTURE_2D,ot,O,dt,Ct,ht);_.generateMipmaps=!1}else if(yt){if(wt){let ot=jt(it);e.texStorage2D(n.TEXTURE_2D,bt,O,ot.width,ot.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ct,it)}else e.texImage2D(n.TEXTURE_2D,0,O,dt,Ct,it);T(_)&&_.mipmapsAutoUpdate===!0&&S(F),K.__version=Z.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function at(I,_,C){if(_.image.length!==6)return;let F=he(I,_),U=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+C);let Z=i.get(U);if(U.version!==Z.__version||F===!0){e.activeTexture(n.TEXTURE0+C);let K=xe.getPrimaries(xe.workingColorSpace),Y=_.colorSpace===ms?null:xe.getPrimaries(_.colorSpace),it=_.colorSpace===ms||K===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=_.isCompressedTexture||_.image[0].isCompressedTexture,Ct=_.image[0]&&_.image[0].isDataTexture,O=[];for(let St=0;St<6;St++)!dt&&!Ct?O[St]=M(_.image[St],!0,s.maxCubemapSize):O[St]=Ct?_.image[St].image:_.image[St],O[St]=$t(_,O[St]);let ht=O[0],gt=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),wt=y(_.internalFormat,gt,yt,_.normalized,_.colorSpace),At=_.isVideoTexture!==!0,bt=Z.__version===void 0||F===!0,ot=U.dataReady,Gt=b(_,ht);re(n.TEXTURE_CUBE_MAP,_);let Rt;if(_.isDepthTexture){if(wt=g(_.format===Zi,_.type),bt)if(At)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,ht.width,ht.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,ht.width,ht.height,0,gt,yt,null)}else if(dt){At&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,wt,ht.width,ht.height);for(let St=0;St<6;St++){Rt=O[St].mipmaps;for(let Zt=0;Zt<Rt.length;Zt++){let ve=Rt[Zt];_.format!==Pi?gt!==null?At?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ve.width,ve.height,gt,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,wt,ve.width,ve.height,0,ve.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ve.width,ve.height,gt,yt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,wt,ve.width,ve.height,0,gt,yt,ve.data)}}}else{if(Rt=_.mipmaps,At&&bt){Rt.length>0&&Gt++;let St=jt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,wt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){At?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O[St].width,O[St].height,gt,yt,O[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,O[St].width,O[St].height,0,gt,yt,O[St].data);for(let Zt=0;Zt<Rt.length;Zt++){let en=Rt[Zt].image[St].image;At?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,en.width,en.height,gt,yt,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,wt,en.width,en.height,0,gt,yt,en.data)}}else{At?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt,yt,O[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,gt,yt,O[St]);for(let Zt=0;Zt<Rt.length;Zt++){let ve=Rt[Zt];At?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,gt,yt,ve.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,wt,gt,yt,ve.image[St])}}}T(_)&&_.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Z.__version=U.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function nt(I,_,C,F,U,Z){let K=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),it=y(C.internalFormat,K,Y,C.normalized,C.colorSpace),dt=i.get(_),Ct=i.get(C);if(Ct.__renderTarget=_,!dt.__hasExternalTextures){let O=Math.max(1,_.width>>Z),ht=Math.max(1,_.height>>Z);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?e.texImage3D(U,Z,it,O,ht,_.depth,0,K,Y,null):e.texImage2D(U,Z,it,O,ht,0,K,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,U,Ct.__webglTexture,0,ce(_)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,U,Ct.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(I,_,C){if(n.bindRenderbuffer(n.RENDERBUFFER,I),_.depthBuffer){let F=_.depthTexture,U=F&&F.isDepthTexture?F.type:null,Z=g(_.stencilBuffer,U),K=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(_),Z,_.width,_.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(_),Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,I)}else{let F=_.textures;for(let U=0;U<F.length;U++){let Z=F[U],K=r.convert(Z.format,Z.colorSpace),Y=r.convert(Z.type),it=y(Z.internalFormat,K,Y,Z.normalized,Z.colorSpace);Mt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(_),it,_.width,_.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(_),it,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,it,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(I,_,C){let F=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=i.get(_.depthTexture);U.__renderTarget=_;let Z=F?_.depthTexture.image[0]:_.depthTexture.image;(!U.__webglTexture||Z.width!==_.width||Z.height!==_.height)&&(Z.width=_.width,Z.height=_.height,_.depthTexture.needsUpdate=!0),F?Tt(_.depthTexture,0):xt(_.depthTexture,0);let K=U.__webglTexture,Y=ce(_),it=F?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,dt=_.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Gi)Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,it,K,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,dt,it,K,0);else if(_.depthTexture.format===Zi)Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,it,K,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,dt,it,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(I){let _=i.get(I),C=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let F=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),F){let U=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,F.removeEventListener("dispose",U)};F.addEventListener("dispose",U),_.__depthDisposeCallback=U}_.__boundDepthTexture=F}if(I.depthTexture&&!_.__autoAllocateDepthBuffer)if(C)for(let F=0;F<6;F++)mt(_.__webglFramebuffer[F],I,F);else I.texture.mipmaps.length>0?mt(_.__webglFramebuffer[0],I,0):mt(_.__webglFramebuffer,I,0);else if(C){_.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[F]),_.__webglDepthbuffer[F]===void 0)_.__webglDepthbuffer[F]=n.createRenderbuffer(),vt(_.__webglDepthbuffer[F],I,!1);else{let U=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,Z)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),vt(_.__webglDepthbuffer,I,!1);else{let U=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(I,_,C){let F=i.get(I);_!==void 0&&nt(F.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Dt(I)}function It(I){let _=I.texture,C=i.get(I),F=i.get(_);I.addEventListener("dispose",L),P(I);let U=I.textures,Z=I.isWebGLCubeRenderTarget===!0,K=U.length>1;if(K||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=_.version,o.memory.textures++),Z){C.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0){C.__webglFramebuffer[Y]=[];for(let it=0;it<_.mipmaps.length;it++)C.__webglFramebuffer[Y][it]=n.createFramebuffer()}else C.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(_.mipmaps.length>0){C.__webglFramebuffer=[];for(let Y=0;Y<_.mipmaps.length;Y++)C.__webglFramebuffer[Y]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(K)for(let Y=0,it=U.length;Y<it;Y++){let dt=i.get(U[Y]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let Y=0;Y<U.length;Y++){let it=U[Y];C.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[Y]);let dt=r.convert(it.format,it.colorSpace),Ct=r.convert(it.type),O=y(it.internalFormat,dt,Ct,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),ht=ce(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,O,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,C.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(C.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),re(n.TEXTURE_CUBE_MAP,_);for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)nt(C.__webglFramebuffer[Y][it],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it);else nt(C.__webglFramebuffer[Y],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(_)?S(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(K){for(let Y=0,it=U.length;Y<it;Y++){let dt=U[Y],Ct=i.get(dt),O=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ct.__webglTexture),re(O,dt),nt(C.__webglFramebuffer,I,dt,n.COLOR_ATTACHMENT0+Y,O,0),T(dt)&&S(O)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,F.__webglTexture),re(Y,_),_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)nt(C.__webglFramebuffer[it],I,_,n.COLOR_ATTACHMENT0,Y,it);else nt(C.__webglFramebuffer,I,_,n.COLOR_ATTACHMENT0,Y,0);T(_)?S(Y):_.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Dt(I)}function z(I){let _=I.textures;for(let C=0,F=_.length;C<F;C++){let U=_[C];if(T(U)&&U.mipmapsAutoUpdate===!0){let Z=A(I),K=i.get(U).__webglTexture;e.bindTexture(Z,K),S(Z),e.unbindTexture()}}}let ee=[];function Kt(I){if(I.samples>0){if(Mt(I)===!1){let _=I.textures,C=I.width,F=I.height,U=n.COLOR_BUFFER_BIT,Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(I),Y=_.length>1;if(Y)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let Ct=i.get(_[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,C,F,0,0,C,F,U,n.NEAREST),l===!0&&(ee.length=0,ee.push(n.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(Z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let Ct=i.get(_[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let _=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){let _=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pe(I){let _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function $t(I,_){let C=I.colorSpace,F=I.format,U=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||C!==ra&&C!==ms&&(xe.getTransfer(C)===Ie?(F!==Pi||U!==qn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",C)),_}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=pt,this.setTexture2D=xt,this.setTexture2DArray=_t,this.setTexture3D=Nt,this.setTextureCube=Tt,this.rebindTextures=Ut,this.setupRenderTarget=It,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Mt,this.dispose=H}function v1(n,t){function e(i,s=ms){let r,o=xe.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===vf)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===Sf)return n.ALPHA;if(i===bf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===$c)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Ga||i===Va||i===Wa||i===Xa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===qa||i===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nh||i===ih)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rh)return r.COMPRESSED_R11_EAC;if(i===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===bh||i===Eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Th||i===wh||i===Ya||i===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:y1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,v=typeof XRWebGLBinding<"u",d=new qf,x={},M=e.getContextAttributes(),T=null,S=null,A=[],y=[],g=new ut,b=null,P=null,R=new Dn;R.viewport=new Be;let N=new Dn;N.viewport=new Be;let L=[R,N],D=new Vc,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=A[rt];return xt===void 0&&(xt=new eo,A[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=A[rt];return xt===void 0&&(xt=new eo,A[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=A[rt];return xt===void 0&&(xt=new eo,A[rt]=xt),xt.getHandSpace()};function V(rt){let xt=y.indexOf(rt.inputSource);if(xt===-1)return;let _t=A[xt];_t!==void 0&&(_t.update(rt.inputSource,rt.frame,c||o),_t.dispatchEvent({type:rt.type,data:rt.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",W);for(let rt=0;rt<A.length;rt++){let xt=y[rt];xt!==null&&(y[rt]=null,A[rt].disconnect(xt))}G=null,H=null,d.reset();for(let rt in x)delete x[rt];if(t.setRenderTarget(T),p=null,f=null,u=null,s=null,S=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),P!==null){let rt=P.camera;rt.fov=P.fov,rt.zoom=P.zoom,rt.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Nt=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?Zi:Gi,Nt=M.stencil?_r:Ii);let Yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new tn(f.textureWidth,f.textureHeight,{format:Pi,type:qn,depthTexture:new us(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tn(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(rt){for(let xt=0;xt<rt.removed.length;xt++){let _t=rt.removed[xt],Nt=y.indexOf(_t);Nt>=0&&(y[Nt]=null,A[Nt].disconnect(_t))}for(let xt=0;xt<rt.added.length;xt++){let _t=rt.added[xt],Nt=y.indexOf(_t);if(Nt===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=y.length){y.push(_t),Nt=Yt;break}else if(y[Yt]===null){y[Yt]=_t,Nt=Yt;break}if(Nt===-1)break}let Tt=A[Nt];Tt&&Tt.connect(_t)}}function q(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let xt=rt.near,_t=rt.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(_t=d.depthFar)),D.near=N.near=R.near=xt,D.far=N.far=R.far=_t,(G!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,H=D.far),D.layers.mask=rt.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Nt=rt.parent,Tt=D.cameras;q(D,Nt);for(let Yt=0;Yt<Tt.length;Yt++)q(Tt[Yt],Nt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&rt.isPerspectiveCamera&&(P={camera:rt,fov:rt.fov,zoom:rt.zoom}),j(rt,D,Nt)};function j(rt,xt,_t){_t===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(_t.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Qr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(rt){return x[rt]};let ct=null;function pt(rt,xt){if(h=xt.getViewerPose(c||o),m=xt,h!==null){let _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Nt=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Ht=0;Ht<_t.length;Ht++){let re=_t[Ht],he=null;if(p!==null)he=p.getViewport(re);else{let Q=u.getViewSubImage(f,re);he=Q.viewport,Ht===0&&(t.setRenderTargetTextures(S,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(S))}let k=L[Ht];k===void 0&&(k=new Dn,k.layers.enable(Ht),k.viewport=new Be,L[Ht]=k),k.matrix.fromArray(re.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(re.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(D.matrix.copy(k.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(k)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ht=u.getDepthInformation(_t[0]);Ht&&Ht.isValid&&Ht.texture&&d.init(Ht,s.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<_t.length;Ht++){let re=_t[Ht].camera;if(re){let he=x[re];he||(he=new ma,x[re]=he);let k=u.getCameraImage(re);he.sourceTexture=k}}}}for(let _t=0;_t<A.length;_t++){let Nt=y[_t],Tt=A[_t];Nt!==null&&Tt!==void 0&&Tt.update(Nt,xt,c||o)}ct&&ct(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let zt=new fg;zt.setAnimationLoop(pt),this.setAnimationLoop=function(rt){ct=rt},this.dispose=function(){}}},S1=new Re,Sg=new ae;Sg.set(-1,0,0,0,1,0,0,0,1);function b1(n,t){function e(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function i(d,x){x.color.getRGB(d.fogColor.value,Df(n)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,M,T,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(d,x):x.isMeshLambertMaterial?(r(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(d,x),u(d,x)):x.isMeshPhongMaterial?(r(d,x),h(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(d,x),f(d,x),x.isMeshPhysicalMaterial&&p(d,x,S)):x.isMeshMatcapMaterial?(r(d,x),m(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),v(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(o(d,x),x.isLineDashedMaterial&&a(d,x)):x.isPointsMaterial?l(d,x,M,T):x.isSpriteMaterial?c(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,e(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===hn&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,e(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===hn&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,e(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,e(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let M=t.get(x),T=M.envMap,S=M.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Sg),d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap&&(d.lightMap.value=x.lightMap,d.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,d.lightMapTransform)),x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,d.aoMapTransform))}function o(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform))}function a(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,M,T){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*M,d.scale.value=T*.5,x.map&&(d.map.value=x.map,e(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function c(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function u(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function f(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,d.roughnessMapTransform)),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function p(d,x,M){d.ior.value=x.ior,x.diffuseRoughness>0&&(d.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hn&&d.clearcoatNormalScale.value.negate())),x.dispersion>0&&(d.dispersion.value=x.dispersion),x.retroreflectivity>0&&(d.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,x){x.matcap&&(d.matcap.value=x.matcap)}function v(d,x){let M=t.get(x).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E1(n,t,e,i){let s={},r={};function o(M,T){let S=T.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",d));let A=T.program;i.updateUBOMapping(M,A);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let T=n.createBuffer(),S=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,g=S.length;y<g;y++){let b=S[y];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],y,P,A);else h(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,S,A){if(f(M,T,S,A)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){let R=g[P],N=v(R,!0);u(R,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function u(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function f(M,T,S,A){let y=M.value,g=T+"_"+S;if(Array.isArray(y)){A[g]===void 0&&(A[g]=[]);let b=A[g],P=!1;for(let R=0;R<y.length;R++)p(y[R],b,R)===!0&&(P=!0);return P}return p(y,A,g)}function p(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let A=T[S];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let T=M.uniforms,S=0,A=16;for(let g=0,b=T.length;g<b;g++){let P=Array.isArray(T[g])?T[g]:[T[g]];for(let R=0,N=P.length;R<N;R++){let L=P[R],D=Array.isArray(L.value)?L.value:[L.value],G=Array.isArray(T[g])||Array.isArray(L.value),H=S;for(let $=0,W=D.length;$<W;$++){let q=D[$],j=v(q,G),ct=S%A,pt=ct%j.boundary,zt=ct+pt;S+=pt,zt!==0&&A-zt<j.storage&&(S+=A-zt),$===0&&(H=S),S+=j.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let y=S%A;return y>0&&(S+=A-y),M.__size=S,M.__cache={},this}function v(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):te("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(M){let T=M.target;T.removeEventListener("dispose",d),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function w1(){return Ji===null&&(Ji=new fa(T1,16,16,Xs,un),Ji.name="DFG_LUT",Ji.minFilter=Nn,Ji.magFilter=Nn,Ji.wrapS=ki,Ji.wrapT=ki,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Nh=class{constructor(t={}){let{canvas:e=Dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=p,d=new Set([Kc,Jc,Zc]),x=new Set([qn,Ii,xo,_r,qc,Yc]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,g=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,L=null,D=null,G=null,H=null;this._outputColorSpace=ln;let V=0,$=0,W=null,q=-1,j=null,ct=new Be,pt=new Be,zt=null,rt=new Et(0),xt=0,_t=e.width,Nt=e.height,Tt=1,Yt=null,we=null,Ht=new Be(0,0,_t,Nt),re=new Be(0,0,_t,Nt),he=!1,k=new Us,Q=new Mc,J=!1,at=!1,nt=new Re,vt=new B,mt=new Be,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function It(){return W===null?Tt:1}let z=i;function ee(w,X){return e.getContext(w,X)}let Kt,ce,Mt,Pe,$t,jt,I,_,C,F,U,Z,K,Y,it,dt,Ct,O,ht,gt,yt,wt,At;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let X="webgl2";if(z=ee(X,w),z===null)throw ee(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(w){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ne("WebGLRenderer: "+w.message),w}function bt(){Kt=new OM(z),Kt.init(),yt=new v1(z,Kt),ce=new wM(z,Kt,t,yt),Mt=new x1(z,Kt),ce.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),D=z.createFramebuffer(),G=z.createFramebuffer(),H=z.createFramebuffer(),Pe=new kM(z),$t=new i1,jt=new _1(z,Kt,Mt,$t,ce,yt,Pe),I=new FM(R),_=new z_(z),wt=new EM(z,_),C=new BM(z,_,Pe,wt),F=new GM(z,C,_,wt,Pe),O=new HM(z,ce,jt),it=new AM($t),U=new n1(R,I,Kt,ce,wt,it),Z=new b1(R,$t),K=new r1,Y=new u1(Kt),Ct=new bM(R,I,Mt,F,m,l),dt=new g1(R,F,ce),At=new E1(z,Pe,ce,Mt),ht=new TM(z,Kt,Pe),gt=new zM(z,Kt,Pe),Pe.programs=U.programs,R.capabilities=ce,R.extensions=Kt,R.properties=$t,R.renderLists=K,R.shadowMap=dt,R.state=Mt,R.info=Pe}v!==qn&&(P=new WM(v,e.width,e.height,a,s,r));let ot=new Yf(R,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w===void 0||w===Tt||(Tt=w,this.setSize(_t,Nt,!1))},this.getSize=function(w){return w.set(_t,Nt)},this.setSize=function(w,X,lt=!0){if(ot.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,Nt=X,e.width=Math.floor(w*Tt),e.height=Math.floor(X*Tt),lt===!0&&(e.style.width=w+"px",e.style.height=X+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(_t*Tt,Nt*Tt).floor()},this.setDrawingBufferSize=function(w,X,lt){_t=w,Nt=X,Tt=lt,e.width=Math.floor(w*lt),e.height=Math.floor(X*lt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,X)},this.setEffects=function(w){if(v===qn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let X=0;X<w.length;X++)if(w[X].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,X,lt,et){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,X,lt,et),Mt.viewport(ct.copy(Ht).multiplyScalar(It()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,X,lt,et){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,X,lt,et),Mt.scissor(pt.copy(re).multiplyScalar(It()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){Mt.setScissorTest(he=w)},this.setOpaqueSort=function(w){Yt=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,lt=!0){let et=0;if(w){let st=!1;if(W!==null){let Pt=W.texture.format;st=d.has(Pt)}if(st){let Pt=W.texture.type,Xt=x.has(Pt),Lt=Ct.getClearColor(),Ot=Ct.getClearAlpha(),Qt=Lt.r,se=Lt.g,ye=Lt.b;Xt?(M[0]=Qt,M[1]=se,M[2]=ye,M[3]=Ot,z.clearBufferuiv(z.COLOR,0,M)):(T[0]=Qt,T[1]=se,T[2]=ye,T[3]=Ot,z.clearBufferiv(z.COLOR,0,T))}else et|=z.COLOR_BUFFER_BIT}X&&(et|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(et|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Ct.dispose(),K.dispose(),Y.dispose(),jt.dispose(),$t.dispose(),I.dispose(),F.dispose(),C.dispose(),wt.dispose(),At.dispose(),U.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",bl),ot.removeEventListener("sessionend",np),Qs.stop()};function Gt(w){w.preventDefault(),la("WebGLRenderer: Context Lost."),N=!0}function Rt(){la("WebGLRenderer: Context Restored."),N=!1;let w=Pe.autoReset,X=dt.enabled,lt=dt.autoUpdate,et=dt.needsUpdate,st=dt.type;bt(),Pe.autoReset=w,dt.enabled=X,dt.autoUpdate=lt,dt.needsUpdate=et,dt.type=st}function St(w){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){let X=w.target;X.removeEventListener("dispose",Zt),ve(X)}function ve(w){en(w),$t.remove(w)}function en(w){let X=$t.get(w).programs;X!==void 0&&(X.forEach(function(lt){U.releaseProgram(lt)}),(w.isShaderMaterial||w.isNodeMaterial)&&U.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,lt,et,st,Pt){X===null&&(X=Dt);let Xt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=ox(w,X,lt,et,st);Mt.setMaterial(et,Xt);let Ot=lt.index,Qt=1;if(et.wireframe===!0){if(Ot=C.getWireframeAttribute(lt),Ot===void 0)return;Qt=2}let se=lt.drawRange,ye=lt.attributes.position,Jt=se.start*Qt,ge=(se.start+se.count)*Qt;Pt!==null&&(Jt=Math.max(Jt,Pt.start*Qt),ge=Math.min(ge,(Pt.start+Pt.count)*Qt)),Ot!==null?(Jt=Math.max(Jt,0),ge=Math.min(ge,Ot.count)):ye!=null&&(Jt=Math.max(Jt,0),ge=Math.min(ge,ye.count));let je=ge-Jt;if(je<0||je===1/0)return;wt.setup(st,et,Lt,lt,Ot);let He,Oe=ht;if(Ot!==null&&(He=_.get(Ot),Oe=gt,Oe.setIndex(He)),st.isMesh)et.wireframe===!0?(Mt.setLineWidth(et.wireframeLinewidth*It()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(st.isLine){let Sn=et.linewidth;Sn===void 0&&(Sn=1),Mt.setLineWidth(Sn*It()),st.isLineSegments?Oe.setMode(z.LINES):st.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else st.isPoints?Oe.setMode(z.POINTS):st.isSprite&&Oe.setMode(z.TRIANGLES);if(st.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Sn=st._multiDrawStarts,qt=st._multiDrawCounts,Pn=st._multiDrawCount,Le=Ot?_.get(Ot).bytesPerElement:1,tr=$t.get(et).currentProgram.getUniforms();for(let bn=0;bn<Pn;bn++)tr.setValue(z,"_gl_DrawID",bn),Oe.render(Sn[bn]/Le,qt[bn])}else if(st.isInstancedMesh)Oe.renderInstances(Jt,je,st.count);else if(lt.isInstancedBufferGeometry){let Sn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,qt=Math.min(lt.instanceCount,Sn);Oe.renderInstances(Jt,je,qt)}else Oe.render(Jt,je)};function mn(w,X,lt,et){L!==null&&w.isNodeMaterial&&L.setObject(et,w),J===!0&&it.setState(w,lt,!1),w.transparent===!0&&w.side===Ue&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,Go(w,X,et),w.side=Gs,w.needsUpdate=!0,Go(w,X,et),w.side=Ue):Go(w,X,et)}this.compile=function(w,X,lt=null){lt===null&&(lt=w),L!==null&&L.renderStart(w,X,lt),y=Y.get(lt),y.init(X),b.push(y),lt.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),w!==lt&&w.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),at=this.localClippingEnabled,J=it.init(this.clippingPlanes,at),J===!0&&it.setGlobalState(this.clippingPlanes,X),L!==null&&dt.render(y.state.shadowsArray,lt,X);let et=new Set;return w.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Pt=st.material;if(Pt)if(Array.isArray(Pt))for(let Xt=0;Xt<Pt.length;Xt++){let Lt=Pt[Xt];mn(Lt,lt,X,st),et.add(Lt)}else mn(Pt,lt,X,st),et.add(Pt)}),y=b.pop(),L!==null&&L.renderEnd(),et},this.compileAsync=function(w,X,lt=null){let et=this.compile(w,X,lt);return new Promise(st=>{function Pt(){if(et.forEach(function(Xt){let Ot=$t.get(Xt).currentProgram;(Ot===void 0||Ot.isReady())&&et.delete(Xt)}),et.size===0){st(w);return}setTimeout(Pt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Si=null;function Ho(w){Si&&Si(w)}function bl(){Qs.stop()}function np(){Qs.start()}let Qs=new fg;Qs.setAnimationLoop(Ho),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(w){Si=w,ot.setAnimationLoop(w),w===null?Qs.stop():Qs.start()},ot.addEventListener("sessionstart",bl),ot.addEventListener("sessionend",np),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(w,X);let lt=ot.enabled===!0&&ot.isPresenting===!0,et=P!==null&&(W===null||lt)&&P.begin(R,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(X),X=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,X,W),y=Y.get(w,b.length),y.init(X),y.state.textureUnits=jt.getTextureUnits(),b.push(y),nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Q.setFromArrayCamera(X):k.setFromProjectionMatrix(nt,fi,X.reversedDepth),at=this.localClippingEnabled,J=it.init(this.clippingPlanes,at),A=K.get(w,g.length),A.init(),g.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Xt=R.xr.getDepthSensingMesh();Xt!==null&&Eu(Xt,X,-1/0,R.sortObjects)}Eu(w,X,0,R.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),R.sortObjects===!0&&A.sort(Yt,we),Ut=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ut&&Ct.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),J===!0&&it.beginShadows();let st=y.state.shadowsArray;if(dt.render(st,w,X),J===!0&&it.endShadows(),(et&&P.hasRenderPass())===!1){let Xt=A.opaque,Lt=A.transmissive;if(y.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(Lt.length>0)for(let Qt=0,se=Ot.length;Qt<se;Qt++){let ye=Ot[Qt];sp(Xt,Lt,w,ye)}Ut&&Ct.render(w);for(let Qt=0,se=Ot.length;Qt<se;Qt++){let ye=Ot[Qt];ip(A,w,ye,ye.viewport)}}else Lt.length>0&&sp(Xt,Lt,w,X),Ut&&Ct.render(w),ip(A,w,X)}W!==null&&$===0&&(jt.updateMultisampleRenderTarget(W),jt.updateRenderTargetMipmap(W)),et&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,X),wt.resetDefaultState(),q=-1,j=null,b.pop(),b.length>0?(y=b[b.length-1],jt.setTextureUnits(y.state.textureUnits),J===!0&&it.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,L!==null&&L.renderEnd()};function Eu(w,X,lt,et){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Xt=X.isArrayCamera?Q:k;if(!w.frustumCulled||w.intersectsFrustum(Xt)){et&&mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);let Lt=F.update(w),Ot=w.material;Ot.visible&&A.push(w,Lt,Ot,lt,mt.z,null,X)}}else if(w.isMesh||w.isLine||w.isPoints){let Xt=X.isArrayCamera?Q:k;if(!w.frustumCulled||w.intersectsFrustum(Xt)){let Lt=F.update(w),Ot=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),mt.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),mt.copy(Lt.boundingSphere.center)),mt.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(Ot)){let Qt=Lt.groups;for(let se=0,ye=Qt.length;se<ye;se++){let Jt=Qt[se],ge=Ot[Jt.materialIndex];ge&&ge.visible&&A.push(w,Lt,ge,lt,mt.z,Jt,X)}}else Ot.visible&&A.push(w,Lt,Ot,lt,mt.z,null,X)}}}let Pt=w.children;for(let Xt=0,Lt=Pt.length;Xt<Lt;Xt++)Eu(Pt[Xt],X,lt,et)}function ip(w,X,lt,et){let{opaque:st,transmissive:Pt,transparent:Xt}=w;y.setupLightsView(lt),J===!0&&it.setGlobalState(R.clippingPlanes,lt),et&&Mt.viewport(ct.copy(et)),st.length>0&&El(st,X,lt),Pt.length>0&&El(Pt,X,lt),Xt.length>0&&El(Xt,X,lt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function sp(w,X,lt,et){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[et.id]===void 0){let Jt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[et.id]=new tn(1,1,{generateMipmaps:!0,type:Jt?un:qn,minFilter:xr,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Pt=y.state.transmissionRenderTarget[et.id],Xt=et.viewport||ct;Pt.setSize(Xt.z*R.transmissionResolutionScale,Xt.w*R.transmissionResolutionScale);let Lt=R.getRenderTarget(),Ot=R.getActiveCubeFace(),Qt=R.getActiveMipmapLevel();R.setRenderTarget(Pt),R.getClearColor(rt),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),Ut&&Ct.render(lt);let se=R.toneMapping;R.toneMapping=$i;let ye=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),y.setupLightsView(et),J===!0&&it.setGlobalState(R.clippingPlanes,et),El(w,lt,et),jt.updateMultisampleRenderTarget(Pt),jt.updateRenderTargetMipmap(Pt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ge=0,je=X.length;ge<je;ge++){let He=X[ge],{object:Oe,geometry:Sn,material:qt,group:Pn}=He;if(qt.side===Ue&&Oe.layers.test(et.layers)){let Le=qt.side;qt.side=hn,qt.needsUpdate=!0,rp(Oe,lt,et,Sn,qt,Pn),qt.side=Le,qt.needsUpdate=!0,Jt=!0}}Jt===!0&&(jt.updateMultisampleRenderTarget(Pt),jt.updateRenderTargetMipmap(Pt))}R.setRenderTarget(Lt,Ot,Qt),R.setClearColor(rt,xt),ye!==void 0&&(et.viewport=ye),R.toneMapping=se}function El(w,X,lt){let et=X.isScene===!0?X.overrideMaterial:null;for(let st=0,Pt=w.length;st<Pt;st++){let Xt=w[st],{object:Lt,geometry:Ot,group:Qt}=Xt,se=Xt.material;se.allowOverride===!0&&et!==null&&(se=et),Lt.layers.test(lt.layers)&&rp(Lt,X,lt,Ot,se,Qt)}}function rp(w,X,lt,et,st,Pt){L!==null&&st.isNodeMaterial&&L.setObject(w,st),w.onBeforeRender(R,X,lt,et,st,Pt),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),st.onBeforeRender(R,X,lt,et,w,Pt),st.transparent===!0&&st.side===Ue&&st.forceSinglePass===!1?(st.side=hn,st.needsUpdate=!0,R.renderBufferDirect(lt,X,et,st,w,Pt),st.side=Gs,st.needsUpdate=!0,R.renderBufferDirect(lt,X,et,st,w,Pt),st.side=Ue):R.renderBufferDirect(lt,X,et,st,w,Pt),w.onAfterRender(R,X,lt,et,st,Pt)}function op(w){let X=0;for(let lt of w)lt.texture!==null&&X++;return X}function Go(w,X,lt){X.isScene!==!0&&(X=Dt);let et=$t.get(w),st=y.state.lights,Pt=y.state.shadowsArray,Xt=st.state.version,Lt=U.getParameters(w,st.state,Pt,X,lt,y.state.lightProbeGridArray),Ot=U.getProgramCacheKey(Lt),Qt=et.programs;et.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;et.envMap=I.get(w.envMap||et.environment,se),et.envMapRotation=et.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",Zt),Qt=new Map,et.programs=Qt,et.programVariants=new Map);let ye=Qt.get(Ot);if(ye!==void 0){if(et.currentProgram===ye&&et.lightsStateVersion===Xt)return lp(w,Lt),ye}else Lt.uniforms=U.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,lt,Lt),w.onBeforeCompile(Lt,R),ye=U.acquireProgram(Lt,Ot),Qt.set(Ot,ye),et.uniforms=Lt.uniforms;let Jt=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Jt.clippingPlanes=it.uniform),lp(w,Lt),et.needsLights=lx(w),et.lightsStateVersion=Xt,et.needsLights&&(Jt.ambientLightColor.value=st.state.ambient,Jt.sunLights.value=st.state.sun,Jt.sunLightShadows.value=st.state.sunShadow,Jt.directionalLights.value=st.state.directional,Jt.directionalLightShadows.value=st.state.directionalShadow,Jt.spotLights.value=st.state.spot,Jt.spotLightShadows.value=st.state.spotShadow,Jt.rectAreaLights.value=st.state.rectArea,Jt.ltc_1.value=st.state.rectAreaLTC1,Jt.ltc_2.value=st.state.rectAreaLTC2,Jt.pointLights.value=st.state.point,Jt.pointLightShadows.value=st.state.pointShadow,Jt.hemisphereLights.value=st.state.hemi,Jt.sunShadowMatrix.value=st.state.sunShadowMatrix,Jt.sunShadowCascade.value=st.state.sunShadowCascade,Jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Jt.spotLightMatrix.value=st.state.spotLightMatrix,Jt.spotLightMap.value=st.state.spotLightMap,Jt.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=op(y.state.lightProbeGridArray),et.currentProgram=ye,et.uniformsList=null,ye}function rx(w,X,lt,et,st){let Pt=$t.get(w),Xt=Pt.currentProgram.id+","+et+","+st,Lt=Pt.programVariants.get(Xt);return Lt===void 0?(Lt=Go(w,X,lt),Pt.programVariants.set(Xt,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=et,Pt.toneMapping=st),Lt}function ap(w){if(w.uniformsList===null){let X=w.currentProgram.getUniforms();w.uniformsList=vo.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function lp(w,X){let lt=$t.get(w);lt.outputColorSpace=X.outputColorSpace,lt.batching=X.batching,lt.batchingColor=X.batchingColor,lt.instancing=X.instancing,lt.instancingColor=X.instancingColor,lt.instancingMorph=X.instancingMorph,lt.skinning=X.skinning,lt.morphTargets=X.morphTargets,lt.morphNormals=X.morphNormals,lt.morphColors=X.morphColors,lt.morphTargetsCount=X.morphTargetsCount,lt.numClippingPlanes=X.numClippingPlanes,lt.numIntersection=X.numClipIntersection,lt.vertexAlphas=X.vertexAlphas,lt.vertexTangents=X.vertexTangents,lt.toneMapping=X.toneMapping}function ox(w,X,lt,et,st){X.isScene!==!0&&(X=Dt),jt.resetTextureUnits();let Pt=X.fog,Xt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,Lt=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:xe.workingColorSpace,Ot=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Qt=I.get(et.envMap||Xt,Ot),se=et.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ye=!!lt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Jt=!!lt.morphAttributes.position,ge=!!lt.morphAttributes.normal,je=!!lt.morphAttributes.color,He=$i;et.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(He=R.toneMapping);let Oe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Sn=Oe!==void 0?Oe.length:0,qt=$t.get(et),Pn=y.state.lights;if(J===!0&&(at===!0||w!==j)){let Ge=w===j&&et.id===q;it.setState(et,w,Ge)}let Le=!1,tr=!1;et.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Pn.state.version||st.isBatchedMesh&&qt.batching===!1||!st.isBatchedMesh&&qt.batching===!0||st.isBatchedMesh&&qt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&qt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&qt.instancing===!1||!st.isInstancedMesh&&qt.instancing===!0||st.isSkinnedMesh&&qt.skinning===!1||!st.isSkinnedMesh&&qt.skinning===!0||st.isInstancedMesh&&qt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&qt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&qt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&qt.instancingMorph===!1&&st.morphTexture!==null||qt.envMap!==Qt||et.fog===!0&&qt.fog!==Pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==it.numPlanes||qt.numIntersection!==it.numIntersection)||qt.vertexAlphas!==se||qt.vertexTangents!==ye||qt.morphTargets!==Jt||qt.morphNormals!==ge||qt.morphColors!==je||qt.morphTargetsCount!==Sn||qt.numLightProbeGrids!==op(y.state.lightProbeGridArray)?Le=!0:(qt.outputColorSpace!==Lt||qt.toneMapping!==He)&&(tr=!0):(Le=!0,qt.__version=et.version);let bn=qt.currentProgram;(Le===!0||tr===!0)&&(bn=tr===!0?rx(et,X,st,Lt,He):Go(et,X,st),L&&et.isNodeMaterial&&L.onUpdateProgram(et,bn,qt));let Tl=!1,Cs=!1,er=!1,Ae=bn.getUniforms(),gn=qt.uniforms;if(Mt.useProgram(bn.program)&&(Tl=!0,Cs=!0,er=!0),et.id!==q&&(q=et.id,Cs=!0),Tl||j!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(z,"projectionMatrix",w.projectionMatrix),Ae.setValue(z,"viewMatrix",w.matrixWorldInverse);let an=Ae.map.cameraPosition;an!==void 0&&an.setValue(z,vt.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Cs=!0,er=!0)}if(qt.needsLights&&(Pn.state.sunShadowMap.length>0&&Ae.setValue(z,"sunShadowMap",Pn.state.sunShadowMap,jt),Pn.state.directionalShadowMap.length>0&&Ae.setValue(z,"directionalShadowMap",Pn.state.directionalShadowMap,jt),Pn.state.spotShadowMap.length>0&&Ae.setValue(z,"spotShadowMap",Pn.state.spotShadowMap,jt),Pn.state.pointShadowMap.length>0&&Ae.setValue(z,"pointShadowMap",Pn.state.pointShadowMap,jt)),st.isSkinnedMesh){Ae.setOptional(z,st,"bindMatrix"),Ae.setOptional(z,st,"bindMatrixInverse");let Ge=st.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ae.setValue(z,"boneTexture",Ge.boneTexture,jt))}st.isBatchedMesh&&(Ae.setOptional(z,st,"batchingTexture"),Ae.setValue(z,"batchingTexture",st._matricesTexture,jt),Ae.setOptional(z,st,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",st._indirectTexture,jt),Ae.setOptional(z,st,"batchingColorTexture"),st._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",st._colorsTexture,jt));let bi=lt.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&O.update(st,lt,bn),(Cs||qt.receiveShadow!==st.receiveShadow)&&(qt.receiveShadow=st.receiveShadow,Ae.setValue(z,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(gn.envMapIntensity.value=X.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=w1()),Cs){if(Ae.setValue(z,"toneMappingExposure",R.toneMappingExposure),qt.needsLights&&ax(gn,er),Pt&&et.fog===!0&&Z.refreshFogUniforms(gn,Pt),Z.refreshMaterialUniforms(gn,et,Tt,Nt,y.state.transmissionRenderTarget[w.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ge=S,an=0;for(let Oi of y.state.lightProbeGridArray)Oi.texture!==null&&(Ge.textures[an]=Oi.texture,Ge.min[an]=Oi.boundingBox.min,Ge.max[an]=Oi.boundingBox.max,Ge.resolution[an]=Oi.resolution,Ge.intensity[an]=Oi.intensity,an++);for(let Oi in Ge)Ge[Oi].length=an;gn.probesSH.value=Ge.textures,gn.probesMin.value=Ge.min,gn.probesMax.value=Ge.max,gn.probesResolution.value=Ge.resolution,gn.probesIntensity.value=Ge.intensity}vo.upload(z,ap(qt),gn,jt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(vo.upload(z,ap(qt),gn,jt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ae.setValue(z,"center",st.center),Ae.setValue(z,"modelViewMatrix",st.modelViewMatrix),Ae.setValue(z,"normalMatrix",st.normalMatrix),Ae.setValue(z,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let Ge=et.uniformsGroups;for(let an=0,Oi=Ge.length;an<Oi;an++){let hp=Ge[an];At.update(hp,bn),At.bind(hp,bn)}}return bn}function ax(w,X){w.ambientLightColor.needsUpdate=X,w.sunLights.needsUpdate=X,w.sunLightShadows.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function lx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,X,lt){let et=$t.get(w);et.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=X,$t.get(w.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:lt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){let lt=$t.get(w);lt.__webglFramebuffer=X,lt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(w,X=0,lt=0){W=w,V=X,$=lt;let et=null,st=!1,Pt=!1;if(w){let Lt=$t.get(w);if(Lt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,Lt.__webglFramebuffer),ct.copy(w.viewport),pt.copy(w.scissor),zt=w.scissorTest,Mt.viewport(ct),Mt.scissor(pt),Mt.setScissorTest(zt),q=-1;return}else if(Lt.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(Lt.__hasExternalTextures)jt.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&$t.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let Qt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?et=Qt[X][lt]:et=Qt[X],st=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?et=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[lt]:et=Qt,ct.copy(w.viewport),pt.copy(w.scissor),zt=w.scissorTest}else ct.copy(Ht).multiplyScalar(Tt).round(),pt.copy(re).multiplyScalar(Tt).round(),zt=he;if(lt!==0&&(et=D),Mt.bindFramebuffer(z.FRAMEBUFFER,et)&&Mt.drawBuffers(w,et),Mt.viewport(ct),Mt.scissor(pt),Mt.setScissorTest(zt),st){let Lt=$t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Lt.__webglTexture,lt)}else if(Pt){let Lt=X;for(let Ot=0;Ot<w.textures.length;Ot++){let Qt=$t.get(w.textures[Ot]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ot,Qt.__webglTexture,lt,Lt)}}else if(w!==null&&lt!==0){let Lt=$t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,lt)}q=-1};function cp(w){let X=$t.get(w);return(X.__readFormat!==w.format||X.__readType!==w.type)&&(X.__readFormat=w.format,X.__readType=w.type,X.__formatReadable=ce.textureFormatReadable(w.format),X.__typeReadable=ce.textureTypeReadable(w.type)),X}this.readRenderTargetPixels=function(w,X,lt,et,st,Pt,Xt,Lt=0){if(!(w&&w.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Qt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);try{let se=w.textures[Lt],ye=se.format,Jt=se.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let ge=cp(se);if(ge.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-et&&lt>=0&&lt<=w.height-st&&z.readPixels(X,lt,et,st,yt.convert(ye),yt.convert(Jt),Pt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,X,lt,et,st,Pt,Xt,Lt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(X>=0&&X<=w.width-et&&lt>=0&&lt<=w.height-st){let Qt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let se=w.textures[Lt],ye=se.format,Jt=se.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let ge=cp(se);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.bufferData(z.PIXEL_PACK_BUFFER,Pt.byteLength,z.STREAM_READ),z.readPixels(X,lt,et,st,yt.convert(ye),yt.convert(Jt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Qt);let He=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Um(z,He,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(je),z.deleteSync(He),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,lt=0){let et=Math.pow(2,-lt),st=Math.floor(w.image.width*et),Pt=Math.floor(w.image.height*et),Xt=X!==null?X.x:0,Lt=X!==null?X.y:0;jt.setTexture2D(w,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,lt,0,0,Xt,Lt,st,Pt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,X,lt=null,et=null,st=0,Pt=0){let Xt,Lt,Ot,Qt,se,ye,Jt,ge,je,He=w.isCompressedTexture?w.mipmaps[Pt]:w.image;if(lt!==null)Xt=lt.max.x-lt.min.x,Lt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,Qt=lt.min.x,se=lt.min.y,ye=lt.isBox3?lt.min.z:0;else{let Ae=Math.pow(2,-st);Xt=Math.floor(w.width*Ae),Lt=Math.floor(w.height*Ae),w.isDataArrayTexture?Ot=He.depth:w.isData3DTexture?Ot=Math.floor(He.depth*Ae):Ot=1,Qt=0,se=0,ye=0}et!==null?(Jt=et.x,ge=et.y,je=et.z):(Jt=0,ge=0,je=0);let Oe=yt.convert(X.format),Sn=yt.convert(X.type),qt;X.isData3DTexture?(jt.setTexture3D(X,0),qt=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(jt.setTexture2DArray(X,0),qt=z.TEXTURE_2D_ARRAY):(jt.setTexture2D(X,0),qt=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Pn=Mt.getParameter(z.UNPACK_ROW_LENGTH),Le=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),tr=Mt.getParameter(z.UNPACK_SKIP_PIXELS),bn=Mt.getParameter(z.UNPACK_SKIP_ROWS),Tl=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,He.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,He.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Qt),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,se),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ye);let Cs=w.isDataArrayTexture||w.isData3DTexture,er=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){let Ae=$t.get(w),gn=$t.get(X),bi=$t.get(Ae.__renderTarget),Ge=$t.get(gn.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,bi.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let an=0;an<Ot;an++)Cs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,st,ye+an),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(X).__webglTexture,Pt,je+an)),z.blitFramebuffer(Qt,se,Qt+Xt,se+Lt,Jt,ge,Jt+Xt,ge+Lt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(st!==0||w.isRenderTargetTexture||$t.has(w)){let Ae=$t.get(w),gn=$t.get(X);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,G),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let bi=0;bi<Ot;bi++)Cs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,st,ye+bi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,st),er?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,Pt,je+bi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,Pt),st!==0?z.blitFramebuffer(Qt,se,Qt+Xt,se+Lt,Jt,ge,Jt+Xt,ge+Lt,z.COLOR_BUFFER_BIT,z.NEAREST):er?z.copyTexSubImage3D(qt,Pt,Jt,ge,je+bi,Qt,se,Xt,Lt):z.copyTexSubImage2D(qt,Pt,Jt,ge,Qt,se,Xt,Lt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else er?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(qt,Pt,Jt,ge,je,Xt,Lt,Ot,Oe,Sn,He.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(qt,Pt,Jt,ge,je,He.width,He.height,Ot,Oe,He.data):z.texSubImage3D(qt,Pt,Jt,ge,je,Xt,Lt,Ot,Oe,Sn,He):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pt,Jt,ge,Xt,Lt,Oe,Sn,He.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pt,Jt,ge,He.width,He.height,Oe,He.data):z.texSubImage2D(z.TEXTURE_2D,Pt,Jt,ge,Xt,Lt,Oe,Sn,He);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Pn),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,tr),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,bn),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Tl),Pt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&z.generateMipmap(qt),Mt.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){V=0,$=0,W=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Li={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var tt=n=>document.querySelector(n),kt=(n,t,e)=>Math.max(t,Math.min(e,n)),Je=(n,t,e)=>n+(t-n)*e,Qe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Bt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},$f=new Map;function Oh(n,t){let e=n+JSON.stringify(t||{});return $f.has(e)||$f.set(e,new Xn({color:n,flatShading:!0,...t})),$f.get(e)}function sn(n,t,e,i,s=0,r=0,o=0,a){let l=new oe(new cn(n,t,e),Oh(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function qs(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new qi(r);return l.colorSpace=ln,new oe(new ni(t,e),new Ee({map:l}))}function yn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Yn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Zf=null;function _s(){if(Zf)return Zf;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Zf=new qi(n)}function bo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let m=bg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function bg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<e;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var A1=new Float64Array(1),Pw=new Int32Array(A1.buffer);var Xe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}}},Bh={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},Ys=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"]];function Kf(n){let t=Ys[+/^tour-(\d{1,2})$/.exec(n)?.[1]-1];if(t)return{name:t[0],place:t[1],layout:t[2],old:!1};let e=/^\d{4}-/.test(n)&&n<"2027-01-01",i=yn(Yn(n))(),s=Object.keys(Xe).slice(0,e?3:void 0),r=s[Math.floor(i*s.length)],o=yn(Yn(n+"name")),[a,l]=Xe[r].names,c=f=>f[Math.floor(o()*f.length)],h=`${c(a)} ${c(l)}`,u=Object.keys(Bh);return{name:h,place:r,layout:e?"classic":u[Math.floor(o()*u.length)],old:e}}function _e(n){return bo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new We(h,3)),a}))}var pe=(n,t,e,i=7)=>new gi(n,t,e,i),rn=(n,t,e=8)=>new Bs(n,t,e),ie=(n,t,e)=>new cn(n,t,e),oi=(n,t=0)=>new Yi(n,t),Jf=(n,t)=>{let e=new Wn(n,10,5);return e.scale(1,t/n*2,1),e},R1=(n,t,e,i)=>{let s=new Bs(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},C1=(n,t,e)=>{let i=new Vn([new ut(-n/2,0),new ut(n/2,0),new ut(0,t)]),s=new fs(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},I1=()=>{let n=new Vn([new ut(-2.1,0),new ut(.2,0),new ut(.2,5.6)]),t=new fs(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Qi=new Ee({vertexColors:!0}),vs=n=>{let t=_e(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},zh={woods:()=>[_e([[pe(.3,.45,2),7030572,0,1],[rn(2.7,3.6),2256956,0,3.3],[rn(2.1,3.2),2918471,0,4.9],[rn(1.4,2.6),4629589,0,6.4]]),_e([[pe(.28,.4,2.6),7030572,0,1.3],[new Yi(2.1,0),6989882,0,3.9],[new Yi(1.5,0),9223234,1.1,4.8],[new Yi(1.3,0),5216828,-1.2,3.4]]),_e([[new Gn(1.5),9147012,0,.6]])],desert:()=>[_e([[pe(.55,.65,5,8),4160850,0,2.5],[new Wn(.55,8,4),4160850,0,5],[pe(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[pe(.36,.36,1.8),4951388,1.6,3.2],[new Wn(.36,7,4),4951388,1.6,4.1],[pe(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[pe(.33,.33,1.3),4951388,-1.35,3.8]]),_e([[pe(1.9,2.4,3.2,7),11558975,0,1.6],[pe(1.4,1.75,2.2,7),12875082,.2,4.2],[pe(1.1,1.3,.7,7),9324084,.2,5.6]]),_e([[new Gn(1.6),11888703,0,.5],[new Gn(.8),13206614,1.7,.2]])],highlands:()=>[_e([[pe(.25,.35,1.4),5917252,0,.7],[rn(2.2,4.2,7),3036240,0,3],[rn(1.6,3.2,7),3893344,0,4.9],[rn(.95,2,7),15922943,0,6.2]]),_e([[rn(2.6,4.6,5),7831708,0,2.3],[rn(1.15,2,5),16054271,0,3.75]]),_e([[new Gn(1.7),9410476,0,.6],[new Gn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([pe(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([R1(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[_e([...n,...t,[oi(.26),7031340,e(6)-.3,7.45,.2],[oi(.26),7031340,e(6)+.15,7.4,-.25]]),_e([[oi(1.3,1),5085768,0,.7],[oi(1,1),7189070,1.1,.5],[oi(.3),16740241,.3,1.9,.5],[oi(.26),16765788,1.3,1.4,.3],[oi(.26),16740241,-.6,1.5,-.6]]),_e([[new Gn(1.4),13218956,0,.4],[new Gn(.8),14469538,1.4,.1]])]},city:()=>[_e([[ie(1.8,.8,1.8),5857656,0,.4],[pe(.16,.2,2.4,6),5522236,0,1.9],[oi(1.35,1),4164188,0,3.8],[oi(.9,1),5217644,.8,4.5]]),_e([[pe(.12,.16,6,6),3817560,0,3],[ie(.5,3.2,1.5),1448492,0,5.2]]),_e([[ie(3.2,1.1,1.3),5660280,0,.5],[ie(3.4,.2,1.5),8094882,0,1.1]]),vs([[ie(.6,2.7,.12),16727972,0,5.2,.55],[ie(.6,2.7,.12),3135743,0,5.2,-.55],[ie(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[_e([[pe(.26,.42,2.8,6),5980216,0,1.4],[oi(1.9,1),15967936,0,3.9],[oi(1.4,1),16368597,1.4,4.3,.4],[oi(1.35,1),15239854,-1.4,3.6,-.3],[oi(1.1,1),16504803,.1,5.2,-.5]]),_e([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[pe(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[rn(.55,1.5,4),9420894,t*1.2,i,e],[rn(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),_e([[ie(1,.3,1),10133664,0,.15],[pe(.2,.26,1.1,6),9080976,0,.8],[ie(.8,.16,.8),10133664,0,1.4],[ie(.14,.5,.14),9080976,.27,1.7,.27],[ie(.14,.5,.14),9080976,-.27,1.7,.27],[ie(.14,.5,.14),9080976,.27,1.7,-.27],[ie(.14,.5,.14),9080976,-.27,1.7,-.27],[rn(.85,.5,4),8225924,0,2.2]]),null,vs([[ie(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[_e([[pe(.16,.4,4.6,6),2826790,0,2.3],[pe(.07,.14,2,5),3484206,.75,3.5,0,-.9],[pe(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[pe(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),_e([[pe(.85,.95,4.6,6),4866896,0,2.3],[pe(.75,.85,3.3,6),3946050,1.35,1.6,.4],[pe(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[pe(.65,.75,1.6,6),4537930,.4,.8,1.4]]),_e([[new Gn(1.5),3813432,0,.5],[new Gn(.75),4865092,1.6,.2]]),null,vs([[Jf(2.5,.14),16734740,.3,.02],[Jf(1.5,.2),16752688,.5,.03]])]},kh={woods:()=>({solid:_e([[pe(2.1,3.3,13,8),15327954,0,6.5],[pe(2.5,2.5,.5,8),8016440,0,12.8],[rn(2.6,3,8),10829871,0,14.6],[ie(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[ie(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[ie(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:_e([[pe(3.4,5,10,8),11031866,0,5],[pe(2.2,3,6,8),12875082,0,13],[new Gn(4.2),11558975,.4,19],[pe(4.6,6,8,9),12083778,11,4,-3],[pe(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:_e([[ie(9,4,7),8015412,0,2],[ie(9.2,.5,7.2),6109734,0,4.1],[C1(10.4,3.6,8.6),15922943,0,4.3],[ie(1.1,3.4,1.1),7171964,2.8,7,-1],[ie(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:vs([[ie(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[ie(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:_e([[pe(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[pe(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[pe(2.3,2.3,.4,12),3095116,0,18.4],[rn(1.7,1.7,12),13184820,0,21.4]]),glow:vs([[pe(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:_e([[new ii(13,.35,6,40),8423592,0,17],[ie(1,19,1),5857656,-4,8.6,1.6,-.42],[ie(1,19,1),5857656,4,8.6,1.6,.42],[ie(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[ie(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:vs([[new ii(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[ie(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:_e([[ie(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[ie(t,2.4,t),n%2?15852752:15325376,0,e],[rn(t*1.06,1.3,4),4020840,0,e+1.75],[ie(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[pe(.1,.16,3,5),14066748,0,18]]),glow:vs([0,1,2,3].map(n=>[ie(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:_e([[rn(4.6,22,6),3090224,0,10.5],[rn(3.4,14,6),3879484,5.6,6.6,1.5],[rn(2.8,10,6),2761258,-4.6,4.6,2]]),glow:vs([[Jf(7.4,.3),16734740,.6,.1,.6],[ie(.34,7,.3),16742946,.7,5,3.05,.12],[ie(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36})},Eg=()=>_e([[ie(1.6,.7,4.6),16250094,0,.3],[ie(1.7,.2,4.7),3108804,0,.62],[pe(.07,.09,6.4,5),9071176,0,3.8,.3],[I1(),16777215,0,1]]);function Tg(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=yn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new qi(n);r.wrapS=r.wrapT=Ns,r.colorSpace=ln;let o=Object.assign(new Xn({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new cn(l,c+24,h),f=u.attributes.uv,p=u.attributes.normal;for(let v=0;v<f.count;v++)f.setXY(v,p.getY(v)?.01:f.getX(v)*l/16,p.getY(v)?.01:f.getY(v)*(c+24)/32);u.translate(0,c/2-12,0);let m=v=>vs([[ie(l+.5,.35,.3),v,0,c-.6,h/2+.1],[ie(l+.5,.35,.3),v,0,c-.6,-h/2-.1],[ie(.3,.35,h+.5),v,l/2+.1,c-.6],[ie(.3,.35,h+.5),v,-l/2-.1,c-.6],[ie(.4,c*.55,.4),v,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(m)}})}var le=8,Rn=2,Eo=B,jf=200,On=(n,t)=>n.bank*kt(t,-le-1,le+1),wg=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function P1(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=yn(7),s=o=>(o+le)/(le*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new qi(t);return r.wrapS=r.wrapT=Ns,r.colorSpace=ln,r}var $s=P1(),To=new si({color:14673132,metalness:.8,roughness:.38,side:Ue}),$n=new Xn({vertexColors:!0,flatShading:!0}),Ag=new Ee({color:new Et(16767392).multiplyScalar(2.4)});function Qf(n,t){let e=new Ce,i=v=>Object.assign(v,{userData:{own:!0}}),s=new Wn(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(v=>new Et(v)),h=s.attributes.position;for(let v=0;v<h.count;v++){let d=h.getY(v);d<110?o.lerpColors(c,l,kt(d/110,0,1)):o.lerpColors(l,a,kt((d-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Vt(r,3)),e.add(new oe(s,i(new Ee({vertexColors:!0,side:hn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new Eo(190,115,600),f=new Ci(i(new mi({map:_s(),color:n.sun,fog:!1,transparent:!0,opacity:n.stars?.3:.75,blending:wn,depthWrite:!1})));f.position.copy(u),f.scale.set(420,300,1),e.add(f);let p=new oe(new Os(30,32),i(new Ee({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));p.position.copy(u),p.lookAt(0,0,0),e.add(p);for(let v=0;v<12;v++){let d=v/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,T=new Ci(i(new mi({map:_s(),color:n.cloud,fog:!1,transparent:!0,opacity:.35+t()*.3,depthWrite:!1})));T.position.set(Math.sin(d)*x,M,Math.cos(d)*x),T.scale.set(160+t()*180,18+t()*30,1),e.add(T)}if(n.stars){let v=[];for(let M=0;M<260;M++){let T=t()*Math.PI*2,S=.25+t()*1.2,A=740;v.push(Math.sin(T)*Math.cos(S)*A,Math.sin(S)*A,Math.cos(T)*Math.cos(S)*A)}let d=new fe;d.setAttribute("position",new Vt(v,3));let x=new Fs(d,i(new hs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.peak){let{x:v,r:d,h:x,color:M,top:T,glow:S}=n.peak,A=.72,y=R=>new Et(R).lerp(c,S?.14:.32),g=(R,N,L,D,G,H=1)=>{let V=new oe(new gi(N,R,D-L,18,1,!0),i(new Ee({color:S&&H>1?new Et(G).multiplyScalar(H):y(G),fog:!1})));V.position.set(v,(L+D)/2-45,590),e.add(V)},b=S?26:8,P=R=>d+(b-d)*(1-(1-R)**1.7);for(let R=0;R<6;R++)g(P(R/6),P((R+1)/6),x*R/6,x*(R+1)/6,!S&&(R+1)/6>A?T:M);if(S){g(b-1,b-5,x-1,x+3,T,2.4);let R=new Ci(i(new mi({map:_s(),color:T,fog:!1,transparent:!0,opacity:.55,blending:wn,depthWrite:!1})));R.position.set(v,x-30,560),R.scale.set(230,170,1),e.add(R)}}function m(v,d,x,M){let T=[],S=[],A=[],y=[],b=(D,G,H,V)=>{T.push(Math.sin(D)*H,G,Math.cos(D)*H),S.push(V.r,V.g,V.b)};for(let D=0;D<84;D++){let G=D/84*Math.PI*2,H=G+Math.PI*2/84*(.7+t()*.3),V=d*(.3+t()**2*.7)-25;b(G,-70,v,M),b(H,-70,v,M),b(H,V,v,x),b(G,-70,v,M),b(H,V,v,x),b(G,V,v,x);for(let $=0;$<9;$++){let W=G+(H-G)*(.12+t()*.76),q=-20+t()*(V+14);if(q>V-5)continue;A.push(Math.sin(W)*(v-3),q,Math.cos(W)*(v-3));let j=new Et(t()<.7?16765066:t()<.5?8378623:16748496);y.push(j.r,j.g,j.b)}}let P=new fe;P.setAttribute("position",new Vt(T,3)),P.setAttribute("color",new Vt(S,3));let R=new oe(P,i(new Ee({vertexColors:!0,fog:!1,side:Ue})));R.frustumCulled=!1,e.add(R);let N=new fe;N.setAttribute("position",new Vt(A,3)),N.setAttribute("color",new Vt(y,3));let L=new Fs(N,i(new hs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));L.frustumCulled=!1,e.add(L)}return n.hills.forEach((v,d)=>{let x=660-d*55,M=96,T=[],S=[],A=new Et(v).lerp(c,[.5,.28,.08][d]),y=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][d]):null,g=(n.tall||[150,100,55])[d],b=[];if(n.skyline)return m(x,g,A,A.clone().lerp(c,.3));for(let N=0;N<M;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(N*.37+d*2)));for(let N=0;N<M;N++){let L=N/M*Math.PI*2,D=(N+1)/M*Math.PI*2,G=b[N],H=b[(N+1)%M],V=(ct,pt)=>[Math.sin(ct)*x,pt,Math.cos(ct)*x],$=(ct,pt)=>ct.forEach((zt,rt)=>{T.push(...zt),S.push(pt[rt].r,pt[rt].g,pt[rt].b)}),W=A.clone().lerp(c,.35);$([V(L,-70),V(D,-70),V(D,H-25)],[W,W,A]),$([V(L,-70),V(D,H-25),V(L,G-25)],[W,A,A]);let q=b[(N+M-1)%M],j=D-L;if(y&&G>g*.62&&G>=q&&G>=H){let ct=(pt,zt)=>[Math.sin(pt)*(x-2),zt,Math.cos(pt)*(x-2)];$([ct(L,G-25),ct(L-j*.55,G+(q-G)*.55-25),ct(L+j*.55,G+(H-G)*.55-25)],[y,y,y])}}let P=new fe;P.setAttribute("position",new Vt(T,3)),P.setAttribute("color",new Vt(S,3));let R=new oe(P,i(new Ee({vertexColors:!0,fog:!1,side:Ue})));R.frustumCulled=!1,e.add(R)}),e}function L1(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new B;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);a.setAttribute("color",new We(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new oe(bo(a),$n);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function td(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==$s&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function Rg(n,t){let e=[new Eo(0,0,-60),new Eo(0,0,0),new Eo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=kt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=kt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var Cg=391;function Ig(n){let t=yn(Yn(n));for(let e=0;e<Cg;e++)t();return Rg(t,Bh[Kf(n).layout])}function Pg(n,t,e){td(n,e);let i=new Ce,s=new Ce;i.add(s),n.add(i);let r=new Map,o=(_,C=i)=>{let F=(C===s?"x":"w")+Math.floor(_/jf);if(!r.has(F)){let U=new Ce;U.userData.z=(Math.floor(_/jf)+.5)*jf,C.add(U),r.set(F,U)}return r.get(F)},a=yn(Yn(t)),l=yn(Yn(t+"scenery")),c=yn(Yn(t+"features")),{name:h,place:u,layout:f,old:p}=Kf(t),m=Xe[u],v=Bh[f];for(let _=0;_<Cg;_++)a();let d=Qf(m,l);n.add(d),n.fog=new ar(m.fog,.0023);let x=Rg(a,v),M=new ho(x,!1,"centripetal"),T=Math.floor(M.getLength()/Rn),S=[];for(let _=0;_<=T;_++){let C=_/T,F=M.getPointAt(C),U=M.getTangentAt(C).setY(0).normalize();S.push({pos:F,t:U,r:new Eo(U.z,0,-U.x),patch:!1,lift:0,curve:0,bank:0})}for(let _=3;_<T-3;_++)S[_].curve=Qe(Math.atan2(S[_-3].t.x,S[_-3].t.z),Math.atan2(S[_+3].t.x,S[_+3].t.z))/(6*Rn);let A=24,y=T-40,g=y-A,b=_=>Math.floor(A+g*_);for(let _=0;_<6;_++){let C=b(.08+_*.15+a()*.05);for(let F=C;F<C+30;F++)S[F]&&(S[F].patch=!0)}for(let _=0;_<v.ramps;_++){let C=b(.14+_*.9/v.ramps+a()*.03);for(let F=0;F<8;F++)S[C+F].lift=2.6*(F+1)/8}S.forEach(_=>_.y=_.pos.y+_.lift);let P=[1,2,3,4].map(_=>b(_/5)+10),R=[];for(let _=0;_<60&&!p&&R.length<v.tunnels;_++){let C=b(.07+c()*.8),F=C+34+Math.floor(c()*26);if(!(F>y-40||P.some(U=>U>C-10&&U<F+10)||R.some(U=>C<U.b+70&&F>U.a-70))&&!S.slice(C-14,F+20).some(U=>U.lift||Math.abs(U.curve)>.02)){R.push({a:C,b:F});for(let U=C;U<=F;U++)S[U].tunnel=!0}}let N=(_,C=0)=>R.some(F=>_>F.a-C&&_<F.b+C),L=[];if(m.river)for(let _=0;_<4;_++){let C=b(.03+_*.24+c()*.05);L.push({from:C,to:Math.min(T-4,C+70+Math.floor(c()*70)),side:c()<.5?1:-1})}let D=(_,C,F)=>F>12&&F<24&&L.some(U=>U.side===C&&_>U.from-3&&_<U.to+3),G=(_,C)=>_.map((F,U)=>{let Z=0,K=0;for(let Y=Math.max(0,U-C);Y<=Math.min(T,U+C);Y++)Z+=_[Y],K++;return Z/K}),H=G(S.map(_=>_.curve),8).map((_,C)=>S.slice(Math.max(0,C-6),C+12).some(F=>F.lift)||C<A+10?0:kt(-_*6.5,-.12,.12));G(H,5).forEach((_,C)=>S[C].bank=_);let V=(_,C,F,U,Z,K,Y,it=!0,dt=0,Ct=T)=>{let O=[],ht=[],gt=[],yt=new Et,wt=Y===$s;for(let ot=dt;ot<Ct;ot++){let Gt=S[ot],Rt=S[ot+1],St=(mn,Si,Ho)=>[mn.pos.x+mn.r.x*Si,(K&&!(Rt.lift<Gt.lift)?mn.y:mn.pos.y)+On(mn,Si)+Ho,mn.pos.z+mn.r.z*Si],Zt=[St(Gt,_,F),St(Gt,C,U),St(Rt,C,U),St(Gt,_,F),St(Rt,C,U),St(Rt,_,F)];yt.set(Z(ot));for(let mn of Zt)O.push(...mn),ht.push(yt.r,yt.g,yt.b);let ve=ot*Rn/(le*2),en=(ot+1)*Rn/(le*2);gt.push(0,ve,1,ve,1,en,0,ve,1,en,0,en)}let At=new fe;At.setAttribute("position",new Vt(O,3)),At.setAttribute("color",new Vt(ht,3)),At.setAttribute("uv",new Vt(gt,2)),At.computeVertexNormals();let bt=new oe(At,Y?.isMaterial?Y:Object.assign(new Xn({vertexColors:!0,side:Ue,map:wt?$s:null}),{userData:{own:!wt}}));wt&&(bt.material.userData.own=!0),bt.receiveShadow=it,bt.frustumCulled=!1,i.add(bt)};V(le,-le,0,0,_=>S[_].lift?4033535:S[_].patch?m.patch:m.road,!0,$s),V(.16,-.16,.03,.03,_=>_%6<3&&!S[_].patch&&!S[_].lift?16774872:S[_].patch?m.patch:m.road,!0);for(let _ of[-1,1]){let C=(U,Z,K,Y,it,dt=!0)=>_>0?V(Z,U,Y,K,it,dt):V(-U,-Z,K,Y,it,dt);C(le-.5,le-.2,.035,.035,U=>S[U].patch?m.patch:15922423);let F=U=>U%2?16250094:14689836;C(le-.05,le+.2,.02,.18,F),C(le+.2,le+.62,.18,.18,F),C(le+.62,le+.82,.18,0,F),C(le+.82,le+1.3,-.02,-.02,()=>3948359),C(le+1.3,26,-.05,-3,()=>m.ground,!1),C(26,80,-3,-28,()=>m.ground,!1),C(80,130,-28,-52,()=>m.ground,!1);for(let[U,Z]of[[.42,.62],[.74,.94]])V(_*(le+.98),_*(le+.98),U,Z,()=>16777215,!0,To,!1)}let $=m.sea&&Object.assign(new fr({color:m.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),W=new oe(new ni(6e3,6e3),$||Oh(m.ground));W.rotation.x=-Math.PI/2,W.position.set(0,m.sea?m.sea.y:-58,1200),W.userData.keep=!0,i.add(W);let q=_=>Object.assign(new Ee({color:new Et(m.river.color).multiplyScalar(m.river.glow*_),side:Ue}),{userData:{own:!0}});for(let{from:_,to:C,side:F}of L){let U=Z=>-.05-(Z-le-1.3)/16.7*2.95;V(F*14.5,F*21.5,U(14.5)+.06,U(21.5)+.06,()=>16777215,!1,q(.55),!1,_,C),V(F*16,F*20,U(16)+.1,U(20)+.1,()=>16777215,!1,q(1),!1,_,C)}for(let{a:_,b:C}of R){for(let bt of[-1,1])V(bt*(le+.8),bt*10.6,.01,.01,()=>4870504,!1,null,!0,_,C);let F=12,U=[],Z=[],K=new Et,Y=(bt,ot,Gt,Rt,St,Zt=0)=>{let ve=S[bt],en=ot/F*Math.PI,mn=Math.cos(en)*(Gt+Zt),Si=ve.pos.y+St+Math.sin(en)*(Rt+Zt);return[ve.pos.x+ve.r.x*mn,Si,ve.pos.z+ve.r.z*mn]},it=(bt,ot,Gt,Rt,St)=>{U.push(...bt,...ot,...Gt,...bt,...Gt,...Rt),K.set(St);for(let Zt=0;Zt<6;Zt++)Z.push(K.r,K.g,K.b)},dt=Array.from({length:C-_+3},()=>Array.from({length:F+1},()=>c()*2.6)),Ct=new Et(m.ground).multiplyScalar(m.dim?1.25:.82),O=Ct.clone().multiplyScalar(.86);for(let bt=_;bt<C;bt+=2)for(let ot=0;ot<F;ot++){let Gt=Math.min(C,bt+2),Rt=bt-_,St=Gt-_;it(Y(bt,ot,10.4,9.5,-1.2),Y(bt,ot+1,10.4,9.5,-1.2),Y(Gt,ot+1,10.4,9.5,-1.2),Y(Gt,ot,10.4,9.5,-1.2),Rt/2%6<1?9147832:5857919),it(Y(bt,ot,16,14.5,-4,dt[Rt][ot]),Y(bt,ot+1,16,14.5,-4,dt[Rt][ot+1]),Y(Gt,ot+1,16,14.5,-4,dt[St][ot+1]),Y(Gt,ot,16,14.5,-4,dt[St][ot]),(Rt/2+ot)%2?Ct:O)}for(let bt of[_,C])for(let ot=0;ot<F;ot++)it(Y(bt,ot,10.4,9.5,-1.2),Y(bt,ot+1,10.4,9.5,-1.2),Y(bt,ot+1,16,14.5,-4,dt[bt-_][ot+1]),Y(bt,ot,16,14.5,-4,dt[bt-_][ot]),4870248);let ht=new fe;ht.setAttribute("position",new Vt(U,3)),ht.setAttribute("color",new Vt(Z,3)),ht.computeVertexNormals();let gt=new oe(ht,Object.assign(new Xn({vertexColors:!0,side:Ue}),{userData:{own:!0}}));gt.castShadow=!0,i.add(gt);let yt=[],wt=(bt,ot,Gt,Rt,St)=>{let Zt=(Ho,bl)=>Y(Ho,bl,St,St-.9,-1.2),ve=Zt(bt,ot),en=Zt(bt,Rt),mn=Zt(Gt,Rt),Si=Zt(Gt,ot);yt.push(...ve,...en,...mn,...ve,...mn,...Si)};for(let bt=_;bt<C;bt+=2)for(let[ot,Gt]of[[2.6,2.7],[F-2.7,F-2.6]])wt(bt,ot,Math.min(C,bt+2),Gt,10.25);for(let bt of[_,C]){let ot=S[bt],Gt=bt===_?-.08:.08;for(let Rt=0;Rt<F;Rt++){let St=ve=>(ve[0]+=ot.t.x*Gt,ve[2]+=ot.t.z*Gt,ve),Zt=[Y(bt,Rt,10.4,9.5,-1.2),Y(bt,Rt+1,10.4,9.5,-1.2),Y(bt,Rt+1,10.8,9.9,-1.2),Y(bt,Rt,10.8,9.9,-1.2)].map(St);yt.push(...Zt[0],...Zt[1],...Zt[2],...Zt[0],...Zt[2],...Zt[3])}}let At=new fe;At.setAttribute("position",new Vt(yt,3)),i.add(new oe(At,Object.assign(new Ee({color:new Et(u==="city"?3135743:16763274).multiplyScalar(1.7),side:Ue}),{userData:{own:!0}})))}let j=new Ze,ct=(_,C,F,{parent:U=i,shadow:Z=!1}={})=>{let K=new Map;for(let Y of F){let it=o(Y.v.z,U);K.has(it)||K.set(it,[]),K.get(it).push(Y)}for(let[Y,it]of K){let dt=new cs(_,C,it.length);it.forEach((Ct,O)=>{j.position.copy(Ct.v),j.rotation.set(0,Ct.rot||0,0),j.scale.setScalar(Ct.sc||1),j.updateMatrix(),dt.setMatrixAt(O,j.matrix)}),dt.castShadow=Z,dt.computeBoundingSphere(),Y.add(dt)}},pt=(_,C,F)=>_.pos.y+On(_,F*Math.min(C,le+1))-(C<26?.05+(C-le-1.3)/16.7*2.95:C<80?3+(C-26)/54*25:28+(C-80)/50*24),zt=(_,C=le+5)=>S.every((F,U)=>U%4||(F.pos.x-_.x)**2+(F.pos.z-_.z)**2>(F.tunnel?Math.max(C,21):C)**2),rt=_=>!m.sea||_.y>m.sea.y+1.5,xt=[];for(let _=0;_<T;_+=3)for(let C of[-1,1]){if(a()<.25)continue;let F=13+a()*40,U=S[_],Z=U.pos.clone().addScaledVector(U.r,C*F);if(!zt(Z))continue;Z.y=pt(U,F,C);let K={v:Z,sc:.7+a()*.8,rot:a()*7};rt(Z)&&!D(_,C,F)&&xt.push(K)}let[_t,Nt,Tt,Yt,we]=zh[u](),Ht=xt.filter((_,C)=>C%5);ct(_t,$n,Ht.filter((_,C)=>C%3),{shadow:!0}),ct(Nt,$n,Ht.filter((_,C)=>!(C%3)),{shadow:!0}),ct(Tt,$n,xt.filter((_,C)=>!(C%5))),Yt&&ct(Yt,Qi,Ht.filter((_,C)=>!(C%3))),we&&ct(we,Qi,xt.filter((_,C)=>!(C%5)));let re=[];for(let _=0;_<T;_+=2)for(let C of[-1,1]){let F=34+l()*60,U=S[_],Z=U.pos.clone().addScaledVector(U.r,C*F).addScaledVector(U.t,l()*4);if(!zt(Z))continue;Z.y=pt(U,F,C);let K={v:Z,sc:.9+l()*1.1,rot:l()*7};rt(Z)&&!m.towers&&re.push(K)}if(ct(_t,$n,re.filter((_,C)=>C%3),{parent:s}),ct(Nt,$n,re.filter((_,C)=>!(C%3)),{parent:s}),Yt&&ct(Yt,Qi,re.filter((_,C)=>!(C%3)),{parent:s}),m.towers){let _=[[],[],[]],C=U=>Math.min(...S.map((Z,K)=>K%3?1/0:Math.hypot(Z.pos.x-U.x,Z.pos.z-U.z))),F=[];for(let U=4;U<T;U+=9)for(let Z of[-1,1])for(let K of[25,48,72]){let Y=S[U],it=K+c()*9,dt=Y.pos.clone().addScaledVector(Y.r,Z*it);if(c()<.12||C(dt)<21||F.some(O=>(O.x-dt.x)**2+(O.z-dt.z)**2<400))continue;dt.y=pt(Y,it,Z),F.push(dt);let Ct=K===25?c()<.75?0:1:Math.floor(c()*3);_[Ct].push({v:dt,rot:Math.atan2(Y.t.x,Y.t.z),tone:Math.floor(c()*3),far:K>60})}Tg().forEach(({geo:U,material:Z,frames:K},Y)=>{ct(U,Z,_[Y].filter(it=>!it.far)),ct(U,Z,_[Y].filter(it=>it.far),{parent:s}),K.forEach((it,dt)=>ct(it,Qi,_[Y].filter(Ct=>Ct.tone===dt)))})}let he=kh[u](),k=[];for(let _=0;_<24&&k.length<3;_++){let C=b(.06+_%3*.3+c()*.24),F=c()<.5?1:-1,U=S[C],Z=he.off+c()*6,K=U.pos.clone().addScaledVector(U.r,F*Z);K.y=pt(U,Z,F)-.6,!(!zt(K,he.off-12)||!rt(K)||k.some(Y=>Y.v.distanceTo(K)<250))&&k.push({v:K,rot:Math.atan2(-U.r.x*F,-U.r.z*F)})}if(ct(he.solid,$n,k,{shadow:!0}),he.glow&&ct(he.glow,Qi,k),m.sea){let _=[];for(let C=10;C<T;C+=26)for(let F of[-1,1]){let U=S[C],Z=U.pos.clone().addScaledVector(U.r,F*(105+c()*90));Z.y=m.sea.y;let K={v:Z,rot:c()*7,sc:1.2+c()*1.4};zt(Z,95)&&_.push(K)}ct(Eg(),$n,_)}let Q=[];for(let _=0;_<T;_+=2)for(let C of[-1,1]){let F=le+2.4+l()*5,U=S[_],Z=U.pos.clone().addScaledVector(U.r,C*F).addScaledVector(U.t,l()*4);Z.y=pt(U,F,C);let K={v:Z,sc:.22+l()*.3,rot:l()*7};!N(_,3)&&!D(_,C,F)&&Q.push(K)}ct(_e([[rn(.9,1.6,5),m.tuft[0],0,.7],[rn(.7,1.1,5),m.tuft[1],.7,.5]]),$n,Q,{parent:s});let J=[],at=[];for(let _=8;_<T-4;_+=15){if(N(_,2))continue;let C=S[_],F=_/15%2<1?1:-1,U=Math.atan2(C.t.x,C.t.z)+(F>0?0:Math.PI),Z=C.pos.clone().addScaledVector(C.r,F*(le+2.1));Z.y=C.y-C.lift+On(C,F*(le+1))-.1,J.push({v:Z,rot:U}),at.push({v:Z.clone().addScaledVector(C.r,-F*1.7).add(new Eo(0,6.35,0)),rot:U})}ct(_e([[pe(.1,.16,6.5,6),4870236,0,3.25],[ie(1.9,.1,.1),4870236,-.9,6.5],[ie(.66,.12,.36),2895928,-1.7,6.46]]),$n,J),ct(ie(.5,.07,.26),Ag,at);let nt=[];for(let _=0;_<=T;_+=2)for(let C of[-1,1]){let F=S[_],U=F.pos.clone().addScaledVector(F.r,C*(le+1.04));U.y=(_&&S[_-1].lift>F.lift?F.pos.y:F.y)+On(F,C*(le+1))+.42,nt.push({v:U,rot:Math.atan2(F.t.x,F.t.z)})}ct(ie(.12,1.06,.16),Oh(5660009),nt);let vt=(_,C,F,U=7.6)=>{let Z=S[_],K=new Ce,Y=le+1.7;for(let dt of[-Y,Y])sn(.55,U+3,.55,5857648,dt,(U-3)/2,0,K),sn(1.2,.5,1.2,2764600,dt,.1,0,K);for(let dt of[U-.2,U+2.1])sn(Y*2+.55,.22,.3,5857648,0,dt,.12,K);for(let dt=-Y+1.2;dt<Y-1;dt+=2.4){let Ct=sn(.12,2.6,.12,7634317,dt,U+.95,.2,K);Ct.rotation.z=Math.round(dt/2.4)%2?.75:-.75}let it=qs(C,le*2-1,2.1,"#11141d","#ffffff");it.position.set(0,U+.95,-.14),it.rotation.y=Math.PI,K.add(it),sn(le*2-.7,.22,.12,F,0,U+2,-.14,K),sn(le*2-.7,.22,.12,F,0,U-.1,-.14,K);for(let dt of[-6,-2,2,6]){let Ct=new oe(new cn(.5,.14,.2),Ag);Ct.position.set(dt,U-.38,-.1),K.add(Ct)}K.position.set(Z.pos.x,Z.y,Z.pos.z),K.lookAt(K.position.clone().add(Z.t)),i.add(K)};for(let _=150,C=0;_<T-60;_+=190,C++){if(S[_].lift||N(_,8)||P.some(Z=>Math.abs(Z-_)<30))continue;let[F,U]=wg[C%wg.length];vt(_,F,U)}let mt=[],Dt=[A+6,A+20,y-20,y-6];for(let _ of Dt)for(let C of[-1,1]){let F=S[_],U=new Ce;for(let K=0;K<5;K++)sn(1.7,1+K*.8,14,K%2?10134453:8555680,C*K*1.7,(1+K*.8)/2,0,U);for(let K of[-7,0,7])sn(.22,9,.22,5857648,C*8.2,4.5,K,U);let Z=sn(7.6,.24,15,_<A+14?4033535:15025467,C*5,9,0,U);Z.rotation.z=C*.12,U.position.copy(F.pos).addScaledVector(F.r,C*(le+3.6)),U.position.y-=1,U.rotation.y=Math.atan2(F.t.x,F.t.z),i.add(U);for(let K=0;K<3;K++)for(let Y=-6;Y<=6;Y+=1.5){let it=F.pos.clone().addScaledVector(F.r,C*(le+3.6+K*2)).addScaledVector(F.t,Y+a()*.5);it.y=F.pos.y+1+K,mt.push({v:it,sc:1,rot:a()*7,row:K})}}let Ut=[15025467,4033535,15906852,15922423].map(_=>_e([[ie(.36,.48,.24),_,0,.24],[new Yi(.15,0),13209446,0,.64]])),It=[];for(let _ of Dt)for(let C of[-1,1])for(let F=0;F<5;F++)for(let U=-6.6;U<=6.6;U+=.8){if(l()<.25)continue;let Z=S[_],K=Z.pos.clone().addScaledVector(Z.r,C*(le+3.6+F*1.7)).addScaledVector(Z.t,U);K.y=Z.pos.y+F*.8,It.push({v:K,rot:Math.atan2(Z.t.x,Z.t.z),shirt:Math.floor(l()*4)})}Ut.forEach((_,C)=>ct(_,$n,It.filter(F=>F.shirt===C),{parent:C<2?i:s}));let z=[],ee=[];for(let _=30;_<T-30;_+=4){let C=S[_];if(Math.abs(C.curve)<.014||N(_,4))continue;let F=C.curve>0?-1:1,U=C.pos.clone().addScaledVector(C.r,F*(le+2.4));U.y=C.y+On(C,F*(le+1))-.2,z.push({v:U}),_%12<4&&ee.push({i:_,outside:F})}let Kt=()=>{let _=new ii(.55,.24,5,9);return _.rotateX(Math.PI/2),_};ct(_e([[Kt(),1513759,0,.25],[Kt(),15264752,0,.72],[Kt(),1513759,0,1.19]]),$n,z,{shadow:!0});for(let{i:_,outside:C}of ee){let F=S[_],U=qs(F.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");U.position.copy(F.pos).addScaledVector(F.r,C*(le+3.3)),U.position.y+=2.2+On(F,C*(le+1)),U.rotation.y=Math.atan2(F.t.x,F.t.z)+Math.PI,i.add(U)}let ce=[Li.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let _=55,C=0;_<y-10;_+=85,C++){if(N(_,6))continue;let F=S[_],U=C%2?1:-1,Z=new Ce;sn(.3,4,.3,2764600,-4,2,0,Z),sn(.3,4,.3,2764600,4,2,0,Z);let K=qs(ce[C%ce.length],10,2.8);K.position.set(0,5.2,-.02),K.rotation.y=Math.PI,Z.add(K),sn(10.2,3,.1,2764600,0,5.2,.07,Z),Z.position.copy(F.pos).addScaledVector(F.r,U*(le+7)),Z.position.y-=1.2,Z.lookAt(Z.position.clone().add(F.t)),i.add(Z)}vt(A,Li.gameName.toUpperCase(),"#3d8bff"),P.forEach((_,C)=>vt(_,"CHECKPOINT "+(C+1),"#ff7a1a")),vt(y,"FINISH","#3d8bff");let Mt=(_,C,F,U)=>{let Z=S[C];_.position.copy(Z.pos).addScaledVector(Z.r,F),_.position.y=Math.max(Z.y,S[C+2].y)+On(Z,F)+U,_.rotation.order="YXZ",_.rotation.set(0,Math.atan2(Z.t.x,Z.t.z),Math.atan(Z.bank)),i.add(_)},Pe=new Vn([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(_=>new ut(..._))),$t=[],jt=Object.assign(new Ee({color:new Et(3528447).multiplyScalar(2.4),side:Ue}),{userData:{own:!0}});for(let _=0;_<9;_++){let C=b(.05+_*.105+a()*.03),F=S[C];if(F.lift||S[C+6].lift)continue;let U=kt(F.curve*260,-4,4),Z=new Ce;for(let K=0;K<3;K++){let Y=new oe(new ur(Pe),jt);Y.rotation.x=Math.PI/2,Y.position.z=K*2-2,Z.add(Y)}Mt(Z,C,U,.12),Z.userData.moving=!0,$t.push({i:C,x:Z.position.x,z:Z.position.z})}let I=[];for(let _=0;_<10;_++){let C=b(.1+_*.088+a()*.02),F=S[C];if(S.slice(C-25,C+8).some(K=>K.lift||K.tunnel)||P.some(K=>Math.abs(K-C)<8))continue;let U=(F.curve>0?-1:F.curve<0||a()<.5?1:-1)*(2.5+a()*3),Z=new Ce;for(let K of[.65,1.3])for(let Y=0;Y<6;Y++)sn(.4,.42,.2,Y%2?16250094:14689836,-1+Y*.4,K,0,Z);for(let K of[-1,1])sn(.14,1.55,.14,2764600,K,.78,.14,Z),sn(.3,.1,.8,2764600,K,.05,.14,Z),sn(.22,.22,.22,16757279,K,1.66,.14,Z);Z.position.copy(F.pos).addScaledVector(F.r,U),Z.position.y=F.y+On(F,U),Z.rotation.y=Math.atan2(F.t.x,F.t.z),Z.userData.moving=!0,i.add(Z),I.push({i:C,x:Z.position.x,z:Z.position.z,y:Z.position.y,off:U,mesh:Z})}return L1(i,o),{id:t,name:h,layout:f,S,n:T,start:A,finish:y,cps:P,pads:$t,hazards:I,tunnels:R,biome:m,biomeName:u,world:i,sky:d,extra:s,slices:[...r.values()]}}var Hh=[0,45,85,125,165,205],Lg=Math.PI*.75,D1=Math.PI*2.25;function ed(n){let t=1;for(;t<Hh.length&&n>=Hh[t];)t++;let e=Hh[t-1],i=Hh[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function Dg(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=ed(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,f=s/2,p=Math.min(i,s)/2-9,m=d=>Lg+(D1-Lg)*d;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,f,p+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let d=0;d<30;d++){let x=d/30,M=x<r;t.beginPath(),t.arc(u,f,p,m(x),m(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let v=m(r);return t.beginPath(),t.moveTo(u+Math.cos(v)*p*.68,f+Math.sin(v)*p*.68),t.lineTo(u+Math.cos(v)*(p+5),f+Math.sin(v)*(p+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var ys=520,xi=300,yr=7,ja=160,Mr=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),nd={roam:{names:["woods","desert","highlands"],sky:()=>Xe.desert,seed:"free-roam",save:"",rings:[xi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Xe.coast,peak:Xe.volcano.peak}),seed:"isles",save:"-isles",rings:[xi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Xe.coast.sea.color}},Gh=16761375,N1=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Qa=(n,t)=>Math.floor(N1(n,t)/(Math.PI*2/3))%3;function U1(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Mr){let a=kt(t*Math.sin(o)+e*Math.cos(o),0,xi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var F1=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Mr[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),_n={len:16,width:10,high:3,soft:2.5};function O1(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>_n.len+_n.soft||a>_n.width/2+_n.soft)continue;let l=o<=_n.len?o/_n.len:1-(o-_n.len)/_n.soft;return _n.high*l*kt((_n.width/2+_n.soft-a)/_n.soft,0,1)}return 0}function Ng(n,t,e="roam",i=()=>{}){td(n,t);let s=nd[e]||nd.roam,r=s.names,o=F1(s),a=s.save,l=(k,Q)=>U1(s.rings,k,Q),c=(k,Q)=>O1(o,k,Q),h=Mr[s.lake.region]+s.lake.turn,u={x:Math.sin(h)*s.lake.far,z:Math.cos(h)*s.lake.far,r:s.lake.r},f=new Ce,p=new Ce;f.add(p),n.add(f);let m=yn(Yn(s.seed)),v=s.sky(),d=Qf(v,yn(5));n.add(d),n.fog=new ar(v.fog,.0023);let x=k=>Object.assign(k,{userData:{own:!0}}),M=(k,Q,J=!1)=>{let at=new oe(k,Q);return at.receiveShadow=J,f.add(at),at},T=(k,Q,J,at)=>{let nt=new fe;return nt.setAttribute("position",new Vt(k,3)),nt.setAttribute("color",new Vt(Q,3)),J&&nt.setAttribute("uv",new Vt(J,2)),nt.computeVertexNormals(),M(nt,x(new Xn({vertexColors:!0,side:Ue,map:at||null})),!0)};{let k=[],Q=[],J=r.map(Ut=>new Et(Xe[Ut].ground)),at=new Et,nt=180,vt=[0,40,90,150,220,290,360,440,530,s.sea?560:720],mt=Ut=>{let It=(Ut/(Math.PI*2/3)%3+3)%3,z=Math.floor(It),ee=It-z;return at.copy(J[z]),ee<.06?at.lerp(J[(z+2)%3],.5-ee/.12):ee>.94&&at.lerp(J[(z+1)%3],.5-(1-ee)/.12),[at.r,at.g,at.b]},Dt=(Ut,It)=>[Math.sin(Ut)*It,-.02,Math.cos(Ut)*It];for(let Ut=0;Ut<nt;Ut++){let It=Ut/nt*Math.PI*2,z=(Ut+1)/nt*Math.PI*2;for(let ee=0;ee<vt.length-1;ee++)for(let[Kt,ce]of[[It,vt[ee]],[z,vt[ee+1]],[z,vt[ee]],[It,vt[ee]],[It,vt[ee+1]],[z,vt[ee+1]]])k.push(...Dt(Kt,ce)),Q.push(...mt(Kt))}if(T(k,Q),s.sea){let Ut=M(new Os(3e3,40),x(new fr({color:s.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let S=(k,Q,J,at,nt)=>{let vt=[],mt=[],Dt=[],Ut=new Et(at),It=0;for(let z=0;z<k.length-1;z++){let[ee,Kt]=k[z],[ce,Mt]=k[z+1],Pe=Math.hypot(ce-ee,Mt-Kt),$t=(Mt-Kt)/Pe*Q,jt=-(ce-ee)/Pe*Q;for(let[I,_,C,F]of[[ee+$t,Kt+jt,0,It],[ee-$t,Kt-jt,1,It],[ce-$t,Mt-jt,1,It+Pe],[ee+$t,Kt+jt,0,It],[ce-$t,Mt-jt,1,It+Pe],[ce+$t,Mt+jt,0,It+Pe]])vt.push(I,J,_),mt.push(Ut.r,Ut.g,Ut.b),Dt.push(C,F/16);It+=Pe}T(vt,mt,Dt,nt)},A=s.rings.map(k=>Array.from({length:145},(Q,J)=>[Math.sin(J/144*Math.PI*2)*k,Math.cos(J/144*Math.PI*2)*k])),y=[...A,...Mr.map(k=>[[0,0],[Math.sin(k)*xi,Math.cos(k)*xi]])];y.forEach((k,Q)=>{if(S(k,yr,.02+Q*.002,5858432,$s),Q>=A.length)for(let J=14;J<xi-14;J+=9){let[at,nt]=k[1],vt=J/xi,mt=(J+4)/xi;S([[at*vt,nt*vt],[at*mt,nt*mt]],.16,.05,16774872)}});for(let k of A)S(k,.16,.05,16774872);let g=M(new Os(u.r,48),x(new si({color:s.lake.color||Xe[s.lake.place].patch,roughness:.15,metalness:.4})),!0);g.rotation.x=-Math.PI/2,g.position.set(u.x,.04,u.z);let b=new Map,P=new Map,R=new Ze,N=(k,Q,J)=>Math.floor(k/J)+","+Math.floor(Q/J),L=(k,Q,J)=>{let at=(J===p?"x":"w")+N(k,Q,ja);if(!b.has(at)){let nt=new Ce;nt.userData={x:(Math.floor(k/ja)+.5)*ja,z:(Math.floor(Q/ja)+.5)*ja},J.add(nt),b.set(at,nt)}return b.get(at)},D=(k,Q,{parent:J=f,shadow:at=!1,material:nt=$n}={})=>{let vt=new Map;for(let mt of Q){let Dt=L(mt.x,mt.z,J);vt.has(Dt)||vt.set(Dt,[]),vt.get(Dt).push(mt)}for(let[mt,Dt]of vt){let Ut=new cs(k,nt,Dt.length);Dt.forEach((It,z)=>{R.position.set(It.x,0,It.z),R.rotation.set(0,It.rot||0,0),R.scale.setScalar(It.sc||1),R.updateMatrix(),Ut.setMatrixAt(z,R.matrix)}),Ut.castShadow=at,Ut.computeBoundingSphere(),mt.add(Ut)}},G=r.map(()=>[[],[],[],[]]),H=r.map(k=>Xe[k].thick),V=(k,Q)=>o.some(J=>Math.hypot(k-J.x-Math.sin(J.dir)*24,Q-J.z-Math.cos(J.dir)*24)<52);for(let k=-ys;k<ys;k+=21)for(let Q=-ys;Q<ys;Q+=21){let J=k+m()*17,at=Q+m()*17,nt=Math.hypot(J,at),vt=m(),mt=.7+m()*.7,Dt=m()*7;if(nt>ys-8||nt<36||l(J,at).d<yr+7||Math.hypot(J-u.x,at-u.z)<u.r+5||V(J,at)||vt<.3)continue;let Ut=Qa(J,at),It=vt<.55?3:vt<.72?0:vt<.88?1:2;if(G[Ut][It].push({x:J,z:at,sc:mt,rot:Dt}),It===3)continue;let z=N(J,at,20);P.has(z)||P.set(z,[]),P.get(z).push({x:J,z:at,r:H[Ut][It]*mt})}r.forEach((k,Q)=>{let[J,at,nt,vt,mt]=zh[k](),Dt=G[Q][3].filter(It=>Math.hypot(It.x,It.z)<xi),Ut=G[Q][3].filter(It=>Math.hypot(It.x,It.z)>=xi);for(let It of Dt){let z=N(It.x,It.z,20);P.has(z)||P.set(z,[]),P.get(z).push({x:It.x,z:It.z,r:H[Q][0]*It.sc})}D(J,[...G[Q][0],...Dt],{shadow:!0}),D(J,Ut,{parent:p}),D(at,G[Q][1],{shadow:!0}),D(nt,G[Q][2]),vt&&D(vt,G[Q][1],{material:Qi}),mt&&D(mt,G[Q][2],{material:Qi})});let $=Array.from({length:360},(k,Q)=>({x:Math.sin(Q/360*Math.PI*2)*(ys+2),z:Math.cos(Q/360*Math.PI*2)*(ys+2),rot:Q/360*Math.PI*2}));D(_e([[ie(.4,1.4,.4),14689836,0,.7],[ie(9,.2,.1),16250094,0,1]]),$);for(let k of o){let Q=_n.width+_n.soft*2,J=_n.len+_n.soft,at=new ni(Q,J,Math.round(Q/1.25),Math.round(J/1.25)).toNonIndexed(),nt=at.attributes.position,vt=[];for(let mt=0;mt<nt.count;mt++){let Dt=nt.getX(mt),Ut=nt.getY(mt)+J/2,It=k.x+Math.sin(k.dir)*Ut+Math.cos(k.dir)*Dt,z=k.z+Math.cos(k.dir)*Ut-Math.sin(k.dir)*Dt;nt.setXYZ(mt,It,c(It,z)+.06,z);let ee=new Et(Math.abs(Dt)>_n.width/2||Ut>_n.len?16742938:4033535);vt.push(ee.r,ee.g,ee.b)}at.setAttribute("color",new Vt(vt,3)),at.computeVertexNormals(),M(at,x(new Xn({vertexColors:!0,side:Ue})),!0)}let W=Mr.map((k,Q)=>{let J=new Ce,at=185;for(let vt of[-yr-1.2,yr+1.2]){let mt=new oe(new cn(.6,8,.6),To);mt.position.set(vt,4,0),J.add(mt)}let nt=qs("SPEED TRAP",yr*2+3,2.2,"#11141d","#ffd21f");return nt.position.y=8,nt.material.side=Ue,J.add(nt),J.position.set(Math.sin(k)*at,0,Math.cos(k)*at),J.rotation.y=k+Math.PI,f.add(J),{k:Q,a:k,far:at}}),q=new Set((Bt.get("wheels"+a)||[]).filter(k=>Number.isInteger(k))),j=[];for(let[k,Q]of Mr.entries()){j.push([Math.sin(Q)*80,Math.cos(Q)*80,1.3],[Math.sin(Q)*265,Math.cos(Q)*265,1.3]);let J=Q+Math.PI/3;j.push([Math.sin(J)*xi,Math.cos(J)*xi,1.3]);let at=o[k*s.ramps.length];j.push([at.x+Math.sin(at.dir)*30,at.z+Math.cos(at.dir)*30,3.6])}for(j.push([u.x,u.z,1.3]);j.length<24;){let k=m()*Math.PI*2,Q=90+m()*(ys-140),J=Math.sin(k)*Q,at=Math.cos(k)*Q;l(J,at).d>25&&!V(J,at)&&!(P.get(N(J,at,20))||[]).some(nt=>Math.hypot(nt.x-J,nt.z-at)<nt.r+4)&&j.push([J,at,1.3])}r.forEach((k,Q)=>{let J=kh[k]();for(let at=0;at<200;at++){let nt=Mr[Q]+(m()-.5)*1.7,vt=70+m()*190,mt=Math.sin(nt)*vt,Dt=Math.cos(nt)*vt,Ut=l(mt,Dt),It=Ut.d>24&&!V(mt,Dt)&&Math.hypot(mt-u.x,Dt-u.z)>u.r+14&&!j.some(([Kt,ce])=>Math.hypot(Kt-mt,ce-Dt)<18);for(let Kt=-1;Kt<=1&&It;Kt++)for(let ce=-1;ce<=1;ce++)(P.get(N(mt+Kt*20,Dt+ce*20,20))||[]).some(Mt=>Math.hypot(Mt.x-mt,Mt.z-Dt)<9+Mt.r)&&(It=!1);if(!It&&at<199)continue;let z=[{x:mt,z:Dt,rot:Math.atan2(Ut.x-mt,Ut.z-Dt)}];D(J.solid,z,{shadow:!0}),J.glow&&D(J.glow,z,{material:Qi});let ee=N(mt,Dt,20);P.has(ee)||P.set(ee,[]),P.get(ee).push({x:mt,z:Dt,r:5});break}});let ct=new gi(.35,.35,30,8,1,!0),pt=_e([[new ii(.8,.22,8,20),Gh],[new Wn(.22,8,6),Gh],...[0,1,2,3,4].map(k=>{let Q=k/5*Math.PI*2,J=ie(.14,.75,.14);return J.rotateZ(Q),[J,Gh,-Math.sin(Q)*.38,Math.cos(Q)*.38]})]),zt=x(new Ee({color:new Et(1.8,1.8,1.8),vertexColors:!0})),rt=x(new Ee({color:Gh,transparent:!0,opacity:.22,depthWrite:!1,blending:wn,side:Ue})),xt=j.map(([k,Q,J],at)=>{let nt=new Ce,vt=new oe(pt.clone(),zt),mt=new oe(ct,rt);return vt.position.y=J,mt.position.y=J+17,nt.add(vt,mt),nt.position.set(k,0,Q),nt.visible=!q.has(at),f.add(nt),{n:at,x:k,y:J,z:Q,group:nt,spinner:vt}});pt.dispose();let _t={pos:new B,t:new B(0,0,1),r:new B(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Nt={...v},Tt=new Et,Yt=0,we=null,Ht=null,re=0,he=null;return{id:nd[e]?e:"roam",roam:!0,S:[_t],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Nt,biomeName:r[0],placeAt:k=>r[Qa(k.x,k.z)],world:f,sky:d,extra:p,wheels:xt,found:q,roads:y,lake:u,edge:ys,heightAt:c,count:()=>`${q.size}/${xt.length} wheels`,surface(k){Yt=Qa(k.x,k.z);let Q=Math.hypot(k.x-u.x,k.z-u.z)<u.r,J=Xe[r[Yt]];_t.patch=Q||l(k.x,k.z).d>yr+.5&&Math.hypot(k.x,k.z)>18,Nt.grip=Q?s.lake.grip:J.patchName==="ice"?4.2:J.grip,Nt.patchName=Q?s.lake.word:J.patchName==="ice"?"snow":J.patchName,Nt.dust=J.dust},near(k,Q){let J=[],at=Math.floor(k/20),nt=Math.floor(Q/20);for(let vt=-1;vt<=1;vt++)for(let mt=-1;mt<=1;mt++){let Dt=P.get(`${at+vt},${nt+mt}`);Dt&&J.push(...Dt)}return J},nearestRoad:(k,Q)=>l(k,Q),update(k,Q){let J=null;for(let nt of xt)!q.has(nt.n)&&Math.hypot(nt.x-k.x,nt.z-k.z)<3.2&&Math.abs(k.y+1-nt.y)<3&&(q.add(nt.n),Bt.set("wheels"+a,[...q]),nt.group.visible=!1,J={text:q.size===xt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${q.size}/${xt.length}`,secs:2,tone:880});let at=Math.round(Math.hypot(k.vx,k.vz)*3.6);for(let nt of W){let vt=k.x*Math.sin(nt.a)+k.z*Math.cos(nt.a),mt=Math.abs(k.x*Math.cos(nt.a)-k.z*Math.sin(nt.a));if(we&&mt<yr+1&&(we[nt.k]-nt.far)*(vt-nt.far)<0&&at>40){let Dt=Bt.get("trap"+a+nt.k)||0;at>Dt&&Bt.set("trap"+a+nt.k,at),J={text:`SPEED TRAP ${at} km/h`+(at>Dt?"  NEW BEST":`  best ${Dt}`),secs:1.8,tone:700}}}if(we=W.map(nt=>k.x*Math.sin(nt.a)+k.z*Math.cos(nt.a)),k.air&&!Ht&&(Ht={x:k.x,z:k.z,t:0}),Ht&&k.air&&(Ht.t+=Q),Ht&&!k.air){let nt=Math.round(Math.hypot(k.x-Ht.x,k.z-Ht.z));if(Ht.t>.45&&nt>=5){let vt=Bt.get("jump"+a)||0;nt>vt&&Bt.set("jump"+a,nt),J={text:`JUMP ${nt} m`+(nt>vt?"  NEW BEST":`  best ${vt}`),secs:1.6,tone:620}}Ht=null}return J},moved(){we=null,Ht=null},frame(k,Q){re+=Q;let J=Xe[r[Qa(k.x,k.z)]].air;J!==he&&(he=J,i(J));for(let at of xt)at.spinner.rotation.y=re*2+at.n;for(let at of b.values())at.visible=Math.hypot(at.userData.x-k.x,at.userData.z-k.z)<430;n.fog.color.lerp(Tt.set(Xe[r[Qa(k.x,k.z)]].fog),Math.min(1,Q*1.5))}}}var B1="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ug=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>B1[n%32]).join(""),id=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,sd="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)|practice-[a-z0-9]{1,8}",$w=new RegExp(`^(?:roam|roam-isles|${sd})$`);var Sr=40,z1=.045;function Fg(n,t,e){let i=new Map,s=new B;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let f=new Float32Array(Sr*12),p=new Float32Array(Sr*16),m=[];for(let M=0;M<Sr-1;M++)for(let T of[0,2]){let S=M*4+T;m.push(S,S+1,S+5,S,S+5,S+4)}let v=new fe;v.setIndex(m),v.setAttribute("position",new We(f,3)),v.setAttribute("color",new We(p,4));let d=new oe(v,new Ee({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));d.frustumCulled=!1,n.add(d);let x={tag:c,dot:h,text:u,ribbon:d,geo:v,pos:f,col:p,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=z1,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Sr-1&&l.trail.shift());let f=[...l.trail,c],p=new Et(c.colour);for(let m=0;m<Sr;m++){let v=f[Math.max(0,m-(Sr-f.length))],d=kt((m-(Sr-f.length))/f.length,0,1),x=2.2,M=v.x-Math.sin(v.h)*x,T=v.z-Math.cos(v.h)*x,S=.3+d*.55,A=Math.cos(v.h)*S,y=-Math.sin(v.h)*S;l.pos.set([M-A,v.y+.75,T-y,M+A,v.y+.75,T+y,M,v.y+.45,T,M,v.y+1.15,T],m*12);for(let g=0;g<4;g++)l.col.set([p.r,p.g,p.b,d*.8],(m*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let f of i.keys())l.some(p=>p.id===f)||o(f);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let f of l){let p=i.get(f.id)||r(f.id);a(p,f,h),s.set(f.x,f.y+2.7,f.z).applyMatrix4(t.matrixWorldInverse);let m=s.z>-1,v=Math.max(1,Math.abs(s.z)),d=s.x/(v*u*t.aspect),x=m?-1:s.y/(v*u),M=m?"\u25BC ":d<-.92?"\u25C0 ":d>.92?"\u25B6 ":"";d=kt(d,-.86,.86),x=kt(x,-.62,.7),p.tag.style.transform=`translate(-50%,-100%) translate(${((d+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let T=Math.hypot(f.x-c.x,f.z-c.z),S=`${M}${f.name} ${T<100?Math.round(T):Math.round(T/10)*10} m`;S!==p.said&&(p.said=S,p.text.textContent=S),p.dot.style.background=f.colour,p.tag.style.opacity=T<9&&!M?.35:1}}}}var Og="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Bg=280,Ms={go:.15,side:.25,turn:.06,high:.3};function rd(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(Bg,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],f=n[Math.min(n.length-1,Math.floor(h)+1)],p=h%1,m=Je(u[0],f[0],p),v=Je(u[1],f[1],p),d=Je(u[2],f[2],p),x=u[3]+Qe(u[3],f[3])*p,M=1/0,T=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let L=(i[N].pos.x-m)**2+(i[N].pos.z-d)**2;L<M&&(M=L,T=N)}o=T;let S=i[o],A=m-S.pos.x,y=d-S.pos.z,g=A*S.r.x+y*S.r.z,b=kt(Math.round(((o-s)*Rn+A*S.t.x+y*S.t.z-a)/Ms.go),0,255);a+=b*Ms.go;let P=v-S.pos.y-On(S,g)-(A*S.t.x+y*S.t.z)*k1(i,o),R=b*65536+kt(Math.round(g/Ms.side)+32,0,63)*1024+kt(Math.round(Qe(Math.atan2(S.t.x,S.t.z),x)/Ms.turn)+16,0,31)*32+kt(Math.round(P/Ms.high),0,31);for(let N of[262144,4096,64,1])l+=Og[Math.floor(R/N)%64]}return l}var k1=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/Rn:0;function od(n,t,e){if(n.length%4||n.length<40||n.length>Bg*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+Og.indexOf(u),0);o+=Math.floor(c/65536)*Ms.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ms.side,turn:(Math.floor(c/32)%32-16)*Ms.turn,high:c%32*Ms.high})}let a=(l,c,h)=>{let[u,f,p,m]=[c-1,c,c+1,c+2].map(v=>r[kt(v,0,r.length-1)][l]);return f+.5*h*(p-u+h*(2*u-5*f+4*p-m+h*(3*(f-p)+m-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),f=h-u,p=kt(s+a("gone",u,f)/Rn,0,i.length-1.001),m=Math.floor(p),v=p-m,d=i[m],x=i[m+1],M=kt(a("side",u,f),-8,8),T=Math.atan2(d.t.x,d.t.z),S=A=>Je(d.pos[A]+d.r[A]*M,x.pos[A]+x.r[A]*M,v);return[S("x"),Je(d.pos.y,x.pos.y,v)+On(d,M)+Math.max(0,Je(r[u].high,r[u+1].high,f)),S("z"),T+Qe(T,Math.atan2(x.t.x,x.t.z))*v+Je(r[u].turn,r[u+1].turn,f)]})}var H1=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},ld=n=>Object.assign(new wa(n),{onBeforeCompile:H1}),G1=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t)}),zg=ld({color:857638,metalness:.7,roughness:.06,clearcoat:1}),ad=ld({color:14278374,metalness:1,roughness:.18}),V1=new si({color:1316379,metalness:.2,roughness:.6}),W1=new si({color:1052948,roughness:.85}),X1=G1(16773583,2.3),q1=new si({color:14100014,roughness:.4});function Vh(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=Ch.clamp((t-r)/(a-r),0,1),f=a-r,p=(l-s)/Math.max(.001,a-i)*f,m=(h-o)/Math.max(.001,c-r)*f,v=u*u,d=v*u;return(2*d-3*v+1)*o+(d-2*v+u)*p+(-2*d+3*v)*l+(d-v)*m}}var Se=-2.16,Ke=2.3,Gg={Comet:{width:[[Se,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[Ke,.8]],shoulder:[[Se,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[Ke,.47]],deck:[[Se,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[Ke,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Se,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[Ke,.96]],shoulder:[[Se,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[Ke,.72]],deck:[[Se,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[Ke,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Se,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[Ke,.6]],shoulder:[[Se,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[Ke,.4]],deck:[[Se,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[Ke,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Se,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[Ke,1]],shoulder:[[Se,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[Ke,.8]],deck:[[Se,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[Ke,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Se,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[Ke,.72]],shoulder:[[Se,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[Ke,.52]],deck:[[Se,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[Ke,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},Y1=n=>({width:Vh(n.width),shoulder:Vh(n.shoulder),deck:Vh(n.deck)}),br=.46,Wh=[[1.36,.99],[-1.32,1.05]];function $1(n){let t=.32;for(let[e]of Wh){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,br+Math.sqrt(s*s-i*i)))}return t}function Z1({width:n,shoulder:t,deck:e},i){let s=n(i),r=$1(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function wo(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,f)=>{for(let p=e;p<=i;p++)r.push(n[f][p][0]*c,n[f][p][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let f=0;f<a-1;f++){let p=h+u*a+f,m=p+1,v=p+a,d=v+1;c>0?o.push(p,m,v,m,d,v):o.push(p,v,m,m,v,d)}}let l=new fe;return l.setAttribute("position",new Vt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function kg(n,t,e){let i=new Vn([...n.map(([r,o])=>new ut(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new ut(-r,o))]),s=new ur(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Hg(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Re().compose(new B(i,s,r),new pi().setFromEuler(new Qn(o,a,l)),new B(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,bo(e)]))}}}var me=(n,t,e)=>new cn(n,t,e),Ss=(n,t,e=16,i=n)=>new gi(n,i,t,e),J1={};function K1(n){let t=Gg[n],e=Y1(t),{width:i,deck:s}=e,r=Hg(),o=[];for(let y=0;y<=72;y++)o.push(Se+(Ke-Se)*y/72);let a=o.map(y=>Z1(e,y));r.add("trim",wo(a,o,0,3)),r.add("paint",wo(a,o,3,9)),r.add("paint",kg(a[0],Se,!1)),r.add("paint",kg(a.at(-1),Ke,!0));let l=Vh(t.roof),c=[];for(let y=0;y<=40;y++)c.push(t.from+(t.front-t.from)*y/40);let h=c.map(y=>{let g=l(y),b=s(y)-.02,P=Math.max(0,g-b),R=Math.min(1,P/.5);return[[.86-.06*R,b],[.84-.26*R,b+P*.9],[(.84-.26*R)*.86,b+P*.975],[0,b+P]]});r.add("glass",wo(h,c,0,1)),r.add("paint",wo(h,c,1,2));let u=t.front-.72;r.add("paint",wo(h,c,2,3,y=>y>t.glassTail&&y<u)),r.add("glass",wo(h,c,2,3,y=>y<=t.glassTail||y>=u));for(let y of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),b=s(g);r.add("paint",me(.05,l(g)-b,.11),y*.71,(l(g)+b)/2-.02,g,0,0,y*.42);for(let P of[-.62,.62])r.add("trim",me(.012,.42,.018),y*(i(P)+.003),.66,P,0,0,y*-.04);r.add("chrome",me(.03,.03,.16),y*(i(-.42)+.005),.78,-.42)}let f=i(2.2),p=s(Ke)-.43;if(r.add("trim",me(f*1.85,.05,.24),0,.29,2.2),r.add("trim",me(f*1.1,.1+p*.7,.05),0,.38+p*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",me(f*1.8,.2,.04),0,s(Ke)-.13,2.3);for(let y of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",Ss(.115,.05,18),y,s(Ke)-.13,2.32,Math.PI/2),r.add("head",Ss(.09,.05,18),y,s(Ke)-.13,2.335,Math.PI/2);for(let y of[-.2,-.13,-.06])r.add("chrome",me(.74,.014,.03),0,s(Ke)+y,2.325)}else if(n==="Wisp")r.add("head",me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let y of[-.54,.54])r.add("trim",me(.56,.04,.24),y*f/.85,s(2.04)+.012,2.04,.36,y>0?.14:-.14),r.add("head",me(.46,.045,.085),y*f/.85,s(2.07)+.032,2.07,.36,y>0?.14:-.14);for(let y of[-1,1]){if(r.add("trim",me(.12,.1,1.5),y*1,.33,0),n==="Comet"||n==="Arrow")for(let P=0;P<3;P++)r.add("trim",me(.05,.035,.5),y*(i(-.9)-.06+P*.012),.56+P*.085,-.9,.12);let g=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",me(.2,.035,.05),y*(b-.14),g-.03,t.front-.28),r.add("paint",me(.14,.085,.1),y*b,g,t.front-.28,0,y*.2)}let m=i(Se),v=s(Se)-.16;if(r.add("trim",me(m*1.8,.26,.05),0,v-.02,Se-.015),n==="Badger")for(let y of[-1,1])for(let g of[0,.15])r.add("brake",Ss(.075,.05,16),y*(m-.2),v-.08+g,Se-.04,Math.PI/2);else if(n==="Thumper")for(let y of[-1,1])for(let g=0;g<3;g++)r.add("brake",me(.15,.16,.04),y*(m-.2-g*.2),v,Se-.045);else{if(r.add("brake",me(m*1.67,.085,.04),0,v+.02,Se-.045),n==="Comet")for(let y of[-.72,.72])r.add("brake",me(.3,.05,.04),y,v-.08,Se-.045);if(n==="Arrow")for(let y of[-1,1])r.add("brake",Ss(.07,.05,16),y*.62,v-.1,Se-.04,Math.PI/2)}r.add("chrome",me(.44,.12,.02),0,v-.085,Se-.05),r.add("trim",me(.34,.05,.02),0,v-.085,Se-.055),r.add("trim",me(1.7,.14,.3),0,.36,Se+.08,-.25);for(let y of[-.24,0,.24])r.add("trim",me(.035,.13,.36),y,.31,Se);for(let y of[-.55,.55])r.add("chrome",Ss(.095,.2),y,.47,Se-.04,Math.PI/2),r.add("trim",Ss(.068,.02),y,.47,Se-.145,Math.PI/2);for(let[y,g]of Wh)for(let b of[-1,1])r.add("trim",Ss(.25,.04,20),b*(g+.08),br,y,0,0,Math.PI/2),r.add("caliper",me(.07,.14,.2),b*(g+.125),br+.15,y);if(n==="Comet"){let y=new Vn;y.moveTo(-.22,0),y.quadraticCurveTo(.02,.09,.22,.02),y.quadraticCurveTo(0,-.02,-.22,0);let g=new fs(y,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",me(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",me(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",me(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",me(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",me(.19,.14,.09),g,1.65,.02),r.add("head",me(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",me(.36,.32,.04),g*1.02,.3,-1.92);let y=new ii(.62,.055,6,16,Math.PI);y.rotateY(Math.PI/2);for(let[g]of Wh)for(let b of[-1,1])r.add("trim",y,b*(i(g)-.01),br-.02,g)}else if(n==="Thumper"){let y=(g,b,P)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let L=g+(b-g)*N/16,D=g+(b-g)*(N+1)/16,G=P(L),H=P(D);r.add("trim",me(.2,.012,Math.hypot(D-L,H-G)+.012),R*.2,(G+H)/2+.034,(L+D)/2,-Math.atan2(H-G,D-L))}};y(t.front,Ke-.06,s),y(t.glassTail,u,g=>l(g)-.03),r.add("paint",me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",me(2,.07,.26),0,s(Se)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",me(1.7,.045,.3),0,1.16,-2,-.1);for(let y of[-1,1])r.add("paint",me(.045,.32,.3),y*.84,1.02,-1.98,-.15),r.add("trim",me(.03,.1,1.1),y*(i(1.36)-.02),.4,.55)}else{let y=new Vn;y.moveTo(-.5,0),y.lineTo(.45,0),y.lineTo(-.4,.42),y.lineTo(-.55,.4);let g=new fs(y,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",g,b*.9,.96,-1.65),r.add("paint",Ss(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let d=[[.27,-.2],[.4,-.22],[.455,-.17],[br,-.08],[br,.08],[.455,.17],[.4,.22],[.27,.2]].map(([y,g])=>new ut(y,g)),x=new Ta(d,24);x.rotateZ(Math.PI/2);let M=Hg(),T=t.spokes,S=new ii(.29,.035,8,24);S.rotateY(Math.PI/2);for(let y of[-1,1]){M.add("rim",S,y*.19);for(let g=0;g<T*2;g++){let b=(Math.floor(g/2)/T+(g%2?.2:-.2)/T)*Math.PI*2;M.add("rim",me(.035,.27,.15/T+.006),y*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}M.add("rim",Ss(.085,.05,12),y*.2,0,0,0,0,Math.PI/2)}let A=(y,g)=>{let b=new Bs(y,g,12,1,!0);return b.translate(0,g/2,0),b.rotateX(-Math.PI/2),b};return{lamp:v,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:A(.2,2),flameInner:A(.11,1.1)}}var Vg=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:wn,depthWrite:!1,side:Ue}),j1=Vg(16742942,1.8),Q1=Vg(4175103,2.6),tb=new mi({map:_s(),color:16722462,transparent:!0,opacity:0,blending:wn,depthWrite:!1});function Zs(n=15659509,t=!1,e="Comet"){let i=Gg[e],s=J1[e]||=K1(e),r=new Ce,o=new Ce;r.add(o);let a=new Ce;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=ld({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new si({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:V1,glass:zg,chrome:ad,head:X1,brake:c,caliper:q1};for(let[m,v]of Object.entries(s.body)){let d=new oe(v,h[m]);d.castShadow=m==="paint"||m==="trim",d.receiveShadow=m==="paint",a.add(d)}let u=[];for(let[m,v]of Wh)for(let d of[-1,1]){let x=new Ce,M=new Ce;x.position.set(d*v,br*i.wheel,m),x.scale.setScalar(i.wheel),x.add(M);let T=new oe(s.tyre,W1);T.castShadow=!0,M.add(T,new oe(s.rim,ad)),r.add(x),u.push({hub:x,spin:M,front:m>0})}let f=[];for(let m of[-.55,.55]){let v=new Ce;v.position.set(m,.47,Se-.14),v.visible=!1,v.add(new oe(s.flameOuter,j1),new oe(s.flameInner,Q1)),a.add(v),f.push(v)}let p=new Ci(tb.clone());if(p.position.set(0,s.lamp,Se-.12),p.scale.set(2.6,.7,1),p.visible=!1,a.add(p),t){let m=new Ee({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=m,v.castShadow=v.receiveShadow=!1)})}return r.userData={body:o,wheels:u,flames:f,halo:p,skin:l,brake:c,shiny:[l,zg,ad]},r}var ts={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},cd={Bronze:1,Silver:2,Gold:3},Xh=()=>{let n=Bt.get("tour");return n&&typeof n=="object"?n:{}},Wg=(n,t)=>{let e=cd[n]||0;e>(Bt.get("rank")||0)&&Bt.set("rank",e);let i=Xh();t.startsWith("tour-")&&e>(i[t]||0)&&Bt.set("tour",{...i,[t]:e})},Xg=n=>Object.keys(cd).find(t=>cd[t]===n)||"",eb=()=>(Bt.get("wheels")?.length||0)+(Bt.get("wheels-isles")?.length||0),hd=n=>{let t=ts[n].need;if(!t)return!0;let e=Object.values(Xh());return eb()>=t.wheels||t.medal&&(Bt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},qg=n=>{let t=ts[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var ud=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Yg(n){return ud.map(t=>{let e=Zs(t.paint,!1,t.body);return n.add(e),{...t,car:e,times:[],i:0,x:0,z:0}})}function $g(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=e.map(a=>Math.min(r.top,Math.sqrt(r.corner/Math.max(Math.abs(a.curve),1e-4))));for(let a=o.length-2;a>=0;a--)o[a]=Math.min(o[a],Math.sqrt(o[a+1]**2+44*Rn));o[i]=0;for(let a=i+1;a<o.length;a++)o[a]=Math.min(o[a],Math.sqrt(o[a-1]**2+2*r.accel*Rn));r.times=new Array(e.length).fill(0);for(let a=i+1;a<e.length;a++)r.times[a]=r.times[a-1]+Rn/Math.max(3,(o[a]+o[a-1])/2);r.finishTime=r.times[s]}}function qh(n,t,e,i=0){let{S:s}=t,r=(i-t.start)/(t.finish-t.start),o=kt((.95-r)/.15,0,1);for(let a of n){if(e===0)a.clock=0,a.i=t.start;else{let m=(a.i-i)*Rn,v=Math.sign(m)*kt((Math.abs(m)-30)/1500,0,.06);a.clock+=e*(1-v*o)*(a.form||1)}let l=a.clock,c=a.i;for(;c<s.length-2&&a.times[c+1]<=l;)c++;a.i=c;let h=s[c],u=s[c+1],f=kt((l-a.times[c])/Math.max(.001,a.times[c+1]-a.times[c]),0,1),p=kt(a.lane*(1-Math.min(1,l/6)*.6)+h.curve*180,-5.5,5.5);a.x=h.pos.x+(u.pos.x-h.pos.x)*f+h.r.x*p,a.z=h.pos.z+(u.pos.z-h.pos.z)*f+h.r.z*p,a.car.position.set(a.x,h.y+(u.y-h.y)*f*(u.lift<h.lift?0:1)+On(h,p),a.z),a.car.rotation.z=Math.atan(h.bank),a.car.rotation.y=Math.atan2(h.t.x,h.t.z);for(let m of a.car.userData.wheels)m.spin.rotation.x=l*40}}var Di=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"}],tl={Relaxed:.93,Normal:1,Expert:1.05},Zg=[10,7,5,3],Er="You",fd=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([Er,...ud.map(e=>e.name)].map(e=>[e,0])),last:[]}),Yh=n=>`tour-${Di[n.k].tracks[n.race]}`,Ao=n=>n.race>=Di[n.k].tracks.length,nb={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Jg(n,t){let[e,i]=nb[t.medal],s=yn(Yn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*tl[n.level]}function Kg(n,t){t.forEach((e,i)=>{n.points[e]+=Zg[i]}),n.last=t,n.race++,Bt.set("cupNow",Ao(n)?null:n)}var dd=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Zg[n.last.indexOf(t)]||0})),el=()=>{let n=Bt.get("cups");return n&&typeof n=="object"?n:{}};function jg(n,t){let e=el(),i=Di[n.k].name;t<(e[i]||9)&&Bt.set("cups",{...e,[i]:t})}function $h(){let n=Bt.get("cupNow"),t=n&&Di[n.k]&&tl[n.level]&&fd(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ao(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var pd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Qg(n){let t=el(),e=$h();return Di.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${Xe[Ys[u-1][1]].emoji} ${Ys[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${pd[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var t0=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],ib=[14723374,12174550,12154431];function e0(n){let t=null,e=0,i=new B;function s(){t=new Ce,t0.slice(0,3).forEach(({x:r,h:o},a)=>{sn(3.7,o,5.6,1778227,r,o/2,0,t),sn(3.8,.12,5.7,ib[a],r,o-.04,0,t);let l=qs(String(a+1),2.4,Math.min(1.2,o*.8),"#1b2233");l.position.set(r,o/2,2.83),t.add(l)}),n.add(t)}return{show(r,o){t||s();let a=r.S[r.start],l=Math.atan2(a.t.x,a.t.z)+Math.PI;t.position.set(a.pos.x-a.t.x*14,a.y,a.pos.z-a.t.z*14),t.rotation.y=l,t.visible=!0,i.copy(t.position),e=0;let c=null;return o.forEach(({me:h,car:u},f)=>{let{x:p,h:m,z:v=0}=t0[f],d=new B(p,m+.02,v).applyAxisAngle(new B(0,1,0),l).add(t.position);h?c={x:d.x,y:d.y,z:d.z,h:l}:(u.position.copy(d),u.rotation.set(0,l,0),u.visible=!0)}),c},hide(){t&&(t.visible=!1)},film(r,o){e+=o*.28;let a=t.rotation.y+Math.sin(e)*.75,l=r.aspect<1?22:13.5;r.position.set(i.x+Math.sin(a)*l,i.y+4.3,i.z+Math.cos(a)*l),r.lookAt(i.x,i.y+(r.aspect<1?.2:1.1),i.z)}}}var sb={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},nl=[56,20,56],rb=120,md=30,gd=1400;function n0(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(H,V)=>{let $=Math.random()*Math.PI*2,W=4+Math.random()*7;i.set([Math.cos($)*W,Math.sin($)*W*.65,V],H*3)};for(let H=0;H<70;H++)r(H,-5-Math.random()*40);let o=new fe;o.setAttribute("position",new We(s,3));let a=new cr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new lo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:rb},()=>{let H=new Ci(new mi({map:_s(),transparent:!0,depthWrite:!1}));return H.visible=!1,n.add(H),{m:H,life:0,max:1,v:new B,grow:0,alpha:1}}),h=new ni(.38,1);h.rotateX(-Math.PI/2);let u=new cs(h,new Ee({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),gd);u.frustumCulled=!1,u.count=0,n.add(u);let f=[null,null],p=new Ze,m=new B,v=new Float32Array(md*6),d=new fe;d.setAttribute("position",new We(v,3));let x=new lo(d,new cr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:wn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:md},()=>({p:new B,v:new B,life:0})),T=0,S=0,A=0,y=220,g=Float32Array.from({length:y*4},()=>Math.random()),b=new Float32Array(y*3),P=new fe;P.setAttribute("position",new We(b,3));let R=new hs({map:_s(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Fs(P,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let L=null,D=0,G=(H,V)=>(H%V+V)%V;return{air(H){if(L=sb[H]||null,!L)return;let[V,$,,,W,q]=L;R.color.set(V).multiplyScalar(q?2:1),R.size=$*2,R.blending=q?wn:Vs,R.needsUpdate=!0,P.setDrawRange(0,W)},drift(H,V,$){if(N.visible=!!L&&$,!N.visible)return;D+=H;let[,,W,q,j]=L,ct=[V.x,V.y+2,V.z];for(let pt=0;pt<j;pt++){let zt=g[pt*4],rt=g[pt*4+1],xt=g[pt*4+2],_t=.7+g[pt*4+3]*.6,Nt=[zt*nl[0]+Math.sin(D*_t+zt*40)*q,rt*nl[1]-D*W*_t,xt*nl[2]+Math.cos(D*_t*.8+xt*40)*q];for(let Tt=0;Tt<3;Tt++)b[pt*3+Tt]=ct[Tt]+G(Nt[Tt]-ct[Tt],nl[Tt])-nl[Tt]/2}P.attributes.position.needsUpdate=!0},puff(H,V,$,W,q=0,j=1,ct=0,pt=.7,zt=2,rt=.6,xt=.65){let _t=c[T++%c.length];_t.m.position.set(H,V,$),_t.m.scale.setScalar(rt),_t.m.material.color.set(W),_t.m.visible=!0,_t.v.set(q,j,ct),_t.life=_t.max=pt,_t.grow=zt,_t.alpha=xt},mark(H,V,$,W){m.set(V,$+.06,W);let q=f[H];if(!q||q.distanceTo(m)>6){f[H]=m.clone();return}let j=q.distanceTo(m);j<.7||(p.position.copy(q).lerp(m,.5),p.lookAt(m),p.scale.set(1,1,j*1.05),p.updateMatrix(),u.setMatrixAt(S++%gd,p.matrix),u.count=Math.min(S,gd),u.instanceMatrix.needsUpdate=!0,q.copy(m))},lift(){f[0]=f[1]=null},spark(H,V,$,W,q){let j=M[A++%md];j.p.set(H,V,$),j.v.set(W+(Math.random()-.5)*9,2+Math.random()*5,q+(Math.random()-.5)*9),j.life=.25+Math.random()*.3},clear(){c.forEach(H=>{H.life=0,H.m.visible=!1}),M.forEach(H=>H.life=0),S=u.count=0,this.lift()},streak(H,V,$){if(a.opacity=$,l.visible=$>.01,!!l.visible){for(let W=0;W<70;W++){i[W*3+2]+=V*H*1.4,i[W*3+2]>-3&&r(W,-35-Math.random()*10);let q=i[W*3],j=i[W*3+1],ct=i[W*3+2];s.set([q,j,ct,q,j,ct-V*.06],W*6)}o.attributes.position.needsUpdate=!0}},update(H){for(let V of c)V.life<=0||(V.life-=H,V.m.position.addScaledVector(V.v,H),V.m.scale.addScalar(V.grow*H),V.m.material.opacity=Math.max(0,V.life/V.max)*V.alpha,V.m.visible=V.life>0);M.forEach((V,$)=>{V.life>0&&(V.life-=H,V.v.y-=22*H,V.p.addScaledVector(V.v,H));let W=V.life>0?.025:0;v.set([V.p.x,V.p.y,V.p.z,V.p.x-V.v.x*W,V.p.y-V.v.y*W,V.p.z-V.v.z*W],$*6)}),d.attributes.position.needsUpdate=!0}}}function i0(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(p,m,v,d)=>{t.save(),t.translate(p,m),t.rotate(-v),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+d.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function f(p,m,v){let d=M=>i/2-(M-p.x)*h,x=M=>s/2-(M-p.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(d(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[M,T]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=M,t.strokeStyle=T;for(let S of c.roads)t.beginPath(),S.forEach(([A,y],g)=>g?t.lineTo(d(A),x(y)):t.moveTo(d(A),x(y))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(d(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let M of c.wheels)if(!c.found.has(M.n)){let T=kt(d(M.x),5,i-5),S=kt(x(M.z),5,s-5),A=T===d(M.x)&&S===x(M.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(T,S,A?3.6:2,0,Math.PI*2),t.fill()}for(let M of v)t.fillStyle="#"+M.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(kt(d(M.x),7,i-7),kt(x(M.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,p.h,m)}return{load(p){if(c=p.roam?p:null,c)return;let m=p.S.slice(p.start,p.finish).map(b=>b.pos),v=m.map(b=>b.x),d=m.map(b=>b.z),x=Math.min(...v),M=Math.max(...v),T=Math.min(...d),S=Math.max(...d),A=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,S-T));a=b=>i/2-(b.x-(x+M)/2)*A,l=b=>s/2-(b.z-(T+S)/2)*A;let y=e.getContext("2d");y.setTransform(o,0,0,o,0,0),y.clearRect(0,0,i,s),y.lineJoin=y.lineCap="round";for(let[b,P]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])y.lineWidth=b,y.strokeStyle=P,y.beginPath(),m.forEach((R,N)=>N?y.lineTo(a(R),l(R)):y.moveTo(a(R),l(R))),y.stroke();let g=m.at(-1);y.fillStyle="#ffd21f",y.fillRect(a(g)-5,l(g)-3,10,6)},draw(p,m,v){if(c)return f(p,v,m);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let d of m)t.beginPath(),t.arc(a(d),l(d),4.5,0,Math.PI*2),t.fillStyle="#"+d.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(p),l(p),p.h,v)}}}var qe,Ni,al,il,sl,rl,xd,_d,vd,ol,yd,Md,Sd,Jn={muted:!!Bt.get("muted"),volume:kt(Bt.get("volume")??.7,0,1)};function Jh(n){Object.assign(Jn,n),Bt.set("muted",Jn.muted),Bt.set("volume",Jn.volume),Ni&&(Ni.gain.value=Jn.muted?0:Jn.volume*1.4)}var Zn=(n,t,...e)=>{let i=n==="gain"?qe.createGain():qe.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Zh=()=>{let n=qe.createBufferSource();return n.buffer=al,n.loop=!0,n.start(),n};function bd(){if(qe)return void(qe.state==="suspended"&&qe.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;qe=new n,Ni=Zn("gain",{}),Ni.connect(qe.destination),Jh({}),rl=Zn("lowpass",{frequency:600}),xd=Zn("gain",{gain:0}),rl.connect(xd).connect(Ni),il=qe.createOscillator(),il.type="sawtooth",il.connect(rl),il.start(),sl=qe.createOscillator(),sl.type="square";let t=Zn("gain",{gain:.35});sl.connect(t).connect(rl),sl.start(),al=qe.createBuffer(1,qe.sampleRate,qe.sampleRate);let e=al.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;_d=Zn("bandpass",{frequency:1250,Q:14}),vd=Zn("bandpass",{frequency:2100,Q:18}),ol=Zn("gain",{gain:0}),Zh().connect(_d).connect(ol),Zh().connect(vd).connect(ol),ol.connect(Ni),yd=Zn("gain",{gain:0}),Zh().connect(Zn("highpass",{frequency:2600})).connect(yd).connect(Ni),Sd=Zn("bandpass",{frequency:500,Q:.7}),Md=Zn("gain",{gain:0}),Zh().connect(Sd).connect(Md).connect(Ni)}var s0=()=>({ac:qe,master:Ni,noise:al,silent:Jn.muted||!Jn.volume});function Mn(n,t=.15,e=.08){if(!qe||Jn.muted)return;let i=qe.createOscillator(),s=Zn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,qe.currentTime),s.gain.exponentialRampToValueAtTime(.001,qe.currentTime+t),i.connect(s).connect(Ni),i.start(),i.stop(qe.currentTime+t)}function r0(){if(!qe||Jn.muted)return;let n=qe.currentTime,t=qe.createBufferSource(),e=Zn("bandpass",{Q:1.3}),i=Zn("gain",{gain:0});t.buffer=al,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ni),t.start(n),t.stop(n+.95)}function Ed(n,t=0,e=0,i=!1,s=!1){if(!qe)return;let r=qe.currentTime,o=(h,u,f=.04)=>h.setTargetAtTime(u,r,f),{gear:a,rpm:l}=ed(t*3.6),c=42+l*118+a*6+(i?22:0);o(il.frequency,c),o(sl.frequency,c*.5),o(rl.frequency,380+l*900),o(xd.gain,n?.04+l*.02:0),o(_d.frequency,1150+e*250+Math.random()*120),o(vd.frequency,2e3+Math.random()*220),o(ol.gain,n?e*.5:0,.05),o(yd.gain,n&&s?.07:0,.02),o(Sd.frequency,400+t*10),o(Md.gain,n?i?.09:t*6e-4:0,.08)}var Kh=[0,2,3,5,7,8,10],o0=[0,2,4,5,7,9,11],ob=[0,2,3,5,7,9,10],jh={woods:{bpm:124,key:45,scale:Kh,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:ob,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Kh,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:o0,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Kh,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:o0,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Kh,chords:[0,5,6,4],warm:.85,swing:0}},ab=n=>440*2**((n-69)/12);function Ad(n,t,e){let i=(d,x)=>{let M=n.createGain();return M.gain.value=d,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(d,x,M,T,S,A,y,g=0,b=0,P=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),L=i(0);if(R.type=d,R.frequency.value=x,R.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(A,M),N.frequency.exponentialRampToValueAtTime(Math.max(90,A*.35),M+T),L.gain.setValueAtTime(1e-4,M),L.gain.linearRampToValueAtTime(S,M+P),L.gain.setValueAtTime(S,M+Math.max(P,T*.55)),L.gain.exponentialRampToValueAtTime(1e-4,M+T),R.connect(N).connect(L).connect(y),g){let D=i(g,a);L.connect(D)}R.start(M),R.stop(M+T+.02)},u=(d,x,M,T,S)=>{let A=n.createBufferSource(),y=n.createBiquadFilter(),g=i(0);A.buffer=e,y.type=T,y.frequency.value=S,g.gain.setValueAtTime(M,d),g.gain.exponentialRampToValueAtTime(1e-4,d+x),A.connect(y).connect(g).connect(o),A.start(d,d*7.3%.5),A.stop(d+x+.02)},f=(d,x)=>{let M=n.createOscillator(),T=i(0);M.frequency.setValueAtTime(150,d),M.frequency.exponentialRampToValueAtTime(46,d+.11),T.gain.setValueAtTime(x,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.24),M.connect(T).connect(o),M.start(d),M.stop(d+.26),r.gain.setValueAtTime(.5,d),r.gain.linearRampToValueAtTime(1,d+.2)},p=null,m="";function v(d){let x=yn(Yn("tune "+d)),M=()=>{let A=2+Math.floor(x()*4);return Array.from({length:16},(y,g)=>x()>(g%4===0?.85:g%2===0?.5:.14)?null:(A=kt(A+Math.floor(x()*5)-2,0,9),A))},[T,S]=[M(),M()];p=[T,T,S,T],m=d,p.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(d,x,M,T,S){T!==m&&v(T);let A=jh[M]||jh.woods,y=60/A.bpm,g=d%16,b=Math.floor(d/16),P=A.chords[b%4];a.delayTime.setValueAtTime(y*.75,x),g%2&&(x+=A.swing*y/4);let R=(D,G=0)=>ab(A.key+12*G+A.scale[(D%7+7)%7]+12*Math.floor(D/7)),N=[0,2,4,5,7,9,11];if(g===0)for(let D of[0,2,4])for(let G of[-7,7])h("sawtooth",R(P+D,1),x,y*3.95,.022,620*A.warm+S*700,r,0,G,.12);(S>.1||g%2===0)&&h("square",R(P+[0,2,4,7][p.picks[g]],2),x,y*.3,S>.1?.024:.016,(900+S*1500)*A.warm,r,.5),S>.1&&(g%2===0&&h("sawtooth",R(P,g%8===6?1:0),x,y*.42,.1,340+S*260,r),u(x,g%4===2?.09:.03,g%4===2?.05:.022,"highpass",8200)),S>.3&&(g%4===0&&f(x,.42),g%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),b%4===3&&g>12&&u(x,.08,.04+(g-12)*.02,"bandpass",1500));let L=p[b%4][g];if(S>.6&&L!==null&&b%8<4+(S>.85?4:0)){let D=R(P+N[L%7]%7+(L>6?7:0),2);h("triangle",D,x,y*.85,.06,2600,s,.45),h("sawtooth",D,x,y*.7,.014,1900*A.warm,s,.3,6)}},beat:d=>60/(jh[d]||jh.woods).bpm/4}}var Tr={volume:kt(Bt.get("music")??.5,0,1)},Qh=null,tu=null,Ro=null,Td=0,Co=0,wd={place:"woods",seed:"",heat:0,muffled:!1};function Rd(n){Tr.volume=kt(n,0,1),Bt.set("music",Tr.volume),tu&&(tu.gain.value=Tr.volume*1.1)}function a0(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=s0();if(s){if(Qh||(Ro=s.createBiquadFilter(),Ro.type="lowpass",Ro.frequency.value=12e3,tu=s.createGain(),Ro.connect(tu).connect(r),Qh=Ad(s,Ro,o),Rd(Tr.volume)),wd.muffled!==i&&Ro.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),wd.place!==n&&(Td=Math.ceil(Td/16)*16),wd={place:n,seed:t,heat:e,muffled:i},a||!Tr.volume||document.hidden||s.state!=="running"){Co=0;return}for(Co<s.currentTime&&(Co=s.currentTime+.05);Co<s.currentTime+.2;)Qh.step(Td++,Co,n,t,e),Co+=Qh.beat(n)}}function l0(n){let t=Bt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:"Press \u2191 or W just before GO",drift:l?"Tap Space or \u2193 while you steer to drift":"Tap Space while you steer to drift",release:"Let go to boost",nitro:"Press Shift to use nitro"},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,tt("#tip").textContent=o?i[o]:"",tt("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,Bt.set("learned2",t))},hide:()=>r("")}}var vi=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),h0=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,_i=()=>h0(new Date),lb=()=>{let n=new Date;return n.setDate(n.getDate()-1),h0(n)};function Cd(){let n=Bt.get("streak");return n&&(n.day===_i()||n.day===lb())?n.n|0:0}function u0(){let n=Bt.get("streak");if(n?.day===_i())return n.n|0;let t=Cd()+1;return Bt.set("streak",{day:_i(),n:t}),t}function f0(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function d0(n){let t=new RegExp(`^#race=(${sd}),(\\d{1,3}\\.\\d{2})(?:,(\\d)(\\d)([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:+t[3],paint:+t[4],run:t[5]}:null}:null}function Id(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function p0(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var ll={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},c0=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function m0({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let f=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${t.slice(5)}`:" practice",p=[`\u{1F525} ${c0(l,"drift boost")}`,c?`\u{1F4A5} ${c0(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+f,`${i} ${e}`,`${ll[r||""]} ${vi(s)}, ${o} place`,a.map(m=>ll[m]).join(""),p.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}function g0(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var Io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cb=new dr(-1,1,1,-1,0,1),Pd=class extends fe{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},hb=new Pd,Js=class{constructor(t){this._mesh=new oe(hb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var eu=class extends ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof xn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xs.clone(t.uniforms),this.material=new xn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Js(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cl=class extends ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nu=class extends ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var iu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eu(Io),this.copyPass.material.blending=ds,this.timer=new La}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cl!==void 0&&(o instanceof cl?i=!0:o instanceof nu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var su=class extends ai{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var x0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Po=class n extends ai{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new tn(r,o,{type:un,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new tn(r,o,{type:un,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=x0;this.highPassUniforms=xs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xs.clone(Io.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,premultipliedAlpha:!0,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ee,this._fsQuad=new Js(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new xn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Po.BlurDirectionX=new ut(1,0);Po.BlurDirectionY=new ut(0,1);var hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ru=class extends ai{constructor(){super(),this.isOutputPass=!0,this.uniforms=xs.clone(hl.uniforms),this.material=new fo({name:hl.name,uniforms:this.uniforms,vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader}),this._fsQuad=new Js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ou={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},wr=["shadows","glow","shake","particles"];function _0(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function v0({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=d=>({level:d,...ou[d],shake:s}),o=Bt.get("gfx"),a=o&&ou[o.level]&&wr.every(d=>typeof o[d]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(wr.map(d=>[d,o[d]]))}:r(_0()),h=null,u=null,f=null;function p(){u=new iu(n,new tn(1,1,{type:un,samples:4}));let d=new Po(new ut(256,256),.55,.4,1.75),x=d.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new su(t,e)),u.addPass(d),u.addPass(new ru)}function m(){let d=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(d),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&p(),u&&(u.setPixelRatio(d),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",m),m();let v=()=>{l=!0,Bt.set("gfx",Object.fromEntries(["level",...wr].map(d=>[d,c[d]])))};return{settings:c,watch(d){h=d,d(c)},get chosen(){return l},get match(){return wr.every(d=>d==="shake"||c[d]===ou[c.level][d])?c.level:""},pick(d){Object.assign(c,ou[d],{level:d}),v(),m()},toggle(d,x){c[d]=x,v(),m()},automatic(){l=!1,Bt.set("gfx",null),Object.assign(c,r(_0())),m()},slow(){let d={high:"medium",medium:"low"}[c.level];l||!d||(Object.assign(c,r(d)),m())},reflections(d){let x=new lr,[M,T,S]=d.sky.map(G=>new Et(G)),A=new Et(d.ground),y=new Et,g=new Wn(20,32,24),b=g.attributes.position,P=[];for(let G=0;G<b.count;G++){let H=b.getY(G)/20;H<0?y.copy(A).multiplyScalar(.45):H<.25?y.lerpColors(S,T,H*4):y.lerpColors(T,M,Math.min(1,(H-.25)*2)),P.push(y.r,y.g,y.b)}g.setAttribute("color",new Vt(P,3)),x.add(new oe(g,new Ee({vertexColors:!0,side:hn})));let R=(G,H)=>new Ee({color:new Et(G).multiplyScalar(H)}),N=new oe(new Wn(2.6,12,8),R(d.sun,6));N.position.set(8,6,16),x.add(N);for(let G of[-12,12]){let H=new oe(new cn(.5,1.6,22),R(16777215,2));H.position.set(G,9,0),x.add(H)}let L=new yo(n),D=L.fromScene(x,.02);return L.dispose(),x.traverse(G=>{G.geometry?.dispose(),G.material?.dispose()}),f?.dispose(),f=D,f.texture},render(){c.glow?u.render():n.render(t,e)}}}var Fe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Ld={roll:[95,11],pitch:[120,13],heave:[190,13]},js;try{js=new Nh({canvas:tt("#game"),antialias:!0})}catch(n){throw tt("#nogl").hidden=!1,n}js.shadowMap.enabled=!0;js.shadowMap.type=pr;js.toneMapping=gr;js.toneMappingExposure=1;$s.anisotropy=js.capabilities.getMaxAnisotropy();var vn=new lr,Te=new Dn(62,1,.5,1600),zd=new Ra(14478591,5591103,2.3);vn.add(zd);vn.add(new Pa(16765600,.35));var Ui=new Ia(16763024,3.3);Object.assign(Ui.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Ui.shadow.bias=-4e-4;Ui.shadow.normalBias=.03;Ui.shadow.radius=1.5;vn.add(Ui,Ui.target);var on=v0({renderer:js,scene:vn,camera:Te,sun:Ui}),Bn=matchMedia("(prefers-reduced-motion: reduce)").matches,I0=i0(tt("#map")),fb=Dg(tt("#tach")),Fi=ts[Bt.get("car")]&&hd(Bt.get("car"))?Bt.get("car"):"Comet",Cn=Zs(16777215,!1,Fi),P0=Zs(16777215,!0);vn.add(Cn,P0);var Ne=Yg(vn),pn=n0(vn,Te),yi={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374},kd={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e"},Hd=n=>Di.find(t=>t.prize===n),L0=n=>!Hd(n)||el()[Hd(n).name]===1,As=yi[Bt.get("paint")]&&L0(Bt.get("paint"))?Bt.get("paint"):"White";Cn.userData.skin.color.set(yi[As]);var ze={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Gd=1/3,Mi=matchMedia("(pointer: coarse)").matches,Cr=l0(Mi),db=n=>{Mi&&!Bn&&navigator.vibrate?.(n)},Rs=Bt.get("auto")??Mi,uu=Bt.get("help")??!0,Ks=Bt.get("brakeDrift")??!0,hi=d0(location.hash),ft=null,Wt="menu",xu={boosts:0,crashes:0},E,zo,gl,li,De=0,ke=0,Ar=0,fu=0,Vd=0,ns=0,Lo=null,du=new B,In={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Do=0,fl=0,dl=0,cu=0,Dd=0,y0=0,Es=0,pl=0,ml=0,M0=0,D0=!1,Me=null,_l=null,No=new Map,pb=Fg(vn,Te,tt("#tags")),Nd=()=>Me?[]:Ne,vl=()=>Me?[...Me.peers.values()].filter(n=>n.p&&n.k===ft.id):[],Wd=0,ci=(n,t=1.4)=>{tt("#msg").textContent=n,Vd=t},_u=n=>"best4."+n;Bt.drop(n=>/^best[23]?\./.test(n));var mb=[-1.05,1.05];function N0(n){if(ft?.id===n)return;ft=n.startsWith("roam")?Ng(vn,ft,n,e=>pn.air(e)):Pg(vn,n,ft),pn.air(ft.biome.air),ft.roam||$g(Ne,ft);for(let e of Ne)e.car.visible=!ft.roam&&!Me;document.body.classList.toggle("roam",!!ft.roam),I0.load(ft),Ui.color.set(ft.biome.light),zd.color.set(ft.biome.fill[0]),zd.groundColor.set(ft.biome.fill[1]),Ui.intensity=3.3*(ft.biome.dim||1);let t=_l=on.reflections(ft.biome);for(let e of No.values())Zd(e,t);for(let e of[Cn,...Ne.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;To.envMap=t,To.needsUpdate=!0,U0(on.settings)}function U0({detail:n}){ft&&(ft.extra.visible=n);for(let t of[Cn,...Ne.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}on.watch(U0);function pu(n){let t=ft.S[n];E={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in In)In[e]=0;du.set(E.x-t.t.x*9,E.y+4.2,E.z-t.t.z*9),Es=E.h,pl=0,Do=E.y,fl=dl=cu=0}var be=null,vu=e0(vn),zn=null;function gb(){let n=hi?.id===ft.id?hi.ghost:null,t=Object.keys(ts)[n?.car],e=Object.keys(yi)[n?.paint];zn&&(vn.remove(zn.car),zn=null);let i=t&&e&&od(n.run,hi.time,ft);i&&(zn={path:i,colour:e,car:Zs(yi[e],!0,t)},vn.add(zn.car))}function kn(n){bd(),N0(n),be&&n!==Yh(be)&&(be=null);for(let t of Ne)t.form=be?Jg(be,t):1;vu.hide(),gb(),li=ft.roam?null:Bt.get(_u(n)),xu={boosts:0,crashes:0},tt("#split").textContent="",zo=[],gl=[],De=0,ke=ft.roam?0:3,Ar=0,fu=ft.start,Lo=null,ns=0,pu(ft.roam?0:ft.start-3),pn.clear(),ft.roam||qh(Ne,ft,0),F0(),ko=0;for(let t of Ne)t.car.visible=!ft.roam&&!Me;for(let t of Ne)t.ahead=!1;Wt="race",Hn(null),tt("#where").textContent=ft.roam?"":be?`Race ${be.race+1} of ${Di[be.k].tracks.length}: ${ft.name}`:ft.name,ft.roam?(ft.moved(),ci("Find the gold wheels",2.2)):ci("3",1),Mn(440)}function yu(){let{nitro:n,x:t,z:e}=E;if(ft.roam){let i=ft.nearestRoad(t,e);pu(0),Object.assign(E,{x:i.x,z:i.z,h:i.h}),Es=i.h,du.set(i.x-Math.sin(i.h)*9,4.2,i.z-Math.cos(i.h)*9),ft.moved()}else pu(fu);E.nitro=n,Mn(220),ci(ft.roam?"Back on the road":"Back to checkpoint")}var ws=(n,t)=>{E.boost=Math.max(E.boost,n),E.punch=1,t&&ci(t,.9),r0()};function Sl(){if(!(Wt!=="race"||ke>0)){if(E.nitro<Gd-.001){ci("DRIFT TO FILL NITRO",.7),Mn(150,.08);return}E.nitro=Math.max(0,E.nitro-Gd),Cr.learn("nitro"),ws(Math.min(2.6,Math.max(0,E.boost)+1.3),"NITRO")}}function au(n){let t=E.charge;E.drifting=!1,E.charge=0,E.latch=0,!(!n||t<Fe.longDrift)&&(Cr.learn("drift"),xu.boosts++,t>2.4?ws(1.7,"MEGA BOOST"):t>1.7?ws(1.2,"SUPER BOOST"):ws(.8,"BOOST"))}function F0(){for(let n of ft.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(ft.S[n.i].t.x,ft.S[n.i].t.z),0)}var ko=0,O0=()=>1+(Me?vl().filter(n=>n.p[6]>E.i).length:Ne.filter(n=>n.i>E.i).length),Oo=n=>n+(["th","st","nd","rd"][n]||"th");function xb(){if(Me)return"";let n=Ne.filter(i=>i.i>E.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Ne].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[E.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Ud(n,t,e,[i,s],r){In[t]+=((e-In[n])*i-In[t]*(Bn?2*Math.sqrt(i):s))*r,In[n]+=In[t]*r}function B0(n,t,e){if(E.y>t+.25||E.air&&E.y+E.vy*n>t){E.air=!0,E.airTime+=n,E.vy-=30*n,E.y=Math.max(t,E.y+E.vy*n);return}if(E.air&&E.airTime>.25){if(on.settings.particles)for(let i=0;i<10;i++)pn.spark(E.x,E.y+.2,E.z,E.vx*.6,E.vz*.6);Mn(90,.2),ns=.35,In.yV-=Math.min(3.4,-E.vy*.22),In.pitchV+=Math.min(.7,-E.vy*.05),Math.abs(Qe(E.h,e))<.25&&E.airTime>.45&&ws(.6,"CLEAN LANDING")}E.air=!1,E.airTime=0,E.vy=kt((t-E.y)/n,-20,15),E.y=t}function z0(n){Ud("roll","rollV",kt(E.latG/42,-1,1)*.085,Ld.roll,n),Ud("pitch","pitchV",-kt(E.longG/36,-1,1)*.065,Ld.pitch,n),Ud("y","yV",E.air?.06:-Math.min(.05,Math.abs(E.longG)*.0012),Ld.heave,n)}function _b(n,t){let e=(r,o,a)=>{E.x+=r*a,E.z+=o*a;let l=E.vx*r+E.vz*o;if(l>=0)return;let c=Math.hypot(E.vx,E.vz);E.vx-=r*l,E.vz-=o*l;let h=Math.hypot(E.vx,E.vz),u=c*(1-kt((-l-4)/80,0,.35));h>1&&h<u&&(E.vx*=u/h,E.vz*=u/h),(t||c>8)&&(E.h+=Math.sign(Qe(E.h,Math.atan2(h>1?E.vx:o,h>1?E.vz:-r)))*3*n),-l>9&&E.scrape<=0&&(Mn(110,.12),ns=Math.min(.5,-l/40),E.scrape=.25)};for(let r of ft.near(E.x,E.z)){let o=E.x-r.x,a=E.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;l<c&&l>.01&&E.y<2.5&&e(o/l,a/l,c-l)}let i=Math.hypot(E.x,E.z);i>ft.edge&&e(-E.x/i,-E.z/i,i-ft.edge),B0(n,ft.heightAt(E.x,E.z),Math.atan2(E.vx,E.vz)),z0(n);let s=ft.update(E,n);s&&(ci(s.text,s.secs),Mn(s.tone,.2)),E.wrong=0}function k0(n){if(ke>0){let W=ze.gas||Rs&&Mi&&ze.drift;W&&Lo===null&&(Lo=ke),W||(Lo=null);let q=Math.ceil(ke);ke-=n,Math.ceil(ke)<q&&(ci(ke>0?String(Math.ceil(ke)):"GO",.8),Mn(ke>0?440:880,.25),ke<=0&&Lo!==null&&Lo<.7&&(ws(1.1,"PERFECT START"),Cr.learn("start")));return}De+=n,E.hurt-=n,E.boost-=n,E.scrape-=n,E.tap-=n,E.punch=Math.max(0,E.punch-n*2.5);let t=ze.gas||Rs&&!ze.brake;ft.roam&&ft.surface(E);let{S:e,biome:i,roam:s}=ft,r=e[E.i],o=Math.sin(E.h),a=Math.cos(E.h),l=E.vx*o+E.vz*a,c=E.vx*a-E.vz*o,h=Math.hypot(E.vx,E.vz),u=Math.atan2(E.vx,E.vz),f=E.boost>0,p=E.draft>.3,m=ts[Fi],v=Fe.top+m.top+(f?Fe.boostExtra:0)+(p?6:0),d=kt((ze.left?1:0)-(ze.right?1:0)+(ze.axis||0),-1,1),x=Math.abs(d)>.2?Math.sign(d):0;if(E.steer+=(d-E.steer)*Math.min(1,n*10),E.air)E.yaw=E.steer*.7,E.lead=0,E.h+=E.yaw*n;else{if(!E.drifting&&(ze.drift||ze.brake&&Ks||E.tap>0)&&x!==0&&l>Fe.driftFrom&&(E.drifting=!0,E.latch=x,E.kick=.16,E.loose=0,E.charge=0),E.drifting&&(ze.drift&&x!==0&&(E.latch=x),E.loose=x===E.latch||ze.drift?0:E.loose+n,l<14?au(!1):E.loose>(x===-E.latch?.12:.25)&&au(!0)),E.drifting&&Math.abs(E.steer)>.3){let _t=n*(.6+.4*Math.abs(E.steer)),Nt=E.charge;E.charge+=_t,E.nitro=Math.min(1,E.nitro+_t*Fe.fill),Nt<Fe.longDrift&&E.charge>=Fe.longDrift&&Mn(990,.09,.05)}let W=E.drifting;t&&(l<-.5?l+=Fe.brake*n:l+=(Fe.accel*m.accel*(1-kt(l/v,0,1)**2.2)+1)*n),f&&l<v&&(l=Math.min(v,l+30*n)),p&&t&&(l+=7*n),ze.brake&&(l-=(l>1?W?9:Fe.brake:l>-12?14:0)*n),!t&&!ze.brake&&(l-=l*.45*n),l>v&&(l-=(l-v)*1.6*n),r.patch&&i.patchName!=="ice"&&!f&&(l-=l*.22*n),s||(l-=(e[Math.min(ft.n,E.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[E.i].t.x*o+e[E.i].t.z*a));let q=r.patch?i.grip*m.loose:Fe.grip*m.grip;W&&(q=Math.min(q,Fe.driftGrip));let j=c*(1-Math.exp(-q*n));if(c-=j,W){let _t=Math.max(0,l)*Math.tan(Fe.slip),Nt=Math.abs(c)-_t;Nt>0&&(c=Math.sign(c)*_t,j+=Math.sign(j)*Nt),l+=Math.abs(j)*.55}let ct=kt(l/12,-1,1);t&&l>=-.5&&ct<.4&&(ct=.4);let pt=E.steer*(W?Fe.driftTurn:Fe.turn)*ct/(1+Math.max(0,l-24)*.013);if(E.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,W&&(s||(pt+=(e[Math.min(ft.n,E.i+6)].curve*Math.max(0,l)-pt)*Fe.assist),pt-=Math.sign(E.lead)*Math.max(0,Math.abs(E.lead)-.3)*Fe.steady),uu&&!s&&!W){let _t=e[Math.min(ft.n,E.i+5)].t,Nt=Qe(Math.atan2(_t.x,_t.z),E.h);Math.sign(Nt)===Math.sign(pt)&&Math.abs(Nt)<1.5&&(pt*=kt(1-(Math.abs(Nt)-.22)/.3,0,1))}let zt=Je(Fe.turnInSlow,Fe.turnInFast,kt(Math.abs(l)/Fe.top,0,1));E.yaw+=(pt-E.yaw)*(1-Math.exp(-zt*n));let rt=E.yaw;W&&E.kick>0&&(rt+=E.latch*Fe.kick,E.kick-=n);let xt=Qe(Math.atan2(r.t.x,r.t.z),E.h);!s&&W&&Math.abs(xt)>1.05&&Math.sign(rt)===Math.sign(xt)&&(rt=E.yaw=0),E.h+=rt*n}E.vx=o*l+a*c,E.vz=a*l-o*c,E.x+=E.vx*n,E.z+=E.vz*n;let M=Math.hypot(E.vx,E.vz),T=E.air||ke>0?0:kt((M-h)/n,-45,45),S=E.air||h<3?0:kt(M*Qe(u,Math.atan2(E.vx,E.vz))/n,-45,45);if(E.longG+=(T-E.longG)*Math.min(1,n*14),E.latG+=(S-E.latG)*Math.min(1,n*14),s)return _b(n,t);let A=E.i,y=1/0;for(let W=Math.max(0,E.i-8);W<=Math.min(ft.n,E.i+12);W++){let q=(e[W].pos.x-E.x)**2+(e[W].pos.z-E.z)**2;q<y&&(y=q,A=W)}E.i=A;let g=e[A],b=Math.atan2(g.t.x,g.t.z),P=(E.x-g.pos.x)*g.r.x+(E.z-g.pos.z)*g.r.z,R=(E.x-g.pos.x)*g.t.x+(E.z-g.pos.z)*g.t.z,N=le-.55;if(E.rub=Math.max(0,E.rub-n*.8),Math.abs(P)>N){let W=Math.sign(P),q=P-W*N;E.x-=g.r.x*q,E.z-=g.r.z*q;let j=E.vx*g.r.x+E.vz*g.r.z;if(j*W>0){let ct=Math.hypot(E.vx,E.vz),pt=Math.abs(j),zt=E.vx*g.t.x+E.vz*g.t.z,rt=Math.sign(zt)||(Math.cos(Qe(E.h,b))<0?-1:1);zt=rt*Math.max(Math.abs(zt),ct*(1-kt((pt-4)/80,0,Fe.railHit))),E.rub=Math.min(1,E.rub+n*2.6),zt-=rt*Math.max(0,Math.abs(zt)-Fe.railSpeed)*E.rub**1.5*Fe.railDrag*n,E.vx=g.t.x*zt,E.vz=g.t.z*zt;let xt=b+(rt<0&&ct>12?Math.PI:0),_t=Qe(E.h,xt),Nt=W*(Math.sin(E.h)*g.r.x+Math.cos(E.h)*g.r.z)>.05;pt>7&&Nt?E.h+=_t*.7:(Nt||ct<8)&&(t||ct>8)&&(E.h+=Math.sign(_t)*Math.min(Math.abs(_t),2.8*n)),pt>9&&E.scrape<=0&&(Mn(110,.12),ns=Math.min(.5,pt/40)),pt>22&&E.drifting&&au(!1)}Math.hypot(E.vx,E.vz)>8&&(E.scrape=.12,on.settings.particles&&Math.random()<n*90&&pn.spark(E.x+g.r.x*W*.9,E.y+.5,E.z+g.r.z*W*.9,E.vx*.5,E.vz*.5)),P=W*N}if(A===0&&R<0){E.x-=g.t.x*R,E.z-=g.t.z*R,E.vx=E.vz=0;let W=Qe(E.h,b);t&&(E.h+=Math.sign(W)*Math.min(Math.abs(W),2.8*n))}let L=e[kt(A+(R>=0?1:-1),0,ft.n)],D=kt(Math.abs(R)/Rn,0,1),G=(Math.abs(L.lift-g.lift)>1?g.y:g.y+(L.y-g.y)*D)+On({bank:g.bank+(L.bank-g.bank)*D},P);B0(n,G,b),z0(n);for(let W of ft.pads)!E.air&&Math.hypot(W.x-E.x,W.z-E.z)<3&&E.boost<.9&&ws(1.1,"BOOST PAD");for(let W of ft.hazards){let q=Math.hypot(W.x-E.x,W.z-E.z),j=E.y-W.y<1.6;if(!W.hit&&j&&q<2.3)W.hit=!0,W.fly={x:E.vx*.7,y:9,z:E.vz*.7},E.vx*=.55,E.vz*=.55,E.hurt=1,E.boost=0,au(!1),ns=.6,xu.crashes++,ci("CRASH!"),Mn(70,.35,.14),db(60);else if(!W.hit&&!W.passed&&E.i>W.i&&(W.passed=!0,j&&q<4.2&&Math.hypot(E.vx,E.vz)>30&&(ws(.45,"NEAR MISS"),on.settings.particles)))for(let ct=0;ct<9;ct++)pn.spark((E.x+W.x)/2,E.y+.5+Math.random(),(E.z+W.z)/2,E.vx*.7,E.vz*.7)}qh(Ne,ft,n,E.i);for(let W of Nd())W.i>E.i+2?W.ahead=!0:W.ahead&&E.i>W.i+2&&(W.ahead=!1,ci(`Passed ${W.name}!`,.9),Mn(600,.12));let H=!1;for(let W of Nd()){let q=(W.x-E.x)*o+(W.z-E.z)*a,j=Math.abs((W.x-E.x)*a-(W.z-E.z)*o);q>3&&q<18&&j<2.2&&l>30&&(H=!0)}let V=E.draft;E.draft=H?E.draft+n:Math.max(0,E.draft-n*2),V<=.3&&E.draft>.3&&ci("SLIPSTREAM",.8),E.draft>1.6&&(ws(.9,"SLINGSHOT"),E.draft=0);for(let W of Nd()){let q=E.x-W.x,j=E.z-W.z,ct=Math.hypot(q,j);if(ct<2.5&&ct>.01&&Math.abs(E.y-W.car.position.y)<2){let pt=(2.5-ct)*.5;E.x+=q/ct*pt,E.z+=j/ct*pt,ns=Math.max(ns,.12)}}if(Ar<ft.cps.length&&A>=ft.cps[Ar]){fu=ft.cps[Ar];let W=li?.splits?.[Ar];gl.push(De),Ar++,ci(`Checkpoint ${Ar} \xB7 ${Oo(O0())}`);let q=De-(W||Ne[0].times[fu]),j=q<0;if(tt("#split").textContent=`${j?"\u2212":"+"}${Math.abs(q).toFixed(2)}`,!W){let ct=document.createElement("span");ct.textContent=" to gold",tt("#split").append(ct)}tt("#split").className=j?"gain":"loss",Wd=3,Mn(j?780:560)}E.wrong=Math.abs(Qe(E.h,b))>2&&Math.hypot(E.vx,E.vz)>3?E.wrong+n:0,E.wrong>1&&ci("WRONG WAY  (R to reset)",.3);let $=Math.floor(De*20);for(;zo.length<=$;)zo.push([+E.x.toFixed(2),+E.y.toFixed(2),+E.z.toFixed(2),+$d().toFixed(3)]);A>=ft.finish&&vb()}var Yd="",mu="";function vb(){Wt="done";let n=!li||De<li.time,t=1+(Me?vl().filter(u=>u.time&&u.timeOn===ft.id&&u.time<De).length:Ne.filter(u=>u.i>=ft.finish).length);n&&Bt.set(_u(ft.id),{time:De,splits:gl,path:zo});let e=Ne.find(u=>De<=u.finishTime)?.medal;Wg(e,ft.id);let i=[...Ne].reverse().find(u=>u.finishTime<De);ko=1.6,tt("#resTitle").textContent=e&&!be?`${e} medal, ${Oo(t)} place`:`${Oo(t)} place`,tt("#resTime").textContent=vi(De);let s=li&&Math.abs(De-li.time)<.005;tt("#resNote").textContent=s?`Exactly your best (${vi(li.time)})`:n?li?`New best, ${(li.time-De).toFixed(2)} s faster`:"First finish on this track":`+${(De-li.time).toFixed(2)} s off your best (${vi(li.time)})`,tt("#resGoal").textContent=i?`Only ${(De-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",tt("#resMedals").replaceChildren(...Ne.map(u=>V0(u,De<=u.finishTime,`${u.medal}
${vi(u.finishTime)}`)));let r=p0(gl,De,Ne,[...ft.cps,ft.finish]);tt("#resPace").textContent=r.map(u=>ll[u]).join(" "),tt("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),tt("#resWhere").textContent=`${Xe[ft.biomeName].emoji} ${ft.name}`,be&&Kg(be,[{name:Er,at:De},...Ne.map(u=>({name:u.name,at:De+(u.finishTime-u.clock)/u.form}))].sort((u,f)=>u.at-f.at).map(u=>u.name)),yb();let o=f0(gl,De,li);tt("#resSplits").replaceChildren(...o.map((u,f)=>{let p=document.createElement("li"),m=Math.abs(u)<.005;return p.className=m?"":u<0?"gain":"loss",p.textContent=`Part ${f+1}
${m?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,p})),tt("#resSplits").hidden=!o.length;let a=ft.id===_i()?u0():0;tt("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=hi?.id===ft.id?De-hi.time:null;tt("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Id(ft.id,De);Yd=m0({game:Li.gameName,id:ft.id,name:ft.name,emoji:Xe[ft.biomeName].emoji,time:De,medal:e,place:Oo(t),pace:r,...xu,days:a,link:c});let h=(u,f)=>Object.keys(u).indexOf(f);mu=ft.id&&Id(ft.id,De,`${h(ts,Fi)}${h(yi,As)}${rd(zo,De,ft)}`),tt("#shareGhost").textContent="Send my ghost",tt("#shareGhost").hidden=!mu,tt("#share").textContent="Share result",Me&&Me.done(ft.id,+De.toFixed(2)),X0(),Hn("results"),[523,659,784].forEach((u,f)=>setTimeout(()=>Mn(u,.2),f*130))}function yb(){tt("#resCup").hidden=!be,tt("#again").textContent=be?Ao(be)?"To the podium":"Next race":"Race again",be&&(tt("#resCupName").textContent=`${Di[be.k].name}, ${Ao(be)?"final points":`after race ${be.race} of ${Di[be.k].tracks.length}`}`,tt("#resCupList").replaceChildren(...dd(be).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Er&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function H0(n){let t=$h();if(Me){tt("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}be=t?.k===n?t:fd(n,tt("#cupLevel").value),kn(Yh(be))}function Mb(){let n=dd(be),t=1+n.findIndex(o=>o.name===Er),{name:e,prize:i}=Di[be.k],s=el()[e]===1;jg(be,t),Bt.set("cupLevel",be.level),Wt="podium";let r=vu.show(ft,n.map(o=>o.name===Er?{me:!0}:{car:Ne.find(a=>a.name===o.name).car}));Object.assign(E,{x:r.x,y:r.y,z:r.z,h:r.h,i:ft.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),ml=0;for(let o in In)In[o]=0;pn.clear(),ko=t<4?6:0,tt("#podTitle").textContent=`${pd[t]||"\u{1F3C1}"} ${Oo(t)} in the ${e}`,tt("#podText").textContent=t===1?s?`You won it again, on ${be.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,tt("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===Er&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),tt("#podAgain").onclick=(o=>()=>H0(o))(be.k),be=null,Z0(),Hn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>Mn(o,.3),a*170))}function G0(){tt("#cupList").replaceChildren(...Qg(H0)),tt("#cupLevel").value=tl[Bt.get("cupLevel")]?Bt.get("cupLevel"):"Normal",tt("#cupNote").textContent=$h()?"You can carry on with the cup you started. Starting another one replaces it.":""}function V0(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var $d=()=>E.h+(E.drifting?E.steer*.2:0);function Zd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=on.settings.detail?1:0}function Sb(n,t){let e=new Set;for(let r of vl()){let o=No.get(r.id);o&&o.userData.paint!==r.paint&&(o.userData.skin.color.set(yi[r.paint]),o.userData.paint=r.paint),o&&o.userData.kind!==r.car&&(vn.remove(o),o=null),o||(o=Zs(yi[r.paint],!1,r.car),o.userData.kind=r.car,o.userData.paint=r.paint,vn.add(o),No.set(r.id,o),_l&&Zd(o,_l),o.position.set(r.p[0],r.p[1],r.p[2]));let[a,l,c,h,u,f]=r.p,p=Math.min(.4,(t-r.seen)/1e3),m=a+u*p,v=c+f*p,d=Math.hypot(m-o.position.x,v-o.position.z)>20?1:1-Math.exp(-12*n);o.position.set(Je(o.position.x,m,d),Je(o.position.y,l,d),Je(o.position.z,v,d)),o.rotation.y+=Qe(o.rotation.y,h)*d;for(let x of o.userData.wheels)x.spin.rotation.x+=Math.hypot(u,f)*n/.52;e.add(r.id)}let i=Wt==="race"||Wt==="paused"||Wt==="done",s=zn?.car.visible?[{id:"ghost",name:"Their ghost",colour:kd[zn.colour],x:zn.car.position.x,y:zn.car.position.y,z:zn.car.position.z,h:zn.car.rotation.y}]:[];pb.update(i?vl().map(r=>{let o=No.get(r.id);return{id:r.id,name:`${r.paint} ${r.car}`,colour:kd[r.paint],x:o.position.x,y:o.position.y,z:o.position.z,h:o.rotation.y}}).concat(s):[],E,n);for(let[r,o]of No)o.visible=e.has(r)&&Wt!=="menu",(Me&&!Me.peers.has(r)||!Me)&&(vn.remove(o),No.delete(r))}function W0(){let n=document.createElement("li");n.textContent=`You: ${As} ${Fi}`,tt("#mpList").replaceChildren(n,...Me?[...Me.peers.values()].map(t=>{let e=document.createElement("li");return e.textContent=`Friend: ${t.paint} ${t.car}`,e}):[])}function X0(){let n=Me&&!ft.roam?[...Me.peers.values()].filter(t=>t.time&&t.timeOn===ft.id):[];tt("#resFriends").hidden=!n.length,tt("#resFriends").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=`${t.paint} ${t.car}: ${vi(t.time)}`,e}))}var bb=()=>({k:Wt==="menu"||!E?"":ft.id,p:E?[E.x,E.y,E.z,$d(),E.vx,E.vz,E.i].map(n=>+n.toFixed(2)):[0,0,0,0,0,0,0]});function es(n){let t=!!(Li.multiplayer.url&&Li.multiplayer.key),e=Bt.get("mpAge");tt("#mpWho").hidden=!t,tt("#mpAge").hidden=!t||e!==null,tt("#mpOut").hidden=!t||!!Me||e!==!0,tt("#mpIn").hidden=!Me,tt("#mpRoom").textContent=Me?Me.code:"",n!==void 0?tt("#mpNote").textContent=n:t?e===!1&&(tt("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):tt("#mpNote").textContent="Playing with friends isn't switched on yet.",W0()}var S0=null,Xd=0,Eb=()=>S0||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{S0=null,e.remove(),t()},document.head.append(e)});async function q0(n){if(Bt.get("mpAge")!==!0)return;Y0(),es("Joining\u2026");let t=++Xd,e;try{e=await Eb()}catch{return es("Can't load the friends part of the game. Check your connection and try again.")}t!==Xd||Me||(Me=e.joinRoom(Li.multiplayer,n,{paint:As,car:Fi},{paint:Object.keys(yi),car:Object.keys(ts)},bb,{players(){W0()},go(i){Wt==="race"&&ft.id===i&&!ft.roam||kn(i)},done(){Wt==="done"&&X0()},status(i){i==="full"?(Me=null,es(`That room is full (${4} players).`)):es(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection and try again.")}}),es("Joining\u2026"))}function Y0(){Xd++;let n=Me;Me=null,n?.leave(),es("")}function b0(n,t){let e=Math.max(0,De-gu)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Wt==="race"||Wt==="paused")&&ke<=0&&!!r,n.visible&&(n.position.set(Je(s[0],r[0],o),Je(s[1],r[1],o),Je(s[2],r[2],o)),n.rotation.y=s[3]+Qe(s[3],r[3])*o)}function E0(n,t){let e=Math.hypot(E.vx,E.vz),i=E.boost>0&&Wt==="race",s=Math.sin(E.h),r=Math.cos(E.h),o=Cn.userData;Cn.position.set(E.x,E.y,E.z),Cn.rotation.y=$d();let a=Bn?.5:1;o.body.rotation.z=kt(In.roll,-.12,.12)*a,o.body.rotation.x=kt(In.pitch+(E.air?-.06:0),-.11,.11)*a,o.body.position.y=kt(In.y,-.22,.1)*a;for(let L of ft.hazards)L.fly&&L.hit&&Wt!=="paused"&&(L.mesh.position.x+=L.fly.x*n,L.mesh.position.y+=L.fly.y*n,L.mesh.position.z+=L.fly.z*n,L.fly.y-=24*n,L.mesh.rotation.x+=9*n,L.mesh.position.y<-60&&(L.fly=null));let l=ze.brake&&Wt==="race";o.brake.emissiveIntensity=l?3.4:2,o.halo.material.opacity=.75,o.halo.visible=l,ml=Je(ml,E.air?0:Math.atan(ft.S[E.i].bank),Math.min(1,n*10)),Cn.rotation.z=ml;for(let L of o.flames)L.visible=i,i&&L.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Bn?1:.75+Math.random()*.6);let{particles:c,shake:h}=on.settings;for(let L of o.wheels)L.spin.rotation.x+=e*n/.52,L.front&&(L.hub.rotation.y=kt(E.steer*.42-(E.drifting?E.lead*.9:0),-.5,.5));if(Wt==="race"&&!E.air&&ke<=0){let L=!E.drifting&&Math.abs(E.steer)>.8&&e>32;if(mb.forEach((D,G)=>{let H=E.x-s*1.32+r*D,V=E.z-r*1.32-s*D,$=E.y+Math.sin(ml)*D;E.drifting&&pn.mark(G,H,$,V),c&&(E.drifting?(Math.random()<n*40&&pn.puff(H,$+.35,V,E.charge>2.4?16743092:E.charge>1.7?16755797:E.charge>=Fe.longDrift?8837375:16053752,-E.vx*.1,1.4,-E.vz*.1,.7,2.5,.7,.42),E.charge>=Fe.longDrift&&Math.random()<n*14&&pn.spark(H,$+.1,V,E.vx*.55,E.vz*.55)):ft.S[E.i].patch&&e>10?Math.random()<n*25&&pn.puff(H,$+.3,V,ft.biome.dust,-E.vx*.08,1,-E.vz*.08):L&&Math.random()<n*40&&pn.puff(H,$+.25,V,14672874,E.vx*.6,.7,E.vz*.6,.35,2.6,.28,.34))}),c&&!i&&(ze.gas||Rs)&&!ze.brake)for(let D of[-.55,.55])Math.random()<n*10&&pn.puff(E.x-s*2.45+r*D,E.y+.47,E.z-r*2.45-s*D,11449792,E.vx*.86,.4,E.vz*.86,.24,1.2,.2,.3)}if((!E.drifting||E.air||Wt!=="race")&&pn.lift(),pn.streak(n,e,Bn||Wt!=="race"?0:Math.max(kt((e-38)/30,0,1)*.55,E.draft>.1?.8:0)),ko>0&&!Bn&&c){ko-=n;for(let L=0;L<3;L++)pn.puff(E.x+s*12+(Math.random()-.5)*14,E.y+6+Math.random()*3,E.z+r*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}pn.update(n),pn.drift(n,Te.position,c&&!Bn),b0(P0,li?.path),zn&&b0(zn.car,zn.path);let u=Te.aspect<1?1.3:1,f=Rr==="Far"?1.6:1,p=(8.4+(i&&!Bn?1.2:0))*u*f,m=E.drifting?E.h+Qe(E.h,Math.atan2(E.vx,E.vz))*.5:E.h;if(Bn||Wt!=="race")Es=m,pl=0;else for(let L=n;L>0;L-=.01){let D=Math.min(.01,L);pl+=(Qe(Es,m)*200-pl*24)*D,Es+=pl*D}let v=new B(E.x-Math.sin(Es)*p,E.y+3.35*u*f,E.z-Math.cos(Es)*p);du.lerp(v,1-Math.exp(-11*n)),Te.position.copy(du);let d=E.vx*r-E.vz*s,x=!Bn&&Wt==="race";for(let L=n;L>0;L-=.01){let D=Math.min(.01,L);cu+=(((x?kt(-d*.09,-1.7,1.7):0)-dl)*55-cu*11)*D,dl+=cu*D,fl+=((E.y+(x?In.y*2.2:0)-Do)*110-fl*15)*D,Do+=fl*D}x||(Do=E.y,fl=0),Te.position.x+=Math.cos(Es)*dl,Te.position.z-=Math.sin(Es)*dl,Te.position.y=Do+3.35*u*f,ns=Math.max(0,ns-n*1.6);let M=h?ns+(i?.06:0)+kt((e-42)/12,0,1)*.055:0;if(Te.position.x+=(Math.random()-.5)*M,Te.position.y+=(Math.random()-.5)*M,Te.lookAt(E.x+s*6,Je(E.y,Do,.5)+1.5,E.z+r*6),Rr==="Bonnet"&&Wt!=="menu"){let L=Math.sin(m),D=Math.cos(m);Te.position.set(E.x+L*.8,E.y+1.62,E.z+D*.8),Te.position.x+=(Math.random()-.5)*M*.4,Te.position.y+=(Math.random()-.5)*M*.4,Te.lookAt(E.x+L*14,E.y+1.1,E.z+D*14)}if(Wt==="podium")vu.film(Te,n);else if(Kd){Uo+=Bn?0:n*.35;let L=Te.aspect<1?9.5:7.4;Te.position.set(E.x+Math.sin(E.h+Uo)*L,E.y+2.3,E.z+Math.cos(E.h+Uo)*L),Te.lookAt(E.x,E.y+.75,E.z)}else if(Wt==="menu"){Uo+=Bn?0:n*.13;let L=E.h+Math.sin(Uo)*.55-.35,D=Te.aspect<1?17:13;Te.position.set(E.x+s*3+Math.sin(L)*D,E.y+2.6,E.z+r*3+Math.cos(L)*D),Te.lookAt(E.x+s*3,E.y+1.1,E.z+r*3)}K0(Wt==="podium"||Wt==="menu"),Dd=Je(Dd,Bn||Wt!=="race"?0:kt(In.roll,-.1,.1)*.45,Math.min(1,n*6)),Te.rotateZ(-Dd);let T=Bn?64:62+kt(e/Fe.top,0,1.2)**1.5*17+(i?7+E.punch*9:0);Te.fov=Je(Te.fov,T,Math.min(1,n*(i&&E.punch>.5?10:5))),Te.updateProjectionMatrix(),Sb(n,performance.now()),ft.sky.position.set(Te.position.x,0,Te.position.z),ft.roam&&ft.frame(E,Wt==="paused"?0:n);for(let L of ft.slices)L.visible=L.userData.z-E.z>-350&&L.userData.z-E.z<750;Ui.position.set(E.x-38,E.y+44,E.z-28),Ui.target.position.set(E.x,E.y,E.z),tt("#time").textContent=vi(De),Wd>0&&(Wd-=n)<=0&&(tt("#split").textContent="");let S=tt("#lights"),A=Wt==="race"&&!ft.roam&&De<.8?ke>0?String(3-Math.ceil(ke)+1):"go":"";S.dataset.n!==A&&(S.dataset.n=A),S.classList.toggle("now",ke>0&&ke<.7);let y=Math.round(e*3.6);tt("#speed").textContent=y,tt("#gear").textContent=fb.draw(y,i,n),tt("#place").textContent=ft.roam?ft.count():Oo(O0()),(y0-=n)<=0&&(y0=.2,tt("#gap").textContent=Wt==="race"&&ke<=0&&!ft.roam?xb():""),tt("#progress").style.width=kt((E.i-ft.start)/(ft.finish-ft.start),0,1)*100+"%";let g=E.nitro>=Gd-.001&&Wt==="race"&&ke<=0;tt("#charge").style.width=E.nitro*100+"%",tt("#meter").classList.toggle("ready",g),tt("#tNitro").classList.toggle("ready",g);let b=g?Mi?"NITRO READY":D0?"NITRO \xB7 PRESS RB":"NITRO \xB7 PRESS SHIFT":"NITRO";tt("#meterName").textContent!==b&&(tt("#meterName").textContent=b),tt("#rush").classList.toggle("on",i&&!Bn);let P=0,R=kt(Math.round(e*1.8/Rn),25,70);for(let L=E.i+8;L<Math.min(ft.n,E.i+R);L++)if(Math.abs(ft.S[L].curve)>.016){P=Math.sign(ft.S[L].curve);break}(Wt!=="race"||ke>0)&&(P=0),P!==M0&&(M0=P,tt("#turn").textContent=P?P>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",P&&Mn(P>0?700:760,.07,.045)),Wt==="race"?Cr.update({counting:ke>0,bend:P,speed:e,drifting:E.drifting,ready:E.charge>=Fe.longDrift,nitro:g}):Cr.hide(),I0.draw(E,Me?vl().map(L=>({x:L.p[0],z:L.p[2],paint:parseInt(kd[L.paint].slice(1),16)})):ft.roam?[]:Ne,yi[As]);let N=E.drifting&&!E.air?kt(.35+Math.abs(Qe(E.h,Math.atan2(E.vx,E.vz)))*1.2,0,1):0;Ed(Wt==="race",e,N,i,E.scrape>0),$0()}var ul=0;function $0(){let n=ft.roam?.3:kt((E.i-ft.start)/(ft.finish-ft.start),0,1),t=Wt==="podium"?.9:Wt==="paused"?ul:Wt!=="race"?0:ke>0?.2:E.boost>0||E.charge>1?1:n>.8?.9:.4+n*.4;ul+=(t-ul)*(t>ul?.05:.01),a0(ft.roam?ft.placeAt(E):ft.biomeName,ft.id,ul,Wt==="paused")}function Hn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&tt(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Kd&&wb(n==="garage"),n==="title"&&ft&&Tb()}function Tb(){let n=Bt.get(_u(ft.id)),t=hi?.id===ft.id,e=n&&Ne.find(r=>n.time<=r.finishTime)?.medal,i=Xe[ft.biomeName];tt("#trackName").textContent=`${i.emoji} ${ft.id===_i()?"Today: ":""}${ft.name}, ${i.label}`,tt("#bestLine").textContent=n?`Your best on this track: ${vi(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",tt("#titleMedals").replaceChildren(...Ne.map(r=>V0(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${vi(r.finishTime)}`)));let s=Cd();tt("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",tt("#challenge").hidden=!t,t&&(tt("#challenge").textContent=`You've been challenged: beat ${vi(hi.time)} on this track.${hi.ghost?" Their ghost will race you.":""}`),tt("#daily").textContent=t?"Race the challenge":"Race today's track",tt("#toToday").hidden=!t||ft.id===_i()}function Mu(){Wt="menu",be=null,vu.hide(),N0(hi?.id||_i()),pu(ft.start-3),De=0,pn.clear(),qh(Ne,ft,0),F0(),ko=0,Hn("title")}var Su=()=>{if(Wt==="race"){Wt="paused";for(let n in ze)ze[n]=!1;Hn("pause")}},Jd=()=>{Wt==="paused"&&(Wt="race",Hn(null))};document.title=`${Li.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Li.gameName);var Z0=()=>tt("#paints").replaceChildren(...Object.entries(yi).map(([n,t])=>{let e=document.createElement("button"),i=L0(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===As),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Cn.userData.skin.color.set(t),tt("#paintNote").textContent=i?"":`Win the ${Hd(n).name} to unlock ${n} paint.`,!!i){As=n,Bt.set("paint",n),Me?.change({paint:n});for(let s of tt("#paints").children)s.ariaPressed=String(s===e)}},e}));Z0();function J0(){tt("#cars").replaceChildren(...Object.entries(ts).map(([n,t])=>{let e=document.createElement("button"),i=hd(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Fi),e.onclick=()=>{if(!i){jd(n),T0(n),tt("#carNote").textContent=qg(n);return}Ab(n),J0(),tt("#cars [aria-pressed=true]").focus()},e})),T0(Fi)}function T0(n){let t=ts[n];tt("#carNote").textContent=t.about,tt("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Kd=!1,Uo=0;function wb(n){Kd=n,Uo=.6;for(let t of Ne)t.car.visible=!n&&!ft?.roam&&!Me;n?(J0(),tt("#paintNote").textContent=""):(jd(Fi),Cn.userData.skin.color.set(yi[As]))}function K0(n){if(!n){Te.view?.enabled&&Te.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=tt(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return K0(!1);t>e?Te.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Te.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function Ab(n){jd(n),n!==Fi&&(Fi=n,Bt.set("car",n),Me?.change({car:n}))}var w0=Fi;function jd(n){if(n===w0)return;w0=n;let t=Cn;Cn=Zs(yi[As],!1,n),Cn.position.copy(t.position),Cn.rotation.copy(t.rotation),vn.remove(t),vn.add(Cn),_l&&Zd(Cn,_l),t.userData.skin.dispose(),t.userData.brake.dispose()}var hu=["Chase","Far","Bonnet"],Rr=hu.includes(Bt.get("view"))?Bt.get("view"):"Chase",j0=()=>{tt("#view").textContent=`Camera: ${Rr}`};function Q0(){Rr=hu[(hu.indexOf(Rr)+1)%hu.length],Bt.set("view",Rr),j0(),Wt==="race"&&ci(`${Rr} camera`,.8)}tt("#view").onclick=Q0;j0();tt("#daily").onclick=()=>kn(hi?.id||_i());tt("#roam").onclick=()=>kn("roam");tt("#isles").onclick=()=>kn("roam-isles");tt("#tourOpen").onclick=()=>{Rb(),Hn("tour")};tt("#podDone").onclick=()=>{Mu(),G0(),Hn("cups")};tt("#garageOpen").onclick=()=>Hn("garage");tt("#cupsOpen").onclick=()=>{G0(),Hn("cups")};tt("#cupLevel").append(...Object.keys(tl).map(n=>new Option(n,n)));tt("#cupLevel").onchange=n=>Bt.set("cupLevel",n.target.value);function Rb(){let n=Xh();tt("#tourCount").textContent=`Medals on ${Object.keys(n).length} of ${Ys.length} tracks, ${Object.values(n).filter(t=>t===3).length} of them gold.`,tt("#tourList").replaceChildren(...Ys.map(([t,e],i)=>{let s=`tour-${i+1}`,r=document.createElement("button"),o=Bt.get(_u(s)),a=Xg(n[s]),l=document.createElement("canvas"),c=document.createElement("span"),h=document.createElement("small");return l.width=l.height=96,l.ariaHidden="true",Cb(l,s),c.textContent=`${Xe[e].emoji} ${t}`,h.textContent=o?`${a?ll[a]+" ":""}${vi(o.time)}`:"Not raced yet",r.type="button",r.className="trackpick",r.append(l,c," ",h),r.ariaLabel=`${c.textContent} ${h.textContent}, ${Xe[e].label}${a?`, ${a.toLowerCase()} medal`:""}`,r.onclick=()=>{Me?.go(s),kn(s)},r}))}function Cb(n,t){let e=Ig(t),i=n.getContext("2d"),s=e.map(v=>v.x),r=e.map(v=>v.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],f=(o-a*2)/Math.max(c-l,u-h),p=v=>o/2-(v.x-(l+c)/2)*f,m=v=>o/2-(v.z-(h+u)/2)*f;i.lineJoin=i.lineCap="round";for(let[v,d]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=v,i.strokeStyle=d,i.beginPath(),i.moveTo(p(e[0]),m(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(p(e[x]),m(e[x]),(p(e[x])+p(e[x+1]))/2,(m(e[x])+m(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(p(e.at(-1))-5,m(e.at(-1))-5,10,10)}tt("#mpOpen").onclick=()=>{Hn("mp"),es(""),es()};tt("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));tt("#ageGo").onclick=()=>{let n=+tt("#ageMonth").value,t=+tt("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){tt("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);Bt.set("mpAge",i>=13),tt("#ageYear").value="",tt("#ageMonth").value="",tt("#mpNote").textContent="",es(),tt("#mp h2").focus()};tt("#mpCreate").onclick=()=>q0(Ug());var tx=()=>{let n=id(tt("#mpCode").value);n?q0(n):tt("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};tt("#mpJoin").onclick=tx;tt("#mpCode").onkeydown=n=>{n.key==="Enter"&&tx()};tt("#mpLeave").onclick=Y0;tt("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Me.code}`:Me.code;try{await navigator.clipboard.writeText(t),tt("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{tt("#mpNote").textContent=t}};tt("#mpTrack").append(new Option("Today's track",""),...Ys.map(([n,t],e)=>new Option(`${Xe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>tt("#mpTrack").value||_i()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])tt(n).onclick=()=>{let e=t();Me?.go(e),kn(e)};addEventListener("pagehide",()=>Me?.leave());tt("#toToday").onclick=()=>{hi=null,Mu()};tt("#random").onclick=()=>kn("practice-"+Math.random().toString(36).slice(2,7));var Qd=()=>be?Ao(be)?Mb():kn(Yh(be)):kn(ft.id);tt("#again").onclick=Qd;tt("#restart").onclick=()=>kn(ft.id);tt("#resume").onclick=Jd;async function ex(n,t){if(Mi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{tt("#resNote").textContent=t}}tt("#share").onclick=n=>ex(n.currentTarget,Yd);tt("#shareGhost").onclick=n=>ex(n.currentTarget,mu);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Mu():Hn(n.dataset.go));tt("#mute").textContent=Jn.muted?"Sound off":"Sound on";tt("#mute").onclick=n=>{Jh({muted:!Jn.muted}),n.currentTarget.textContent=Jn.muted?"Sound off":"Sound on",n.currentTarget.blur()};var A0=document.querySelectorAll("input.vol");for(let n of A0)n.value=Math.round(Jn.volume*100),n.oninput=()=>{Jh({volume:n.value/100});for(let t of A0)t.value=n.value},n.onchange=()=>Mn(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Tr.volume*100),n.oninput=()=>{Rd(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,bd,{capture:!0});tt("#auto").checked=Rs;tt("#steerHelp").checked=uu;tt("#brakeDrift").checked=Ks;tt("#auto").onchange=n=>{tp(n.target.checked),Bt.set("auto",Rs)};tt("#steerHelp").onchange=n=>{uu=n.target.checked,Bt.set("help",uu)};tt("#brakeDrift").onchange=n=>{Ks=n.target.checked,Bt.set("brakeDrift",Ks),Cr.words(Mi,Rs,Ks)};function tp(n){Rs=n,tt("#auto").checked=n,document.body.classList.toggle("auto",n),Cr.words(Mi,Rs,Ks)}tp(Rs);tt("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Su()};function bu(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===on.match);for(let n of wr)tt("#gfx-"+n).checked=on.settings[n];tt("#gfxAuto").hidden=!on.chosen,tt("#gfxNote").textContent=on.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${on.settings.level[0].toUpperCase()+on.settings.level.slice(1)}. It steps down if the race runs slowly.`}var Ib=()=>{bu(),Hn("gfx")},ep=()=>Hn(Wt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=Ib;tt("#gfxBack").onclick=ep;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{on.pick(n.dataset.preset),bu()};for(let n of wr)tt("#gfx-"+n).onchange=t=>{on.toggle(n,t.target.checked),bu()};tt("#gfxAuto").onclick=()=>{on.automatic(),bu(),tt("#gfxBack").focus()};var Fo={KeyW:"gas",ArrowUp:"gas",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift"};addEventListener("keydown",n=>{if(n.code==="Escape")return tt("#gfx").classList.contains("on")?ep():void(Wt==="paused"?Jd():Su());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Wt==="done")return Qd();if(Wt==="menu"&&tt("#title").classList.contains("on"))return kn(hi?.id||_i())}if(!(Wt!=="race"&&Wt!=="done")){if(n.code==="KeyF"&&!(be&&Wt==="done"))return kn(ft.id);if(Wt==="race"){if(n.code==="KeyC")return Q0();if(n.code==="KeyR"&&ke<=0)return yu();if(n.code==="ShiftLeft"||n.code==="ShiftRight"){n.preventDefault(),n.repeat||Sl();return}Fo[n.code]&&(ze[Fo[n.code]]=!0,n.preventDefault(),Mi&&nx(!1),!n.repeat&&(Fo[n.code]==="drift"||Fo[n.code]==="brake"&&Ks)&&(E.tap=.2))}}});addEventListener("keyup",n=>{Fo[n.code]&&(ze[Fo[n.code]]=!1)});addEventListener("blur",Su);addEventListener("contextmenu",n=>{Wt==="race"&&n.preventDefault()});function nx(n){n===Mi&&document.body.classList.contains("touch")===n||(Mi=n,document.body.classList.toggle("touch",n),tp(Bt.get("auto")??n))}Mi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&nx(!0)},{capture:!0});var Pb=g0(ze,n=>{n==="pause"?tt("#gfx").classList.contains("on")?ep():Wt==="paused"?Jd():Su():n==="reset"&&Wt==="race"&&ke<=0?yu():n==="nitro"?Sl():n==="ok"&&(Wt==="done"||Wt==="menu"&&tt("#title").classList.contains("on"))&&(Wt==="done"?Qd():kn(hi?.id||_i()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),ze[n.dataset.k]=e,e&&E&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Ks)&&(E.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Ir=tt("#steer"),qd=Ir.querySelectorAll("b"),yl=null,ix=n=>{let t=Ir.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);ze.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),qd[0].classList.toggle("on",ze.axis>0),qd[1].classList.toggle("on",ze.axis<0)},Lb=n=>{if(n.pointerId===yl){yl=null,ze.axis=0;for(let t of qd)t.classList.remove("on")}};Ir.addEventListener("pointerdown",n=>{n.preventDefault(),yl=n.pointerId,Ir.setPointerCapture?.(yl),ix(n)});Ir.addEventListener("pointermove",n=>{n.pointerId===yl&&ix(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Ir.addEventListener(n,Lb);Ir.addEventListener("contextmenu",n=>n.preventDefault());tt("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Sl()});tt("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());tt("#tNitro").onclick=n=>{n.detail===0&&Sl()};tt("#tReset").onclick=()=>{Wt==="race"&&ke<=0&&yu()};var lu=0,Fd=0;function Db(n){Wt==="race"&&(lu++,Fd+=n,!(lu<120)&&(Fd/lu>1/35&&on.slow(),lu=Fd=0))}var Bo=!!Bt.get("fps"),Od=0,Bd=performance.now();tt("#fps").hidden=!Bo;tt("#gfx-fps").checked=Bo;tt("#gfx-fps").onchange=n=>{Bo=n.target.checked,Bt.set("fps",Bo),tt("#fps").hidden=!Bo};function Nb(n){Od++,!(n-Bd<500)&&(Bo&&(tt("#fps").textContent=`${Math.round(Od*1e3/(n-Bd))} fps`),Od=0,Bd=n)}var Ml=1/120,R0=performance.now(),xl=0,gu=0,bs=null,Ts=Ne.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function Ub(){bs={P:E,x:E.x,y:E.y,z:E.z,h:E.h},Ne.forEach((n,t)=>Ts[t].from.copy(Ts[t].to)),k0(Ml),Ne.forEach((n,t)=>{Ts[t].to.copy(n.car.position),Ts[t].from.distanceToSquared(Ts[t].to)>16&&Ts[t].from.copy(Ts[t].to)})}function Fb(n,t){if(Wt!=="race"||bs?.P!==E||Math.hypot(E.x-bs.x,E.z-bs.z)>4)return gu=0,E0(n,t);let e=xl/Ml,{x:i,y:s,z:r,h:o}=E;gu=Ml-xl,E.x=Je(bs.x,i,e),E.y=Je(bs.y,s,e),E.z=Je(bs.z,r,e),E.h=bs.h+Qe(bs.h,o)*e,ft.roam||Ne.forEach((a,l)=>a.car.position.lerpVectors(Ts[l].from,Ts[l].to,e)),E0(n,t),Object.assign(E,{x:i,y:s,z:r,h:o})}function sx(n){let t=Math.min(.1,(n-R0)/1e3);for(R0=n,xl+=t,D0=Pb(),Db(t),Nb(n);xl>=Ml;)Wt==="race"&&Ub(),xl-=Ml;Wt!=="paused"?Fb(t,n):(Ed(!1,0),$0()),Vd>0&&(Vd-=t)<=0&&(tt("#msg").textContent=""),on.render(),requestAnimationFrame(sx)}Mu();var C0=location.hash.startsWith("#room=")&&id(location.hash);C0&&(tt("#mpCode").value=C0,Hn("mp"),es(Li.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(sx);location.hash==="#test"&&(window.__bs={keys:ze,step:k0,start:kn,rivals:Ne,nitro:Sl,get P(){return E},get track(){return ft},get state(){return Wt},get clock(){return De},gfx:on,skip:()=>{ke=0},respawn:yu,get share(){return Yd},get ghostLink(){return mu},get guest(){return zn},get rec(){return zo},packGhost:rd,unpackGhost:od,makeBand:Ad,get cup(){return be},get late(){return gu},camera:Te,renderer:js});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
