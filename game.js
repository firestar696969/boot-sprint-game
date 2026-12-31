(()=>{var Y1=0,Xm=1,Z1=2;var Ho=1,J1=2,ol=3,ao=0,Pn=1,ze=2,_r=0,lo=1,Bn=2,qm=3,Ym=4,K1=5;var Go=100,j1=101,Q1=102,tv=103,ev=104,nv=200,iv=201,sv=202,rv=203,Zm=204,Jm=205,ov=206,av=207,lv=208,cv=209,hv=210,uv=211,fv=212,dv=213,pv=214,ju=0,Qu=1,tf=2,Wa=3,ef=4,nf=5,sf=6,rf=7,Df=0,mv=1,gv=2,Qs=0,Vc=1,Wc=2,$c=3,Xc=4,Vo=5,qc=6,Yc=7;var Km=300,br=301,co=302,Zc=303,Jc=304,Ys=1e3,Xs=1001,of=1002,Cn=1003,Nf=1004;var jm=1005;var xi=1006,xv=1007;var Wo=1008;var Zi=1009,Qm=1010,t0=1011,al=1012,Ff=1013,Cs=1014,Ui=1015,zn=1016,Of=1017,Uf=1018,$o=1020,e0=35902,n0=35899,i0=1021,s0=1022,ns=1023,Zs=1026,tr=1027,kf=1028,Bf=1029,ho=1030,zf=1031;var Hf=1033,Kc=33776,jc=33777,Qc=33778,th=33779,Gf=35840,Vf=35841,Wf=35842,$f=35843,Xf=36196,qf=37492,Yf=37496,Zf=37488,Jf=37489,eh=37490,Kf=37491,jf=37808,Qf=37809,td=37810,ed=37811,nd=37812,id=37813,sd=37814,rd=37815,od=37816,ad=37817,ld=37818,cd=37819,hd=37820,ud=37821,fd=36492,dd=36494,pd=36495,md=36283,gd=36284,nh=36285,xd=36286;var dc=2300,af=2301,Ju=2302,Dm=2303,Nm=2400,Fm=2401,Om=2402;var vv=3200;var ih=0,yv=1,Sr="",Nn="srgb",Po="srgb-linear",pc="linear",en="srgb";var Ku=7680;var Mv=519,_v=512,bv=513,Sv=514,r0=515,wv=516,Ev=517,o0=518,a0=519,l0=35044;var c0="300 es",ds=2e3,$a=2001;function MS(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var _S={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_S.Float16Array=Float16Array);function bS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tv(){let n=mc("canvas");return n.style.display="block",n}var s1={},Xa=null;function gc(...n){let t="THREE."+n.shift();Xa?Xa("log",t,...n):console.log(t,...n)}function Av(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=Av(n);let t="THREE."+n.shift();if(Xa)Xa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Av(n);let t="THREE."+n.shift();if(Xa)Xa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ps(...n){let t=n.join(" ");t in s1||(s1[t]=!0,ce(...n))}function Rv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cv={[ju]:ju,[tf]:sf,[ef]:ef,[Wa]:nf,[Qu]:Qu,[sf]:tf,[rf]:rf,[nf]:Wa},Js=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],r1=1234567,cc=Math.PI/180,Lo=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ei[n&255]+Ei[n>>8&255]+Ei[n>>16&255]+Ei[n>>24&255]+"-"+Ei[t&255]+Ei[t>>8&255]+"-"+Ei[t>>16&15|64]+Ei[t>>24&255]+"-"+Ei[e&63|128]+Ei[e>>8&255]+"-"+Ei[e>>16&255]+Ei[e>>24&255]+Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function h0(n,t){return(n%t+t)%t}function SS(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wS(n,t,e){return n!==t?(e-n)/(t-n):0}function hc(n,t,e){return(1-e)*n+e*t}function ES(n,t,e,i){return hc(n,t,1-Math.exp(-e*i))}function TS(n,t=1){return t-Math.abs(h0(n,t*2)-t)}function AS(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function RS(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function CS(n,t){return n+Math.floor(Math.random()*(t-n+1))}function IS(n,t){return n+Math.random()*(t-n)}function PS(n){return n*(.5-Math.random())}function LS(n){n!==void 0&&(r1=n);let t=r1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function DS(n){return n*cc}function NS(n){return n*Lo}function FS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function OS(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function sh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function US(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*p,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function f0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var uo={DEG2RAD:cc,RAD2DEG:Lo,generateUUID:wr,clamp:Ie,euclideanModulo:h0,mapLinear:SS,inverseLerp:wS,lerp:hc,damp:ES,pingpong:TS,smoothstep:AS,smootherstep:RS,randInt:CS,randFloat:IS,randFloatSpread:PS,seededRandom:LS,degToRad:DS,radToDeg:NS,isPowerOfTwo:FS,ceilPowerOfTwo:OS,floorPowerOfTwo:sh,setQuaternionFromProperEuler:US,normalize:f0,denormalize:u0},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],f=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==p||h!==f){let g=l*d+c*p+h*f+u*y;g<0&&(d=-d,p=-p,f=-f,y=-y,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,l=l*x+d*a,c=c*x+p*a,h=h*x+f*a,u=u*x+y*a}else{l=l*x+d*a,c=c*x+p*a,h=h*x+f*a,u=u*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-a*p,t[e+2]=c*f+h*p+a*d-l*u,t[e+3]=h*f-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(o1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(o1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return om.copy(this).projectOnVector(t),this.sub(om)}reflect(t){return this.sub(om.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},om=new J,o1=new $i,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],y=s[0],g=s[3],x=s[6],v=s[1],w=s[4],b=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*y+a*v+l*E,r[3]=o*g+a*w+l*M,r[6]=o*x+a*b+l*m,r[1]=c*y+h*v+u*E,r[4]=c*g+h*w+u*M,r[7]=c*x+h*b+u*m,r[2]=d*y+p*v+f*E,r[5]=d*g+p*w+f*M,r[8]=d*x+p*b+f*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=e*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(am.makeScale(t,e)),this}rotate(t){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(am.makeRotation(-t)),this}translate(t,e){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(am.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},am=new Se,a1=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l1=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kS(){let n={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=Va(s.r),s.g=Va(s.g),s.b=Va(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sr?pc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Po]:{primaries:t,whitePoint:i,transfer:pc,toXYZ:a1,fromXYZ:l1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:en,toXYZ:a1,fromXYZ:l1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var Oe=kS();function xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ea,lf=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ea===void 0&&(Ea=mc("canvas")),Ea.width=t.width,Ea.height=t.height;let s=Ea.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ea}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xr(e[i]/255)*255):e[i]=xr(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},BS=0,qa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lm(s[o].image)):r.push(lm(s[o]))}else r=lm(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var zS=0,cm=new J,Fi=class n extends Js{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xs,s=Xs,r=xi,o=Wo,a=ns,l=Zi,c=n.DEFAULT_ANISOTROPY,h=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=wr(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cm).x}get height(){return this.source.getSize(cm).y}get depth(){return this.source.getSize(cm).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Km)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case Xs:t.x=t.x<0?0:1;break;case of:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case Xs:t.y=t.y<0?0:1;break;case of:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null;Fi.DEFAULT_MAPPING=Km;Fi.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,E=(x+1)/2,M=(h+d)/4,m=(u+y)/4,S=(f+g)/4;return w>b&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=m/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-f)*(g-f)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cf=class extends Js{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new gn(0,0,t,e),this.scissorTest=!1,this.viewport=new gn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends cf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xc=class extends Fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hf=class extends Fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,f,y,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,f,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ta.setFromMatrixColumn(t,0).length(),r=1/Ta.setFromMatrixColumn(t,1).length(),o=1/Ta.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,f=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,y=c*u;e[0]=d+y*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,f=a*h,y=a*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,p=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(HS,t,GS)}lookAt(t,e,i){let s=this.elements;return ji.subVectors(t,e),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Zr.crossVectors(i,ji),Zr.lengthSq()===0&&(Math.abs(i.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Zr.crossVectors(i,ji)),Zr.normalize(),mu.crossVectors(ji,Zr),s[0]=Zr.x,s[4]=mu.x,s[8]=ji.x,s[1]=Zr.y,s[5]=mu.y,s[9]=ji.y,s[2]=Zr.z,s[6]=mu.z,s[10]=ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],y=i[6],g=i[10],x=i[14],v=i[3],w=i[7],b=i[11],E=i[15],M=s[0],m=s[4],S=s[8],A=s[12],T=s[1],R=s[5],D=s[9],N=s[13],X=s[2],Z=s[6],j=s[10],K=s[14],ft=s[3],F=s[7],W=s[11],tt=s[15];return r[0]=o*M+a*T+l*X+c*ft,r[4]=o*m+a*R+l*Z+c*F,r[8]=o*S+a*D+l*j+c*W,r[12]=o*A+a*N+l*K+c*tt,r[1]=h*M+u*T+d*X+p*ft,r[5]=h*m+u*R+d*Z+p*F,r[9]=h*S+u*D+d*j+p*W,r[13]=h*A+u*N+d*K+p*tt,r[2]=f*M+y*T+g*X+x*ft,r[6]=f*m+y*R+g*Z+x*F,r[10]=f*S+y*D+g*j+x*W,r[14]=f*A+y*N+g*K+x*tt,r[3]=v*M+w*T+b*X+E*ft,r[7]=v*m+w*R+b*Z+E*F,r[11]=v*S+w*D+b*j+E*W,r[15]=v*A+w*N+b*K+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],y=t[7],g=t[11],x=t[15],v=l*p-c*d,w=a*p-c*u,b=a*d-l*u,E=o*p-c*h,M=o*d-l*h,m=o*u-a*h;return e*(y*v-g*w+x*b)-i*(f*v-g*E+x*M)+s*(f*w-y*E+x*m)-r*(f*b-y*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],y=t[13],g=t[14],x=t[15],v=e*a-i*o,w=e*l-s*o,b=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,S=h*y-u*f,A=h*g-d*f,T=h*x-p*f,R=u*g-d*y,D=u*x-p*y,N=d*x-p*g,X=v*N-w*D+b*R+E*T-M*A+m*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return t[0]=(a*N-l*D+c*R)*Z,t[1]=(s*D-i*N-r*R)*Z,t[2]=(y*m-g*M+x*E)*Z,t[3]=(d*M-u*m-p*E)*Z,t[4]=(l*T-o*N-c*A)*Z,t[5]=(e*N-s*T+r*A)*Z,t[6]=(g*b-f*m-x*w)*Z,t[7]=(h*m-d*b+p*w)*Z,t[8]=(o*D-a*T+c*S)*Z,t[9]=(i*T-e*D-r*S)*Z,t[10]=(f*M-y*b+x*v)*Z,t[11]=(u*b-h*M-p*v)*Z,t[12]=(a*A-o*R-l*S)*Z,t[13]=(e*R-i*A+s*S)*Z,t[14]=(y*w-f*E-g*v)*Z,t[15]=(h*E-u*w+d*v)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,y=o*h,g=o*u,x=a*u,v=l*c,w=l*h,b=l*u,E=i.x,M=i.y,m=i.z;return s[0]=(1-(y+x))*E,s[1]=(p+b)*E,s[2]=(f-w)*E,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+x))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(f+w)*m,s[9]=(g-v)*m,s[10]=(1-(d+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ta.set(s[0],s[1],s[2]).length(),a=Ta.set(s[4],s[5],s[6]).length(),l=Ta.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ws.copy(this);let c=1/o,h=1/a,u=1/l;return ws.elements[0]*=c,ws.elements[1]*=c,ws.elements[2]*=c,ws.elements[4]*=h,ws.elements[5]*=h,ws.elements[6]*=h,ws.elements[8]*=u,ws.elements[9]*=u,ws.elements[10]*=u,e.setFromRotationMatrix(ws),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ds,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===ds)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===$a)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ds,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===ds)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===$a)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ta=new J,ws=new Qe,HS=new J(0,0,0),GS=new J(1,1,1),Zr=new J,mu=new J,ji=new J,c1=new Qe,h1=new $i,ms=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return c1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c1,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return h1.setFromEuler(this),this.setFromQuaternion(h1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var vc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},VS=0,u1=new J,Aa=new $i,fr=new Qe,gu=new J,jl=new J,WS=new J,$S=new $i,f1=new J(1,0,0),d1=new J(0,1,0),p1=new J(0,0,1),m1={type:"added"},XS={type:"removed"},Ra={type:"childadded",child:null},hm={type:"childremoved",child:null},um=!0,fm=!0,on=class n extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new J,e=new ms,i=new $i,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Se}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=um,this.matrixWorldAutoUpdate=fm,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Aa.setFromAxisAngle(t,e),this.quaternion.multiply(Aa),this}rotateOnWorldAxis(t,e){return Aa.setFromAxisAngle(t,e),this.quaternion.premultiply(Aa),this}rotateX(t){return this.rotateOnAxis(f1,t)}rotateY(t){return this.rotateOnAxis(d1,t)}rotateZ(t){return this.rotateOnAxis(p1,t)}translateOnAxis(t,e){return u1.copy(t).applyQuaternion(this.quaternion),this.position.add(u1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(f1,t)}translateY(t){return this.translateOnAxis(d1,t)}translateZ(t){return this.translateOnAxis(p1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?gu.copy(t):gu.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(jl,gu,this.up):fr.lookAt(gu,jl,this.up),this.quaternion.setFromRotationMatrix(fr),s&&(fr.extractRotation(s.matrixWorld),Aa.setFromRotationMatrix(fr),this.quaternion.premultiply(Aa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(m1),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(XS),hm.child=t,this.dispatchEvent(hm),hm.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(m1),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,t,WS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,$S,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),um}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),um=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fm=t}};on.DEFAULT_UP=new J(0,1,0);var We=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},qS={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},To={h:0,s:0,l:0};function dm(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=h0(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dm(o,r,t+1/3),this.g=dm(o,r,t),this.b=dm(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Iv[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=Va(t.r),this.g=Va(t.g),this.b=Va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Oe.workingToColorSpace(Ti.copy(this),t),Math.round(Ie(Ti.r*255,0,255))*65536+Math.round(Ie(Ti.g*255,0,255))*256+Math.round(Ie(Ti.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Ti.copy(this),e);let i=Ti.r,s=Ti.g,r=Ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Ti.copy(this),e),t.r=Ti.r,t.g=Ti.g,t.b=Ti.b,t}getStyle(t=Nn){Oe.workingToColorSpace(Ti.copy(this),t);let e=Ti.r,i=Ti.g,s=Ti.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(To),Es.s===0&&(Es.h=To.h),To.s===0&&(To.h=Es.h);let i=hc(Es.h,To.h,e),s=hc(Es.s,To.s,e),r=hc(Es.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new bt;bt.NAMES=Iv;var Do=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var No=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ts=new J,dr=new J,pm=new J,pr=new J,Ca=new J,Ia=new J,g1=new J,mm=new J,gm=new J,xm=new J,vm=new gn,ym=new gn,Mm=new gn,Za=class n{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ts.subVectors(t,e),s.cross(Ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ts.subVectors(s,e),dr.subVectors(i,e),pm.subVectors(t,e);let o=Ts.dot(Ts),a=Ts.dot(dr),l=Ts.dot(pm),c=dr.dot(dr),h=dr.dot(pm),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pr.x),l.addScaledVector(o,pr.y),l.addScaledVector(a,pr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return vm.setScalar(0),ym.setScalar(0),Mm.setScalar(0),vm.fromBufferAttribute(t,e),ym.fromBufferAttribute(t,i),Mm.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vm,r.x),o.addScaledVector(ym,r.y),o.addScaledVector(Mm,r.z),o}static isFrontFacing(t,e,i,s){return Ts.subVectors(i,e),dr.subVectors(t,e),Ts.cross(dr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ts.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ts.cross(dr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ca.subVectors(s,i),Ia.subVectors(r,i),mm.subVectors(t,i);let l=Ca.dot(mm),c=Ia.dot(mm);if(l<=0&&c<=0)return e.copy(i);gm.subVectors(t,s);let h=Ca.dot(gm),u=Ia.dot(gm);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ca,o);xm.subVectors(t,r);let p=Ca.dot(xm),f=Ia.dot(xm);if(f>=0&&p<=f)return e.copy(r);let y=p*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(Ia,a);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return g1.subVectors(r,s),a=(u-h)/(u-h+(p-f)),e.copy(s).addScaledVector(g1,a);let x=1/(g+y+d);return o=y*x,a=d*x,e.copy(i).addScaledVector(Ca,o).addScaledVector(Ia,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ks=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(As.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(As.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=As.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,As):As.fromBufferAttribute(r,o),As.applyMatrix4(t.matrixWorld),this.expandByPoint(As);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xu.copy(i.boundingBox)),xu.applyMatrix4(t.matrixWorld),this.union(xu)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,As),As.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ql),vu.subVectors(this.max,Ql),Pa.subVectors(t.a,Ql),La.subVectors(t.b,Ql),Da.subVectors(t.c,Ql),!_m(YS,Pa,La,Da,vu)))return!1;Jr.subVectors(La,Pa),Kr.subVectors(Da,La),Ao.subVectors(Pa,Da);let e=[0,-Jr.z,Jr.y,0,-Kr.z,Kr.y,0,-Ao.z,Ao.y,Jr.z,0,-Jr.x,Kr.z,0,-Kr.x,Ao.z,0,-Ao.x,-Jr.y,Jr.x,0,-Kr.y,Kr.x,0,-Ao.y,Ao.x,0];return _m(e,Pa,La,Da,vu)?(yu.crossVectors(Jr,Kr),e=[yu.x,yu.y,yu.z],_m(e,Pa,La,Da,vu)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,As).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(As).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mr=[new J,new J,new J,new J,new J,new J,new J,new J],As=new J,xu=new Ks,Pa=new J,La=new J,Da=new J,Jr=new J,Kr=new J,Ao=new J,Ql=new J,vu=new J,yu=new J,Ro=new J,YS=[1,0,0,0,1,0,0,0,1];function _m(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ro.fromArray(n,r);let a=s.x*Math.abs(Ro.x)+s.y*Math.abs(Ro.y)+s.z*Math.abs(Ro.z),l=t.dot(Ro),c=e.dot(Ro),h=i.dot(Ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qn=new J,Mu=new wt,ZS=0,pn=class extends Js{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=l0,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?vd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mu.fromBufferAttribute(this,e),Mu.applyMatrix3(t),this.setXY(e,Mu.x,Mu.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix3(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):u0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):f0(t,this.array)}};var Ja=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ka=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},JS=new Ks,tc=new J,bm=new J,js=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):JS.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tc.subVectors(t,this.center);let e=tc.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tc.copy(t.center).add(bm)),this.expandByPoint(tc.copy(t.center).sub(bm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},KS=0,fs=new Qe,Sm=new on,Na=new J,Qi=new Ks,ec=new Ks,Ws=new J,_u=new J,bu=new J,we=class n extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(MS(t)?Ka:Ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,e,i){return fs.makeTranslation(t,e,i),this.applyMatrix4(fs),this}scale(t,e,i){return fs.makeScale(t,e,i),this.applyMatrix4(fs),this}lookAt(t){return Sm.lookAt(t),Sm.updateMatrix(),this.applyMatrix4(Sm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Na).negate(),this.translate(Na.x,Na.y,Na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(_u.addVectors(this.boundingBox.min,Qi.min),bu.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(_u),this.boundingBox.expandByPoint(bu)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(Qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ec.setFromBufferAttribute(a),this.morphTargetsRelative?(_u.addVectors(Qi.min,ec.min),bu.addVectors(Qi.max,ec.max),Qi.expandByPoint(_u),Qi.expandByPoint(bu)):(Qi.expandByPoint(ec.min),Qi.expandByPoint(ec.max))}Qi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ws.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ws));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ws.fromBufferAttribute(a,c),l&&(Na.fromBufferAttribute(t,c),Ws.add(Na)),s=Math.max(s,i.distanceToSquared(Ws))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new J,l[A]=new J;let h=new J,u=new J,d=new J,p=new wt,f=new wt,y=new wt,g=new J,x=new J;function v(A,T,R){c[A]=c[T]=c[R]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,R),p.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),y.fromBufferAttribute(r,R),u.sub(h),d.sub(h),f.sub(p),y.sub(p);let D=1/(f.x*y.y-y.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(D),x.copy(d).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(D),a[A].add(g),a[T].add(g),a[R].add(g),l[A].add(x),l[T].add(x),l[R].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,T=w.length;A<T;++A){let R=w[A],D=R.start,N=R.count;for(let X=D,Z=Math.min(t.count,D+N);X<Z;X+=3)v(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let b=new J,E=new J,M=new J,m=new J;function S(A){M.fromBufferAttribute(s,A),m.copy(M);let T=a[A];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),E.crossVectors(m,T);let D=E.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,D)}for(let A=0,T=i.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,u=new J;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ws.fromBufferAttribute(t,e),Ws.normalize(),t.setXYZ(e,Ws.x,Ws.y,Ws.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)d[f++]=c[p++]}return new pn(d,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=l0,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=x1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=x1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function x1(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=wr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ni=new J,ja=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?vd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.applyMatrix4(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.applyNormalMatrix(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.transformDirection(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){gc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){gc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):u0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):f0(t,this.data.array)}},wm=new J,jS=new J,QS=new Se,Rs=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wm.subVectors(i,e).cross(jS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(wm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||QS.getNormalMatrix(t),s=this.coplanarPoint(wm).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tw=0,gs=class extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tw++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=lo,this.side=ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zm,this.blendDst=Jm,this.blendEquation=Go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ku,this.stencilZFail=Ku,this.stencilZPass=Ku,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Rs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fa,nc=new J,Oa=new J,Ua=new J,ka=new wt,ic=new wt,Pv=new Qe,Su=new J,sc=new J,wu=new J,v1=new wt,Em=new wt,y1=new wt,Xi=class extends on{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yc(e,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new ja(i,3,0,!1)),Fa.setAttribute("uv",new ja(i,2,3,!1))}this.geometry=Fa,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oa.setFromMatrixScale(this.matrixWorld),Pv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ua.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oa.multiplyScalar(-Ua.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Eu(Su.set(-.5,-.5,0),Ua,o,Oa,s,r),Eu(sc.set(.5,-.5,0),Ua,o,Oa,s,r),Eu(wu.set(.5,.5,0),Ua,o,Oa,s,r),v1.set(0,0),Em.set(1,0),y1.set(1,1);let a=t.ray.intersectTriangle(Su,sc,wu,!1,nc);if(a===null&&(Eu(sc.set(-.5,.5,0),Ua,o,Oa,s,r),Em.set(0,1),a=t.ray.intersectTriangle(Su,wu,sc,!1,nc),a===null))return;let l=t.ray.origin.distanceTo(nc);l<t.near||l>t.far||e.push({distance:l,point:nc.clone(),uv:Za.getInterpolation(nc,Su,sc,wu,v1,Em,y1,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Eu(n,t,e,i,s,r){ka.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ic.x=r*ka.x-s*ka.y,ic.y=s*ka.x+r*ka.y):ic.copy(ka),n.copy(t),n.x+=ic.x,n.y+=ic.y,n.applyMatrix4(Pv)}var gr=new J,Tm=new J,Tu=new J,Au=new J,Qa=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gr.copy(this.origin).addScaledVector(this.direction,e),gr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tm.copy(t).add(e).multiplyScalar(.5),Tu.copy(e).sub(t).normalize(),Au.copy(this.origin).sub(Tm);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tu),a=Au.dot(this.direction),l=-Au.dot(Tu),c=Au.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tm).addScaledVector(Tu,d),p}intersectSphere(t,e){if(t.radius<0)return null;gr.subVectors(t.center,this.origin);let i=gr.dot(this.direction),s=gr.dot(gr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,v=i.y-o.y,w=i.z-o.z,b=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,S,A,T,R,D,N,X,Z,j,K,ft;if(b>=E&&b>=M?(A=l,D=u,Z=f,ft=x,l>=0?(m=c,S=h,T=d,R=p,N=y,X=g,j=v,K=w):(m=h,S=c,T=p,R=d,N=g,X=y,j=w,K=v)):E>=M?(A=c,D=d,Z=y,ft=v,c>=0?(m=h,S=l,T=p,R=u,N=g,X=f,j=w,K=x):(m=l,S=h,T=u,R=p,N=f,X=g,j=x,K=w)):(A=h,D=p,Z=g,ft=w,h>=0?(m=l,S=c,T=u,R=d,N=f,X=y,j=x,K=v):(m=c,S=l,T=d,R=u,N=y,X=f,j=v,K=x)),A===0)return null;let F=m/A,W=S/A,tt=1/A,H=T-F*D,rt=R-W*D,U=N-F*Z,Y=X-W*Z,yt=j-F*ft,lt=K-W*ft,vt=yt*Y-lt*U,Et=H*lt-rt*yt,Rt=U*rt-Y*H;if(s){if(vt<0||Et<0||Rt<0)return null}else if((vt<0||Et<0||Rt<0)&&(vt>0||Et>0||Rt>0))return null;let Tt=vt+Et+Rt;if(Tt===0)return null;let Gt=tt*(vt*D+Et*Z+Rt*ft);return(Tt>0?Gt<0:Gt>0)?null:this.at(Gt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},M1=new Qe,Co=new Qa,Ru=new js,_1=new J,Cu=new J,Iu=new J,Pu=new J,b1=new J,S1=new J,w1=new J,Lu=new wt,Du=new wt,Nu=new wt,Am=new gn,Fu=new gn,E1=new J,Ou=new J,Yt=class extends on{constructor(t=new we,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Fu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Am.fromBufferAttribute(o[c],e),a?Fu.addScaledVector(Am,u):Fu.addScaledVector(Am.sub(i),u))}i.add(Fu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ru.copy(i.boundingSphere),Ru.applyMatrix4(r),Co.copy(t.ray).recast(t.near),!(Ru.containsPoint(Co.origin)===!1&&(Co.intersectSphere(Ru,_1)===null||Co.origin.distanceToSquared(_1)>(t.far-t.near)**2))&&(M1.copy(r).invert(),Co.copy(t.ray).applyMatrix4(M1),!(i.boundingBox!==null&&Co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Co)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let g=d[f],x=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=w;b<E;b+=3){let M=a.getX(b),m=a.getX(b+1),S=a.getX(b+2);s=Uu(this,x,t,i,c,h,u,M,m,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=f,x=y;g<x;g+=3){let v=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);s=Uu(this,o,t,i,c,h,u,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let g=d[f],x=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=w;b<E;b+=3){let M=b,m=b+1,S=b+2;s=Uu(this,x,t,i,c,h,u,M,m,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=f,x=y;g<x;g+=3){let v=g,w=g+1,b=g+2;s=Uu(this,o,t,i,c,h,u,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ew(n,t,e,i,s,r,o,a){let l;if(t.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ao,a),l===null)return null;Ou.copy(a),Ou.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ou);return c<e.near||c>e.far?null:{distance:c,point:Ou.clone(),object:n}}function Uu(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Cu),n.getVertexAttribute("position",l,Iu),n.getVertexAttribute("position",c,Pu);let h=ew(n,t,e,i,Cu,Iu,Pu,E1);if(h){let u=new J;Za.getBarycoord(E1,Cu,Iu,Pu,u),s&&(n.getVertexAttribute("uv",a,Lu),n.getVertexAttribute("uv",l,Du),n.getVertexAttribute("uv",c,Nu),h.uv=new wt().addScaledVector(Lu,u.x).addScaledVector(Du,u.y).addScaledVector(Nu,u.z)),r&&(n.getVertexAttribute("uv1",a,Lu),n.getVertexAttribute("uv1",l,Du),n.getVertexAttribute("uv1",c,Nu),h.uv1=new wt().addScaledVector(Lu,u.x).addScaledVector(Du,u.y).addScaledVector(Nu,u.z)),o&&(n.getVertexAttribute("normal",a,b1),n.getVertexAttribute("normal",l,S1),n.getVertexAttribute("normal",c,w1),h.normal=new J().addScaledVector(b1,u.x).addScaledVector(S1,u.y).addScaledVector(w1,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new J,materialIndex:0};Za.getNormal(Cu,Iu,Pu,d.normal),h.face=d,h.barycoord=u}return h}var Fo=class extends Fi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Cn,h=Cn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ba=new Qe,T1=new Qe,ku=[],A1=new Ks,nw=new Qe,rc=new Yt,oc=new js,Ri=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nw)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ks),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),A1.copy(t.boundingBox).applyMatrix4(Ba),this.boundingBox.union(A1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),oc.copy(t.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(oc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(i),t.ray.intersectsSphere(oc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ba),T1.multiplyMatrices(i,Ba),rc.matrixWorld=T1,rc.raycast(t,ku);for(let o=0,a=ku.length;o<a;o++){let l=ku[o];l.instanceId=r,l.object=this,e.push(l)}ku.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,kf,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Io=new js,iw=new wt(.5,.5),Bu=new J,to=class{constructor(t=new Rs,e=new Rs,i=new Rs,s=new Rs,r=new Rs,o=new Rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ds,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],y=r[9],g=r[10],x=r[11],v=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,x-f,E-v).normalize(),s[1].setComponents(c+o,p+h,x+f,E+v).normalize(),s[2].setComponents(c+a,p+u,x+y,E+w).normalize(),s[3].setComponents(c-a,p-u,x-y,E-w).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,p-d,x-g,E-b).normalize();else if(s[4].setComponents(c-l,p-d,x-g,E-b).normalize(),e===ds)s[5].setComponents(c+l,p+d,x+g,E+b).normalize();else if(e===$a)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Io)}intersectsSprite(t){Io.center.set(0,0,0);let e=iw.distanceTo(t.center);return Io.radius=.7071067811865476+e,Io.applyMatrix4(t.matrixWorld),this.intersectsSphere(Io)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Bu.x=s.normal.x>0?t.max.x:t.min.x,Bu.y=s.normal.y>0?t.max.y:t.min.y,Bu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R1=new Qe,uf=class n{constructor(){this.coordinateSystem=ds,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];R1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new to),i[s].setFromProjectionMatrix(R1,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new to),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Oo=class extends gs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ff=new J,df=new J,C1=new Qe,ac=new Qa,zu=new js,Rm=new J,I1=new J,pf=class extends on{constructor(t=new we,e=new Oo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ff.fromBufferAttribute(e,s-1),df.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ff.distanceTo(df);t.setAttribute("lineDistance",new $t(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zu.copy(i.boundingSphere),zu.applyMatrix4(s),zu.radius+=r,t.ray.intersectsSphere(zu)===!1)return;C1.copy(s).invert(),ac.copy(t.ray).applyMatrix4(C1);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=p,g=f-1;y<g;y+=c){let x=h.getX(y),v=h.getX(y+1),w=Hu(this,t,ac,l,x,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(f-1),g=h.getX(p),x=Hu(this,t,ac,l,y,g,f-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=p,g=f-1;y<g;y+=c){let x=Hu(this,t,ac,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Hu(this,t,ac,l,f-1,p,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ff.fromBufferAttribute(a,s),df.fromBufferAttribute(a,r),e.distanceSqToSegment(ff,df,Rm,I1)>i)return;Rm.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rm);if(!(c<t.near||c>t.far))return{distance:c,point:I1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var P1=new J,L1=new J,tl=class extends pf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)P1.fromBufferAttribute(e,s),L1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+P1.distanceTo(L1);t.setAttribute("lineDistance",new $t(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},D1=new Qe,Um=new Qa,Gu=new js,Vu=new J,eo=class extends on{constructor(t=new we,e=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gu.copy(i.boundingSphere),Gu.applyMatrix4(s),Gu.radius+=r,t.ray.intersectsSphere(Gu)===!1)return;D1.copy(s).invert(),Um.copy(t.ray).applyMatrix4(D1);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,y=p;f<y;f++){let g=c.getX(f);Vu.fromBufferAttribute(u,g),N1(Vu,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,y=p;f<y;f++)Vu.fromBufferAttribute(u,f),N1(Vu,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function N1(n,t,e,i,s,r,o){let a=Um.distanceSqToPoint(n);if(a<e){let l=new J;Um.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mc=class extends Fi{constructor(t=[],e=br,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends Fi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yr=class extends Fi{constructor(t,e,i=Cs,s,r,o,a=Cn,l=Cn,c,h=Zs,u=1){if(h!==Zs&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_c=class extends yr{constructor(t,e=Cs,i=br,s,r,o=Cn,a=Cn,l,c=Zs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bc=class extends Fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function f(y,g,x,v,w,b,E,M,m,S,A){let T=b/m,R=E/S,D=b/2,N=E/2,X=M/2,Z=m+1,j=S+1,K=0,ft=0,F=new J;for(let W=0;W<j;W++){let tt=W*R-N;for(let H=0;H<Z;H++){let rt=H*T-D;F[y]=rt*v,F[g]=tt*w,F[x]=X,c.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[x]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(H/m),u.push(1-W/S),K+=1}}for(let W=0;W<S;W++)for(let tt=0;tt<m;tt++){let H=d+tt+Z*W,rt=d+tt+Z*(W+1),U=d+(tt+1)+Z*(W+1),Y=d+(tt+1)+Z*W;l.push(H,rt,Y),l.push(rt,U,Y),ft+=6}a.addGroup(p,ft,A),p+=ft,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var no=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new J,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vi=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,y=[],g=i/2,x=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function v(){let b=new J,E=new J,M=0,m=(e-t)/i;for(let S=0;S<=r;S++){let A=[],T=S/r,R=T*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,X=N*l+a,Z=Math.sin(X),j=Math.cos(X);E.x=R*Z,E.y=-T*i+g,E.z=R*j,u.push(E.x,E.y,E.z),b.set(Z,m,j).normalize(),d.push(b.x,b.y,b.z),p.push(N,1-T),A.push(f++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=y[A][S],R=y[A+1][S],D=y[A+1][S+1],N=y[A][S+1];(t>0||A!==0)&&(h.push(T,R,N),M+=3),(e>0||A!==r-1)&&(h.push(R,D,N),M+=3)}c.addGroup(x,M,0),x+=M}function w(b){let E=f,M=new wt,m=new J,S=0,A=b===!0?t:e,T=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),f++;let R=f;for(let D=0;D<=s;D++){let X=D/s*l+a,Z=Math.cos(X),j=Math.sin(X);m.x=A*j,m.y=g*T,m.z=A*Z,u.push(m.x,m.y,m.z),d.push(0,T,0),M.x=Z*.5+.5,M.y=j*.5*T+.5,p.push(M.x,M.y),f++}for(let D=0;D<s;D++){let N=E+D,X=R+D;b===!0?h.push(X,X+1,N):h.push(X+1,X,N),S+=3}c.addGroup(x,S,b===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class n extends vi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new J,b=new J,E=new J;for(let M=0;M<e.length;M+=3)p(e[M+0],w),p(e[M+1],b),p(e[M+2],E),l(w,b,E,v)}function l(v,w,b,E){let M=E+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let A=v.clone().lerp(b,S/M),T=w.clone().lerp(b,S/M),R=M-S;for(let D=0;D<=R;D++)D===0&&S===M?m[S][D]=A:m[S][D]=A.clone().lerp(T,D/R)}for(let S=0;S<M;S++)for(let A=0;A<2*(M-S)-1;A++){let T=Math.floor(A/2);A%2===0?(d(m[S][T+1]),d(m[S+1][T]),d(m[S][T])):(d(m[S][T+1]),d(m[S+1][T+1]),d(m[S+1][T]))}}function c(v){let w=new J;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new J;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=g(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;o.push(b,1-E)}f(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],b=o[v+2],E=o[v+4],M=Math.max(w,b,E),m=Math.min(w,b,E);M>.9&&m<.1&&(w<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,w){let b=v*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function f(){let v=new J,w=new J,b=new J,E=new J,M=new wt,m=new wt,S=new wt;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),M.set(o[T+0],o[T+1]),m.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),E.copy(v).add(w).add(b).divideScalar(3);let R=g(E);y(M,T+0,v,R),y(m,T+2,w,R),y(S,T+4,b,R)}}function y(v,w,b,E){E<0&&v.x===1&&(o[w]=v.x-1),b.x===0&&b.z===0&&(o[w]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ui=class n extends Sc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ts=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new J,s=[],r=[],o=[],a=new J,l=new Qe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},el=class extends ts{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mf=class extends el{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function d0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var F1=new J,O1=new J,Cm=new d0,Im=new d0,Pm=new d0,nl=class extends ts{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new J){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(O1.subVectors(s[0],s[1]).add(s[0]),c=O1);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(F1.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=F1),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),f<1e-4&&(f=y),g<1e-4&&(g=y),Cm.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,y,g),Im.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,y,g),Pm.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,y,g)}else this.curveType==="catmullrom"&&(Cm.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Im.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Pm.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Cm.calc(l),Im.calc(l),Pm.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function U1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function sw(n,t){let e=1-n;return e*e*t}function rw(n,t){return 2*(1-n)*n*t}function ow(n,t){return n*n*t}function uc(n,t,e,i){return sw(n,t)+rw(n,e)+ow(n,i)}function aw(n,t){let e=1-n;return e*e*e*t}function lw(n,t){let e=1-n;return 3*e*e*n*t}function cw(n,t){return 3*(1-n)*n*n*t}function hw(n,t){return n*n*n*t}function fc(n,t,e,i,s){return aw(n,t)+lw(n,e)+cw(n,i)+hw(n,s)}var wc=class extends ts{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fc(t,s.x,r.x,o.x,a.x),fc(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gf=class extends ts{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fc(t,s.x,r.x,o.x,a.x),fc(t,s.y,r.y,o.y,a.y),fc(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends ts{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xf=class extends ts{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends ts{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uc(t,s.x,r.x,o.x),uc(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vf=class extends ts{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uc(t,s.x,r.x,o.x),uc(t,s.y,r.y,o.y),uc(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(U1(a,l.x,c.x,h.x,u.x),U1(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},km=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:nl,CubicBezierCurve:wc,CubicBezierCurve3:gf,EllipseCurve:el,LineCurve:Ec,LineCurve3:xf,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:vf,SplineCurve:Ac}),yf=class extends ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new km[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new km[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rc=class extends yf{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ec(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Tc(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new wc(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ac(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new el(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class extends Rc{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Rc().fromJSON(s))}return this}};function uw(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Lv(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=gw(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let p=n[d],f=n[d+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cc(r,o,e,a,l,c,0),o}function Lv(n,t,e,i,s){let r;if(s===Aw(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=k1(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=k1(o/i|0,n[o],n[o+1],r);return r&&il(r,r.next)&&(Pc(r),r=r.next),r}function Uo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(il(e,e.next)||Rn(e.prev,e,e.next)===0)){if(Pc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_w(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dw(n,i,s,r):fw(n)){t.push(l.i,n.i,c.i),Pc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=pw(Uo(n),t),Cc(n,t,e,i,s,r,2)):o===2&&mw(n,t,e,i,s,r):Cc(Uo(n),t,e,i,s,r,1);break}}}function fw(n){let t=n.prev,e=n,i=n.next;if(Rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&lc(s,a,r,l,o,c,f.x,f.y)&&Rn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function dw(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),f=Math.min(h,u,d),y=Math.max(a,l,c),g=Math.max(h,u,d),x=Bm(p,f,t,e,i),v=Bm(y,g,t,e,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=x&&b&&b.z<=v;){if(w.x>=p&&w.x<=y&&w.y>=f&&w.y<=g&&w!==s&&w!==o&&lc(a,h,l,u,c,d,w.x,w.y)&&Rn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=y&&b.y>=f&&b.y<=g&&b!==s&&b!==o&&lc(a,h,l,u,c,d,b.x,b.y)&&Rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=p&&w.x<=y&&w.y>=f&&w.y<=g&&w!==s&&w!==o&&lc(a,h,l,u,c,d,w.x,w.y)&&Rn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=f&&b.y<=g&&b!==s&&b!==o&&lc(a,h,l,u,c,d,b.x,b.y)&&Rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pw(n,t){let e=n;do{let i=e.prev,s=e.next.next;!il(i,s)&&Nv(i,e,e.next,s)&&Ic(i,s)&&Ic(s,i)&&(t.push(i.i,e.i,s.i),Pc(e),Pc(e.next),e=n=s),e=e.next}while(e!==n);return Uo(e)}function mw(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ww(o,a)){let l=Fv(o,a);o=Uo(o,o.next),l=Uo(l,l.next),Cc(o,t,e,i,s,r,0),Cc(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gw(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Lv(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Sw(c))}s.sort(xw);for(let r=0;r<s.length;r++)e=vw(s[r],e);return e}function xw(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vw(n,t){let e=yw(n,t);if(!e)return t;let i=Fv(e,n);return Uo(i,i.next),Uo(e,e.next)}function yw(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(il(n,e))return e;do{if(il(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Dv(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ic(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Mw(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Mw(n,t){return Rn(n.prev,n,t.prev)<0&&Rn(t.next,n,n.next)<0}function _w(n,t,e,i){let s=n;do s.z===0&&(s.z=Bm(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bw(s)}function bw(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bm(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dv(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function lc(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Dv(n,t,e,i,s,r,o,a)}function ww(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ew(n,t)&&(Ic(n,t)&&Ic(t,n)&&Tw(n,t)&&(Rn(n.prev,n,t.prev)||Rn(n,t.prev,t))||il(n,t)&&Rn(n.prev,n,n.next)>0&&Rn(t.prev,t,t.next)>0)}function Rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function il(n,t){return n.x===t.x&&n.y===t.y}function Nv(n,t,e,i){let s=$u(Rn(n,t,e)),r=$u(Rn(n,t,i)),o=$u(Rn(e,i,n)),a=$u(Rn(e,i,t));return!!(s!==r&&o!==a||s===0&&Wu(n,e,t)||r===0&&Wu(n,i,t)||o===0&&Wu(e,n,i)||a===0&&Wu(e,t,i))}function Wu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $u(n){return n>0?1:n<0?-1:0}function Ew(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Nv(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ic(n,t){return Rn(n.prev,n,n.next)<0?Rn(n,t,n.next)>=0&&Rn(n,n.prev,t)>=0:Rn(n,t,n.prev)<0||Rn(n,n.next,t)<0}function Tw(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Fv(n,t){let e=zm(n.i,n.x,n.y),i=zm(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function k1(n,t,e,i){let s=zm(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zm(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Aw(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Hm=class{static triangulate(t,e,i=2){return uw(t,e,i)}},qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];B1(t),z1(i,t);let o=t.length;e.forEach(B1);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,z1(i,e[l]);let a=Hm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function B1(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function z1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Mr=class n extends we{constructor(t=new qi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Rw,w,b=!1,E,M,m,S;if(x){w=x.getSpacedPoints(h),b=!0,d=!1;let _t=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,_t),M=new J,m=new J,S=new J}d||(g=0,p=0,f=0,y=0);let A=a.extractPoints(c),T=A.shape,R=A.holes;!qs.isClockWise(T)&&(T=T.reverse());for(let _t=0,Pt=R.length;_t<Pt;_t++){let Lt=R[_t];qs.isClockWise(Lt)&&(R[_t]=Lt.reverse())}function N(_t){let Lt=10000000000000001e-36,Vt=_t[0];for(let Dt=1;Dt<=_t.length;Dt++){let pe=Dt%_t.length,Zt=_t[pe],Me=Zt.x-Vt.x,Re=Zt.y-Vt.y,Ce=Me*Me+Re*Re,et=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Vt.x),Math.abs(Vt.y)),qe=Lt*et*et;if(Ce<=qe){_t.splice(pe,1),Dt--;continue}Vt=Zt}}N(T),R.forEach(N);let X=R.length,Z=T;for(let _t=0;_t<X;_t++){let Pt=R[_t];T=T.concat(Pt)}function j(_t,Pt,Lt){return Pt||de("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Pt,Lt)}let K=T.length;function ft(_t,Pt,Lt){let Vt,Dt,pe,Zt=_t.x-Pt.x,Me=_t.y-Pt.y,Re=Lt.x-_t.x,Ce=Lt.y-_t.y,et=Zt*Zt+Me*Me,qe=Zt*Ce-Me*Re;if(Math.abs(qe)>Number.EPSILON){let be=Math.sqrt(et),Be=Math.sqrt(Re*Re+Ce*Ce),Ot=Pt.x-Me/be,an=Pt.y+Zt/be,te=Lt.x-Ce/Be,le=Lt.y+Re/Be,G=((te-Ot)*Ce-(le-an)*Re)/(Zt*Ce-Me*Re);Vt=Ot+Zt*G-_t.x,Dt=an+Me*G-_t.y;let P=Vt*Vt+Dt*Dt;if(P<=2)return new wt(Vt,Dt);pe=Math.sqrt(P/2)}else{let be=!1;Zt>Number.EPSILON?Re>Number.EPSILON&&(be=!0):Zt<-Number.EPSILON?Re<-Number.EPSILON&&(be=!0):Math.sign(Me)===Math.sign(Ce)&&(be=!0),be?(Vt=-Me,Dt=Zt,pe=Math.sqrt(et)):(Vt=Zt,Dt=Me,pe=Math.sqrt(et/2))}return new wt(Vt/pe,Dt/pe)}let F=[];for(let _t=0,Pt=Z.length,Lt=Pt-1,Vt=_t+1;_t<Pt;_t++,Lt++,Vt++)Lt===Pt&&(Lt=0),Vt===Pt&&(Vt=0),F[_t]=ft(Z[_t],Z[Lt],Z[Vt]);let W=[],tt,H=F.concat();for(let _t=0,Pt=X;_t<Pt;_t++){let Lt=R[_t];tt=[];for(let Vt=0,Dt=Lt.length,pe=Dt-1,Zt=Vt+1;Vt<Dt;Vt++,pe++,Zt++)pe===Dt&&(pe=0),Zt===Dt&&(Zt=0),tt[Vt]=ft(Lt[Vt],Lt[pe],Lt[Zt]);W.push(tt),H=H.concat(tt)}let rt;if(g===0)rt=qs.triangulateShape(Z,R);else{let _t=[],Pt=[];for(let Lt=0;Lt<g;Lt++){let Vt=Lt/g,Dt=p*Math.cos(Vt*Math.PI/2),pe=f*Math.sin(Vt*Math.PI/2)+y;for(let Zt=0,Me=Z.length;Zt<Me;Zt++){let Re=j(Z[Zt],F[Zt],pe);Et(Re.x,Re.y,-Dt),Vt===0&&_t.push(Re)}for(let Zt=0,Me=X;Zt<Me;Zt++){let Re=R[Zt];tt=W[Zt];let Ce=[];for(let et=0,qe=Re.length;et<qe;et++){let be=j(Re[et],tt[et],pe);Et(be.x,be.y,-Dt),Vt===0&&Ce.push(be)}Vt===0&&Pt.push(Ce)}}rt=qs.triangulateShape(_t,Pt)}let U=rt.length,Y=f+y;for(let _t=0;_t<K;_t++){let Pt=d?j(T[_t],H[_t],Y):T[_t];b?(m.copy(E.normals[0]).multiplyScalar(Pt.x),M.copy(E.binormals[0]).multiplyScalar(Pt.y),S.copy(w[0]).add(m).add(M),Et(S.x,S.y,S.z)):Et(Pt.x,Pt.y,0)}for(let _t=1;_t<=h;_t++)for(let Pt=0;Pt<K;Pt++){let Lt=d?j(T[Pt],H[Pt],Y):T[Pt];b?(m.copy(E.normals[_t]).multiplyScalar(Lt.x),M.copy(E.binormals[_t]).multiplyScalar(Lt.y),S.copy(w[_t]).add(m).add(M),Et(S.x,S.y,S.z)):Et(Lt.x,Lt.y,u/h*_t)}for(let _t=g-1;_t>=0;_t--){let Pt=_t/g,Lt=p*Math.cos(Pt*Math.PI/2),Vt=f*Math.sin(Pt*Math.PI/2)+y;for(let Dt=0,pe=Z.length;Dt<pe;Dt++){let Zt=j(Z[Dt],F[Dt],Vt);Et(Zt.x,Zt.y,u+Lt)}for(let Dt=0,pe=R.length;Dt<pe;Dt++){let Zt=R[Dt];tt=W[Dt];for(let Me=0,Re=Zt.length;Me<Re;Me++){let Ce=j(Zt[Me],tt[Me],Vt);b?Et(Ce.x,Ce.y+w[h-1].y,w[h-1].x+Lt):Et(Ce.x,Ce.y,u+Lt)}}}yt(),lt();function yt(){let _t=s.length/3;if(d){let Pt=0,Lt=K*Pt;for(let Vt=0;Vt<U;Vt++){let Dt=rt[Vt];Rt(Dt[2]+Lt,Dt[1]+Lt,Dt[0]+Lt)}Pt=h+g*2,Lt=K*Pt;for(let Vt=0;Vt<U;Vt++){let Dt=rt[Vt];Rt(Dt[0]+Lt,Dt[1]+Lt,Dt[2]+Lt)}}else{for(let Pt=0;Pt<U;Pt++){let Lt=rt[Pt];Rt(Lt[2],Lt[1],Lt[0])}for(let Pt=0;Pt<U;Pt++){let Lt=rt[Pt];Rt(Lt[0]+K*h,Lt[1]+K*h,Lt[2]+K*h)}}i.addGroup(_t,s.length/3-_t,0)}function lt(){let _t=s.length/3,Pt=0;vt(Z,Pt),Pt+=Z.length;for(let Lt=0,Vt=R.length;Lt<Vt;Lt++){let Dt=R[Lt];vt(Dt,Pt),Pt+=Dt.length}i.addGroup(_t,s.length/3-_t,1)}function vt(_t,Pt){let Lt=_t.length;for(;--Lt>=0;){let Vt=Lt,Dt=Lt-1;Dt<0&&(Dt=_t.length-1);for(let pe=0,Zt=h+g*2;pe<Zt;pe++){let Me=K*pe,Re=K*(pe+1),Ce=Pt+Vt+Me,et=Pt+Dt+Me,qe=Pt+Dt+Re,be=Pt+Vt+Re;Tt(Ce,et,qe,be)}}}function Et(_t,Pt,Lt){l.push(_t),l.push(Pt),l.push(Lt)}function Rt(_t,Pt,Lt){Gt(_t),Gt(Pt),Gt(Lt);let Vt=s.length/3,Dt=v.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);Qt(Dt[0]),Qt(Dt[1]),Qt(Dt[2])}function Tt(_t,Pt,Lt,Vt){Gt(_t),Gt(Pt),Gt(Vt),Gt(Pt),Gt(Lt),Gt(Vt);let Dt=s.length/3,pe=v.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);Qt(pe[0]),Qt(pe[1]),Qt(pe[3]),Qt(pe[1]),Qt(pe[2]),Qt(pe[3])}function Gt(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function Qt(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cw(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new km[s.type]().fromJSON(s)),new n(i,t.options)}},Rw={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-u),new wt(d,1-f),new wt(y,1-x)]:[new wt(a,1-l),new wt(h,1-u),new wt(p,1-f),new wt(g,1-x)]}};function Cw(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vs=class n extends Sc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Lc=class n extends we{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new J,d=new wt,p=new J,f=new J,y=new J,g=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,p.x=x*1,p.y=-g,p.z=x*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,p.x=x*1,p.y=-g,p.z=x*0,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(f)}for(let v=0;v<=e;v++){let w=i+v*h*s,b=Math.sin(w),E=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*b,u.y=t[M].y,u.z=t[M].x*E,o.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let m=l[3*M+0]*b,S=l[3*M+1],A=l[3*M+0]*E;c.push(m,S,A)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let b=w+v*t.length,E=b,M=b+t.length,m=b+t.length+1,S=b+1;r.push(E,M,S),r.push(m,S,M)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ii=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],f=[],y=[],g=[];for(let x=0;x<h;x++){let v=x*d-o;for(let w=0;w<c;w++){let b=w*u-r;f.push(b,-v,0),y.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let w=v+c*x,b=v+c*(x+1),E=v+1+c*(x+1),M=v+1+c*x;p.push(w,b,M),p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Dc=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new J,f=new wt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let v=x+g,w=v,b=v+i+1,E=v+i+2,M=v+1;a.push(w,b,M),a.push(b,E,M)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ko=class n extends we{constructor(t=new qi([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,f=d.holes;qs.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,x=f.length;g<x;g++){let v=f[g];qs.isClockWise(v)===!0&&(f[g]=v.reverse())}let y=qs.triangulateShape(p,f);for(let g=0,x=f.length;g<x;g++){let v=f[g];p=p.concat(v)}for(let g=0,x=p.length;g<x;g++){let v=p[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,x=y.length;g<x;g++){let v=y[g],w=v[0]+u,b=v[1]+u,E=v[2]+u;i.push(w,b,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Iw(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Iw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Un=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new J,d=new J,p=[],f=[],y=[],g=[];for(let x=0;x<=i;x++){let v=[],w=x/i,b=o+w*a,E=t*Math.cos(b),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=s+A*r;u.x=-M*Math.cos(T),u.y=E,u.z=M*Math.sin(T),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(A+m,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let w=h[x][v+1],b=h[x][v],E=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&p.push(w,b,M),(x!==i-1||l<Math.PI)&&p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var si=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new J,p=new J,f=new J;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(x/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,b=(s+1)*y+g;l.push(x,v,b),l.push(v,w,b)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(H1(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(H1(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ci(n){let t={};for(let e=0;e<n.length;e++){let i=Xo(n[e]);for(let s in i)t[s]=i[s]}return t}function H1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pw(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function p0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Er={clone:Xo,merge:Ci},Lw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lw,this.fragmentShader=Dw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xo(t.uniforms),this.uniformsGroups=Pw(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nc=class extends Yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yi=class extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Df,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mf=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_f=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var so=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bf=class extends so{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nm,endingEnd:Nm}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fm:r=t,a=2*e-i;break;case Om:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fm:o=t,l=2*i-e;break;case Om:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(s-e),y=f*f,g=y*f,x=-d*g+2*d*y-d*f,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*f+1,w=(-1-p)*g+(1.5+p)*y+.5*f,b=p*g-p*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+v*o[c+E]+w*o[l+E]+b*o[u+E];return r}},Sf=class extends so{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},wf=class extends so{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ef=class extends so{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(s-e),y=1-f;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let y=o[c+f],g=o[l+f],x=p*d+f*2,v=u[x],w=u[x+1],b=t*d+f*2,E=h[b],M=h[b+1],m=Fw(i,e,v,E,s);r[f]=Ov(m,y,w,M,g)}return r}};function Ov(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Nw(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Fw(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ov(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Nw(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var es=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xu(t.settings)&&(i.settings={inTangents:za(t.settings.inTangents,Array),outTangents:za(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ef(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dc:e=this.InterpolantFactoryMethodDiscrete;break;case af:e=this.InterpolantFactoryMethodLinear;break;case Ju:e=this.InterpolantFactoryMethodSmooth;break;case Dm:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dc;case this.InterpolantFactoryMethodLinear:return af;case this.InterpolantFactoryMethodSmooth:return Ju;case this.InterpolantFactoryMethodBezier:return Dm}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Xu(this.settings)&&(G1(this.settings.inTangents,t),G1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Xu(this.settings)&&(V1(this.settings.inTangents,t),V1(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bS(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ju,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let y=e[u+f];if(y!==e[d+f]||y!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function G1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function V1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}es.prototype.ValueTypeName="";es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=af;var ro=class extends es{constructor(t,e,i){super(t,e,i)}};ro.prototype.ValueTypeName="bool";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=dc;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};Tf.prototype.ValueTypeName="color";var Af=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};Af.prototype.ValueTypeName="number";var Rf=class extends so{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$i.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fc=class extends es{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Rf(this.times,this.values,this.getValueSize(),t)}};Fc.prototype.ValueTypeName="quaternion";Fc.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends es{constructor(t,e,i){super(t,e,i)}};oo.prototype.ValueTypeName="string";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=dc;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};Cf.prototype.ValueTypeName="vector";var If=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uv=new If,Pf=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oc=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lm=new Qe,W1=new J,$1=new J,Uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;W1.setFromMatrixPosition(t.matrixWorld),e.position.copy(W1),$1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lm,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$a||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qu=new J,Yu=new $i,$s=new J,kc=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ds,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qu,Yu,$s),$s.x===1&&$s.y===1&&$s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Yu,$s.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(qu,Yu,$s),$s.x===1&&$s.y===1&&$s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Yu,$s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jr=new J,X1=new wt,q1=new wt,Ai=class extends kc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jr.x,jr.y).multiplyScalar(-t/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-t/jr.z)}getViewSize(t,e){return this.getViewBounds(t,X1,q1),e.subVectors(q1,X1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gm=class extends Uc{constructor(){super(new Ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Bc=class extends Bo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var zo=class extends kc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vm=class extends Uc{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zc=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Vm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Hc=class extends Bo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ha=-90,Ga=1,rl=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ai(Ha,Ga,t,e);s.layers=this.layers,this.add(s);let r=new Ai(Ha,Ga,t,e);r.layers=this.layers,this.add(r);let o=new Ai(Ha,Ga,t,e);o.layers=this.layers,this.add(o);let a=new Ai(Ha,Ga,t,e);a.layers=this.layers,this.add(a);let l=new Ai(Ha,Ga,t,e);l.layers=this.layers,this.add(l);let c=new Ai(Ha,Ga,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ds)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Lf=class extends Ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Gc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ow.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ow(){this._document.hidden===!1&&this.reset()}var m0="\\[\\]\\.:\\/",Uw=new RegExp("["+m0+"]","g"),g0="[^"+m0+"]",kw="[^"+m0.replace("\\.","")+"]",Bw=/((?:WC+[\/:])*)/.source.replace("WC",g0),zw=/(WCOD+)?/.source.replace("WCOD",kw),Hw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",g0),Gw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",g0),Vw=new RegExp("^"+Bw+zw+Hw+Gw+"$"),Ww=["material","materials","bones","map"],Zu=["__proto__","constructor","prototype"],Wm=class{constructor(t,e,i){let s=i||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},bn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uw,"")}static parseTrackName(t){let e=Vw.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ww.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zu.includes(i)||Zu.includes(e.objectIndex)||Zu.includes(s)||Zu.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=Wm;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EI=new Float32Array(1);var $m=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function x0(n,t,e,i){let s=$w(i);switch(e){case i0:return n*t;case kf:return n*t/s.components*s.byteLength;case Bf:return n*t/s.components*s.byteLength;case ho:return n*t*2/s.components*s.byteLength;case zf:return n*t*2/s.components*s.byteLength;case s0:return n*t*3/s.components*s.byteLength;case ns:return n*t*4/s.components*s.byteLength;case Hf:return n*t*4/s.components*s.byteLength;case Kc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qc:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vf:case $f:return Math.max(n,16)*Math.max(t,8)/4;case Gf:case Wf:return Math.max(n,8)*Math.max(t,8)/2;case Xf:case qf:case Zf:case Jf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yf:case eh:case Kf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case td:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ed:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case id:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case od:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ad:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ld:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ud:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fd:case dd:case pd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case md:case gd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nh:case xd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $w(n){switch(n){case Zi:case Qm:return{byteLength:1,components:1};case al:case t0:case zn:return{byteLength:2,components:1};case Of:case Uf:return{byteLength:2,components:4};case Cs:case Ff:case Ui:return{byteLength:4,components:1};case e0:case n0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ry(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jw(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let y=d[p],g=d[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,y=d.length;f<y;f++){let g=d[f];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Kw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jw=`#ifdef USE_ALPHAHASH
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
#endif`,Qw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iE=`#ifdef USE_AOMAP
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
#endif`,sE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rE=`#ifdef USE_BATCHING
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
#endif`,oE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,uE=`#ifdef USE_BUMPMAP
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
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ME=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TE="gl_FragColor = linearToOutputTexel( gl_FragColor );",AE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UE=`#ifdef USE_GRADIENTMAP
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
}`,kE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,GE=`#ifdef USE_ANISOTROPY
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
#endif`,VE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qE=`PhysicalMaterial material;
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
#endif`,YE=`uniform sampler2D dfgLUT;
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
}`,ZE=`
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
#endif`,JE=`#if defined( RE_IndirectDiffuse )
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
#endif`,KE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,QE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o2=`#if defined( USE_POINTS_UV )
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
#endif`,a2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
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
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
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
#endif`,d2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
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
#endif`,M2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F2=`float getShadowMask() {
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
}`,O2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,k2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B2=`#ifdef USE_SKINNING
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
#endif`,z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#ifdef USE_TRANSMISSION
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform float backgroundBlurriness;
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
}`,tT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nT=`#include <common>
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
}`,iT=`#if DEPTH_PACKING == 3200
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
}`,sT=`#define DISTANCE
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
}`,rT=`#define DISTANCE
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
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`uniform float scale;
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
}`,cT=`uniform vec3 diffuse;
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
}`,hT=`#include <common>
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
}`,uT=`uniform vec3 diffuse;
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
}`,fT=`#define LAMBERT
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
}`,dT=`#define LAMBERT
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
}`,pT=`#define MATCAP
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
}`,mT=`#define MATCAP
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
}`,gT=`#define NORMAL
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
}`,xT=`#define NORMAL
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
}`,vT=`#define PHONG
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
}`,yT=`#define PHONG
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
}`,MT=`#define STANDARD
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
}`,_T=`#define STANDARD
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
}`,bT=`#define TOON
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
}`,ST=`#define TOON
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
}`,wT=`uniform float size;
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
}`,ET=`uniform vec3 diffuse;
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
}`,TT=`#include <common>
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
}`,AT=`uniform vec3 color;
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
}`,RT=`uniform float rotation;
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
}`,CT=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Kw,alphahash_pars_fragment:jw,alphamap_fragment:Qw,alphamap_pars_fragment:tE,alphatest_fragment:eE,alphatest_pars_fragment:nE,aomap_fragment:iE,aomap_pars_fragment:sE,batching_pars_vertex:rE,batching_vertex:oE,begin_vertex:aE,beginnormal_vertex:lE,bsdfs:cE,iridescence_fragment:hE,bumpmap_pars_fragment:uE,clipping_planes_fragment:fE,clipping_planes_pars_fragment:dE,clipping_planes_pars_vertex:pE,clipping_planes_vertex:mE,color_fragment:gE,color_pars_fragment:xE,color_pars_vertex:vE,color_vertex:yE,common:ME,defaultnormal_vertex:_E,displacementmap_pars_vertex:bE,displacementmap_vertex:SE,emissivemap_fragment:wE,emissivemap_pars_fragment:EE,colorspace_fragment:TE,colorspace_pars_fragment:AE,envmap_fragment:RE,envmap_common_pars_fragment:CE,envmap_pars_fragment:IE,envmap_pars_vertex:PE,envmap_physical_pars_fragment:GE,envmap_vertex:LE,fog_vertex:DE,fog_pars_vertex:NE,fog_fragment:FE,fog_pars_fragment:OE,gradientmap_pars_fragment:UE,lightmap_pars_fragment:kE,lights_lambert_fragment:BE,lights_lambert_pars_fragment:zE,lights_pars_begin:HE,lights_toon_fragment:VE,lights_toon_pars_fragment:WE,lights_phong_fragment:$E,lights_phong_pars_fragment:XE,lights_physical_fragment:qE,lights_physical_pars_fragment:YE,lights_fragment_begin:ZE,lights_fragment_maps:JE,lights_fragment_end:KE,lightprobes_pars_fragment:jE,logdepthbuf_fragment:QE,logdepthbuf_pars_fragment:t2,logdepthbuf_pars_vertex:e2,logdepthbuf_vertex:n2,map_fragment:i2,map_pars_fragment:s2,map_particle_fragment:r2,map_particle_pars_fragment:o2,metalnessmap_fragment:a2,metalnessmap_pars_fragment:l2,morphinstance_vertex:c2,morphcolor_vertex:h2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:d2,normal_fragment_begin:p2,normal_fragment_maps:m2,normal_pars_fragment:g2,normal_pars_vertex:x2,normal_vertex:v2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:M2,clearcoat_normal_fragment_maps:_2,clearcoat_pars_fragment:b2,iridescence_pars_fragment:S2,opaque_fragment:w2,packing:E2,premultiplied_alpha_fragment:T2,project_vertex:A2,dithering_fragment:R2,dithering_pars_fragment:C2,roughnessmap_fragment:I2,roughnessmap_pars_fragment:P2,shadowmap_pars_fragment:L2,shadowmap_pars_vertex:D2,shadowmap_vertex:N2,shadowmask_pars_fragment:F2,skinbase_vertex:O2,skinning_pars_vertex:U2,skinning_vertex:k2,skinnormal_vertex:B2,specularmap_fragment:z2,specularmap_pars_fragment:H2,tonemapping_fragment:G2,tonemapping_pars_fragment:V2,transmission_fragment:W2,transmission_pars_fragment:$2,uv_pars_fragment:X2,uv_pars_vertex:q2,uv_vertex:Y2,worldpos_vertex:Z2,background_vert:J2,background_frag:K2,backgroundCube_vert:j2,backgroundCube_frag:Q2,cube_vert:tT,cube_frag:eT,depth_vert:nT,depth_frag:iT,distance_vert:sT,distance_frag:rT,equirect_vert:oT,equirect_frag:aT,linedashed_vert:lT,linedashed_frag:cT,meshbasic_vert:hT,meshbasic_frag:uT,meshlambert_vert:fT,meshlambert_frag:dT,meshmatcap_vert:pT,meshmatcap_frag:mT,meshnormal_vert:gT,meshnormal_frag:xT,meshphong_vert:vT,meshphong_frag:yT,meshphysical_vert:MT,meshphysical_frag:_T,meshtoon_vert:bT,meshtoon_frag:ST,points_vert:wT,points_frag:ET,shadow_vert:TT,shadow_frag:AT,sprite_vert:RT,sprite_frag:CT},ah=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:_r});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Wo&&(e.minFilter=xi),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_d=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rl(1,10,null),this._boxMesh=new Yt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===br||t.mapping===co?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bd(n,t,e){return new ah(n,{minFilter:Wo,generateMipmaps:t,type:zn,colorSpace:Po,depthBuffer:e})}function hl(n,t,e){return new kn({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Pn,blending:_r,depthTest:!1,depthWrite:!1})}function kv(n){return hl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bv(n){return hl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var IT=256,zv=256,PT=512,M0=class{constructor(t){this._cubeMapGenerator=new _d(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sh(6/r),16),IT),a=Math.min(2*o,zv),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=bd(o,!1,!1),i.texture.minFilter=xi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=LT());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===br||t.mapping===co?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sh(s),zv),PT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function LT(){return hl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},nr={basic:{uniforms:Ci([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Ci([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Ci([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Ci([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Ci([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Ci([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Ci([Xt.points,Xt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Ci([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Ci([Xt.common,Xt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Ci([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Ci([Xt.sprite,Xt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Ci([Xt.common,Xt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Ci([Xt.lights,Xt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};nr.physical={uniforms:Ci([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var yd={r:0,b:0,g:0},DT=new Qe,oy=new Se;oy.set(-1,0,0,0,1,0,0,0,1);function NT(n,t,e,i,s,r){let o=new bt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===br||m===co||m===Zc||m===Jc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let S=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new M0(n)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?w(o,a):m&&m.isColor&&(w(m,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new Yt(new On(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Xo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DT.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(oy),c.material.toneMapped=Oe.getTransfer(m.colorSpace)!==en,(h!==m||u!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Yt(new ii(2,2),new kn({name:"BackgroundMaterial",uniforms:Xo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:ao,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(m.colorSpace)!==en,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(yd,p0(n)),e.buffers.color.setClear(yd.r,yd.g,yd.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:x,addToRenderList:v,dispose:b}}function FT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(R,D,N,X,Z){let j=!1,K=u(R,X,N,D);r!==K&&(r=K,c(r.object)),j=p(R,X,N,Z),j&&f(R,X,N,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(R,D,N,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,N,X){let Z=X.wireframe===!0,j=i[D.id];j===void 0&&(j={},i[D.id]=j);let K=R.isInstancedMesh===!0?R.id:0,ft=j[K];ft===void 0&&(ft={},j[K]=ft);let F=ft[N.id];F===void 0&&(F={},ft[N.id]=F);let W=F[Z];return W===void 0&&(W=d(l()),F[Z]=W),W}function d(R){let D=[],N=[],X=[];for(let Z=0;Z<e;Z++)D[Z]=0,N[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:X,object:R,attributes:{},index:null}}function p(R,D,N,X){let Z=r.attributes,j=D.attributes,K=0,ft=N.getAttributes();for(let F in ft)if(ft[F].location>=0){let tt=Z[F],H=j[F];if(H===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),tt===void 0||tt.attribute!==H||H&&tt.data!==H.data)return!0;K++}return r.attributesNum!==K||r.index!==X}function f(R,D,N,X){let Z={},j=D.attributes,K=0,ft=N.getAttributes();for(let F in ft)if(ft[F].location>=0){let tt=j[F];tt===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));let H={};H.attribute=tt,tt&&tt.data&&(H.data=tt.data),Z[F]=H,K++}r.attributes=Z,r.attributesNum=K,r.index=X}function y(){let R=r.newAttributes;for(let D=0,N=R.length;D<N;D++)R[D]=0}function g(R){x(R,0)}function x(R,D){let N=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;N[R]=1,X[R]===0&&(n.enableVertexAttribArray(R),X[R]=1),Z[R]!==D&&(n.vertexAttribDivisor(R,D),Z[R]=D)}function v(){let R=r.newAttributes,D=r.enabledAttributes;for(let N=0,X=D.length;N<X;N++)D[N]!==R[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function w(R,D,N,X,Z,j,K){K===!0?n.vertexAttribIPointer(R,D,N,Z,j):n.vertexAttribPointer(R,D,N,X,Z,j)}function b(R,D,N,X){y();let Z=X.attributes,j=N.getAttributes(),K=D.defaultAttributeValues;for(let ft in j){let F=j[ft];if(F.location>=0){let W=Z[ft];if(W===void 0&&(ft==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),ft==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let tt=W.normalized,H=W.itemSize,rt=t.get(W);if(rt===void 0)continue;let U=rt.buffer,Y=rt.type,yt=rt.bytesPerElement,lt=Y===n.INT||Y===n.UNSIGNED_INT||W.gpuType===Ff;if(W.isInterleavedBufferAttribute){let vt=W.data,Et=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Rt=W.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Tt=0;Tt<F.locationSize;Tt++)x(F.location+Tt,vt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)g(F.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let Tt=0;Tt<F.locationSize;Tt++)w(F.location+Tt,H/F.locationSize,Y,tt,Et*yt,(Rt+H/F.locationSize*Tt)*yt,lt)}else{if(W.isInstancedBufferAttribute){for(let vt=0;vt<F.locationSize;vt++)x(F.location+vt,W.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let vt=0;vt<F.locationSize;vt++)g(F.location+vt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let vt=0;vt<F.locationSize;vt++)w(F.location+vt,H/F.locationSize,Y,tt,H*yt,H/F.locationSize*vt*yt,lt)}}else if(K!==void 0){let tt=K[ft];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(F.location,tt);break;case 3:n.vertexAttrib3fv(F.location,tt);break;case 4:n.vertexAttrib4fv(F.location,tt);break;default:n.vertexAttrib1fv(F.location,tt)}}}}v()}function E(){A();for(let R in i){let D=i[R];for(let N in D){let X=D[N];for(let Z in X){let j=X[Z];for(let K in j)h(j[K].object),delete j[K];delete X[Z]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let N in D){let X=D[N];for(let Z in X){let j=X[Z];for(let K in j)h(j[K].object),delete j[K];delete X[Z]}}delete i[R.id]}function m(R){for(let D in i){let N=i[D];for(let X in N){let Z=N[X];if(Z[R.id]===void 0)continue;let j=Z[R.id];for(let K in j)h(j[K].object),delete j[K];delete Z[R.id]}}}function S(R){for(let D in i){let N=i[D],X=R.isInstancedMesh===!0?R.id:0,Z=N[X];if(Z!==void 0){for(let j in Z){let K=Z[j];for(let ft in K)h(K[ft].object),delete K[ft];delete Z[j]}delete N[X],Object.keys(N).length===0&&delete i[D]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function OT(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function UT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ns&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Zi&&m!==Ui&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:M}}function kT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Rs,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=n.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,w=v*4,b=x.clippingState||null;l.value=b,b=h(f,d,w,p);for(let E=0;E!==w;++E)b[E]=e[E];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let x=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,b=p;w!==y;++w,b+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Hv=256,BT=3,zT=20,ay=256,ly=16,HT=3,GT=new J,VT=new bt,cl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _d(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=GT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(VT));let g=new rl(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hv,sh(t))}_fromTexture(t,e){t.mapping===br||t.mapping===co?this._setSize(t.image.length===0?Hv:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bd(t,!1,!1),i=Math.log2(t)-BT;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=WT(),this._integrationMaterial=$T());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ly);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-HT)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ay*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=XT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function WT(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ay}u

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
	`)}function $T(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ly}},`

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
	`)}function XT(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zT}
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
	`)}function qT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Zc||p===Jc)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new ah(f.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Zc||p===Jc,y=p===br||p===co;if(f||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new cl(n)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return f&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new cl(n)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,p){return p===Zc?d.mapping=br:p===Jc&&(d.mapping=co),d}function l(d){let p=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function YT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ps("WebGLRenderer: "+i+" extension not supported."),s}}}function ZT(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function u(f){let y=f.index,g=f.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,w=g.count>=65535?Ka:Ja,b=new w(Math.ceil(v/3)*6,1),E=b.array;if(y!==null){let m=y.array;x=y.version;for(let S=0,A=0;S<v;S+=3){let T=m[S+0],R=m[S+1],D=m[S+2];E[A++]=T,E[A++]=R,E[A++]=R,E[A++]=D,E[A++]=D,E[A++]=T}}else{x=g.version;for(let m=0,S=0;m<v;m+=3){let A=m+0,T=m+1,R=m+2;E[S++]=A,E[S++]=T,E[S++]=T,E[S++]=R,E[S++]=R,E[S++]=A}}b.version=x;let M=r.get(f);M&&t.remove(M),r.set(f,b)}function d(f){let y=r.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function JT(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function KT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jT(n,t,e){let i=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let A=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*E*4*u),m=new xc(M,b,E,u);m.type=Ui,m.needsUpdate=!0;let S=w*4;for(let T=0;T<u;T++){let R=g[T],D=x[T],N=v[T],X=b*E*4*T;for(let Z=0;Z<R.count;Z++){let j=Z*S;p===!0&&(s.fromBufferAttribute(R,Z),M[X+j+0]=s.x,M[X+j+1]=s.y,M[X+j+2]=s.z,M[X+j+3]=0),f===!0&&(s.fromBufferAttribute(D,Z),M[X+j+4]=s.x,M[X+j+5]=s.y,M[X+j+6]=s.z,M[X+j+7]=0),y===!0&&(s.fromBufferAttribute(N,Z),M[X+j+8]=s.x,M[X+j+9]=s.y,M[X+j+10]=s.z,M[X+j+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new wt(b,E)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function QT(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var tA={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};function eA(n,t,e,i,s,r){let o=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(h,u),p=new zo(-1,1,1,-1,0,1),f=null,y=null,g=!1,x,v=null,w=[],b=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let S=0;S<w.length;S++){let A=w[S];A.setSize&&A.setSize(M,m)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let m=o.width,S=o.height;w.length>0&&a===null&&(a=new In(m,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new In(m,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new yr(m,S),r===!0&&(c.format=tr,c.type=$o)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<w.length;T++){let R=w[T];R.setSize&&R.setSize(m,S),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Qs&&w.length===0)return!1;if(v=m,m!==null){let S=m.width,A=m.height;(o.width!==S||o.height!==A)&&this.setSize(S,A)}return b===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Qs,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),S=(m-E)/1e3;E=m;let A=o,T=a;for(let R=0;R<w.length;R++){let D=w[R];D.enabled!==!1&&(D.render(M,T,A,S),D.needsSwap!==!1&&(A=T,T=T===a?l:a))}if(f!==M.outputColorSpace||y!==M.toneMapping){f=M.outputColorSpace,y=M.toneMapping,u.defines={},Oe.getTransfer(f)===en&&(u.defines.SRGB_TRANSFER="");let R=tA[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(v),M.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cy=new Fi,hy=new yr(1,1),uy=new _c(1),fy=new xc,dy=new hf,py=new Mc,Gv=[],Vv=[],Wv=new Float32Array(16),$v=new Float32Array(9),Xv=new Float32Array(4);function ul(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gv[s];if(r===void 0&&(r=new Float32Array(s),Gv[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ri(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function oi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wd(n,t){let e=Vv[t];e===void 0&&(e=new Int32Array(t),Vv[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function nA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function iA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;n.uniform2fv(this.addr,t),oi(e,t)}}function sA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;n.uniform3fv(this.addr,t),oi(e,t)}}function rA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;n.uniform4fv(this.addr,t),oi(e,t)}}function oA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;Xv.set(i),n.uniformMatrix2fv(this.addr,!1,Xv),oi(e,i)}}function aA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;$v.set(i),n.uniformMatrix3fv(this.addr,!1,$v),oi(e,i)}}function lA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;Wv.set(i),n.uniformMatrix4fv(this.addr,!1,Wv),oi(e,i)}}function cA(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;n.uniform2iv(this.addr,t),oi(e,t)}}function uA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;n.uniform3iv(this.addr,t),oi(e,t)}}function fA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;n.uniform4iv(this.addr,t),oi(e,t)}}function dA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;n.uniform2uiv(this.addr,t),oi(e,t)}}function mA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;n.uniform3uiv(this.addr,t),oi(e,t)}}function gA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;n.uniform4uiv(this.addr,t),oi(e,t)}}function Ed(n){return n.version===0&&(n.compareFunction=a0,n.needsUpdate=!0),n}function xA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ed(hy):r=cy,e.setTexture2D(t||r,s)}function vA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dy,s)}function yA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ed(uy):r=py,e.setTextureCube(t||r,s)}function MA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fy,s)}function _A(n){switch(n){case 5126:return nA;case 35664:return iA;case 35665:return sA;case 35666:return rA;case 35674:return oA;case 35675:return aA;case 35676:return lA;case 5124:case 35670:return cA;case 35667:case 35671:return hA;case 35668:case 35672:return uA;case 35669:case 35673:return fA;case 5125:return dA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return xA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return MA}}function bA(n,t){n.uniform1fv(this.addr,t)}function SA(n,t){let e=ul(t,this.size,2);n.uniform2fv(this.addr,e)}function wA(n,t){let e=ul(t,this.size,3);n.uniform3fv(this.addr,e)}function EA(n,t){let e=ul(t,this.size,4);n.uniform4fv(this.addr,e)}function TA(n,t){let e=ul(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function AA(n,t){let e=ul(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function RA(n,t){let e=ul(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function CA(n,t){n.uniform1iv(this.addr,t)}function IA(n,t){n.uniform2iv(this.addr,t)}function PA(n,t){n.uniform3iv(this.addr,t)}function LA(n,t){n.uniform4iv(this.addr,t)}function DA(n,t){n.uniform1uiv(this.addr,t)}function NA(n,t){n.uniform2uiv(this.addr,t)}function FA(n,t){n.uniform3uiv(this.addr,t)}function OA(n,t){n.uniform4uiv(this.addr,t)}function UA(n,t,e){let i=this.cache,s=t.length,r=wd(e,s);ri(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ed(hy):o=cy;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function kA(n,t,e){let i=this.cache,s=t.length,r=wd(e,s);ri(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dy,r[o])}function BA(n,t,e){let i=this.cache,s=t.length,r=wd(e,s);ri(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ed(uy):o=py;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function zA(n,t,e){let i=this.cache,s=t.length,r=wd(e,s);ri(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fy,r[o])}function HA(n){switch(n){case 5126:return bA;case 35664:return SA;case 35665:return wA;case 35666:return EA;case 35674:return TA;case 35675:return AA;case 35676:return RA;case 5124:case 35670:return CA;case 35667:case 35671:return IA;case 35668:case 35672:return PA;case 35669:case 35673:return LA;case 5125:return DA;case 36294:return NA;case 36295:return FA;case 36296:return OA;case 35678:case 36198:case 36298:case 36306:case 35682:return UA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return zA}}var _0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_A(e.type)}},b0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HA(e.type)}},S0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},v0=/(\w+)(\])?(\[|\.)?/g;function qv(n,t){n.seq.push(t),n.map[t.id]=t}function GA(n,t,e){let i=n.name,s=i.length;for(v0.lastIndex=0;;){let r=v0.exec(i),o=v0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qv(e,c===void 0?new _0(a,n,t):new b0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new S0(a),qv(e,u)),e=u}}}var ll=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);GA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yv(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var VA=37297,WA=0;function $A(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zv=new Se;function XA(n){Oe._getMatrix(Zv,Oe.workingColorSpace,n);let t=`mat3( ${Zv.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case pc:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jv(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$A(n.getShaderSource(t),a)}else return r}function qA(n,t){let e=XA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YA={[Vc]:"Linear",[Wc]:"Reinhard",[$c]:"Cineon",[Xc]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Vo]:"Custom"};function ZA(n,t){let e=YA[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Md=new J;function JA(){Oe.getLuminanceCoefficients(Md);let n=Md.x.toFixed(4),t=Md.y.toFixed(4),e=Md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oh).join(`
`)}function jA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function QA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oh(n){return n!==""}function Kv(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jv(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function w0(n){return n.replace(t3,e3)}function e3(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return w0(e)}var n3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qv(n){return n.replace(n3,i3)}function i3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ty(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var s3={[Ho]:"SHADOWMAP_TYPE_PCF",[ol]:"SHADOWMAP_TYPE_VSM"};function r3(n){return s3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o3={[co]:"ENVMAP_MODE_REFRACTION"};function a3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":o3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l3={[Df]:"ENVMAP_BLENDING_MULTIPLY",[mv]:"ENVMAP_BLENDING_MIX",[gv]:"ENVMAP_BLENDING_ADD"};function c3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":l3[n.combine]||"ENVMAP_BLENDING_NONE"}function h3(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=r3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a3(e),u=c3(e),d=KA(e),p=jA(r),f=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oh).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oh).join(`
`),g.length>0&&(g+=`
`)):(y=[ty(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oh).join(`
`),g=[ty(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qs?"#define TONE_MAPPING":"",e.toneMapping!==Qs?ye.tonemapping_pars_fragment:"",e.toneMapping!==Qs?ZA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,qA("linearToOutputTexel",e.outputColorSpace),JA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oh).join(`
`)),o=w0(o),o=Kv(o,e),o=jv(o,e),a=w0(a),a=Kv(a,e),a=jv(a,e),o=Qv(o),a=Qv(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===c0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===c0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+o,w=x+g+a,b=Yv(s,s.VERTEX_SHADER,v),E=Yv(s,s.FRAGMENT_SHADER,w);s.attachShader(f,b),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(T){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(f)||"",D=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",X=R.trim(),Z=D.trim(),j=N.trim(),K=!0,ft=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,E);else{let F=Jv(s,b,"vertex"),W=Jv(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+X+`
`+F+`
`+W)}else X!==""?ce("WebGLProgram: Program Info Log:",X):(Z===""||j==="")&&(ft=!1);ft&&(T.diagnostics={runnable:K,programLog:X,vertexShader:{log:Z,prefix:y},fragmentShader:{log:j,prefix:g}})}s.deleteShader(b),s.deleteShader(E),m=new ll(s,f),S=QA(s,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,VA)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WA++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=E,this}var u3=0,E0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new T0(t),e.set(t,i)),i}},T0=class{constructor(t){this.id=u3++,this.code=t,this.usedTimes=0}};function f3(n){return n===ho||n===eh||n===nh}function d3(n,t,e,i,s,r){let o=new vc,a=new E0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,S,A,T,R,D){let N=T.fog,X=R.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,K=t.get(m.envMap||Z,j),ft=d[m.type],F=i.precision;m.precision!==null&&(F=i.getMaxPrecision(m.precision),F!==m.precision&&ce("WebGLProgram.getParameters:",m.precision,"not supported, using",F,"instead."));let W=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tt=W!==void 0?W.length:0,H=0;X.morphAttributes.position!==void 0&&(H=1),X.morphAttributes.normal!==void 0&&(H=2),X.morphAttributes.color!==void 0&&(H=3);let rt,U,Y,yt;if(ft){let ut=nr[ft];rt=ut.vertexShader,U=ut.fragmentShader}else{rt=m.vertexShader,U=m.fragmentShader;let ut=a.getVertexShaderStage(m),Ft=a.getFragmentShaderStage(m);a.update(m,ut,Ft),Y=ut.id,yt=Ft.id}let lt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Et=R.isInstancedMesh===!0,Rt=R.isBatchedMesh===!0,Tt=!!m.map,Gt=!!m.matcap,Qt=!!K,_t=Qt&&K.isPMREMTexture===!0,Pt=!!m.aoMap,Lt=!!m.lightMap,Vt=!!m.bumpMap&&m.wireframe===!1,Dt=!!m.normalMap,pe=!!m.displacementMap,Zt=!!m.emissiveMap,Me=!!m.metalnessMap,Re=!!m.roughnessMap,Ce=m.anisotropy>0,et=m.clearcoat>0,qe=m.diffuseRoughness>0,be=m.dispersion>0,Be=m.retroreflectivity>0,Ot=m.iridescence>0,an=m.sheen>0,te=m.transmission>0,le=Ce&&!!m.anisotropyMap,G=et&&!!m.clearcoatMap,P=et&&!!m.clearcoatNormalMap,pt=et&&!!m.clearcoatRoughnessMap,At=qe&&!!m.diffuseRoughnessMap,St=Ot&&!!m.iridescenceMap,Nt=Ot&&!!m.iridescenceThicknessMap,Ut=an&&!!m.sheenColorMap,k=an&&!!m.sheenRoughnessMap,$=!!m.specularMap,Q=!!m.specularColorMap,ot=!!m.specularIntensityMap,O=te&&!!m.transmissionMap,nt=te&&!!m.thicknessMap,st=!!m.gradientMap,at=!!m.alphaMap,C=m.alphaTest>0,B=!!m.alphaHash,V=!!m.extensions,z=Qs;m.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(z=n.toneMapping);let ht=_t?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ct={shaderID:ft,shaderType:m.type,shaderName:m.name,vertexShader:rt,fragmentShader:U,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:yt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:F,batching:Rt,batchingColor:Rt&&R._colorsTexture!==null,instancing:Et,instancingColor:Et&&R.instanceColor!==null,instancingMorph:Et&&R.morphTexture!==null,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Tt,matcap:Gt,envMap:Qt,envMapMode:Qt&&K.mapping,envMapPMREM:_t,envMapMaxLod:_t?ht.length-1:null,envMapSize:_t?ht[0].width:null,aoMap:Pt,lightMap:Lt,bumpMap:Vt,normalMap:Dt,displacementMap:pe,emissiveMap:Zt,normalMapObjectSpace:Dt&&m.normalMapType===yv,normalMapTangentSpace:Dt&&m.normalMapType===ih,packedNormalMap:Dt&&m.normalMapType===ih&&f3(m.normalMap.format),metalnessMap:Me,roughnessMap:Re,anisotropy:Ce,anisotropyMap:le,clearcoat:et,clearcoatMap:G,clearcoatNormalMap:P,clearcoatRoughnessMap:pt,diffuseRoughness:qe,diffuseRoughnessMap:At,dispersion:be,retroreflection:Be,iridescence:Ot,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:an,sheenColorMap:Ut,sheenRoughnessMap:k,specularMap:$,specularColorMap:Q,specularIntensityMap:ot,transmission:te,transmissionMap:O,thicknessMap:nt,gradientMap:st,opaque:m.transparent===!1&&m.blending===lo&&m.alphaToCoverage===!1,alphaMap:at,alphaTest:C,alphaHash:B,combine:m.combine,mapUv:Tt&&p(m.map.channel),aoMapUv:Pt&&p(m.aoMap.channel),lightMapUv:Lt&&p(m.lightMap.channel),bumpMapUv:Vt&&p(m.bumpMap.channel),normalMapUv:Dt&&p(m.normalMap.channel),displacementMapUv:pe&&p(m.displacementMap.channel),emissiveMapUv:Zt&&p(m.emissiveMap.channel),metalnessMapUv:Me&&p(m.metalnessMap.channel),roughnessMapUv:Re&&p(m.roughnessMap.channel),anisotropyMapUv:le&&p(m.anisotropyMap.channel),clearcoatMapUv:G&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:St&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:k&&p(m.sheenRoughnessMap.channel),specularMapUv:$&&p(m.specularMap.channel),specularColorMapUv:Q&&p(m.specularColorMap.channel),specularIntensityMapUv:ot&&p(m.specularIntensityMap.channel),transmissionMapUv:O&&p(m.transmissionMap.channel),thicknessMapUv:nt&&p(m.thicknessMap.channel),alphaMapUv:at&&p(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Dt||Ce),vertexNormals:!!X.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!X.attributes.uv&&(Tt||at),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||X.attributes.normal===void 0&&Dt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:H,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:Tt&&m.map.isVideoTexture===!0&&Oe.getTransfer(m.map.colorSpace)===en,decodeVideoTextureEmissive:Zt&&m.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(m.emissiveMap.colorSpace)===en,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ze,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:V&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&m.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function y(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)S.push(A),S.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let S=d[m.type],A;if(S){let T=nr[S];A=Er.clone(T.uniforms)}else A=m.uniforms;return A}function w(m,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new h3(n,S,m,s),c.push(A),h.set(S,A)),A}function b(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:M}}function p3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function m3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ey(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ny(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,y,g,x){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},n[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),t++,v}function l(d,p,f,y,g,x,v){v.reversedDepth===!0&&(g=-g);let w=a(d,p,f,y,g,x);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(d,p,f,y,g,x){let v=a(d,p,f,y,g,x);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||m3),i.length>1&&i.sort(p||ey),s.length>1&&s.sort(p||ey)}function u(){for(let d=t,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function g3(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ny,n.set(i,[o])):s>=r.length?(o=new ny,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function x3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new bt};break;case"SpotLight":e={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function v3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var y3=0;function M3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _3(n){let t=new x3,e=v3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Qe,o=new Qe;function a(c){let h=0,u=0,d=0,p=0,f=0,y=0,g=0,x=0,v=0,w=0,b=0,E=0,M=0,m=0,S=0,A=0;c.sort(M3);for(let R=0,D=c.length;R<D;R++){let N=c[R],X=N.color,Z=N.intensity,j=N.distance,K=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ho?K=N.shadow.map.texture:K=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*Z,u+=X.g*Z,d+=X.b*Z;else if(N.isSunLight){let ft=t.get(N);if(ft.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[f]=W,i.sunShadowMap[f]=K;let tt=F.getViewportCount();for(let H=0;H<tt;H++)i.sunShadowMatrix[y+H]=F.getMatrix(H),i.sunShadowCascade[y+H]=F._cascadeData[H];y+=tt,f++}i.sun[p]=ft,p++}else if(N.isDirectionalLight){let ft=t.get(N);if(ft.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=N.shadow.matrix,E++}i.directional[g]=ft,g++}else if(N.isSpotLight){let ft=t.get(N);ft.position.setFromMatrixPosition(N.matrixWorld),ft.color.copy(X).multiplyScalar(Z),ft.distance=j,ft.coneCos=Math.cos(N.angle),ft.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ft.decay=N.decay,i.spot[v]=ft;let F=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,F.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[v]=F.matrix,N.castShadow){let W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=K,m++}v++}else if(N.isRectAreaLight){let ft=t.get(N);ft.color.copy(X).multiplyScalar(Z),ft.halfWidth.set(N.width*.5,0,0),ft.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=ft,w++}else if(N.isPointLight){let ft=t.get(N);if(ft.color.copy(N.color).multiplyScalar(N.intensity),ft.distance=N.distance,ft.decay=N.decay,N.castShadow){let F=N.shadow,W=e.get(N);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=K,i.pointShadowMatrix[x]=N.shadow.matrix,M++}i.point[x]=ft,x++}else if(N.isHemisphereLight){let ft=t.get(N);ft.skyColor.copy(N.color).multiplyScalar(Z),ft.groundColor.copy(N.groundColor).multiplyScalar(Z),i.hemi[b]=ft,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==w||T.hemiLength!==b||T.numSunShadows!==f||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,T.sunLength=p,T.directionalLength=g,T.pointLength=x,T.spotLength=v,T.rectAreaLength=w,T.hemiLength=b,T.numSunShadows=f,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=S,i.version=y3++)}function l(c,h){let u=0,d=0,p=0,f=0,y=0,g=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),u++}else if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(b.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function iy(n){let t=new _3(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function b3(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new iy(n),t.set(s,[a])):r>=o.length?(a=new iy(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w3=`uniform sampler2D shadow_pass;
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
}`,E3=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],T3=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],sy=new Qe,rh=new J,y0=new J;function A3(n,t,e){let i=new to,s=new wt,r=new wt,o=new gn,a=new Mf,l=new _f,c={},h=e.maxTextureSize,u={[ao]:Pn,[Pn]:ao,[ze]:ze},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:S3,fragmentShader:w3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new we;f.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let x=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===J1&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(_r),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==this.type;N&&m.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=M.length;X<Z;X++){let j=M[X],K=j.shadow;if(K===void 0){ce("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ft=K.getFrameExtents();s.multiply(ft),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,K.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=F,K.map===null||N===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ol){if(j.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new In(s.x,s.y,{format:ho,type:zn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new yr(s.x,s.y,Ui),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=Zs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Cn,K.map.depthTexture.magFilter=Cn}else j.isPointLight?(K.map=new ah(s.x),K.map.depthTexture=new _c(s.x,Cs)):(K.map=new In(s.x,s.y),K.map.depthTexture=new yr(s.x,s.y,Cs)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=Zs,this.type===Ho?(K.map.depthTexture.compareFunction=F?o0:r0,K.map.depthTexture.minFilter=xi,K.map.depthTexture.magFilter=xi):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Cn,K.map.depthTexture.magFilter=Cn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let W=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,S);let tt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:S.layers;for(let H=0;H<W;H++){let rt=K.getCamera(H);if(j.isPointLight){let U=K.camera,Y=K.matrix,yt=j.distance||U.far;yt!==U.far&&(U.far=yt,U.updateProjectionMatrix()),rh.setFromMatrixPosition(j.matrixWorld),U.position.copy(rh),y0.copy(U.position),y0.add(E3[H]),U.up.copy(T3[H]),U.lookAt(y0),U.updateMatrixWorld(),Y.makeTranslation(-rh.x,-rh.y,-rh.z),sy.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K._frustum.setFromProjectionMatrix(sy,U.coordinateSystem,U.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,H),n.clear();else{H===0&&(n.setRenderTarget(K.map),n.clear());let U=K.getViewport(H);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),D.viewport(o)}i=K.getFrustum(H),b(m,S,rt,j,tt,this.type)}K.isPointLightShadow!==!0&&this.type===ol&&v(K,S),K.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(A,T,R)};function v(M,m){let S=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(s.x,s.y,{format:ho,type:zn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,S,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,S,p,y,null)}function w(M,m,S,A){let T=null,R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=T.uuid,N=m.uuid,X=c[D];X===void 0&&(X={},c[D]=X);let Z=X[N];Z===void 0&&(Z=T.clone(),X[N]=Z,m.addEventListener("dispose",E)),T=Z}if(T.visible=m.visible,T.wireframe=m.wireframe,A===ol?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:u[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=S}return T}function b(M,m,S,A,T,R){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ol)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let X=t.update(M),Z=M.material;if(Array.isArray(Z)){let j=X.groups;for(let K=0,ft=j.length;K<ft;K++){let F=j[K],W=Z[F.materialIndex];if(W&&W.visible){let tt=w(M,W,A,R);M.onBeforeShadow(n,M,m,S,X,tt,F),n.renderBufferDirect(S,null,X,tt,M,F),M.onAfterShadow(n,M,m,S,X,tt,F)}}}else if(Z.visible){let j=w(M,Z,A,R);M.onBeforeShadow(n,M,m,S,X,j,null),n.renderBufferDirect(S,null,X,j,M,null),M.onAfterShadow(n,M,m,S,X,j,null)}}let N=M.children;for(let X=0,Z=N.length;X<Z;X++)b(N[X],m,S,A,T,R)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let A=c[S],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function R3(n,t){function e(){let O=!1,nt=new gn,st=null,at=new gn(0,0,0,0);return{setMask:function(C){st!==C&&!O&&(n.colorMask(C,C,C,C),st=C)},setLocked:function(C){O=C},setClear:function(C,B,V,z,ht){ht===!0&&(C*=z,B*=z,V*=z),nt.set(C,B,V,z),at.equals(nt)===!1&&(n.clearColor(C,B,V,z),at.copy(nt))},reset:function(){O=!1,st=null,at.set(-1,0,0,0)}}}function i(){let O=!1,nt=!1,st=null,at=null,C=null;return{setReversed:function(B){if(nt!==B){let V=t.get("EXT_clip_control");B?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),nt=B;let z=C;C=null,this.setClear(z)}},getReversed:function(){return nt},setTest:function(B){B?vt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(B){st!==B&&!O&&(n.depthMask(B),st=B)},setFunc:function(B){if(nt&&(B=Cv[B]),at!==B){switch(B){case ju:n.depthFunc(n.NEVER);break;case Qu:n.depthFunc(n.ALWAYS);break;case tf:n.depthFunc(n.LESS);break;case Wa:n.depthFunc(n.LEQUAL);break;case ef:n.depthFunc(n.EQUAL);break;case nf:n.depthFunc(n.GEQUAL);break;case sf:n.depthFunc(n.GREATER);break;case rf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=B}},setLocked:function(B){O=B},setClear:function(B){C!==B&&(C=B,nt&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,st=null,at=null,C=null,nt=!1}}}function s(){let O=!1,nt=null,st=null,at=null,C=null,B=null,V=null,z=null,ht=null;return{setTest:function(ct){O||(ct?vt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(ct){nt!==ct&&!O&&(n.stencilMask(ct),nt=ct)},setFunc:function(ct,ut,Ft){(st!==ct||at!==ut||C!==Ft)&&(n.stencilFunc(ct,ut,Ft),st=ct,at=ut,C=Ft)},setOp:function(ct,ut,Ft){(B!==ct||V!==ut||z!==Ft)&&(n.stencilOp(ct,ut,Ft),B=ct,V=ut,z=Ft)},setLocked:function(ct){O=ct},setClear:function(ct){ht!==ct&&(n.clearStencil(ct),ht=ct)},reset:function(){O=!1,nt=null,st=null,at=null,C=null,B=null,V=null,z=null,ht=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],y=null,g=!1,x=null,v=null,w=null,b=null,E=null,M=null,m=null,S=new bt(0,0,0),A=0,T=!1,R=null,D=null,N=null,X=null,Z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ft=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=ft>=1):F.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=ft>=2);let W=null,tt={},H=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),U=new gn().fromArray(H),Y=new gn().fromArray(rt);function yt(O,nt,st,at){let C=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<st;V++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,C):n.texImage2D(nt+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,C);return B}let lt={};lt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),o.setFunc(Wa),Dt(!1),pe(Xm),vt(n.CULL_FACE),Lt(_r);function vt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Et(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Rt(O,nt){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===nt&&d[n.READ_FRAMEBUFFER]===nt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,nt),d[n.DRAW_FRAMEBUFFER]=nt,d[n.READ_FRAMEBUFFER]=nt,!0):d[O]===nt?!1:(n.bindFramebuffer(O,nt),d[O]=nt,!0)}function Tt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function Gt(O,nt){let st=f,at=!1;if(O){st=p.get(nt),st===void 0&&(st=[],p.set(nt,st));let C=O.textures;if(st.length!==C.length||st[0]!==n.COLOR_ATTACHMENT0){for(let B=0,V=C.length;B<V;B++)st[B]=n.COLOR_ATTACHMENT0+B;st.length=C.length,at=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,at=!0);at&&n.drawBuffers(st)}function Qt(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let _t={[Go]:n.FUNC_ADD,[j1]:n.FUNC_SUBTRACT,[Q1]:n.FUNC_REVERSE_SUBTRACT};_t[tv]=n.MIN,_t[ev]=n.MAX;let Pt={[nv]:n.ZERO,[iv]:n.ONE,[sv]:n.SRC_COLOR,[Zm]:n.SRC_ALPHA,[hv]:n.SRC_ALPHA_SATURATE,[lv]:n.DST_COLOR,[ov]:n.DST_ALPHA,[rv]:n.ONE_MINUS_SRC_COLOR,[Jm]:n.ONE_MINUS_SRC_ALPHA,[cv]:n.ONE_MINUS_DST_COLOR,[av]:n.ONE_MINUS_DST_ALPHA,[uv]:n.CONSTANT_COLOR,[fv]:n.ONE_MINUS_CONSTANT_COLOR,[dv]:n.CONSTANT_ALPHA,[pv]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(O,nt,st,at,C,B,V,z,ht,ct){if(O===_r){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),O!==K1){if(O!==x||ct!==T){if((v!==Go||E!==Go)&&(n.blendEquation(n.FUNC_ADD),v=Go,E=Go),ct)switch(O){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case qm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ym:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",O);break}else switch(O){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qm:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ym:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",O);break}w=null,b=null,M=null,m=null,S.set(0,0,0),A=0,x=O,T=ct}return}C=C||nt,B=B||st,V=V||at,(nt!==v||C!==E)&&(n.blendEquationSeparate(_t[nt],_t[C]),v=nt,E=C),(st!==w||at!==b||B!==M||V!==m)&&(n.blendFuncSeparate(Pt[st],Pt[at],Pt[B],Pt[V]),w=st,b=at,M=B,m=V),(z.equals(S)===!1||ht!==A)&&(n.blendColor(z.r,z.g,z.b,ht),S.copy(z),A=ht),x=O,T=!1}function Vt(O,nt){O.side===ze?Et(n.CULL_FACE):vt(n.CULL_FACE);let st=O.side===Pn;nt&&(st=!st),Dt(st),O.blending===lo&&O.transparent===!1?Lt(_r):Lt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let at=O.stencilWrite;a.setTest(at),at&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(O){R!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),R=O)}function pe(O){O!==Y1?(vt(n.CULL_FACE),O!==D&&(O===Xm?n.cullFace(n.BACK):O===Z1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),D=O}function Zt(O){O!==N&&(K&&n.lineWidth(O),N=O)}function Me(O,nt,st){O?(vt(n.POLYGON_OFFSET_FILL),(X!==nt||Z!==st)&&(X=nt,Z=st,o.getReversed()&&(nt=-nt,st=-st),n.polygonOffset(nt,st))):Et(n.POLYGON_OFFSET_FILL)}function Re(O){O?vt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Ce(O){O===void 0&&(O=n.TEXTURE0+j-1),W!==O&&(n.activeTexture(O),W=O)}function et(O,nt,st){st===void 0&&(W===null?st=n.TEXTURE0+j-1:st=W);let at=tt[st];at===void 0&&(at={type:void 0,texture:void 0},tt[st]=at),(at.type!==O||at.texture!==nt)&&(W!==st&&(n.activeTexture(st),W=st),n.bindTexture(O,nt||lt[O]),at.type=O,at.texture=nt)}function qe(){let O=tt[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function an(){try{n.texSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function G(){try{n.texStorage2D(...arguments)}catch(O){de("WebGLState:",O)}}function P(){try{n.texStorage3D(...arguments)}catch(O){de("WebGLState:",O)}}function pt(){try{n.texImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function At(){try{n.texImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function St(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function Nt(O,nt){u[O]!==nt&&(n.pixelStorei(O,nt),u[O]=nt)}function Ut(O){U.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),U.copy(O))}function k(O){Y.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function $(O,nt){let st=c.get(nt);st===void 0&&(st=new WeakMap,c.set(nt,st));let at=st.get(O);at===void 0&&(at=n.getUniformBlockIndex(nt,O.name),n.uniformBlockBinding(nt,at,at),st.set(O,at))}function Q(O,nt,st){let C=c.get(nt).get(O);l[C]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,C,st),l[C]=st)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,tt={},d={},l={},p=new WeakMap,f=[],y=null,g=!1,x=null,v=null,w=null,b=null,E=null,M=null,m=null,S=new bt(0,0,0),A=0,T=!1,R=null,D=null,N=null,X=null,Z=null,U.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Et,bindFramebuffer:Rt,getBoundFramebuffer:Tt,drawBuffers:Gt,useProgram:Qt,setBlending:Lt,setMaterial:Vt,setFlipSided:Dt,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:Me,setScissorTest:Re,activeTexture:Ce,bindTexture:et,unbindTexture:qe,compressedTexImage2D:be,compressedTexImage3D:Be,texImage2D:pt,texImage3D:At,pixelStorei:Nt,getParameter:St,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:G,texStorage3D:P,texSubImage2D:Ot,texSubImage3D:an,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:Ut,viewport:k,reset:ot}}function C3(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,y=new FinalizationRegistry(G=>f.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(G,P){return g?new OffscreenCanvas(G,P):mc("canvas")}function v(G,P,pt){let At=1,St=le(G);if((St.width>pt||St.height>pt)&&(At=pt/Math.max(St.width,St.height)),At<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Nt=Math.floor(At*St.width),Ut=Math.floor(At*St.height);d===void 0&&(d=x(Nt,Ut));let k=P?x(Nt,Ut):d;return k.width=Nt,k.height=Ut,k.getContext("2d").drawImage(G,0,0,Nt,Ut),ce("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Nt+"x"+Ut+")."),k}else return"data"in G&&ce("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),G;return G}function w(G){return G.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function b(G){n.generateMipmap(G)}function E(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,P,pt,At,St,Nt=!1){if(G!==null){if(n[G]!==void 0)return n[G];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ut;At&&(Ut=t.get("EXT_texture_norm16"),Ut||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=P;if(P===n.RED&&(pt===n.FLOAT&&(k=n.R32F),pt===n.HALF_FLOAT&&(k=n.R16F),pt===n.UNSIGNED_BYTE&&(k=n.R8),pt===n.UNSIGNED_SHORT&&Ut&&(k=Ut.R16_EXT),pt===n.SHORT&&Ut&&(k=Ut.R16_SNORM_EXT)),P===n.RED_INTEGER&&(pt===n.UNSIGNED_BYTE&&(k=n.R8UI),pt===n.UNSIGNED_SHORT&&(k=n.R16UI),pt===n.UNSIGNED_INT&&(k=n.R32UI),pt===n.BYTE&&(k=n.R8I),pt===n.SHORT&&(k=n.R16I),pt===n.INT&&(k=n.R32I)),P===n.RG&&(pt===n.FLOAT&&(k=n.RG32F),pt===n.HALF_FLOAT&&(k=n.RG16F),pt===n.UNSIGNED_BYTE&&(k=n.RG8),pt===n.UNSIGNED_SHORT&&Ut&&(k=Ut.RG16_EXT),pt===n.SHORT&&Ut&&(k=Ut.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(pt===n.UNSIGNED_BYTE&&(k=n.RG8UI),pt===n.UNSIGNED_SHORT&&(k=n.RG16UI),pt===n.UNSIGNED_INT&&(k=n.RG32UI),pt===n.BYTE&&(k=n.RG8I),pt===n.SHORT&&(k=n.RG16I),pt===n.INT&&(k=n.RG32I)),P===n.RGB_INTEGER&&(pt===n.UNSIGNED_BYTE&&(k=n.RGB8UI),pt===n.UNSIGNED_SHORT&&(k=n.RGB16UI),pt===n.UNSIGNED_INT&&(k=n.RGB32UI),pt===n.BYTE&&(k=n.RGB8I),pt===n.SHORT&&(k=n.RGB16I),pt===n.INT&&(k=n.RGB32I)),P===n.RGBA_INTEGER&&(pt===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),pt===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),pt===n.UNSIGNED_INT&&(k=n.RGBA32UI),pt===n.BYTE&&(k=n.RGBA8I),pt===n.SHORT&&(k=n.RGBA16I),pt===n.INT&&(k=n.RGBA32I)),P===n.RGB&&(pt===n.UNSIGNED_SHORT&&Ut&&(k=Ut.RGB16_EXT),pt===n.SHORT&&Ut&&(k=Ut.RGB16_SNORM_EXT),pt===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),pt===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),P===n.RGBA){let $=Nt?pc:Oe.getTransfer(St);pt===n.FLOAT&&(k=n.RGBA32F),pt===n.HALF_FLOAT&&(k=n.RGBA16F),pt===n.UNSIGNED_BYTE&&(k=$===en?n.SRGB8_ALPHA8:n.RGBA8),pt===n.UNSIGNED_SHORT&&Ut&&(k=Ut.RGBA16_EXT),pt===n.SHORT&&Ut&&(k=Ut.RGBA16_SNORM_EXT),pt===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),pt===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function m(G,P){let pt;return G?P===null||P===Cs||P===$o?pt=n.DEPTH24_STENCIL8:P===Ui?pt=n.DEPTH32F_STENCIL8:P===al&&(pt=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Cs||P===$o?pt=n.DEPTH_COMPONENT24:P===Ui?pt=n.DEPTH_COMPONENT32F:P===al&&(pt=n.DEPTH_COMPONENT16),pt}function S(G,P){return w(G)===!0||G.isFramebufferTexture&&G.minFilter!==Cn&&G.minFilter!==xi?Math.log2(Math.max(P.width,P.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?P.mipmaps.length:1}function A(G){let P=new WeakRef(G);i.get(G).__ref=P,f.add(P),y.register(G,P,P)}function T(G){let P=i.get(G).__ref;P!==void 0&&(f.delete(P),y.unregister(P))}function R(G){N(G.target)}function D(G){X(G.target)}function N(G){G.removeEventListener("dispose",R),T(G),j(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function X(G){G.removeEventListener("dispose",D),T(G),ft(G)}function Z(){for(let G of f){let P=G.deref();P!==void 0&&(P.isRenderTarget===!0?X(P):N(P))}f.clear(),u.clear()}function j(G){let P=i.get(G);if(P.__webglInit===void 0)return;let pt=G.source,At=p.get(pt);if(At){let St=At[P.__cacheKey];St.usedTimes--,St.usedTimes===0&&K(G),Object.keys(At).length===0&&p.delete(pt)}i.remove(G)}function K(G){let P=i.get(G);n.deleteTexture(P.__webglTexture);let pt=G.source,At=p.get(pt);delete At[P.__cacheKey],o.memory.textures--}function ft(G){let P=i.get(G);P.__depthDisposeCallback&&P.__depthDisposeCallback();let pt=G.depthTexture;if(pt&&pt.renderTarget===G&&N(pt),G.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(P.__webglFramebuffer[St]))for(let Nt=0;Nt<P.__webglFramebuffer[St].length;Nt++)n.deleteFramebuffer(P.__webglFramebuffer[St][Nt]);else n.deleteFramebuffer(P.__webglFramebuffer[St]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[St])}else{if(Array.isArray(P.__webglFramebuffer))for(let St=0;St<P.__webglFramebuffer.length;St++)n.deleteFramebuffer(P.__webglFramebuffer[St]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let St=0;St<P.__webglColorRenderbuffer.length;St++)P.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[St]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let At=G.textures;for(let St=0,Nt=At.length;St<Nt;St++){let Ut=i.get(At[St]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),o.memory.textures--),i.remove(At[St])}i.remove(G)}let F=0;function W(){F=0}function tt(){return F}function H(G){F=G}function rt(){let G=F;return G>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,G}function U(G){let P=[];return P.push(G.wrapS),P.push(G.wrapT),P.push(G.wrapR||0),P.push(G.magFilter),P.push(G.minFilter),P.push(G.anisotropy),P.push(G.internalFormat),P.push(G.format),P.push(G.type),P.push(G.generateMipmaps),P.push(G.mipmapsAutoUpdate),P.push(G.premultiplyAlpha),P.push(G.flipY),P.push(G.unpackAlignment),P.push(G.colorSpace),P.join()}function Y(G,P){let pt=i.get(G);if(G.isVideoTexture&&an(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&pt.__version!==G.version){let At=G.image;if(At===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(pt,G,P);return}}else G.isExternalTexture&&(pt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture,n.TEXTURE0+P)}function yt(G,P){let pt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&pt.__version!==G.version){Lt(pt,G,P);return}else G.isExternalTexture&&(pt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,pt.__webglTexture,n.TEXTURE0+P)}function lt(G,P){let pt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&pt.__version!==G.version){Lt(pt,G,P);return}e.bindTexture(n.TEXTURE_3D,pt.__webglTexture,n.TEXTURE0+P)}function vt(G,P){let pt=i.get(G);if(G.version>0&&pt.__version!==G.version){Vt(pt,G,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture,n.TEXTURE0+P)}let Et={[Ys]:n.REPEAT,[Xs]:n.CLAMP_TO_EDGE,[of]:n.MIRRORED_REPEAT},Rt={[Cn]:n.NEAREST,[Nf]:n.NEAREST_MIPMAP_NEAREST,[jm]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[xv]:n.LINEAR_MIPMAP_NEAREST,[Wo]:n.LINEAR_MIPMAP_LINEAR},Tt={[_v]:n.NEVER,[a0]:n.ALWAYS,[bv]:n.LESS,[r0]:n.LEQUAL,[Sv]:n.EQUAL,[o0]:n.GEQUAL,[wv]:n.GREATER,[Ev]:n.NOTEQUAL};function Gt(G,P){let pt=P.magFilter,At=P.minFilter;if(P.type===Ui&&P.format!==Zs&&P.format!==tr&&t.has("OES_texture_float_linear")===!1&&((pt!==Cn||At!==Cn&&At!==Nf)&&ps("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),pt=Cn,At=At!==Cn&&At!==xi&&P.mipmaps.length>0?Nf:Cn),n.texParameteri(G,n.TEXTURE_WRAP_S,Et[P.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,Et[P.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,Et[P.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Rt[pt]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Rt[At]),P.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Tt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Cn||P.minFilter!==jm&&P.minFilter!==Wo||P.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Qt(G,P){let pt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,P.addEventListener("dispose",R),A(P));let At=P.source,St=p.get(At);St===void 0&&(St={},p.set(At,St));let Nt=U(P);if(Nt!==G.__cacheKey){St[Nt]===void 0&&(St[Nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,pt=!0),St[Nt].usedTimes++;let Ut=St[G.__cacheKey];Ut!==void 0&&(St[G.__cacheKey].usedTimes--,Ut.usedTimes===0&&K(P)),G.__cacheKey=Nt,G.__webglTexture=St[Nt].texture}return pt}function _t(G,P,pt){return Math.floor(Math.floor(G/pt)/P)}function Pt(G,P,pt,At){let Nt=G.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,pt,At,P.data);else{Nt.sort((ot,O)=>ot.start-O.start);let Ut=0;for(let ot=1;ot<Nt.length;ot++){let O=Nt[Ut],nt=Nt[ot],st=O.start+O.count,at=_t(nt.start,P.width,4),C=_t(O.start,P.width,4);nt.start<=st+1&&at===C&&_t(nt.start+nt.count-1,P.width,4)===at?O.count=Math.max(O.count,nt.start+nt.count-O.start):(++Ut,Nt[Ut]=nt)}Nt.length=Ut+1;let k=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),Q=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let ot=0,O=Nt.length;ot<O;ot++){let nt=Nt[ot],st=Math.floor(nt.start/4),at=Math.ceil(nt.count/4),C=st%P.width,B=Math.floor(st/P.width),V=at,z=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,C),e.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,C,B,V,z,pt,At,P.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,k),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,Q)}}function Lt(G,P,pt){let At=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(At=n.TEXTURE_3D);let St=Qt(G,P),Nt=P.source;e.bindTexture(At,G.__webglTexture,n.TEXTURE0+pt);let Ut=i.get(Nt);if(Nt.version!==Ut.__version||St===!0){if(e.activeTexture(n.TEXTURE0+pt),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let z=Oe.getPrimaries(Oe.workingColorSpace),ht=P.colorSpace===Sr?null:Oe.getPrimaries(P.colorSpace),ct=P.colorSpace===Sr||z===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let $=v(P.image,!1,s.maxTextureSize);$=te(P,$);let Q=r.convert(P.format,P.colorSpace),ot=r.convert(P.type),O=M(P.internalFormat,Q,ot,P.normalized,P.colorSpace,P.isVideoTexture);Gt(At,P);let nt,st=P.mipmaps,at=P.isVideoTexture!==!0,C=Ut.__version===void 0||St===!0,B=Nt.dataReady,V=S(P,$);if(P.isDepthTexture)O=m(P.format===tr,P.type),C&&(at?e.texStorage2D(n.TEXTURE_2D,1,O,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,O,$.width,$.height,0,Q,ot,null));else if(P.isDataTexture)if(st.length>0){at&&C&&e.texStorage2D(n.TEXTURE_2D,V,O,st[0].width,st[0].height);for(let z=0,ht=st.length;z<ht;z++)nt=st[z],at?B&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,nt.width,nt.height,Q,ot,nt.data):e.texImage2D(n.TEXTURE_2D,z,O,nt.width,nt.height,0,Q,ot,nt.data);P.generateMipmaps=!1}else at?(C&&e.texStorage2D(n.TEXTURE_2D,V,O,$.width,$.height),B&&Pt(P,$,Q,ot)):e.texImage2D(n.TEXTURE_2D,0,O,$.width,$.height,0,Q,ot,$.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){at&&C&&e.texStorage3D(n.TEXTURE_2D_ARRAY,V,O,st[0].width,st[0].height,$.depth);for(let z=0,ht=st.length;z<ht;z++)if(nt=st[z],P.format!==ns)if(Q!==null)if(at){if(B)if(P.layerUpdates.size>0){let ct=x0(nt.width,nt.height,P.format,P.type);for(let ut of P.layerUpdates){let Ft=nt.data.subarray(ut*ct/nt.data.BYTES_PER_ELEMENT,(ut+1)*ct/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,ut,nt.width,nt.height,1,Q,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,nt.width,nt.height,$.depth,Q,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,O,nt.width,nt.height,$.depth,0,nt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,nt.width,nt.height,$.depth,Q,ot,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,z,O,nt.width,nt.height,$.depth,0,Q,ot,nt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{at&&C&&e.texStorage2D(n.TEXTURE_2D,V,O,st[0].width,st[0].height);for(let z=0,ht=st.length;z<ht;z++)nt=st[z],P.format!==ns?Q!==null?at?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,nt.width,nt.height,Q,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,z,O,nt.width,nt.height,0,nt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?B&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,nt.width,nt.height,Q,ot,nt.data):e.texImage2D(n.TEXTURE_2D,z,O,nt.width,nt.height,0,Q,ot,nt.data)}else if(P.isDataArrayTexture)if(at){if(C&&e.texStorage3D(n.TEXTURE_2D_ARRAY,V,O,$.width,$.height,$.depth),B)if(P.layerUpdates.size>0){let z=x0($.width,$.height,P.format,P.type);for(let ht of P.layerUpdates){let ct=$.data.subarray(ht*z/$.data.BYTES_PER_ELEMENT,(ht+1)*z/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,$.width,$.height,1,Q,ot,ct)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Q,ot,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,$.width,$.height,$.depth,0,Q,ot,$.data);else if(P.isData3DTexture)at?(C&&e.texStorage3D(n.TEXTURE_3D,V,O,$.width,$.height,$.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Q,ot,$.data)):e.texImage3D(n.TEXTURE_3D,0,O,$.width,$.height,$.depth,0,Q,ot,$.data);else if(P.isFramebufferTexture){if(C)if(at)e.texStorage2D(n.TEXTURE_2D,V,O,$.width,$.height);else{let z=$.width,ht=$.height;for(let ct=0;ct<V;ct++)e.texImage2D(n.TEXTURE_2D,ct,O,z,ht,0,Q,ot,null),z>>=1,ht>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let z=n.canvas;if(z.getAttribute("content")!=="drawable"&&z.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==z){z.appendChild($),u.add(P),z.onpaint=Ft=>{let kt=Ft.changedElements;for(let re of u)kt.includes(re.image)&&(re.needsUpdate=!0)},z.requestPaint();return}let ht;try{ht=z.getElementImageDefaultSize($)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;z.requestPaint();return}let ct=Math.ceil(ht.width),ut=Math.ceil(ht.height);if(ct===0||ut===0)return;(C||G.__width!==ct||G.__height!==ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ct,ut,0,n.RGBA,n.UNSIGNED_BYTE,null),G.__width=ct,G.__height=ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:ct,height:ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&C){let z=le(st[0]);e.texStorage2D(n.TEXTURE_2D,V,O,z.width,z.height)}for(let z=0,ht=st.length;z<ht;z++)nt=st[z],at?B&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,Q,ot,nt):e.texImage2D(n.TEXTURE_2D,z,O,Q,ot,nt);P.generateMipmaps=!1}else if(at){if(C){let z=le($);e.texStorage2D(n.TEXTURE_2D,V,O,z.width,z.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,ot,$)}else e.texImage2D(n.TEXTURE_2D,0,O,Q,ot,$);w(P)&&P.mipmapsAutoUpdate===!0&&b(At),Ut.__version=Nt.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function Vt(G,P,pt){if(P.image.length!==6)return;let At=Qt(G,P),St=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+pt);let Nt=i.get(St);if(St.version!==Nt.__version||At===!0){e.activeTexture(n.TEXTURE0+pt);let Ut=Oe.getPrimaries(Oe.workingColorSpace),k=P.colorSpace===Sr?null:Oe.getPrimaries(P.colorSpace),$=P.colorSpace===Sr||Ut===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Q=P.isCompressedTexture||P.image[0].isCompressedTexture,ot=P.image[0]&&P.image[0].isDataTexture,O=[];for(let ut=0;ut<6;ut++)!Q&&!ot?O[ut]=v(P.image[ut],!0,s.maxCubemapSize):O[ut]=ot?P.image[ut].image:P.image[ut],O[ut]=te(P,O[ut]);let nt=O[0],st=r.convert(P.format,P.colorSpace),at=r.convert(P.type),C=M(P.internalFormat,st,at,P.normalized,P.colorSpace),B=P.isVideoTexture!==!0,V=Nt.__version===void 0||At===!0,z=St.dataReady,ht=S(P,nt);Gt(n.TEXTURE_CUBE_MAP,P);let ct;if(P.isDepthTexture){if(C=m(P.format===tr,P.type),V)if(B)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,C,nt.width,nt.height);else for(let ut=0;ut<6;ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,C,nt.width,nt.height,0,st,at,null)}else if(Q){B&&V&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,C,nt.width,nt.height);for(let ut=0;ut<6;ut++){ct=O[ut].mipmaps;for(let Ft=0;Ft<ct.length;Ft++){let kt=ct[Ft];P.format!==ns?st!==null?B?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,kt.width,kt.height,st,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,C,kt.width,kt.height,0,kt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,kt.width,kt.height,st,at,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,C,kt.width,kt.height,0,st,at,kt.data)}}}else{if(ct=P.mipmaps,B&&V){ct.length>0&&ht++;let ut=le(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,C,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(ot){B?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,O[ut].width,O[ut].height,st,at,O[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,C,O[ut].width,O[ut].height,0,st,at,O[ut].data);for(let Ft=0;Ft<ct.length;Ft++){let re=ct[Ft].image[ut].image;B?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,re.width,re.height,st,at,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,C,re.width,re.height,0,st,at,re.data)}}else{B?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,st,at,O[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,C,st,at,O[ut]);for(let Ft=0;Ft<ct.length;Ft++){let kt=ct[Ft];B?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,st,at,kt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,C,st,at,kt.image[ut])}}}w(P)&&P.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Nt.__version=St.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function Dt(G,P,pt,At,St,Nt){let Ut=r.convert(pt.format,pt.colorSpace),k=r.convert(pt.type),$=M(pt.internalFormat,Ut,k,pt.normalized,pt.colorSpace),Q=i.get(P),ot=i.get(pt);if(ot.__renderTarget=P,!Q.__hasExternalTextures){let O=Math.max(1,P.width>>Nt),nt=Math.max(1,P.height>>Nt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,Nt,$,O,nt,P.depth,0,Ut,k,null):e.texImage2D(St,Nt,$,O,nt,0,Ut,k,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Ot(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,St,ot.__webglTexture,0,Be(P)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,St,ot.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(G,P,pt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),P.depthBuffer){let At=P.depthTexture,St=At&&At.isDepthTexture?At.type:null,Nt=m(P.stencilBuffer,St),Ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ot(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(P),Nt,P.width,P.height):pt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(P),Nt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,G)}else{let At=P.textures;for(let St=0;St<At.length;St++){let Nt=At[St],Ut=r.convert(Nt.format,Nt.colorSpace),k=r.convert(Nt.type),$=M(Nt.internalFormat,Ut,k,Nt.normalized,Nt.colorSpace);Ot(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(P),$,P.width,P.height):pt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(P),$,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,$,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(G,P,pt){let At=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=i.get(P.depthTexture);St.__renderTarget=P;let Nt=At?P.depthTexture.image[0]:P.depthTexture.image;(!St.__webglTexture||Nt.width!==P.width||Nt.height!==P.height)&&(Nt.width=P.width,Nt.height=P.height,P.depthTexture.needsUpdate=!0),At?vt(P.depthTexture,0):Y(P.depthTexture,0);let Ut=St.__webglTexture,k=Be(P),$=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+pt:n.TEXTURE_2D,Q=P.depthTexture.format===tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Zs)Ot(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,Ut,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,Ut,0);else if(P.depthTexture.format===tr)Ot(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,$,Ut,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,Q,$,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(G){let P=i.get(G),pt=G.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==G.depthTexture){let At=G.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),At){let St=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,At.removeEventListener("dispose",St)};At.addEventListener("dispose",St),P.__depthDisposeCallback=St}P.__boundDepthTexture=At}if(G.depthTexture&&!P.__autoAllocateDepthBuffer)if(pt)for(let At=0;At<6;At++)Zt(P.__webglFramebuffer[At],G,At);else G.texture.mipmaps.length>0?Zt(P.__webglFramebuffer[0],G,0):Zt(P.__webglFramebuffer,G,0);else if(pt){P.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[At]),P.__webglDepthbuffer[At]===void 0)P.__webglDepthbuffer[At]=n.createRenderbuffer(),pe(P.__webglDepthbuffer[At],G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=P.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Nt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),pe(P.__webglDepthbuffer,G,!1);else{let St=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(G,P,pt){let At=i.get(G);P!==void 0&&Dt(At.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),pt!==void 0&&Me(G)}function Ce(G){let P=G.texture,pt=i.get(G),At=i.get(P);G.addEventListener("dispose",D),A(G);let St=G.textures,Nt=G.isWebGLCubeRenderTarget===!0,Ut=St.length>1;if(Ut||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=P.version,o.memory.textures++),Nt){pt.__webglFramebuffer=[];for(let k=0;k<6;k++)if(P.mipmaps.length>0){pt.__webglFramebuffer[k]=[];for(let $=0;$<P.mipmaps.length;$++)pt.__webglFramebuffer[k][$]=n.createFramebuffer()}else pt.__webglFramebuffer[k]=n.createFramebuffer()}else{if(P.mipmaps.length>0){pt.__webglFramebuffer=[];for(let k=0;k<P.mipmaps.length;k++)pt.__webglFramebuffer[k]=n.createFramebuffer()}else pt.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let k=0,$=St.length;k<$;k++){let Q=i.get(St[k]);Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Ot(G)===!1){pt.__webglMultisampledFramebuffer=n.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let k=0;k<St.length;k++){let $=St[k];pt.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,pt.__webglColorRenderbuffer[k]);let Q=r.convert($.format,$.colorSpace),ot=r.convert($.type),O=M($.internalFormat,Q,ot,$.normalized,$.colorSpace,G.isXRRenderTarget===!0),nt=Be(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,O,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,pt.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(pt.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(pt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,P);for(let k=0;k<6;k++)if(P.mipmaps.length>0)for(let $=0;$<P.mipmaps.length;$++)Dt(pt.__webglFramebuffer[k][$],G,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,$);else Dt(pt.__webglFramebuffer[k],G,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);w(P)?b(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let k=0,$=St.length;k<$;k++){let Q=St[k],ot=i.get(Q),O=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(O=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,ot.__webglTexture),Gt(O,Q),Dt(pt.__webglFramebuffer,G,Q,n.COLOR_ATTACHMENT0+k,O,0),w(Q)&&b(O)}e.unbindTexture()}else{let k=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(k=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,At.__webglTexture),Gt(k,P),P.mipmaps.length>0)for(let $=0;$<P.mipmaps.length;$++)Dt(pt.__webglFramebuffer[$],G,P,n.COLOR_ATTACHMENT0,k,$);else Dt(pt.__webglFramebuffer,G,P,n.COLOR_ATTACHMENT0,k,0);w(P)?b(k):P.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Me(G)}function et(G){let P=G.textures;for(let pt=0,At=P.length;pt<At;pt++){let St=P[pt];if(w(St)&&St.mipmapsAutoUpdate===!0){let Nt=E(G),Ut=i.get(St).__webglTexture;e.bindTexture(Nt,Ut),b(Nt),e.unbindTexture()}}}let qe=[];function be(G){if(G.samples>0){if(Ot(G)===!1){let P=G.textures,pt=G.width,At=G.height,St=n.COLOR_BUFFER_BIT,Nt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(G),k=P.length>1;if(k)for(let Q=0;Q<P.length;Q++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Q=0;Q<P.length;Q++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Q]);let ot=i.get(P[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,pt,At,0,0,pt,At,St,n.NEAREST),l===!0&&(qe.length=0,qe.push(n.COLOR_ATTACHMENT0+Q),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&qe.push(Nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let Q=0;Q<P.length;Q++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Q]);let ot=i.get(P[Q]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let P=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Be(G){return Math.min(s.maxSamples,G.samples)}function Ot(G){let P=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function an(G){let P=o.render.frame;h.get(G)!==P&&(h.set(G,P),G.update())}function te(G,P){let pt=G.colorSpace,At=G.format,St=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||pt!==Po&&pt!==Sr&&(Oe.getTransfer(pt)===en?(At!==ns||St!==Zi)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",pt)),P}function le(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=yt,this.setTexture3D=lt,this.setTextureCube=vt,this.rebindTextures=Re,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ot,this.dispose=Z}function I3(n,t){function e(i,s=Sr){let r,o=Oe.getTransfer(s);if(i===Zi)return n.UNSIGNED_BYTE;if(i===Of)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===e0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===n0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qm)return n.BYTE;if(i===t0)return n.SHORT;if(i===al)return n.UNSIGNED_SHORT;if(i===Ff)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===i0)return n.ALPHA;if(i===s0)return n.RGB;if(i===ns)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===tr)return n.DEPTH_STENCIL;if(i===kf)return n.RED;if(i===Bf)return n.RED_INTEGER;if(i===ho)return n.RG;if(i===zf)return n.RG_INTEGER;if(i===Hf)return n.RGBA_INTEGER;if(i===Kc||i===jc||i===Qc||i===th)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===th)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===th)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gf||i===Vf||i===Wf||i===$f)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$f)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xf||i===qf||i===Yf||i===Zf||i===Jf||i===eh||i===Kf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xf||i===qf)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yf)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zf)return r.COMPRESSED_R11_EAC;if(i===Jf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eh)return r.COMPRESSED_RG11_EAC;if(i===Kf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jf||i===Qf||i===td||i===ed||i===nd||i===id||i===sd||i===rd||i===od||i===ad||i===ld||i===cd||i===hd||i===ud)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jf)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qf)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===td)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ed)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===id)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===od)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ad)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ld)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ud)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fd||i===dd||i===pd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fd)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===gd||i===nh||i===xd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===md)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var P3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L3=`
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

}`,A0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kn({vertexShader:P3,fragmentShader:L3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},R0=class extends Js{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,y=typeof XRWebGLBinding<"u",g=new A0,x={},v=e.getContextAttributes(),w=null,b=null,E=[],M=[],m=new wt,S=null,A=null,T=new Ai;T.viewport=new gn;let R=new Ai;R.viewport=new gn;let D=[T,R],N=new Lf,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Y=E[U];return Y===void 0&&(Y=new Ya,E[U]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(U){let Y=E[U];return Y===void 0&&(Y=new Ya,E[U]=Y),Y.getGripSpace()},this.getHand=function(U){let Y=E[U];return Y===void 0&&(Y=new Ya,E[U]=Y),Y.getHandSpace()};function j(U){let Y=M.indexOf(U.inputSource);if(Y===-1)return;let yt=E[Y];yt!==void 0&&(yt.update(U.inputSource,U.frame,c||o),yt.dispatchEvent({type:U.type,data:U.inputSource}))}function K(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ft);for(let U=0;U<E.length;U++){let Y=M[U];Y!==null&&(M[U]=null,E[U].disconnect(Y))}X=null,Z=null,g.reset();for(let U in x)delete x[U];if(t.setRenderTarget(w),p=null,d=null,u=null,s=null,b=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(m.width,m.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ft),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,lt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?tr:Zs,lt=v.stencil?$o:Cs);let Et={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new In(d.textureWidth,d.textureHeight,{format:ns,type:Zi,depthTexture:new yr(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new In(p.framebufferWidth,p.framebufferHeight,{format:ns,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ft(U){for(let Y=0;Y<U.removed.length;Y++){let yt=U.removed[Y],lt=M.indexOf(yt);lt>=0&&(M[lt]=null,E[lt].disconnect(yt))}for(let Y=0;Y<U.added.length;Y++){let yt=U.added[Y],lt=M.indexOf(yt);if(lt===-1){for(let Et=0;Et<E.length;Et++)if(Et>=M.length){M.push(yt),lt=Et;break}else if(M[Et]===null){M[Et]=yt,lt=Et;break}if(lt===-1)break}let vt=E[lt];vt&&vt.connect(yt)}}function F(U,Y){Y===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Y.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let Y=U.near,yt=U.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),N.near=R.near=T.near=Y,N.far=R.far=T.far=yt,(X!==N.near||Z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,Z=N.far),N.layers.mask=U.layers.mask|6,T.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let lt=U.parent,vt=N.cameras;F(N,lt);for(let Et=0;Et<vt.length;Et++)F(vt[Et],lt);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&U.isPerspectiveCamera&&(A={camera:U,fov:U.fov,zoom:U.zoom}),W(U,N,lt)};function W(U,Y,yt){yt===null?U.matrix.copy(Y.matrixWorld):(U.matrix.copy(yt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Y.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Y.projectionMatrix),U.projectionMatrixInverse.copy(Y.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Lo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(U){return x[U]};let tt=null;function H(U,Y){if(h=Y.getViewerPose(c||o),f=Y,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let lt=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,lt=!0);for(let Tt=0;Tt<yt.length;Tt++){let Gt=yt[Tt],Qt=null;if(p!==null)Qt=p.getViewport(Gt);else{let Pt=u.getViewSubImage(d,Gt);Qt=Pt.viewport,Tt===0&&(t.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(b))}let _t=D[Tt];_t===void 0&&(_t=new Ai,_t.layers.enable(Tt),_t.viewport=new gn,D[Tt]=_t),_t.matrix.fromArray(Gt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Gt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Tt===0&&(N.matrix.copy(_t.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),lt===!0&&N.cameras.push(_t)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Tt=u.getDepthInformation(yt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(Tt,s.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Tt=0;Tt<yt.length;Tt++){let Gt=yt[Tt].camera;if(Gt){let Qt=x[Gt];Qt||(Qt=new bc,x[Gt]=Qt);let _t=u.getCameraImage(Gt);Qt.sourceTexture=_t}}}}for(let yt=0;yt<E.length;yt++){let lt=M[yt],vt=E[yt];lt!==null&&vt!==void 0&&vt.update(lt,Y,c||o)}tt&&tt(U,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),f=null}let rt=new ry;rt.setAnimationLoop(H),this.setAnimationLoop=function(U){tt=U},this.dispose=function(){}}},D3=new Qe,my=new Se;my.set(-1,0,0,0,1,0,0,0,1);function N3(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,p0(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),f(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Pn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Pn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,b=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(D3.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(my),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F3(n,t,e,i){let s={},r={};function o(v,w){let b=w.program;i.uniformBlockBinding(v,b,s[v.id])}function a(v,w){let b=s[v.id];b===void 0&&(f(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,m=b.length;M<m;M++){let S=b[M];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],M,A,E);else h(S,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,b,E){if(d(v,w,b,E)===!0){let M=v.__offset,m=v.value;if(Array.isArray(m)){let S=0;for(let A=0;A<m.length;A++){let T=m[A],R=y(T,!0);u(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function d(v,w,b,E){let M=v.value,m=w+"_"+b;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let S=E[m],A=!1;for(let T=0;T<M.length;T++)p(M[T],S,T)===!0&&(A=!0);return A}return p(M,E,m)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let E=w[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function f(v){let w=v.uniforms,b=0,E=16;for(let m=0,S=w.length;m<S;m++){let A=Array.isArray(w[m])?w[m]:[w[m]];for(let T=0,R=A.length;T<R;T++){let D=A[T],N=Array.isArray(D.value)?D.value:[D.value],X=Array.isArray(w[m])||Array.isArray(D.value),Z=b;for(let K=0,ft=N.length;K<ft;K++){let F=N[K],W=y(F,X),tt=b%E,H=tt%W.boundary,rt=tt+H;b+=H,rt!==0&&E-rt<W.storage&&(b+=E-rt),K===0&&(Z=b),b+=W.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((b-Z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=Z}}let M=b%E;return M>0&&(b+=E-M),v.__size=b,v.__cache={},this}function y(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let w=v.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var O3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),er=null;function U3(){return er===null&&(er=new Fo(O3,16,16,ho,zn),er.name="DFG_LUT",er.minFilter=xi,er.magFilter=xi,er.wrapS=Xs,er.wrapT=Xs,er.generateMipmaps=!1,er.needsUpdate=!0),er}var Sd=class{constructor(t={}){let{canvas:e=Tv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Zi}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=p,g=new Set([Hf,zf,Bf]),x=new Set([Zi,Cs,al,$o,Of,Uf]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,D=null,N=null,X=null,Z=null;this._outputColorSpace=Nn;let j=0,K=0,ft=null,F=-1,W=null,tt=new gn,H=new gn,rt=null,U=new bt(0),Y=0,yt=e.width,lt=e.height,vt=1,Et=null,Rt=null,Tt=new gn(0,0,yt,lt),Gt=new gn(0,0,yt,lt),Qt=!1,_t=new to,Pt=new uf,Lt=!1,Vt=!1,Dt=new Qe,pe=new J,Zt=new gn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ce(){return ft===null?vt:1}let et=i;function qe(L,it){return e.getContext(L,it)}let be,Be,Ot,an,te,le,G,P,pt,At,St,Nt,Ut,k,$,Q,ot,O,nt,st,at,C,B;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ut,!1),et===null){let it="webgl2";if(et=qe(it,L),et===null)throw qe(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}V()}catch(L){throw e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),de("WebGLRenderer: "+L.message),L}function V(){be=new YT(et),be.init(),at=new I3(et,be),Be=new UT(et,be,t,at),Ot=new R3(et,be),Be.reversedDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),N=et.createFramebuffer(),X=et.createFramebuffer(),Z=et.createFramebuffer(),an=new KT(et),te=new p3,le=new C3(et,be,Ot,te,Be,at,an),G=new qT(T),P=new Jw(et),C=new FT(et,P),pt=new ZT(et,P,an,C),At=new QT(et,pt,P,C,an),O=new jT(et,Be,le),$=new kT(te),St=new d3(T,G,be,Be,C,$),Nt=new N3(T,te),Ut=new g3,k=new b3(be),ot=new NT(T,G,Ot,At,f,l),Q=new A3(T,At,Be),B=new F3(et,an,Be,Ot),nt=new OT(et,be,an),st=new JT(et,be,an),an.programs=St.programs,T.capabilities=Be,T.extensions=be,T.properties=te,T.renderLists=Ut,T.shadowMap=Q,T.state=Ot,T.info=an}y!==Zi&&(A=new eA(y,e.width,e.height,a,s,r));let z=new R0(T,et);this.xr=z,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let L=be.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=be.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(L){L===void 0||L===vt||(vt=L,this.setSize(yt,lt,!1))},this.getSize=function(L){return L.set(yt,lt)},this.setSize=function(L,it,Mt=!0){if(z.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=L,lt=it,e.width=Math.floor(L*vt),e.height=Math.floor(it*vt),Mt===!0&&(e.style.width=L+"px",e.style.height=it+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,it)},this.getDrawingBufferSize=function(L){return L.set(yt*vt,lt*vt).floor()},this.setDrawingBufferSize=function(L,it,Mt){yt=L,lt=it,vt=Mt,e.width=Math.floor(L*Mt),e.height=Math.floor(it*Mt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,it)},this.setEffects=function(L){if(y===Zi){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let it=0;it<L.length;it++)if(L[it].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(tt)},this.getViewport=function(L){return L.copy(Tt)},this.setViewport=function(L,it,Mt,mt){L.isVector4?Tt.set(L.x,L.y,L.z,L.w):Tt.set(L,it,Mt,mt),Ot.viewport(tt.copy(Tt).multiplyScalar(Ce()).round())},this.getScissor=function(L){return L.copy(Gt)},this.setScissor=function(L,it,Mt,mt){L.isVector4?Gt.set(L.x,L.y,L.z,L.w):Gt.set(L,it,Mt,mt),Ot.scissor(H.copy(Gt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(L){Ot.setScissorTest(Qt=L)},this.setOpaqueSort=function(L){Et=L},this.setTransparentSort=function(L){Rt=L},this.getClearColor=function(L){return L.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(L=!0,it=!0,Mt=!0){let mt=0;if(L){let gt=!1;if(ft!==null){let zt=ft.texture.format;gt=g.has(zt)}if(gt){let zt=ft.texture.type,Kt=x.has(zt),Ht=ot.getClearColor(),qt=ot.getClearAlpha(),oe=Ht.r,ve=Ht.g,Ve=Ht.b;Kt?(v[0]=oe,v[1]=ve,v[2]=Ve,v[3]=qt,et.clearBufferuiv(et.COLOR,0,v)):(w[0]=oe,w[1]=ve,w[2]=Ve,w[3]=qt,et.clearBufferiv(et.COLOR,0,w))}else mt|=et.COLOR_BUFFER_BIT}it&&(mt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Mt&&(mt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&et.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),A!==null&&A.dispose(),ot.dispose(),Ut.dispose(),k.dispose(),le.dispose(),te.dispose(),G.dispose(),At.dispose(),pt.dispose(),C.dispose(),B.dispose(),St.dispose(),z.dispose(),z.removeEventListener("sessionstart",Xn),z.removeEventListener("sessionend",Fn),Tn.stop()};function ht(L){L.preventDefault(),gc("WebGLRenderer: Context Lost."),R=!0}function ct(){gc("WebGLRenderer: Context Restored."),R=!1;let L=an.autoReset,it=Q.enabled,Mt=Q.autoUpdate,mt=Q.needsUpdate,gt=Q.type;V(),an.autoReset=L,Q.enabled=it,Q.autoUpdate=Mt,Q.needsUpdate=mt,Q.type=gt}function ut(L){de("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ft(L){let it=L.target;it.removeEventListener("dispose",Ft),kt(it)}function kt(L){re(L),te.remove(L)}function re(L){let it=te.get(L).programs;it!==void 0&&(it.forEach(function(Mt){St.releaseProgram(Mt)}),(L.isShaderMaterial||L.isNodeMaterial)&&St.releaseShaderCache(L))}this.renderBufferDirect=function(L,it,Mt,mt,gt,zt){it===null&&(it=Me);let Kt=gt.isMesh&&gt.matrixWorld.determinantAffine()<0,Ht=Kl(L,it,Mt,mt,gt);Ot.setMaterial(mt,Kt);let qt=Mt.index,oe=1;if(mt.wireframe===!0){if(qt=pt.getWireframeAttribute(Mt),qt===void 0)return;oe=2}let ve=Mt.drawRange,Ve=Mt.attributes.position,ee=ve.start*oe,Fe=(ve.start+ve.count)*oe;zt!==null&&(ee=Math.max(ee,zt.start*oe),Fe=Math.min(Fe,(zt.start+zt.count)*oe)),qt!==null?(ee=Math.max(ee,0),Fe=Math.min(Fe,qt.count)):Ve!=null&&(ee=Math.max(ee,0),Fe=Math.min(Fe,Ve.count));let Dn=Fe-ee;if(Dn<0||Dn===1/0)return;C.setup(gt,mt,Ht,Mt,qt);let vn,mn=nt;if(qt!==null&&(vn=P.get(qt),mn=st,mn.setIndex(vn)),gt.isMesh)mt.wireframe===!0?(Ot.setLineWidth(mt.wireframeLinewidth*Ce()),mn.setMode(et.LINES)):mn.setMode(et.TRIANGLES);else if(gt.isLine){let Si=mt.linewidth;Si===void 0&&(Si=1),Ot.setLineWidth(Si*Ce()),gt.isLineSegments?mn.setMode(et.LINES):gt.isLineLoop?mn.setMode(et.LINE_LOOP):mn.setMode(et.LINE_STRIP)}else gt.isPoints?mn.setMode(et.POINTS):gt.isSprite&&mn.setMode(et.TRIANGLES);if(gt.isBatchedMesh)if(be.get("WEBGL_multi_draw"))mn.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let Si=gt._multiDrawStarts,jt=gt._multiDrawCounts,Di=gt._multiDrawCount,rn=qt?P.get(qt).bytesPerElement:1,wo=te.get(mt).currentProgram.getUniforms();for(let wi=0;wi<Di;wi++)wo.setValue(et,"_gl_DrawID",wi),mn.render(Si[wi]/rn,jt[wi])}else if(gt.isInstancedMesh)mn.renderInstances(ee,Dn,gt.count);else if(Mt.isInstancedBufferGeometry){let Si=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,jt=Math.min(Mt.instanceCount,Si);mn.renderInstances(ee,Dn,jt)}else mn.render(ee,Dn)};function Ye(L,it,Mt,mt){D!==null&&L.isNodeMaterial&&D.setObject(mt,L),Lt===!0&&$.setState(L,Mt,!1),L.transparent===!0&&L.side===ze&&L.forceSinglePass===!1?(L.side=Pn,L.needsUpdate=!0,wn(L,it,mt),L.side=ao,L.needsUpdate=!0,wn(L,it,mt),L.side=ze):wn(L,it,mt)}this.compile=function(L,it,Mt=null){Mt===null&&(Mt=L),D!==null&&D.renderStart(L,it,Mt),M=k.get(Mt),M.init(it),S.push(M),Mt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(it.layers)&&(M.pushLight(gt),gt.castShadow&&M.pushShadow(gt))}),L!==Mt&&L.traverseVisible(function(gt){gt.isLight&&gt.layers.test(it.layers)&&(M.pushLight(gt),gt.castShadow&&M.pushShadow(gt))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,Lt=$.init(this.clippingPlanes,Vt),Lt===!0&&$.setGlobalState(this.clippingPlanes,it),D!==null&&Q.render(M.state.shadowsArray,Mt,it);let mt=new Set;return L.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let zt=gt.material;if(zt)if(Array.isArray(zt))for(let Kt=0;Kt<zt.length;Kt++){let Ht=zt[Kt];Ye(Ht,Mt,it,gt),mt.add(Ht)}else Ye(zt,Mt,it,gt),mt.add(zt)}),M=S.pop(),D!==null&&D.renderEnd(),mt},this.compileAsync=function(L,it,Mt=null){let mt=this.compile(L,it,Mt);return new Promise(gt=>{function zt(){if(mt.forEach(function(Kt){let qt=te.get(Kt).currentProgram;(qt===void 0||qt.isReady())&&mt.delete(Kt)}),mt.size===0){gt(L);return}setTimeout(zt,10)}be.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let ln=null;function gi(L){ln&&ln(L)}function Xn(){Tn.stop()}function Fn(){Tn.start()}let Tn=new ry;Tn.setAnimationLoop(gi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(L){ln=L,z.setAnimationLoop(L),L===null?Tn.stop():Tn.start()},z.addEventListener("sessionstart",Xn),z.addEventListener("sessionend",Fn),this.render=function(L,it){if(it!==void 0&&it.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(L,it);let Mt=z.enabled===!0&&z.isPresenting===!0,mt=A!==null&&(ft===null||Mt)&&A.begin(T,ft);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(it),it=z.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,it,ft),M=k.get(L,S.length),M.init(it),M.state.textureUnits=le.getTextureUnits(),S.push(M),Dt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Pt.setFromArrayCamera(it):_t.setFromProjectionMatrix(Dt,ds,it.reversedDepth),Vt=this.localClippingEnabled,Lt=$.init(this.clippingPlanes,Vt),E=Ut.get(L,m.length),E.init(),m.push(E),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Kt=T.xr.getDepthSensingMesh();Kt!==null&&fe(Kt,it,-1/0,T.sortObjects)}fe(L,it,0,T.sortObjects),E.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(Et,Rt),Re=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Re&&ot.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&$.beginShadows();let gt=M.state.shadowsArray;if(Q.render(gt,L,it),Lt===!0&&$.endShadows(),(mt&&A.hasRenderPass())===!1){let Kt=E.opaque,Ht=E.transmissive;if(M.setupLights(),it.isArrayCamera){let qt=it.cameras;if(Ht.length>0)for(let oe=0,ve=qt.length;oe<ve;oe++){let Ve=qt[oe];un(Kt,Ht,L,Ve)}Re&&ot.render(L);for(let oe=0,ve=qt.length;oe<ve;oe++){let Ve=qt[oe];me(E,L,Ve,Ve.viewport)}}else Ht.length>0&&un(Kt,Ht,L,it),Re&&ot.render(L),me(E,L,it)}ft!==null&&K===0&&(le.updateMultisampleRenderTarget(ft),le.updateRenderTargetMipmap(ft)),mt&&A.end(T),L.isScene===!0&&L.onAfterRender(T,L,it),C.resetDefaultState(),F=-1,W=null,S.pop(),S.length>0?(M=S[S.length-1],le.setTextureUnits(M.state.textureUnits),Lt===!0&&$.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,D!==null&&D.renderEnd()};function fe(L,it,Mt,mt){if(L.visible===!1)return;if(L.layers.test(it.layers)){if(L.isGroup)Mt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(it);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Kt=it.isArrayCamera?Pt:_t;if(!L.frustumCulled||L.intersectsFrustum(Kt)){mt&&Zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Dt);let Ht=At.update(L),qt=L.material;qt.visible&&E.push(L,Ht,qt,Mt,Zt.z,null,it)}}else if(L.isMesh||L.isLine||L.isPoints){let Kt=it.isArrayCamera?Pt:_t;if(!L.frustumCulled||L.intersectsFrustum(Kt)){let Ht=At.update(L),qt=L.material;if(mt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Zt.copy(L.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Zt.copy(Ht.boundingSphere.center)),Zt.applyMatrix4(L.matrixWorld).applyMatrix4(Dt)),Array.isArray(qt)){let oe=Ht.groups;for(let ve=0,Ve=oe.length;ve<Ve;ve++){let ee=oe[ve],Fe=qt[ee.materialIndex];Fe&&Fe.visible&&E.push(L,Ht,Fe,Mt,Zt.z,ee,it)}}else qt.visible&&E.push(L,Ht,qt,Mt,Zt.z,null,it)}}}let zt=L.children;for(let Kt=0,Ht=zt.length;Kt<Ht;Kt++)fe(zt[Kt],it,Mt,mt)}function me(L,it,Mt,mt){let{opaque:gt,transmissive:zt,transparent:Kt}=L;M.setupLightsView(Mt),Lt===!0&&$.setGlobalState(T.clippingPlanes,Mt),mt&&Ot.viewport(tt.copy(mt)),gt.length>0&&cn(gt,it,Mt),zt.length>0&&cn(zt,it,Mt),Kt.length>0&&cn(Kt,it,Mt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function un(L,it,Mt,mt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[mt.id]===void 0){let ee=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[mt.id]=new In(1,1,{generateMipmaps:!0,type:ee?zn:Zi,minFilter:Wo,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let zt=M.state.transmissionRenderTarget[mt.id],Kt=mt.viewport||tt;zt.setSize(Kt.z*T.transmissionResolutionScale,Kt.w*T.transmissionResolutionScale);let Ht=T.getRenderTarget(),qt=T.getActiveCubeFace(),oe=T.getActiveMipmapLevel();T.setRenderTarget(zt),T.getClearColor(U),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),Re&&ot.render(Mt);let ve=T.toneMapping;T.toneMapping=Qs;let Ve=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),M.setupLightsView(mt),Lt===!0&&$.setGlobalState(T.clippingPlanes,mt),cn(L,Mt,mt),le.updateMultisampleRenderTarget(zt),le.updateRenderTargetMipmap(zt),be.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Fe=0,Dn=it.length;Fe<Dn;Fe++){let vn=it[Fe],{object:mn,geometry:Si,material:jt,group:Di}=vn;if(jt.side===ze&&mn.layers.test(mt.layers)){let rn=jt.side;jt.side=Pn,jt.needsUpdate=!0,An(mn,Mt,mt,Si,jt,Di),jt.side=rn,jt.needsUpdate=!0,ee=!0}}ee===!0&&(le.updateMultisampleRenderTarget(zt),le.updateRenderTargetMipmap(zt))}T.setRenderTarget(Ht,qt,oe),T.setClearColor(U,Y),Ve!==void 0&&(mt.viewport=Ve),T.toneMapping=ve}function cn(L,it,Mt){let mt=it.isScene===!0?it.overrideMaterial:null;for(let gt=0,zt=L.length;gt<zt;gt++){let Kt=L[gt],{object:Ht,geometry:qt,group:oe}=Kt,ve=Kt.material;ve.allowOverride===!0&&mt!==null&&(ve=mt),Ht.layers.test(Mt.layers)&&An(Ht,it,Mt,qt,ve,oe)}}function An(L,it,Mt,mt,gt,zt){D!==null&&gt.isNodeMaterial&&D.setObject(L,gt),L.onBeforeRender(T,it,Mt,mt,gt,zt),L.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),gt.onBeforeRender(T,it,Mt,mt,L,zt),gt.transparent===!0&&gt.side===ze&&gt.forceSinglePass===!1?(gt.side=Pn,gt.needsUpdate=!0,T.renderBufferDirect(Mt,it,mt,gt,L,zt),gt.side=ao,gt.needsUpdate=!0,T.renderBufferDirect(Mt,it,mt,gt,L,zt),gt.side=ze):T.renderBufferDirect(Mt,it,mt,gt,L,zt),L.onAfterRender(T,it,Mt,mt,gt,zt)}function Sn(L){let it=0;for(let Mt of L)Mt.texture!==null&&it++;return it}function wn(L,it,Mt){it.isScene!==!0&&(it=Me);let mt=te.get(L),gt=M.state.lights,zt=M.state.shadowsArray,Kt=gt.state.version,Ht=St.getParameters(L,gt.state,zt,it,Mt,M.state.lightProbeGridArray),qt=St.getProgramCacheKey(Ht),oe=mt.programs;mt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?it.environment:null,mt.fog=it.fog;let ve=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;mt.envMap=G.get(L.envMap||mt.environment,ve),mt.envMapRotation=mt.environment!==null&&L.envMap===null?it.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",Ft),oe=new Map,mt.programs=oe,mt.programVariants=new Map);let Ve=oe.get(qt);if(Ve!==void 0){if(mt.currentProgram===Ve&&mt.lightsStateVersion===Kt)return Gs(L,Ht),Ve}else Ht.uniforms=St.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,Mt,Ht),L.onBeforeCompile(Ht,T),Ve=St.acquireProgram(Ht,qt),oe.set(qt,Ve),mt.uniforms=Ht.uniforms;let ee=mt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ee.clippingPlanes=$.uniform),Gs(L,Ht),mt.needsLights=yS(L),mt.lightsStateVersion=Kt,mt.needsLights&&(ee.ambientLightColor.value=gt.state.ambient,ee.sunLights.value=gt.state.sun,ee.sunLightShadows.value=gt.state.sunShadow,ee.directionalLights.value=gt.state.directional,ee.directionalLightShadows.value=gt.state.directionalShadow,ee.spotLights.value=gt.state.spot,ee.spotLightShadows.value=gt.state.spotShadow,ee.rectAreaLights.value=gt.state.rectArea,ee.ltc_1.value=gt.state.rectAreaLTC1,ee.ltc_2.value=gt.state.rectAreaLTC2,ee.pointLights.value=gt.state.point,ee.pointLightShadows.value=gt.state.pointShadow,ee.hemisphereLights.value=gt.state.hemi,ee.sunShadowMatrix.value=gt.state.sunShadowMatrix,ee.sunShadowCascade.value=gt.state.sunShadowCascade,ee.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,ee.spotLightMatrix.value=gt.state.spotLightMatrix,ee.spotLightMap.value=gt.state.spotLightMap,ee.pointShadowMatrix.value=gt.state.pointShadowMatrix),mt.numLightProbeGrids=Sn(M.state.lightProbeGridArray),mt.currentProgram=Ve,mt.uniformsList=null,Ve}function Hs(L,it,Mt,mt,gt){let zt=te.get(L),Kt=zt.currentProgram.id+","+mt+","+gt,Ht=zt.programVariants.get(Kt);return Ht===void 0?(Ht=wn(L,it,Mt),zt.programVariants.set(Kt,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=mt,zt.toneMapping=gt),Ht}function ci(L){if(L.uniformsList===null){let it=L.currentProgram.getUniforms();L.uniformsList=ll.seqWithValue(it.seq,L.uniforms)}return L.uniformsList}function Gs(L,it){let Mt=te.get(L);Mt.outputColorSpace=it.outputColorSpace,Mt.batching=it.batching,Mt.batchingColor=it.batchingColor,Mt.instancing=it.instancing,Mt.instancingColor=it.instancingColor,Mt.instancingMorph=it.instancingMorph,Mt.skinning=it.skinning,Mt.morphTargets=it.morphTargets,Mt.morphNormals=it.morphNormals,Mt.morphColors=it.morphColors,Mt.morphTargetsCount=it.morphTargetsCount,Mt.numClippingPlanes=it.numClippingPlanes,Mt.numIntersection=it.numClipIntersection,Mt.vertexAlphas=it.vertexAlphas,Mt.vertexTangents=it.vertexTangents,Mt.toneMapping=it.toneMapping}function Kl(L,it,Mt,mt,gt){it.isScene!==!0&&(it=Me),le.resetTextureUnits();let zt=it.fog,Kt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?it.environment:null,Ht=ft===null?T.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Oe.workingColorSpace,qt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,oe=G.get(mt.envMap||Kt,qt),ve=mt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Ve=!!Mt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),ee=!!Mt.morphAttributes.position,Fe=!!Mt.morphAttributes.normal,Dn=!!Mt.morphAttributes.color,vn=Qs;mt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(vn=T.toneMapping);let mn=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,Si=mn!==void 0?mn.length:0,jt=te.get(mt),Di=M.state.lights;if(Lt===!0&&(Vt===!0||L!==W)){let _n=L===W&&mt.id===F;$.setState(mt,L,_n)}let rn=!1,wo=!1;mt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Di.state.version||gt.isBatchedMesh&&jt.batching===!1||!gt.isBatchedMesh&&jt.batching===!0||gt.isBatchedMesh&&jt.batchingColor===!0&&gt._colorsTexture===null||gt.isBatchedMesh&&jt.batchingColor===!1&&gt._colorsTexture!==null||gt.isInstancedMesh&&jt.instancing===!1||!gt.isInstancedMesh&&jt.instancing===!0||gt.isSkinnedMesh&&jt.skinning===!1||!gt.isSkinnedMesh&&jt.skinning===!0||gt.isInstancedMesh&&jt.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&jt.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&jt.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&jt.instancingMorph===!1&&gt.morphTexture!==null||jt.envMap!==oe||mt.fog===!0&&jt.fog!==zt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==$.numPlanes||jt.numIntersection!==$.numIntersection)||jt.vertexAlphas!==ve||jt.vertexTangents!==Ve||jt.morphTargets!==ee||jt.morphNormals!==Fe||jt.morphColors!==Dn||jt.morphTargetsCount!==Si||jt.numLightProbeGrids!==Sn(M.state.lightProbeGridArray)?rn=!0:(jt.outputColorSpace!==Ht||jt.toneMapping!==vn)&&(wo=!0):(rn=!0,jt.__version=mt.version);let wi=jt.currentProgram;(rn===!0||wo===!0)&&(wi=wo===!0?Hs(mt,it,gt,Ht,vn):wn(mt,it,gt),D&&mt.isNodeMaterial&&D.onUpdateProgram(mt,wi,jt));let pu=!1,Yr=!1,Eo=!1,je=wi.getUniforms(),hi=jt.uniforms;if(Ot.useProgram(wi.program)&&(pu=!0,Yr=!0,Eo=!0),mt.id!==F&&(F=mt.id,Yr=!0),pu||W!==L){Ot.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),je.setValue(et,"projectionMatrix",L.projectionMatrix),je.setValue(et,"viewMatrix",L.matrixWorldInverse);let ni=je.map.cameraPosition;ni!==void 0&&ni.setValue(et,pe.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&je.setValue(et,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&je.setValue(et,"isOrthographic",L.isOrthographicCamera===!0),W!==L&&(W=L,Yr=!0,Eo=!0)}if(jt.needsLights&&(Di.state.sunShadowMap.length>0&&je.setValue(et,"sunShadowMap",Di.state.sunShadowMap,le),Di.state.directionalShadowMap.length>0&&je.setValue(et,"directionalShadowMap",Di.state.directionalShadowMap,le),Di.state.spotShadowMap.length>0&&je.setValue(et,"spotShadowMap",Di.state.spotShadowMap,le),Di.state.pointShadowMap.length>0&&je.setValue(et,"pointShadowMap",Di.state.pointShadowMap,le)),gt.isSkinnedMesh){je.setOptional(et,gt,"bindMatrix"),je.setOptional(et,gt,"bindMatrixInverse");let _n=gt.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),je.setValue(et,"boneTexture",_n.boneTexture,le))}gt.isBatchedMesh&&(je.setOptional(et,gt,"batchingTexture"),je.setValue(et,"batchingTexture",gt._matricesTexture,le),je.setOptional(et,gt,"batchingIdTexture"),je.setValue(et,"batchingIdTexture",gt._indirectTexture,le),je.setOptional(et,gt,"batchingColorTexture"),gt._colorsTexture!==null&&je.setValue(et,"batchingColorTexture",gt._colorsTexture,le));let Ss=Mt.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&O.update(gt,Mt,wi),(Yr||jt.receiveShadow!==gt.receiveShadow)&&(jt.receiveShadow=gt.receiveShadow,je.setValue(et,"receiveShadow",gt.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&it.environment!==null&&(hi.envMapIntensity.value=it.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=U3()),Yr){if(je.setValue(et,"toneMappingExposure",T.toneMappingExposure),jt.needsLights&&rm(hi,Eo),zt&&mt.fog===!0&&Nt.refreshFogUniforms(hi,zt),Nt.refreshMaterialUniforms(hi,mt,vt,lt,M.state.transmissionRenderTarget[L.id]),jt.needsLights&&jt.numLightProbeGrids>0){let _n=b,ni=0;for(let Vs of M.state.lightProbeGridArray)Vs.texture!==null&&(_n.textures[ni]=Vs.texture,_n.min[ni]=Vs.boundingBox.min,_n.max[ni]=Vs.boundingBox.max,_n.resolution[ni]=Vs.resolution,_n.intensity[ni]=Vs.intensity,ni++);for(let Vs in _n)_n[Vs].length=ni;hi.probesSH.value=_n.textures,hi.probesMin.value=_n.min,hi.probesMax.value=_n.max,hi.probesResolution.value=_n.resolution,hi.probesIntensity.value=_n.intensity}ll.upload(et,ci(jt),hi,le)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(ll.upload(et,ci(jt),hi,le),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&je.setValue(et,"center",gt.center),je.setValue(et,"modelViewMatrix",gt.modelViewMatrix),je.setValue(et,"normalMatrix",gt.normalMatrix),je.setValue(et,"modelMatrix",gt.matrixWorld),mt.uniformsGroups!==void 0){let _n=mt.uniformsGroups;for(let ni=0,Vs=_n.length;ni<Vs;ni++){let i1=_n[ni];B.update(i1,wi),B.bind(i1,wi)}}return wi}function rm(L,it){L.ambientLightColor.needsUpdate=it,L.sunLights.needsUpdate=it,L.sunLightShadows.needsUpdate=it,L.directionalLights.needsUpdate=it,L.directionalLightShadows.needsUpdate=it,L.pointLights.needsUpdate=it,L.pointLightShadows.needsUpdate=it,L.spotLights.needsUpdate=it,L.spotLightShadows.needsUpdate=it,L.rectAreaLights.needsUpdate=it,L.hemisphereLights.needsUpdate=it}function yS(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(L,it,Mt){let mt=te.get(L);mt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),te.get(L.texture).__webglTexture=it,te.get(L.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:Mt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,it){let Mt=te.get(L);Mt.__webglFramebuffer=it,Mt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(L,it=0,Mt=0){ft=L,j=it,K=Mt;let mt=null,gt=!1,zt=!1;if(L){let Ht=te.get(L);if(Ht.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(et.FRAMEBUFFER,Ht.__webglFramebuffer),tt.copy(L.viewport),H.copy(L.scissor),rt=L.scissorTest,Ot.viewport(tt),Ot.scissor(H),Ot.setScissorTest(rt),F=-1;return}else if(Ht.__webglFramebuffer===void 0)le.setupRenderTarget(L);else if(Ht.__hasExternalTextures)le.rebindTextures(L,te.get(L.texture).__webglTexture,te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ve=L.depthTexture;if(Ht.__boundDepthTexture!==ve){if(ve!==null&&te.has(ve)&&(L.width!==ve.image.width||L.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(L)}}let qt=L.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(zt=!0);let oe=te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[it])?mt=oe[it][Mt]:mt=oe[it],gt=!0):L.samples>0&&le.useMultisampledRTT(L)===!1?mt=te.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?mt=oe[Mt]:mt=oe,tt.copy(L.viewport),H.copy(L.scissor),rt=L.scissorTest}else tt.copy(Tt).multiplyScalar(vt).round(),H.copy(Gt).multiplyScalar(vt).round(),rt=Qt;if(Mt!==0&&(mt=N),Ot.bindFramebuffer(et.FRAMEBUFFER,mt)&&Ot.drawBuffers(L,mt),Ot.viewport(tt),Ot.scissor(H),Ot.setScissorTest(rt),gt){let Ht=te.get(L.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ht.__webglTexture,Mt)}else if(zt){let Ht=it;for(let qt=0;qt<L.textures.length;qt++){let oe=te.get(L.textures[qt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+qt,oe.__webglTexture,Mt,Ht)}}else if(L!==null&&Mt!==0){let Ht=te.get(L.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ht.__webglTexture,Mt)}F=-1};function n1(L){let it=te.get(L);return(it.__readFormat!==L.format||it.__readType!==L.type)&&(it.__readFormat=L.format,it.__readType=L.type,it.__formatReadable=Be.textureFormatReadable(L.format),it.__typeReadable=Be.textureTypeReadable(L.type)),it}this.readRenderTargetPixels=function(L,it,Mt,mt,gt,zt,Kt,Ht=0){if(!(L&&L.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt]),Array.isArray(qt)&&(qt=qt[0]),qt){let oe=Ot.getBoundFramebuffer(et.READ_FRAMEBUFFER);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,qt);try{let ve=L.textures[Ht],Ve=ve.format,ee=ve.type;L.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Ht);let Fe=n1(ve);if(Fe.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=L.width-mt&&Mt>=0&&Mt<=L.height-gt&&et.readPixels(it,Mt,mt,gt,at.convert(Ve),at.convert(ee),zt)}finally{Ot.bindFramebuffer(et.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(L,it,Mt,mt,gt,zt,Kt,Ht=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Kt!==void 0&&(qt=qt[Kt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(it>=0&&it<=L.width-mt&&Mt>=0&&Mt<=L.height-gt){let oe=Ot.getBoundFramebuffer(et.READ_FRAMEBUFFER);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,qt);let ve=L.textures[Ht],Ve=ve.format,ee=ve.type;L.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Ht);let Fe=n1(ve);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dn=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Dn),et.bufferData(et.PIXEL_PACK_BUFFER,zt.byteLength,et.STREAM_READ),et.readPixels(it,Mt,mt,gt,at.convert(Ve),at.convert(ee),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),Ot.bindFramebuffer(et.READ_FRAMEBUFFER,oe);let vn=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Rv(et,vn,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Dn),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,zt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Dn),et.deleteSync(vn),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,it=null,Mt=0){let mt=Math.pow(2,-Mt),gt=Math.floor(L.image.width*mt),zt=Math.floor(L.image.height*mt),Kt=it!==null?it.x:0,Ht=it!==null?it.y:0;le.setTexture2D(L,0),Ot.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,Mt,0,0,Kt,Ht,gt,zt),Ot.unbindTexture()},this.copyTextureToTexture=function(L,it,Mt=null,mt=null,gt=0,zt=0){let Kt,Ht,qt,oe,ve,Ve,ee,Fe,Dn,vn=L.isCompressedTexture?L.mipmaps[zt]:L.image;if(Mt!==null)Kt=Mt.max.x-Mt.min.x,Ht=Mt.max.y-Mt.min.y,qt=Mt.isBox3?Mt.max.z-Mt.min.z:1,oe=Mt.min.x,ve=Mt.min.y,Ve=Mt.isBox3?Mt.min.z:0;else{let je=Math.pow(2,-gt);Kt=Math.floor(L.width*je),Ht=Math.floor(L.height*je),L.isDataArrayTexture?qt=vn.depth:L.isData3DTexture?qt=Math.floor(vn.depth*je):qt=1,oe=0,ve=0,Ve=0}mt!==null?(ee=mt.x,Fe=mt.y,Dn=mt.z):(ee=0,Fe=0,Dn=0);let mn=at.convert(it.format),Si=at.convert(it.type),jt;it.isData3DTexture?(le.setTexture3D(it,0),jt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(le.setTexture2DArray(it,0),jt=et.TEXTURE_2D_ARRAY):(le.setTexture2D(it,0),jt=et.TEXTURE_2D),Ot.activeTexture(et.TEXTURE0),Ot.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),Ot.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Ot.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let Di=Ot.getParameter(et.UNPACK_ROW_LENGTH),rn=Ot.getParameter(et.UNPACK_IMAGE_HEIGHT),wo=Ot.getParameter(et.UNPACK_SKIP_PIXELS),wi=Ot.getParameter(et.UNPACK_SKIP_ROWS),pu=Ot.getParameter(et.UNPACK_SKIP_IMAGES);Ot.pixelStorei(et.UNPACK_ROW_LENGTH,vn.width),Ot.pixelStorei(et.UNPACK_IMAGE_HEIGHT,vn.height),Ot.pixelStorei(et.UNPACK_SKIP_PIXELS,oe),Ot.pixelStorei(et.UNPACK_SKIP_ROWS,ve),Ot.pixelStorei(et.UNPACK_SKIP_IMAGES,Ve);let Yr=L.isDataArrayTexture||L.isData3DTexture,Eo=it.isDataArrayTexture||it.isData3DTexture;if(L.isDepthTexture){let je=te.get(L),hi=te.get(it),Ss=te.get(je.__renderTarget),_n=te.get(hi.__renderTarget);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,Ss.__webglFramebuffer),Ot.bindFramebuffer(et.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let ni=0;ni<qt;ni++)Yr&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,te.get(L).__webglTexture,gt,Ve+ni),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,te.get(it).__webglTexture,zt,Dn+ni)),et.blitFramebuffer(oe,ve,oe+Kt,ve+Ht,ee,Fe,ee+Kt,Fe+Ht,et.DEPTH_BUFFER_BIT,et.NEAREST);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(gt!==0||L.isRenderTargetTexture||te.has(L)){let je=te.get(L),hi=te.get(it);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,X),Ot.bindFramebuffer(et.DRAW_FRAMEBUFFER,Z);for(let Ss=0;Ss<qt;Ss++)Yr?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,je.__webglTexture,gt,Ve+Ss):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,je.__webglTexture,gt),Eo?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,hi.__webglTexture,zt,Dn+Ss):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,hi.__webglTexture,zt),gt!==0?et.blitFramebuffer(oe,ve,oe+Kt,ve+Ht,ee,Fe,ee+Kt,Fe+Ht,et.COLOR_BUFFER_BIT,et.NEAREST):Eo?et.copyTexSubImage3D(jt,zt,ee,Fe,Dn+Ss,oe,ve,Kt,Ht):et.copyTexSubImage2D(jt,zt,ee,Fe,oe,ve,Kt,Ht);Ot.bindFramebuffer(et.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Eo?L.isDataTexture||L.isData3DTexture?et.texSubImage3D(jt,zt,ee,Fe,Dn,Kt,Ht,qt,mn,Si,vn.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(jt,zt,ee,Fe,Dn,vn.width,vn.height,qt,mn,vn.data):et.texSubImage3D(jt,zt,ee,Fe,Dn,Kt,Ht,qt,mn,Si,vn):L.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,zt,ee,Fe,Kt,Ht,mn,Si,vn.data):L.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,zt,ee,Fe,vn.width,vn.height,mn,vn.data):et.texSubImage2D(et.TEXTURE_2D,zt,ee,Fe,Kt,Ht,mn,Si,vn);Ot.pixelStorei(et.UNPACK_ROW_LENGTH,Di),Ot.pixelStorei(et.UNPACK_IMAGE_HEIGHT,rn),Ot.pixelStorei(et.UNPACK_SKIP_PIXELS,wo),Ot.pixelStorei(et.UNPACK_SKIP_ROWS,wi),Ot.pixelStorei(et.UNPACK_SKIP_IMAGES,pu),zt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(jt),Ot.unbindTexture()},this.initRenderTarget=function(L){te.get(L).__webglFramebuffer===void 0&&le.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?le.setTextureCube(L,0):L.isData3DTexture?le.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?le.setTexture2DArray(L,0):le.setTexture2D(L,0),Ot.unbindTexture()},this.resetState=function(){j=0,K=0,ft=null,Ot.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var ki={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var I=n=>document.querySelector(n),dt=(n,t,e)=>Math.max(t,Math.min(e,n)),se=(n,t,e)=>n+(t-n)*e,Pe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),xt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},C0=new Map;function Td(n,t){let e=n+JSON.stringify(t||{});return C0.has(e)||C0.set(e,new yi({color:n,flatShading:!0,...t})),C0.get(e)}function Ii(n,t,e,i,s=0,r=0,o=0,a){let l=new Yt(new On(n,t,e),Td(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function gy(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var xy=n=>{let t=new xs(n);return t.colorSpace=Nn,new xe({map:t})},vy="#10141c",yy="#ffffff";function fo(n,t,e,i=vy,s=yy){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),gy(r.getContext("2d"),0,0,r.height,n,i,s),new Yt(new ii(t,e),xy(r))}function fl(n){let t=new Yt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function My(){let n=new Map,t=[];return{sign(e,i,s,r=vy,o=yy){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Yt(new ii(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())gy(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=xy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function He(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function nn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var I0=null;function _y(){if(I0)return I0;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=12;i++){let s=i/12;e.addColorStop(s,`rgba(255,255,255,${((1-s)**2.4).toFixed(3)})`)}return t.fillStyle=e,t.fillRect(0,0,128,128),I0=new xs(n)}var P0=null;function Is(){if(P0)return P0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),P0=new xs(n)}var Ps=new J(190,115,600).normalize(),k3=new J(190,27,600).normalize(),qo=n=>n.low?k3:Ps,Tr=n=>n.toFixed(4),L0=(...n)=>`vec3( ${n.map(Tr).join(", ")} )`,Ad={shade:[.975,.99,1.045],light:[1.045,1.005,.94],rich:1.05,punch:.16};ye.tonemapping_pars_fragment=ye.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
	color = ACESFilmicToneMapping( color );
	float bright = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color *= mix( ${L0(...Ad.shade)}, ${L0(...Ad.light)}, smoothstep( 0.0, 0.6, bright ) );
	color = max( vec3( 0.0 ), mix( vec3( bright ), color, ${Tr(Ad.rich)} ) );
	color = min( color, vec3( 1.0 ) );
	return mix( color, color * color * ( 3.0 - 2.0 * color ), ${Tr(Ad.punch)} );
}`);var B3=-6,by=.06,z3=.8,H3=45;ye.fog_pars_vertex=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;ye.fog_vertex=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif`;ye.fog_pars_fragment=ye.fog_pars_fragment.replace("varying float vFogDepth;",`varying float vFogDepth;
	varying vec3 vFogRay;`);ye.fog_fragment=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float far = max( 0.0, length( vFogRay ) - ${Tr(H3)} ), climb = vFogRay.y * ${Tr(by)};
		float mist = fogDensity * ${Tr(z3)} * exp( clamp( - ( cameraPosition.y - ${Tr(B3)} ) * ${Tr(by)}, -4.0, 1.2 ) ) * far * ( abs( climb ) < 0.001 ? 1.0 : ( 1.0 - exp( - climb ) ) / climb );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - min( mist, 4.0 ) );
		vec3 air = fogColor + fogColor * vec3( 0.42, 0.27, 0.1 ) * pow( max( dot( normalize( vFogRay ), ${L0(Ps.x,Ps.y,Ps.z)} ), 0.0 ), 6.0 );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		vec3 air = fogColor;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, air, fogFactor );
#endif`;var lh={value:0};function Sy(n,t=.12){return n.onBeforeCompile=e=>{e.uniforms.uWind=lh,e.vertexShader=`uniform float uWind;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	#ifdef USE_INSTANCING
		vec2 foot = vec2( instanceMatrix[3].x, instanceMatrix[3].z );
	#else
		vec2 foot = vec2( position.x, position.z );
	#endif
	float gust = sin( uWind * 1.7 + foot.x * 0.11 + foot.y * 0.07 ) + 0.5 * sin( uWind * 3.9 + foot.x * 0.6 + foot.y * 0.4 );
	transformed.xz += vec2( gust, gust * 0.6 ) * ${Tr(t)} * position.y * position.y;`)},n.customProgramCacheKey=()=>"sway"+t,n}function Rd(n,{color:t,clouds:e=null,shore:i=0,calm:s=1,sun:r=Ps}={}){let[o,a,l]=n.sky.map(d=>new bt(d)),c=n.night?.2:n.storm?.6:n.dim||1,h={uWind:lh,uTop:{value:o},uMid:{value:a},uLow:{value:l},uClouds:{value:e},uToSun:{value:r},uSun:{value:new bt(n.sun).multiplyScalar(n.storm?0:n.night?.35:1.6)},uVeil:{value:new bt},uThick:{value:0}},u=new xe({color:new bt(t).multiplyScalar(c),side:ze});return u.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.fragmentShader=`uniform float uWind, uThick; uniform vec3 uTop, uMid, uLow, uSun, uToSun, uVeil; ${e?"uniform sampler2D uClouds;":""}
      // How much the water leans here: four rows of waves crossing each other.
      vec2 waves( vec2 p, float t, float fine ) {
        p += 0.35 * sin( p.yx * 0.6 + t * 0.3 );
        return vec2( 0.8, 0.6 ) * cos( dot( p, vec2( 0.8, 0.6 ) ) * 1.1 + t * 1.3 ) + vec2( 0.2, -0.98 ) * cos( dot( p, vec2( 0.2, -0.98 ) ) * 0.63 + t * 0.9 )
          + fine * ${s>.5?"1.0":"1.6"} * ( vec2( -0.5, 0.87 ) * cos( dot( p, vec2( -0.5, 0.87 ) ) * 2.7 - t * 2.0 ) + vec2( -0.95, 0.3 ) * cos( dot( p, vec2( -0.95, 0.3 ) ) * 4.9 + t * 2.7 ) );
      }
      vec3 skyAt( vec3 way ) {
        ${e?"return texture2D( uClouds, vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) ) ).rgb;":"return way.y < 0.145 ? mix( uLow, uMid, max( way.y, 0.0 ) / 0.145 ) : mix( uMid, uTop, min( ( way.y - 0.145 ) / 0.342, 1.0 ) );"}
      }
      `+d.fragmentShader.replace("#include <opaque_fragment>",`
      float away = length( vFogRay ); vec3 look = vFogRay / away;
      // Far off, the waves are too small to see one by one, so they calm down instead of flickering.
      vec2 lean = waves( cameraPosition.xz + vFogRay.xz, uWind, 1.0 / ( 1.0 + away * 0.03 ) ) * ${(.055*s).toFixed(4)} / ( 1.0 + away * 0.012 );
      vec3 bounce = reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ); bounce.y = abs( bounce.y )${s>.5?" + 0.2":""};       // rough water leans towards you, so it shows more of the sky higher up
      vec3 mirror = skyAt( bounce );
      ${i?`mirror *= mix( ${(1-i).toFixed(3)}, 1.0, smoothstep( 0.012, 0.05, bounce.y ) );       // the dark line of the far bank`:""}
      // You see into water when you look down on it, and it turns into a mirror when you look along it.
      float glance = pow( 1.0 - min( 1.0, abs( look.y ) ), 3.0 ), hit = max( dot( reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ), uToSun ), 0.0 );
      outgoingLight = mix( outgoingLight, mirror, 0.2 + ${s>.5?"0.36":"0.72"} * glance ) + uSun * ( pow( hit, 420.0 ) * 1.4 + pow( hit, 26.0 ) * 0.16 );
      outgoingLight = mix( outgoingLight, uVeil, uThick );
      #include <opaque_fragment>`).replace("#include <fog_fragment>",`gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, ${s>.5?"0.85":"0.35"} * ( 1.0 - exp( - 0.5 * fogDensity * fogDensity * vFogDepth * vFogDepth ) ) );`)},u.customProgramCacheKey=()=>`water ${!!e} ${i} ${s}`,u.userData={own:!0,veil(d,p){h.uVeil.value.copy(d),h.uThick.value=p}},u}var dl=1024,Cd=256,ir=(n,t,e)=>n+(t-n)*e,wy=(n,t,e)=>{let i=dt((e-n)/(t-n),0,1);return i*i*(3-2*i)},ch=256,G3=(()=>{let n=He(nn("clouds")),t=new Float32Array(ch*ch);for(let e=0;e<t.length;e++)t[e]=n();return t})();function Ty(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=(c,h)=>G3[(c&ch-1)+(h&ch-1)*ch];return ir(ir(l(e,i),l(e+1,i),o),ir(l(e,i+1),l(e+1,i+1),o),a)}var Ey=(n,t,e=5)=>{let i=0,s=.5,r=1;for(let o=0;o<e;o++)i+=Ty(n*r+o*17,t*r+o*9)*s,s*=.52,r*=2.07;return i},D0=new Map;function hh(n){let t=JSON.stringify(n);if(D0.has(t))return D0.get(t);let e=y=>{let g=new bt().setHex(y,Po);return[g.r*255,g.g*255,g.b*255]},[i,s]=n.gap.map(e),[r,o]=n.dark.map(e),[a,l]=n.fire.map(e),c=e(n.hot),h=Math.atan2(Ps.x,Ps.z),u=Math.sin(h),d=Math.cos(h),p=new Uint8Array(dl*Cd*4);for(let y=0;y<Cd;y++){let g=(y/(Cd-1))**2,x=Math.sqrt(1-g*g),v=Math.exp(-g*5),w=ir(.5,.31,wy(.03,.26,g)),b=1.5/(g+.11);for(let E=0;E<dl;E++){let M=(E/dl-.5)*Math.PI*2,m=Math.sin(M)*x*b,S=Math.cos(M)*x*b,A=Math.max(0,Math.cos(M-h)),T=.3+.7*A*A,R=Ty(m*.6+40,S*.6)*1.1,D=Ey(m+R,S*1.25-R),N=wy(w,w+.24,D),X=dt((D-Ey(m+R+u*.32,S*1.25-R+d*.32,4))*5+.12,0,1)*T,Z=v*T,j=Math.exp(-g*21)*(.3+.7*A**1.5);for(let K=0;K<3;K++){let ft=ir(ir(i[K],s[K],v*T),c[K],j),F=ir(r[K],o[K],dt(v*1.15-.1,0,1)*(.35+.65*T)),W=ir(a[K],l[K],Z);p[(y*dl+E)*4+K]=dt(ir(ft,ir(F,W,dt(X*(.4+1.1*v),0,1)),N*(1-j*.75)),0,255)}p[(y*dl+E)*4+3]=255}}let f=new Fo(p,dl,Cd,ns);return f.colorSpace=Nn,f.wrapS=Ys,f.minFilter=f.magFilter=xi,f.needsUpdate=!0,D0.set(t,f),f}var V3="vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) )";function Ay(n){let t=new xe({side:Pn,fog:!1,depthWrite:!1});return t.onBeforeCompile=e=>{e.uniforms.uSky={value:n},e.vertexShader=`varying vec3 vWay;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vWay = position;`),e.fragmentShader=`varying vec3 vWay; uniform sampler2D uSky;
`+e.fragmentShader.replace("#include <map_fragment>",`vec3 way = normalize( vWay ); diffuseColor.rgb = texture2D( uSky, ${V3} ).rgb * 1.12;`)},t.customProgramCacheKey=()=>"cloudy",t}function po(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ry(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][d]);let f=Ry(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Ry(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ui:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new pn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<e;f++){let y=h.getComponent(d,f);a.setComponent(d+u,f,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var W3=new Float64Array(1),wL=new Int32Array(W3.buffer);var ys={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},Iy=6,N0=20,Cy=1.31,$3=-20,X3=36;function q3(n){let t=0,e=0;for(let i of n){for(let s of ys[i].turn||[])t+=s;for(let s of ys[i].climb||[])e+=s}return{h:t,y:e}}function pl(n,t){if(n.length>=N0)return"The track is as long as it can be.";let{h:e,y:i}=q3([...n,t]);return e>Cy?"The road points as far left as it can. Turn right first.":e<-Cy?"The road points as far right as it can. Turn left first.":i>X3?"That is as high as the road goes. Add a drop first.":i<$3?"That is as low as the road goes. Add a climb first.":""}function Ls(n){let t=/^made-([0-9])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(pl(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var uh=(n,t,e)=>`made-${n}${t}${e.join("")}`;function Id(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=ys[o].turn?.[a]||0,i+=ys[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Pd(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&ys[r].has||pl(t,r)||t.push(r)}return t}var Ee={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,lawn:[6,.8],tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,lawn:[.8,.6],tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,lawn:[.6,.5],tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,lawn:[5,.75],tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,lawn:[6,.75],tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,lawn:[7,1.2],tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}},lake:{label:"Sunset Lake",emoji:"\u{1F305}",names:[["Heron","Marsh","Amber","Reed","Dusky","Stillwater"],["Shore","Causeway","Bay","Dash","Run","Point"]],sky:[3882054,9392996,16757844],sun:16753731,light:16753254,fill:[13081248,4864564],fog:10247242,dim:.85,cloud:4867152,ground:4673580,hills:[4861754,2759718],road:5791858,patch:7033400,patchName:"mud",grip:3.7,dust:9072722,lawn:[9,1.15],tuft:[6119986,12163660],air:"fireflies",thick:[.6,1.5,.5],sea:{near:4.6,color:1450028,calm:.34,shore:.5},reeds:!0,treeline:!0,low:!0,clouds:{gap:[8021108,16748376],dark:[3355198,9058901],fire:[14256742,16738898],hot:16764741}}},Dy={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},Y3={count:38,gap:74,sweep:.8,limit:1.25,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},Z3={ramps:0,tunnels:0},J3={count:39,gap:74,bend:1.9,limit:1.25,hill:4,low:-1,high:5,ramps:4,tunnels:0},U0=n=>n==="lesson"?Y3:n==="shore"?J3:n==="made"?Z3:Dy[n],Pi=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"],["Heron Causeway","lake","shore"],["Last Light Drive","lake","shore"]],mo={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},k0={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},Ld={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function B0(n){let t=k0[n]||"rain",e=Ee[n],i=mo[t],s=e.dim?.6:1,r=(o,a)=>new bt(o).lerp(new bt(a).multiplyScalar(s),i.mix).getHex();return{...e,clouds:null,low:!1,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new bt(o).lerp(new bt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new bt(e.ground).lerp(new bt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var F0=n=>new bt(n).lerp(new bt(791860),.78).getHex(),z0=n=>({...n,clouds:null,low:!1,hills:n.hills.map(F0),peak:n.peak&&{...n.peak,color:F0(n.peak.color),top:n.peak.glow?n.peak.top:F0(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),Yo=n=>n.storm?B0(n.place):n.night?z0(Ee[n.place]):Ee[n.place],Ny="2027-01-08",O0=9;function K3(n){let t=Math.round((Date.parse(n)-Date.parse(Ny))/864e5),e=Math.floor(t/O0),i=r=>{let o=He(nn("places "+r)),a=Object.keys(Ee).slice(0,O0),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%O0]}function Ms(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Pi[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=Ls(n);if(i){let w=He(nn(n+"name")),b=Object.keys(Ee)[i.place],[E,M]=Ee[b].names,m=S=>S[Math.floor(w()*S.length)];return{name:`${m(E)} ${m(M)}`,place:b,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=Ny&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=He(nn(n))(),l=Object.keys(Ee).slice(0,s?3:o?9:7),c=r?K3(n):l[Math.floor(a*l.length)],h=He(nn(n+"name")),[u,d]=Ee[c].names,p=w=>w[Math.floor(h()*w.length)],f=`${p(u)} ${p(d)}`,y=Object.keys(Dy),g=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,v=r&&!x&&He(nn(n+"night"))()<.25;return{name:f,place:c,layout:g,old:s,mirror:!1,storm:x,night:v,base:n}}function Jt(n){return po(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new bt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new pn(h,3)),a}))}function Ar(n,t=.5){n.computeBoundingBox();let{min:e,max:i}=n.boundingBox,s=n.attributes.position,r=n.attributes.color,o=Math.max(i.x,i.z,.01),a=i.y-Math.max(0,e.y)||1;for(let l=0;l<s.count;l++){let c=Math.min(1,Math.max(0,s.getY(l)/a)),h=Math.min(1,Math.hypot(s.getX(l),s.getZ(l))/o),u=t+(1.12-t)*Math.min(1,c*.75+h*.45);r.setXYZ(l,r.getX(l)*u,r.getY(l)*u,r.getZ(l)*u*(1.06-c*.08))}return n}function ml(n,t,e=9,i=1){let s=[],r=[],o=new bt(n).multiplyScalar(.7),a=new bt(t),l=He(31);for(let u=0;u<e;u++){let d=u/e*6.283+l(),p=l()*.55,f=i*(.55+l()*.45),y=.12+l()*.3,g=Math.sin(d)*p,x=Math.cos(d)*p,v=.07+l()*.05;s.push(g+Math.cos(d)*v,0,x-Math.sin(d)*v,g-Math.cos(d)*v,0,x+Math.sin(d)*v,g+Math.sin(d)*y*f,f,x+Math.cos(d)*y*f);let w=a.clone().multiplyScalar(1+l()*.35);r.push(o.r,o.g,o.b,o.r,o.g,o.b,w.r,w.g,w.b)}let c=new we,h=new Float32Array(e*9);for(let u=1;u<h.length;u+=3)h[u]=1;return c.setAttribute("position",new $t(s,3)),c.setAttribute("color",new $t(r,3)),c.setAttribute("normal",new pn(h,3)),c}var Bt=(n,t,e,i=7)=>new vi(n,t,e,i),tn=(n,t,e=8)=>new io(n,t,e),Ct=(n,t,e)=>new On(n,t,e),Yn=(n,t=0)=>new vs(n,t),Bi=(n,t)=>{let e=new Un(n,10,5);return e.scale(1,t/n*2,1),e},Py=(n,t,e,i)=>{let s=new io(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},Ly=(n,t,e)=>{let i=new qi([new wt(-n/2,0),new wt(n/2,0),new wt(0,t)]),s=new Mr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},j3=()=>{let n=new qi([new wt(-2.1,0),new wt(.2,0),new wt(.2,5.6)]),t=new Mr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ds=new xe({vertexColors:!0}),is=n=>{let t=Jt(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},fh={woods:()=>[Jt([[Bt(.3,.45,2),7030572,0,1],[tn(2.7,3.6),2256956,0,3.3],[tn(2.1,3.2),2918471,0,4.9],[tn(1.4,2.6),4629589,0,6.4]]),Jt([[Bt(.28,.4,2.6),7030572,0,1.3],[new vs(2.1,0),6989882,0,3.9],[new vs(1.5,0),9223234,1.1,4.8],[new vs(1.3,0),5216828,-1.2,3.4]]),Jt([[new ui(1.5),9147012,0,.6]])],desert:()=>[Jt([[Bt(.55,.65,5,8),4160850,0,2.5],[new Un(.55,8,4),4160850,0,5],[Bt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Bt(.36,.36,1.8),4951388,1.6,3.2],[new Un(.36,7,4),4951388,1.6,4.1],[Bt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Bt(.33,.33,1.3),4951388,-1.35,3.8]]),Jt([[Bt(1.9,2.4,3.2,7),11558975,0,1.6],[Bt(1.4,1.75,2.2,7),12875082,.2,4.2],[Bt(1.1,1.3,.7,7),9324084,.2,5.6]]),Jt([[new ui(1.6),11888703,0,.5],[new ui(.8),13206614,1.7,.2]])],highlands:()=>[Jt([[Bt(.25,.35,1.4),5917252,0,.7],[tn(2.2,4.2,7),3036240,0,3],[tn(1.6,3.2,7),3893344,0,4.9],[tn(.95,2,7),15922943,0,6.2]]),Jt([[tn(2.6,4.6,5),7831708,0,2.3],[tn(1.15,2,5),16054271,0,3.75]]),Jt([[new ui(1.7),9410476,0,.6],[new ui(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Bt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([Py(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[Jt([...n,...t,[Yn(.26),7031340,e(6)-.3,7.45,.2],[Yn(.26),7031340,e(6)+.15,7.4,-.25]]),Jt([[Yn(1.3,1),5085768,0,.7],[Yn(1,1),7189070,1.1,.5],[Yn(.3),16740241,.3,1.9,.5],[Yn(.26),16765788,1.3,1.4,.3],[Yn(.26),16740241,-.6,1.5,-.6]]),Jt([[new ui(1.4),13218956,0,.4],[new ui(.8),14469538,1.4,.1]])]},city:()=>[Jt([[Ct(1.8,.8,1.8),5857656,0,.4],[Bt(.16,.2,2.4,6),5522236,0,1.9],[Yn(1.35,1),4164188,0,3.8],[Yn(.9,1),5217644,.8,4.5]]),Jt([[Bt(.12,.16,6,6),3817560,0,3],[Ct(.5,3.2,1.5),1448492,0,5.2]]),Jt([[Ct(3.2,1.1,1.3),5660280,0,.5],[Ct(3.4,.2,1.5),8094882,0,1.1]]),is([[Ct(.6,2.7,.12),16727972,0,5.2,.55],[Ct(.6,2.7,.12),3135743,0,5.2,-.55],[Ct(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[Jt([[Bt(.26,.42,2.8,6),5980216,0,1.4],[Yn(1.9,1),15967936,0,3.9],[Yn(1.4,1),16368597,1.4,4.3,.4],[Yn(1.35,1),15239854,-1.4,3.6,-.3],[Yn(1.1,1),16504803,.1,5.2,-.5]]),Jt([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Bt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[tn(.55,1.5,4),9420894,t*1.2,i,e],[tn(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),Jt([[Ct(1,.3,1),10133664,0,.15],[Bt(.2,.26,1.1,6),9080976,0,.8],[Ct(.8,.16,.8),10133664,0,1.4],[Ct(.14,.5,.14),9080976,.27,1.7,.27],[Ct(.14,.5,.14),9080976,-.27,1.7,.27],[Ct(.14,.5,.14),9080976,.27,1.7,-.27],[Ct(.14,.5,.14),9080976,-.27,1.7,-.27],[tn(.85,.5,4),8225924,0,2.2]]),null,is([[Ct(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[Jt([[Bt(.16,.4,4.6,6),2826790,0,2.3],[Bt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Bt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Bt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),Jt([[Bt(.85,.95,4.6,6),4866896,0,2.3],[Bt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Bt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Bt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),Jt([[new ui(1.5),3813432,0,.5],[new ui(.75),4865092,1.6,.2]]),null,is([[Bi(2.5,.14),16734740,.3,.02],[Bi(1.5,.2),16752688,.5,.03]])],moon:()=>[Jt([[new ui(1.7),9277854,0,.7],[new ui(1.05),10725299,1.9,.35,.5],[new ui(.7),7633030,-1.5,.25,.9]]),Jt([[tn(.7,3.4,5),5925532,0,1.6],[tn(.5,2.3,5),7044272,.8,1,.3,-.35],[tn(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new ui(.9),7633030,0,.1,.6]]),Jt([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[tn(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Bi(2.6,.1),5001310,0,.12]]),is([[tn(.3,1.45,5),8381439,0,2.62],[tn(.2,.9,5),12033023,1.16,1.95,.3,-.35],[tn(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[Jt([[Bt(.34,.75,6.4,7),6967094,0,3.2],[tn(1,1.3,5),5915184,.4,.5,.3],[Bi(3.4,1),2323514,0,6.6],[Bi(2.6,.9),3117128,.7,7.6,.4],[Bi(1.7,.8),5615694,-.4,8.5,-.3],[Bt(.05,.05,3,4),5216828,2.2,5,.6],[Bt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Bt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),Jt([[Bt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[Py(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[tn(.24,.9,5),16734794,0,2.7]]),Jt([[Ct(1.5,1.1,1.5),10132614,0,.5],[Bt(.55,.62,2.6,8),11184527,.1,2.2],[Ct(1.4,.4,1.4),9145976,.1,3.6],[Ct(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Bi(.95,.2),6266954,.1,3.82],[Bi(.8,.16),6266954,1.8,.72,.5]])],lake:()=>[Jt([[Bt(.24,.4,4.2,6),3877926,0,2.1],[Bt(.18,.25,3.6,6),4469289,.16,5.8,0,-.09],[Bt(.12,.18,2.6,6),4469289,.2,8.6,0,.07],[Bt(.05,.09,2.2,5),3877926,-.75,6.6,.1,1.05],[Bt(.05,.09,1.7,5),3877926,1,8.1,0,-.95],[Bt(.04,.06,1.4,4),3877926,.3,5,.5,-1.2],[Bi(2.5,.55),2832934,.1,10],[Bi(1.8,.5),3623468,.9,10.7,.3],[Bi(1.5,.45),2503455,-1.2,10.5,-.4],[Bi(1.1,.35),3293994,-1.8,7.3,.1],[Bi(.95,.3),2832934,1.8,8.7,.1],[Bi(1.1,.4),4412719,.1,11.4]]),Jt([[Yn(1.7,1),3095842,0,1],[Yn(1.4,1),3820072,1.5,.8,.3],[Yn(1.2,1),2503196,-1.4,.7,-.2],[Yn(1,1),4609324,.4,2.3,-.3],...[0,1,2,3,4].map(n=>[Bt(.02,.05,2.4,4),3352095,Math.sin(n*2.2)*1.1,2.7,Math.cos(n*2.2)*.8,Math.sin(n*3.1)*.5])]),Jt([0,1,2,3,4,5,6,7].flatMap(n=>{let t=Math.sin(n*2.4)*(.3+n*.09),e=Math.cos(n*2.4)*(.3+n*.09),i=2.1+n*37%5*.22,s=Math.sin(n*1.7)*.12;return[[Bt(.03,.05,i,4),n%2?8223292:6645807,t,i/2,e,s],...n%3?[[Bt(.1,.1,.5,6),5911584,t-Math.sin(s)*i/2,i,e,s]]:[]]}))]},Dd={woods:()=>({solid:Jt([[Bt(2.1,3.3,13,8),15327954,0,6.5],[Bt(2.5,2.5,.5,8),8016440,0,12.8],[tn(2.6,3,8),10829871,0,14.6],[Ct(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ct(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ct(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:Jt([[Bt(3.4,5,10,8),11031866,0,5],[Bt(2.2,3,6,8),12875082,0,13],[new ui(4.2),11558975,.4,19],[Bt(4.6,6,8,9),12083778,11,4,-3],[Bt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:Jt([[Ct(9,4,7),8015412,0,2],[Ct(9.2,.5,7.2),6109734,0,4.1],[Ly(10.4,3.6,8.6),15922943,0,4.3],[Ct(1.1,3.4,1.1),7171964,2.8,7,-1],[Ct(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:is([[Ct(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ct(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:Jt([[Bt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Bt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Bt(2.3,2.3,.4,12),3095116,0,18.4],[tn(1.7,1.7,12),13184820,0,21.4]]),glow:is([[Bt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:Jt([[new si(13,.35,6,40),8423592,0,17],[Ct(1,19,1),5857656,-4,8.6,1.6,-.42],[Ct(1,19,1),5857656,4,8.6,1.6,.42],[Ct(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ct(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:is([[new si(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ct(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:Jt([[Ct(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ct(t,2.4,t),n%2?15852752:15325376,0,e],[tn(t*1.06,1.3,4),4020840,0,e+1.75],[Ct(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Bt(.1,.16,3,5),14066748,0,18]]),glow:is([0,1,2,3].map(n=>[Ct(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:Jt([[tn(4.6,22,6),3090224,0,10.5],[tn(3.4,14,6),3879484,5.6,6.6,1.5],[tn(2.8,10,6),2761258,-4.6,4.6,2]]),glow:is([[Bi(7.4,.3),16734740,.6,.1,.6],[Ct(.34,7,.3),16742946,.7,5,3.05,.12],[Ct(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:Jt([[new Un(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Bt(6.3,6.6,1.2,14),9146790,0,.4],[new Un(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Bt(3.8,4,1,12),9146790,9.4,.3,1.5],[Bt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Un(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Bt(3,3.2,.9,12),9146790,-8.6,.3,2],[Bt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Bt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ct(2.6,.16,.16),10133942,-3,11.5,-6.5],[Bt(.25,.35,5,6),10133942,12.6,2.5,-5],[Bt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:is([...[-2,-1,0,1,2].map(n=>[Ct(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ct(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ct(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Yn(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:Jt([...[0,1,2,3,4].map(n=>[Ct(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ct(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ct(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ct(4.6,3.4,4.2),10132614,0,16.6],[Ct(5.4,.7,5),11907993,0,18.6],[Ct(1.6,2.4,.3),3095092,0,16.2,2.1],[Bt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Bt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:is([[tn(.5,1.3,6),16752688,-4.6,2.3,12],[tn(.5,1.3,6),16752688,4.6,2.3,12],[Ct(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3}),lake:()=>({solid:Jt([...[-3,3].flatMap(n=>[-3,0,3].map(t=>[Bt(.2,.24,5,6),3352095,n,-.6,t])),[Ct(8.4,.35,8.4),5914672,0,1.9],[Ct(6,3.2,5.6),7158318,0,3.6,-.6],[Ly(7.4,2.6,7),3813432,0,5.1],[Ct(1.3,2.3,.2),3352095,-1.4,3.2,2.25],[Ct(1.9,.25,17),7032120,2.6,1.8,-12],...[0,1,2,3,4].flatMap(n=>[[Bt(.12,.14,5,5),3352095,1.8,0,-5.5-n*3.6],[Bt(.12,.14,5,5),3352095,3.4,0,-5.5-n*3.6]]),[Bt(.07,.09,3,5),3352095,3.4,3.4,-20],[Bt(.07,.09,3,5),3352095,-3.8,3.4,3.8]]),glow:is([[Ct(1.5,1.2,.12),16761450,1.4,3.9,2.22],[Yn(.32),16765066,3.4,5.1,-20],[Yn(.32),16765066,-3.8,5.1,3.8]]),off:25,grow:1.25})},Fy=()=>Jt([[Ct(1.6,.7,4.6),16250094,0,.3],[Ct(1.7,.2,4.7),3108804,0,.62],[Bt(.07,.09,6.4,5),9071176,0,3.8,.3],[j3(),16777215,0,1]]);function Nd(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=He(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new xs(n);r.wrapS=r.wrapT=Ys,r.colorSpace=Nn;let o=Object.assign(new yi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new On(l,c+24,h),d=u.attributes.uv,p=u.attributes.normal;for(let y=0;y<d.count;y++)d.setXY(y,p.getY(y)?.01:d.getX(y)*l/16,p.getY(y)?.01:d.getY(y)*(c+24)/32);u.translate(0,c/2-12,0);let f=y=>is([[Ct(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ct(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ct(.3,.35,h+.5),y,l/2+.1,c-.6],[Ct(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ct(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(f)}})}var Oy=52,Q3=2.4,tR=1.25,eR=130,G0=n=>Object.assign(n,{userData:{own:!0}}),nR=new bt(1318204),Uy=n=>n.lerp(nR,.86),gl=(n,t)=>G0(new xe({map:Is(),color:n,transparent:!0,opacity:t,blending:Bn,depthWrite:!1,fog:!1}));function V0(n){let t=new Bc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Xi(G0(new Oi({map:Is(),color:16773590,transparent:!0,blending:Bn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var H0=null;function Fd(n,t){t&&!n.userData.ahead&&(H0||={geo:new ii(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:gl(16773324,.3)},n.add(n.userData.ahead=new Yt(H0.geo,H0.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function ky(n,t){let e=[],i=t.spokes,s=t.half+Q3,r=(v,w,b,E)=>{t.clear(v,w)&&e.push({x:v,z:w,face:Math.atan2(-E,b),lean:0,spin:0,way:0,down:!1})};for(let v of t.rings)for(let w=0,b=Math.round(Math.PI*2*v/Oy/2)*2;w<b;w++){let E=(w+.5)/b*Math.PI*2,M=w%2?1:-1,m=Math.sin(E),S=Math.cos(E);i.every(A=>Math.abs(Math.atan2(Math.sin(E-A),Math.cos(E-A)))*v>20)&&r(m*(v+s*M),S*(v+s*M),m*M,S*M)}for(let v of i)for(let w=44,b=0;w<t.ring-20;w+=Oy,b++){if(t.rings.some(S=>Math.abs(S-w)<20))continue;let E=b%2?1:-1,M=Math.cos(v)*E,m=-Math.sin(v)*E;r(Math.sin(v)*w+M*s,Math.cos(v)*w+m*s,M,m)}let o=(v,w)=>{let b=new Ri(v,w,e.length);return b.frustumCulled=!1,n.add(b),b},a=o(Jt([[Bt(.09,.15,6.4,8),5857914,0,3.2],[Ct(2.3,.12,.12),5857914,-1.1,6.3],[Ct(1,.16,.4),3949398,-2.1,6.27]]),Gn);a.castShadow=!0;let l=o(Jt([[Ct(.84,.06,.3),16777215,-2.1,6.17]]),G0(new xe({color:t.night?new bt(16765066).multiplyScalar(3):15986658}))),c=new ii(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,gl(16762490,.55)):null,u=new on,d=new J,p=new J(0,1,0),f=new $i;function y(v,w){u.position.set(v.x,0,v.z),u.scale.setScalar(1),f.setFromAxisAngle(p,v.face),u.quaternion.setFromAxisAngle(d.set(Math.cos(v.way),0,-Math.sin(v.way)),v.lean).multiply(f),u.updateMatrix(),a.setMatrixAt(w,u.matrix),a.instanceMatrix.needsUpdate=!0,u.scale.setScalar(v.down?0:1),u.updateMatrix(),l.setMatrixAt(w,u.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(w,u.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let g=t.night?V0(n):null,x=0;return{posts:e,count(){let v=x;return x=0,v},update(v,w){let b=Math.hypot(v.vx,v.vz),E=Math.sin(v.h),M=Math.cos(v.h);e.forEach((m,S)=>{let A=m.x-v.x,T=m.z-v.z,R=Math.abs(A)+Math.abs(T);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*w,m.lean+=m.spin*w,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){R>eR*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(R>4||b<2||v.y>5)return;let D=Math.max(-1.2,Math.min(1.2,A*E+T*M));Math.hypot(A-E*D,T-M*D)>tR||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(v.vx,v.vz),spin:1.6+b*.07}),x++,v.vx*=.985,v.vz*=.985)})},frame(v){e.forEach((w,b)=>{w.moved&&(y(w,b),w.moved=!1)}),g?.frame(v)}}}var ne=8,Ue=2,xl=J,W0=200,Zn=(n,t)=>n.bank*dt(t,-ne-1,ne+1),By=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function iR(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=He(7),s=o=>(o+ne)/(ne*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new xs(t);return r.wrapS=r.wrapT=Ys,r.colorSpace=Nn,r}var Rr=iR(),Jo=new Yi({color:14673132,metalness:.8,roughness:.38,side:ze}),Gn=new yi({vertexColors:!0,flatShading:!0}),sR=new bt,X0=(n,t,e)=>{let i=(n*7.31+t*3.17)%1,s=(n*1.73+t*9.41)%1;return sR.setRGB(1+i*e,1+s*e*.6,1-Math.abs(i)*e*.7).multiplyScalar(1-Math.abs(s)*e*.8)},Zo=Sy(new yi({vertexColors:!0,side:ze})),$0=new xe({color:new bt(16767392).multiplyScalar(2.4)});function q0(n,t){let e=new We,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Un(760,32,40),r=[],o=new bt,[a,l,c]=n.sky.map(y=>new bt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let g=h.getY(y);g<110?o.lerpColors(c,l,dt(g/110,0,1)):o.lerpColors(l,a,dt((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new $t(r,3)),e.add(new Yt(s,i(n.clouds?Ay(hh(n.clouds)):new xe({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=qo(n).clone().multiplyScalar(640),d=new Xi(i(new Oi({map:_y(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Bn,depthWrite:!1})));d.position.copy(u),d.scale.set(...n.clear||n.night?[230,230,1]:[760,540,1]),e.add(d);let p=new Yt(new no(30,32),i(new xe({color:new bt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1,transparent:!0,depthWrite:!1})));p.position.copy(u),p.lookAt(0,0,0),n.storm||e.add(p);for(let y=0;y<(n.clear||n.clouds?0:12);y++){let g=y/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,w=new Xi(i(new Oi({map:Is(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(g)*x,v,Math.cos(g)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let y=[];for(let v=0;v<260;v++){let w=t()*Math.PI*2,b=.25+t()*1.2,E=740;y.push(Math.sin(w)*Math.cos(b)*E,Math.sin(b)*E,Math.cos(w)*Math.cos(b)*E)}let g=new we;g.setAttribute("position",new $t(y,3));let x=new eo(g,i(new vr({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d"),x=He(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let S=0;S<9;S++){let A=S/9*6.283,T=14+x()*32;g.lineTo(M+Math.cos(A)*T*1.3,m+Math.sin(A)*T)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let v=g.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=v,g.fillRect(0,0,256,256);let w=new xs(y);w.colorSpace=Nn;let b=new Xi(Object.assign(new Oi({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));b.position.set(-190,205,610),b.scale.setScalar(150),e.add(b)}if(n.peak){let{x:y,r:g,h:x,color:v,top:w,glow:b}=n.peak,E=.72,M=T=>new bt(T).lerp(c,b?.14:.32),m=(T,R,D,N,X,Z=1)=>{let j=new Yt(new vi(R,T,N-D,18,1,!0),i(new xe({color:b&&Z>1?new bt(X).multiplyScalar(Z):M(X),fog:!1})));j.position.set(y,(D+N)/2-45,590),e.add(j)},S=b?26:8,A=T=>g+(S-g)*(1-(1-T)**1.7);for(let T=0;T<6;T++)m(A(T/6),A((T+1)/6),x*T/6,x*(T+1)/6,!b&&(T+1)/6>E?w:v);if(b){m(S-1,S-5,x-1,x+3,w,2.4);let T=new Xi(i(new Oi({map:Is(),color:w,fog:!1,transparent:!0,opacity:.55,blending:Bn,depthWrite:!1})));T.position.set(y,x-30,560),T.scale.set(230,170,1),e.add(T)}}function f(y,g,x,v){let w=[],b=[],E=[],M=[],S=(N,X,Z,j)=>{w.push(Math.sin(N)*Z,X,Math.cos(N)*Z),b.push(j.r,j.g,j.b)};for(let N=0;N<84;N++){let X=N/84*Math.PI*2,Z=X+Math.PI*2/84*(.7+t()*.3),j=g*(.3+t()**2*.7)-25;S(X,-70,y,v),S(Z,-70,y,v),S(Z,j,y,x),S(X,-70,y,v),S(Z,j,y,x),S(X,j,y,x);for(let K=0;K<9;K++){let ft=X+(Z-X)*(.12+t()*.76),F=-20+t()*(j+14);if(F>j-5)continue;E.push(Math.sin(ft)*(y-3),F,Math.cos(ft)*(y-3));let W=new bt(t()<.7?16765066:t()<.5?8378623:16748496);M.push(W.r,W.g,W.b)}}let A=new we;A.setAttribute("position",new $t(w,3)),A.setAttribute("color",new $t(b,3));let T=new Yt(A,i(new xe({vertexColors:!0,fog:!1,side:ze})));T.frustumCulled=!1,e.add(T);let R=new we;R.setAttribute("position",new $t(E,3)),R.setAttribute("color",new $t(M,3));let D=new eo(R,i(new vr({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));D.frustumCulled=!1,e.add(D)}return n.treeline?(n.hills.forEach((y,g)=>{let x=650-g*90,v=520,w=[],b=new bt(y).lerp(c,g?.04:.2),E=Array.from({length:v},(A,T)=>{let R=T/v*Math.PI*2,D=g?2.5*Math.sin(R*3+1.2)+1.6*Math.sin(R*7)-.4:3.4+1.2*Math.sin(R*5)+.8*Math.sin(R*11+2);return D<0?-9:D+(2+7*t()**2.5)*(.6+.4*Math.sin(R*9+g))}),M=(A,T)=>{let R=A/v*Math.PI*2;return[Math.sin(R)*x,T,Math.cos(R)*x]};for(let A=0;A<v;A++){let T=(A+1)%v;w.push(...M(A,-40),...M(A+1,-40),...M(A+1,E[T]),...M(A,-40),...M(A+1,E[T]),...M(A,E[A]))}let m=new we;m.setAttribute("position",new $t(w,3));let S=new Yt(m,i(new xe({color:b,fog:!1,side:ze})));S.frustumCulled=!1,e.add(S)}),e):(n.hills.forEach((y,g)=>{let x=660-g*55,v=96,w=[],b=[],E=new bt(y).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new bt(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],S=[];if(n.skyline)return f(x,m,E,E.clone().lerp(c,.3));for(let R=0;R<v;R++)S.push((R%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(R*.37+g*2)));for(let R=0;R<v;R++){let D=R/v*Math.PI*2,N=(R+1)/v*Math.PI*2,X=S[R],Z=S[(R+1)%v],j=(tt,H)=>[Math.sin(tt)*x,H,Math.cos(tt)*x],K=(tt,H)=>tt.forEach((rt,U)=>{w.push(...rt),b.push(H[U].r,H[U].g,H[U].b)}),ft=E.clone().lerp(c,.35);K([j(D,-70),j(N,-70),j(N,Z-25)],[ft,ft,E]),K([j(D,-70),j(N,Z-25),j(D,X-25)],[ft,E,E]);let F=S[(R+v-1)%v],W=N-D;if(M&&X>m*.62&&X>=F&&X>=Z){let tt=(H,rt)=>[Math.sin(H)*(x-2),rt,Math.cos(H)*(x-2)];K([tt(D,X-25),tt(D-W*.55,X+(F-X)*.55-25),tt(D+W*.55,X+(Z-X)*.55-25)],[M,M,M])}}let A=new we;A.setAttribute("position",new $t(w,3)),A.setAttribute("color",new $t(b,3));let T=new Yt(A,i(new xe({vertexColors:!0,fog:!1,side:ze})));T.frustumCulled=!1,e.add(T)}),e)}function rR(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([$0,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new J;for(let h of i){let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.deleteAttribute("uv"),u.applyMatrix4(h.matrixWorld);let d=h.material.color,p=u.attributes.position.count,f=new Float32Array(p*3);for(let g=0;g<p;g++)f.set([d.r,d.g,d.b],g*3);u.setAttribute("color",new pn(f,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(u),h.geometry.dispose(),h.removeFromParent()}for(let[h,u]of a){let d=new Yt(po(u),Gn);d.castShadow=!0,h.add(d),u.forEach(p=>p.dispose())}let c=new Map;for(let h of r){let u=t(l.setFromMatrixPosition(h.matrixWorld).z),d=u.id+"|"+h.material.id;c.has(d)||c.set(d,{into:u,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:u,list:d}of c.values())h.add(new Yt(po(d),u)),d.forEach(p=>p.dispose())}function Y0(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Rr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function zy(n,t){let e=[new xl(0,0,-60),new xl(0,0,0),new xl(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=t.sweep?Math.sin(o*t.sweep)*t.limit:dt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=dt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function Hy(n){let{out:t,h:e}=Id(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new xl(...r))}var Gy=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},Vy=391;function Wy(n){let{base:t,layout:e,mirror:i,pieces:s}=Ms(n);if(s)return Hy(s);let r=He(nn(t));for(let o=0;o<Vy;o++)r();return Gy(zy(r,U0(e)),i)}function $y(n,t,e){Y0(n,e);let i=new We,s=new We;i.add(s),n.add(i);let r=new Map,o=(C,B=i)=>{let V=(B===s?"x":"w")+Math.floor(C/W0);if(!r.has(V)){let z=new We;z.userData.z=(Math.floor(C/W0)+.5)*W0,B.add(z),r.set(V,z)}return r.get(V)},{name:a,place:l,layout:c,old:h,mirror:u,base:d,pieces:p}=Ms(t),f=Yo(Ms(t)),y=U0(c),g=He(nn(d)),x=He(nn(d+"scenery")),v=He(nn(d+"features"));for(let C=0;C<Vy;C++)g();let w=q0(f,x);n.add(w),n.fog=new Do(f.fog,f.haze||.0023);let b=p?Hy(p):Gy(zy(g,y),u),E=new nl(b,!1,"centripetal"),M=Math.floor(E.getLength()/Ue),m=[];for(let C=0;C<=M;C++){let B=C/M,V=E.getPointAt(B),z=E.getTangentAt(B).setY(0).normalize();m.push({pos:V,t:z,r:new xl(z.z,0,-z.x),patch:!1,lift:0,curve:0,bank:0})}for(let C=3;C<M-3;C++)m[C].curve=Pe(Math.atan2(m[C-3].t.x,m[C-3].t.z),Math.atan2(m[C+3].t.x,m[C+3].t.z))/(6*Ue);let S=24,A=M-40,T=A-S,R=C=>Math.floor(S+T*C);for(let C=0;C<6&&!y.plain&&!p;C++){let B=R(.08+C*.15+g()*.05);for(let V=B;V<B+30;V++)m[V]&&(m[V].patch=!0)}for(let C=0;C<y.ramps;C++){let B=R(.14+C*.9/y.ramps+g()*.03);for(let V=0;V<8;V++)m[B+V].lift=2.6*(V+1)/8}let D=[],N=C=>{let B=0,V=1/0;return m.forEach((z,ht)=>{let ct=(z.pos.x-C.x)**2+(z.pos.z-C.z)**2;ct<V&&(V=ct,B=ht)}),B};[...p||""].forEach((C,B)=>{let V=ys[C].has,z=V&&N(b[2+B*3]),ht=V&&N(b[5+B*3]),ct=Math.round((z+ht)/2);if(V==="ramp")for(let ut=0;ut<8;ut++)m[ct+ut].lift=2.6*(ut+1)/8;if(V==="patch")for(let ut=z+12;ut<ht-12;ut++)m[ut].patch=!0;if(V==="tunnel"){D.push({a:z+14,b:ht-12});for(let ut=z+14;ut<=ht-12;ut++)m[ut].tunnel=!0}}),m.forEach(C=>C.y=C.pos.y+C.lift);let X=C=>m.slice(C-12,C+12).every(B=>!B.lift&&!B.tunnel),Z=[1,2,3,4].map(C=>{let B=R(C/5)+10;for(let V=0;p&&V<90;V++){if(X(B+V))return B+V;if(X(B-V))return B-V}return B});for(let C=0;C<60&&!h&&D.length<y.tunnels;C++){let B=R(.07+v()*.8),V=B+34+Math.floor(v()*26);if(!(V>A-40||Z.some(z=>z>B-10&&z<V+10)||D.some(z=>B<z.b+70&&V>z.a-70))&&!m.slice(B-14,V+20).some(z=>z.lift||Math.abs(z.curve)>.02)){D.push({a:B,b:V});for(let z=B;z<=V;z++)m[z].tunnel=!0}}let j=(C,B=0)=>D.some(V=>C>V.a-B&&C<V.b+B),K=[];if(f.river)for(let C=0;C<4;C++){let B=R(.03+C*.24+v()*.05);K.push({from:B,to:Math.min(M-4,B+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let ft=(C,B,V)=>V>12&&V<24&&K.some(z=>z.side===B&&C>z.from-3&&C<z.to+3),F=(C,B)=>C.map((V,z)=>{let ht=0,ct=0;for(let ut=Math.max(0,z-B);ut<=Math.min(M,z+B);ut++)ht+=C[ut],ct++;return ht/ct}),W=F(m.map(C=>C.curve),8).map((C,B)=>m.slice(Math.max(0,B-6),B+12).some(V=>V.lift)||B<S+10?0:dt(-C*6.5,-.12,.12));F(W,5).forEach((C,B)=>m[B].bank=C);let tt=(C,B,V,z,ht,ct,ut,Ft=!0,kt=0,re=M)=>{let Ye=[],ln=[],gi=[],Xn=new bt,Fn=ut===Rr;for(let me=kt;me<re;me++){let un=m[me],cn=m[me+1],An=(ci,Gs,Kl)=>[ci.pos.x+ci.r.x*Gs,(ct&&!(cn.lift<un.lift)?ci.y:ci.pos.y)+Zn(ci,Gs)+Kl,ci.pos.z+ci.r.z*Gs],Sn=[An(un,C,V),An(un,B,z),An(cn,B,z),An(un,C,V),An(cn,B,z),An(cn,C,V)];Xn.set(ht(me));for(let ci of Sn)Ye.push(...ci),ln.push(Xn.r,Xn.g,Xn.b);let wn=me*Ue/(ne*2),Hs=(me+1)*Ue/(ne*2);gi.push(0,wn,1,wn,1,Hs,0,wn,1,Hs,0,Hs)}let Tn=new we;Tn.setAttribute("position",new $t(Ye,3)),Tn.setAttribute("color",new $t(ln,3)),Tn.setAttribute("uv",new $t(gi,2)),Tn.computeVertexNormals();let fe=new Yt(Tn,ut?.isMaterial?ut:Object.assign(new yi({vertexColors:!0,side:ze,map:Fn?Rr:null}),{userData:{own:!Fn}}));Fn&&(fe.material.userData.own=!0),fe.receiveShadow=Ft,fe.frustumCulled=!1,i.add(fe)},H=f.storm==="rain"?Object.assign(new Yi({vertexColors:!0,side:ze,map:Rr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,rt=C=>H?new bt(C).multiplyScalar(.62):C;tt(ne,-ne,0,0,C=>rt(m[C].lift?4033535:m[C].patch?f.patch:f.road),!0,H||Rr),tt(.16,-.16,.03,.03,C=>C%6<3&&!m[C].patch&&!m[C].lift?16774872:m[C].patch?f.patch:f.road,!0);for(let C of[-1,1]){let B=(ut,Ft,kt,re,Ye,ln=!0)=>C>0?tt(Ft,ut,re,kt,Ye,ln):tt(-ut,-Ft,kt,re,Ye,ln);B(ne-.5,ne-.2,.035,.035,ut=>m[ut].patch?f.patch:15922423);let V=ut=>ut%2?16250094:14689836;B(ne-.05,ne+.2,.02,.18,V),B(ne+.2,ne+.62,.18,.18,V),B(ne+.62,ne+.82,.18,0,V),B(ne+.82,ne+1.3,-.02,-.02,()=>3948359);let z=new bt(f.ground),ht=new bt,ct=(ut,Ft)=>kt=>ht.copy(z).multiplyScalar(1+.07*Math.sin(kt*ut+Ft+C)+.05*Math.sin(kt*ut*2.7+Ft*3));B(ne+1.3,26,-.05,-3,ct(.05,0),!1),B(26,80,-3,-28,ct(.03,2),!1),B(80,130,-28,-52,()=>f.ground,!1);for(let[ut,Ft]of[[.42,.62],[.74,.94]])tt(C*(ne+.98),C*(ne+.98),ut,Ft,()=>16777215,!0,Jo,!1)}let U=f.sea?f.sea.y??Math.min(...m.map(C=>C.pos.y))-f.sea.near:-58,Y=f.sea&&Rd(f,{...f.sea,clouds:f.clouds&&hh(f.clouds),sun:qo(f)}),yt=new Yt(new ii(6e3,6e3),Y||Td(f.ground));yt.rotation.x=-Math.PI/2,yt.position.set(0,U,1200),yt.userData.keep=!0,i.add(yt);let lt=C=>Object.assign(new xe({color:new bt(f.river.color).multiplyScalar(f.river.glow*C),side:ze}),{userData:{own:!0}});for(let{from:C,to:B,side:V}of K){let z=ht=>-.05-(ht-ne-1.3)/16.7*2.95;tt(V*14.5,V*21.5,z(14.5)+.06,z(21.5)+.06,()=>16777215,!1,lt(.55),!1,C,B),tt(V*16,V*20,z(16)+.1,z(20)+.1,()=>16777215,!1,lt(1),!1,C,B)}for(let{a:C,b:B}of D){for(let fe of[-1,1])tt(fe*(ne+.8),fe*10.6,.01,.01,()=>4870504,!1,null,!0,C,B);let V=12,z=[],ht=[],ct=new bt,ut=(fe,me,un,cn,An,Sn=0)=>{let wn=m[fe],Hs=me/V*Math.PI,ci=Math.cos(Hs)*(un+Sn),Gs=wn.pos.y+An+Math.sin(Hs)*(cn+Sn);return[wn.pos.x+wn.r.x*ci,Gs,wn.pos.z+wn.r.z*ci]},Ft=(fe,me,un,cn,An)=>{z.push(...fe,...me,...un,...fe,...un,...cn),ct.set(An);for(let Sn=0;Sn<6;Sn++)ht.push(ct.r,ct.g,ct.b)},kt=Array.from({length:B-C+3},()=>Array.from({length:V+1},()=>v()*2.6)),re=new bt(f.ground).multiplyScalar(f.dim?1.25:.82),Ye=re.clone().multiplyScalar(.86);for(let fe=C;fe<B;fe+=2)for(let me=0;me<V;me++){let un=Math.min(B,fe+2),cn=fe-C,An=un-C;Ft(ut(fe,me,10.4,9.5,-1.2),ut(fe,me+1,10.4,9.5,-1.2),ut(un,me+1,10.4,9.5,-1.2),ut(un,me,10.4,9.5,-1.2),cn/2%6<1?9147832:5857919),Ft(ut(fe,me,16,14.5,-4,kt[cn][me]),ut(fe,me+1,16,14.5,-4,kt[cn][me+1]),ut(un,me+1,16,14.5,-4,kt[An][me+1]),ut(un,me,16,14.5,-4,kt[An][me]),(cn/2+me)%2?re:Ye)}for(let fe of[C,B])for(let me=0;me<V;me++)Ft(ut(fe,me,10.4,9.5,-1.2),ut(fe,me+1,10.4,9.5,-1.2),ut(fe,me+1,16,14.5,-4,kt[fe-C][me+1]),ut(fe,me,16,14.5,-4,kt[fe-C][me]),4870248);let ln=new we;ln.setAttribute("position",new $t(z,3)),ln.setAttribute("color",new $t(ht,3)),ln.computeVertexNormals();let gi=new Yt(ln,Object.assign(new yi({vertexColors:!0,side:ze}),{userData:{own:!0}}));gi.castShadow=!0,i.add(gi);let Xn=[],Fn=(fe,me,un,cn,An)=>{let Sn=(Kl,rm)=>ut(Kl,rm,An,An-.9,-1.2),wn=Sn(fe,me),Hs=Sn(fe,cn),ci=Sn(un,cn),Gs=Sn(un,me);Xn.push(...wn,...Hs,...ci,...wn,...ci,...Gs)};for(let fe=C;fe<B;fe+=2)for(let[me,un]of[[2.6,2.7],[V-2.7,V-2.6]])Fn(fe,me,Math.min(B,fe+2),un,10.25);for(let fe of[C,B]){let me=m[fe],un=fe===C?-.08:.08;for(let cn=0;cn<V;cn++){let An=wn=>(wn[0]+=me.t.x*un,wn[2]+=me.t.z*un,wn),Sn=[ut(fe,cn,10.4,9.5,-1.2),ut(fe,cn+1,10.4,9.5,-1.2),ut(fe,cn+1,10.8,9.9,-1.2),ut(fe,cn,10.8,9.9,-1.2)].map(An);Xn.push(...Sn[0],...Sn[1],...Sn[2],...Sn[0],...Sn[2],...Sn[3])}}let Tn=new we;Tn.setAttribute("position",new $t(Xn,3)),i.add(new Yt(Tn,Object.assign(new xe({color:new bt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:ze}),{userData:{own:!0}})))}let vt=new on,Et=(C,B,V,{parent:z=i,shadow:ht=!1,vary:ct=0}={})=>{let ut=new Map;for(let Ft of V){let kt=o(Ft.v.z,z);ut.has(kt)||ut.set(kt,[]),ut.get(kt).push(Ft)}for(let[Ft,kt]of ut){let re=new Ri(C,B,kt.length);kt.forEach((Ye,ln)=>{vt.position.copy(Ye.v),vt.rotation.set(0,Ye.rot||0,0),vt.scale.setScalar(Ye.sc||1),vt.updateMatrix(),re.setMatrixAt(ln,vt.matrix),ct&&re.setColorAt(ln,X0(Ye.v.x,Ye.v.z,ct))}),re.castShadow=ht,re.computeBoundingSphere(),Ft.add(re)}},Rt=(C,B,V)=>C.pos.y+Zn(C,V*Math.min(B,ne+1))-(B<26?.05+(B-ne-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),Tt=(C,B=ne+5)=>m.every((V,z)=>z%4||(V.pos.x-C.x)**2+(V.pos.z-C.z)**2>(V.tunnel?Math.max(B,21):B)**2),Gt=C=>!f.sea||C.y>U+(f.reeds?.6:1.5),Qt=[];for(let C=0;C<M;C+=3)for(let B of[-1,1]){if(g()<.25)continue;let V=13+g()*40,z=m[C],ht=z.pos.clone().addScaledVector(z.r,B*V);if(!Tt(ht))continue;ht.y=Rt(z,V,B);let ct={v:ht,sc:.7+g()*.8,rot:g()*7};Gt(ht)&&!ft(C,B,V)&&Qt.push(ct)}let[_t,Pt,Lt,Vt,Dt]=fh[l]();Ar(_t),Ar(Pt),Ar(Lt,.6);let pe=Qt.filter((C,B)=>B%5);Et(_t,Gn,pe.filter((C,B)=>B%3),{shadow:!0,vary:.22}),Et(Pt,Gn,pe.filter((C,B)=>!(B%3)),{shadow:!0,vary:.22}),Et(Lt,Gn,Qt.filter((C,B)=>!(B%5))),Vt&&Et(Vt,Ds,pe.filter((C,B)=>!(B%3))),Dt&&Et(Dt,Ds,Qt.filter((C,B)=>!(B%5)));let Zt=[];for(let C=0;C<M;C+=2)for(let B of[-1,1]){let V=34+x()*60,z=m[C],ht=z.pos.clone().addScaledVector(z.r,B*V).addScaledVector(z.t,x()*4);if(!Tt(ht))continue;ht.y=Rt(z,V,B);let ct={v:ht,sc:.9+x()*1.1,rot:x()*7};Gt(ht)&&!f.towers&&Zt.push(ct)}if(Et(_t,Gn,Zt.filter((C,B)=>B%3),{parent:s,vary:.22}),Et(Pt,Gn,Zt.filter((C,B)=>!(B%3)),{parent:s,vary:.22}),Vt&&Et(Vt,Ds,Zt.filter((C,B)=>!(B%3)),{parent:s}),f.towers){let C=[[],[],[]],B=z=>Math.min(...m.map((ht,ct)=>ct%3?1/0:Math.hypot(ht.pos.x-z.x,ht.pos.z-z.z))),V=[];for(let z=4;z<M;z+=9)for(let ht of[-1,1])for(let ct of[25,48,72]){let ut=m[z],Ft=ct+v()*9,kt=ut.pos.clone().addScaledVector(ut.r,ht*Ft);if(v()<.12||B(kt)<21||V.some(Ye=>(Ye.x-kt.x)**2+(Ye.z-kt.z)**2<400))continue;kt.y=Rt(ut,Ft,ht),V.push(kt);let re=ct===25?v()<.75?0:1:Math.floor(v()*3);C[re].push({v:kt,rot:Math.atan2(ut.t.x,ut.t.z),tone:Math.floor(v()*3),far:ct>60})}Nd().forEach(({geo:z,material:ht,frames:ct},ut)=>{Et(z,ht,C[ut].filter(Ft=>!Ft.far)),Et(z,ht,C[ut].filter(Ft=>Ft.far),{parent:s}),ct.forEach((Ft,kt)=>Et(Ft,Ds,C[ut].filter(re=>re.tone===kt)))})}let Me=Dd[l](),Re=[];for(let C=0;C<24&&Re.length<3;C++){let B=R(.06+C%3*.3+v()*.24),V=v()<.5?1:-1,z=m[B],ht=Me.off+v()*6,ct=z.pos.clone().addScaledVector(z.r,V*ht);ct.y=Rt(z,ht,V)-.6,!(!Tt(ct,Me.off-12)||!Gt(ct)||Re.some(ut=>ut.v.distanceTo(ct)<250))&&Re.push({v:ct,rot:Math.atan2(-z.r.x*V,-z.r.z*V),sc:Me.grow||1})}if(Et(Me.solid,Gn,Re,{shadow:!0}),Me.glow&&Et(Me.glow,Ds,Re),f.sea){let C=[];for(let B=10;B<M;B+=26)for(let V of[-1,1]){let z=m[B],ht=z.pos.clone().addScaledVector(z.r,V*(105+v()*90));ht.y=U;let ct={v:ht,rot:v()*7,sc:1.2+v()*1.4};Tt(ht,95)&&C.push(ct)}Et(Fy(),Gn,C)}let Ce=[];for(let C=0;C<M;C+=2)for(let B of[-1,1]){let V=ne+2.4+x()*5,z=m[C],ht=z.pos.clone().addScaledVector(z.r,B*V).addScaledVector(z.t,x()*4);ht.y=Rt(z,V,B);let ct={v:ht,sc:.22+x()*.3,rot:x()*7};!j(C,3)&&!ft(C,B,V)&&Ce.push(ct)}if(Et(Jt([[tn(.9,1.6,5),f.tuft[0],0,.7],[tn(.7,1.1,5),f.tuft[1],.7,.5]]),Gn,Ce,{parent:s}),f.lawn){let[C,B]=f.lawn,V=He(nn(d+"grass")),z=[];for(let ht=0;ht<M;ht+=2)for(let ct of[-1,1])for(let ut=C*(.4+V()*.9);ut>V();ut--){let Ft=ne+1.7+V()**1.8*13,kt=m[ht],re=kt.pos.clone().addScaledVector(kt.r,ct*Ft).addScaledVector(kt.t,V()*4);re.y=Rt(kt,Ft,ct)-.05,!j(ht,4)&&!ft(ht,ct,Ft)&&Gt(re)&&z.push({v:re,sc:.7+V()*.7,rot:V()*7})}z.sort((ht,ct)=>ht.rot-ct.rot),Et(ml(f.ground,f.tuft[1],9,B),Zo,z,{parent:s,vary:.2})}if(f.reeds){let C=He(nn(d+"reeds")),B=[];for(let V=0;V<M;V++)for(let z of[-1,1])if(Math.sin(V*.021+z)+C()*1.4>.5)for(let ht=0;ht<2;ht++){let ct=m[V],ut=ct.pos.y+Zn(ct,z*(ne+1))-U,Ft=ut<3?ne+1.3+(ut-.05)/2.95*16.7:26+(ut-3)/25*54,kt=Ft+C()*7-4,re=ct.pos.clone().addScaledVector(ct.r,z*kt).addScaledVector(ct.t,C()*3);Tt(re,ne+3)&&(re.y=Math.max(U-.3,Rt(ct,kt,z)-.1),B.push({v:re,sc:.7+C()*.7,rot:C()*7}))}B.sort((V,z)=>V.rot-z.rot),Et(ml(2106906,f.tuft[1],11,2.5),Zo,B,{parent:s,vary:.25})}let et=[],qe=[],be=[],Be=[];for(let C=8;C<M-4;C+=15){if(j(C,2))continue;let B=m[C],V=C/15%2<1?1:-1,z=Math.atan2(B.t.x,B.t.z)+(V>0?0:Math.PI),ht=B.pos.clone().addScaledVector(B.r,V*(ne+2.1));ht.y=B.y-B.lift+Zn(B,V*(ne+1))-.1,et.push([C,V,3]),Be.push([C,V]),qe.push({v:ht,rot:z}),be.push({v:ht.clone().addScaledVector(B.r,-V*1.7).add(new xl(0,6.35,0)),rot:z})}if(Et(Jt([[Bt(.1,.16,6.5,6),4870236,0,3.25],[Ct(1.9,.1,.1),4870236,-.9,6.5],[Ct(.66,.12,.36),2895928,-1.7,6.46]]),Gn,qe),Et(Ct(.5,.07,.26),$0,be),f.night){let C=[],B=[],V=ne-.6,z=6;for(let[ut,Ft]of Be)for(let kt=-z;kt<z;kt++){let re=m[ut+kt],Ye=m[ut+kt+1];if(!re||!Ye||re.tunnel||Ye.tunnel)continue;let ln=(Fn,Tn,fe)=>{C.push(Fn.pos.x+Fn.r.x*Tn,(Ye.lift<re.lift?Fn.pos.y:Fn.y)+Zn(Fn,Tn)+.05,Fn.pos.z+Fn.r.z*Tn),B.push(.5+(Tn-Ft*4)/22,fe)},gi=.5+kt/(z*2),Xn=.5+(kt+1)/(z*2);ln(re,V,gi),ln(re,-V,gi),ln(Ye,-V,Xn),ln(re,V,gi),ln(Ye,-V,Xn),ln(Ye,V,Xn)}let ht=new we;ht.setAttribute("position",new $t(C,3)),ht.setAttribute("uv",new $t(B,2));let ct=new Yt(ht,gl(16762490,.4));ct.material.side=ze,ct.frustumCulled=!1,ct.userData.moving=!0,i.add(ct)}let Ot=[];for(let C=0;C<=M;C+=2)for(let B of[-1,1]){let V=m[C],z=V.pos.clone().addScaledVector(V.r,B*(ne+1.04));z.y=(C&&m[C-1].lift>V.lift?V.pos.y:V.y)+Zn(V,B*(ne+1))+.42,Ot.push({v:z,rot:Math.atan2(V.t.x,V.t.z)})}Et(Ct(.12,1.06,.16),Td(5660009),Ot);let an=My(),te=(C,B,V,z=7.6)=>{let ht=m[C],ct=new We,ut=ne+1.7;et.push([C,1,3],[C,-1,3]);for(let kt of[-ut,ut])Ii(.55,z+3,.55,5857648,kt,(z-3)/2,0,ct),Ii(1.2,.5,1.2,2764600,kt,.1,0,ct);for(let kt of[z-.2,z+2.1])Ii(ut*2+.55,.22,.3,5857648,0,kt,.12,ct);for(let kt=-ut+1.2;kt<ut-1;kt+=2.4){let re=Ii(.12,2.6,.12,7634317,kt,z+.95,.2,ct);re.rotation.z=Math.round(kt/2.4)%2?.75:-.75}let Ft=an.sign(B,ne*2-1,2.1,"#11141d","#ffffff");Ft.position.set(0,z+.95,-.14),Ft.rotation.y=Math.PI,ct.add(Ft),Ii(ne*2-.7,.22,.12,V,0,z+2,-.14,ct),Ii(ne*2-.7,.22,.12,V,0,z-.1,-.14,ct);for(let kt of[-6,-2,2,6]){let re=new Yt(new On(.5,.14,.2),$0);re.position.set(kt,z-.38,-.1),ct.add(re)}ct.position.set(ht.pos.x,ht.y,ht.pos.z),ct.lookAt(ct.position.clone().add(ht.t)),i.add(ct)};for(let C=150,B=0;C<M-60;C+=190,B++){if(m[C].lift||j(C,8)||Z.some(ht=>Math.abs(ht-C)<30))continue;let[V,z]=By[B%By.length];te(C,V,z)}let le=[],G=[S+6,S+20,A-20,A-6];for(let C of G)for(let B of[-1,1]){let V=m[C],z=new We;et.push([C,B,8]);for(let ct=0;ct<5;ct++)Ii(1.7,1+ct*.8,14,ct%2?10134453:8555680,B*ct*1.7,(1+ct*.8)/2,0,z);for(let ct of[-7,0,7])Ii(.22,9,.22,5857648,B*8.2,4.5,ct,z);let ht=Ii(7.6,.24,15,C<S+14?4033535:15025467,B*5,9,0,z);ht.rotation.z=B*.12,z.position.copy(V.pos).addScaledVector(V.r,B*(ne+3.6)),z.position.y-=1,z.rotation.y=Math.atan2(V.t.x,V.t.z),i.add(z);for(let ct=0;ct<3;ct++)for(let ut=-6;ut<=6;ut+=1.5){let Ft=V.pos.clone().addScaledVector(V.r,B*(ne+3.6+ct*2)).addScaledVector(V.t,ut+g()*.5);Ft.y=V.pos.y+1+ct,le.push({v:Ft,sc:1,rot:g()*7,row:ct})}}let P=[15025467,4033535,15906852,15922423].map(C=>Jt([[Ct(.36,.48,.24),C,0,.24],[new vs(.15,0),13209446,0,.64]])),pt=[];for(let C of G)for(let B of[-1,1])for(let V=0;V<5;V++)for(let z=-6.6;z<=6.6;z+=.8){if(x()<.25)continue;let ht=m[C],ct=ht.pos.clone().addScaledVector(ht.r,B*(ne+3.6+V*1.7)).addScaledVector(ht.t,z);ct.y=ht.pos.y+V*.8,pt.push({v:ct,rot:Math.atan2(ht.t.x,ht.t.z),shirt:Math.floor(x()*4)})}P.forEach((C,B)=>Et(C,Gn,pt.filter(V=>V.shirt===B),{parent:B<2?i:s}));let At=[],St=[];for(let C=30;C<M-30;C+=4){let B=m[C];if(Math.abs(B.curve)<.014||j(C,4))continue;let V=B.curve>0?-1:1,z=B.pos.clone().addScaledVector(B.r,V*(ne+2.4));z.y=B.y+Zn(B,V*(ne+1))-.2,At.push({v:z}),et.push([C,V,3]),C%12<4&&St.push({i:C,outside:V})}let Nt=()=>{let C=new si(.55,.24,5,9);return C.rotateX(Math.PI/2),C};Et(Jt([[Nt(),1513759,0,.25],[Nt(),15264752,0,.72],[Nt(),1513759,0,1.19]]),Gn,At,{shadow:!0});for(let{i:C,outside:B}of St){let V=m[C],z=an.sign(V.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");z.position.copy(V.pos).addScaledVector(V.r,B*(ne+3.3)),z.position.y+=2.2+Zn(V,B*(ne+1)),z.rotation.y=Math.atan2(V.t.x,V.t.z)+Math.PI,i.add(z)}let Ut=[ki.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let C=55,B=0;C<A-10;C+=85,B++){if(j(C,6))continue;let V=m[C],z=B%2?1:-1,ht=new We;Ii(.3,4,.3,2764600,-4,2,0,ht),Ii(.3,4,.3,2764600,4,2,0,ht);let ct=an.sign(Ut[B%Ut.length],10,2.8);ct.position.set(0,5.2,-.02),ct.rotation.y=Math.PI,ht.add(ct),Ii(10.2,3,.1,2764600,0,5.2,.07,ht),ht.position.copy(V.pos).addScaledVector(V.r,z*(ne+7)),ht.position.y-=1.2,ht.lookAt(ht.position.clone().add(V.t)),i.add(ht),et.push([C,z,5])}te(S,ki.gameName.toUpperCase(),"#3d8bff"),Z.forEach((C,B)=>te(C,"CHECKPOINT "+(B+1),"#ff7a1a")),te(A,"FINISH","#3d8bff");let k=(C,B,V,z)=>{let ht=m[B];C.position.copy(ht.pos).addScaledVector(ht.r,V),C.position.y=Math.max(ht.y,m[B+2].y)+Zn(ht,V)+z,C.rotation.order="YXZ",C.rotation.set(0,Math.atan2(ht.t.x,ht.t.z),Math.atan(ht.bank)),i.add(C)},$=new qi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(C=>new wt(...C))),Q=[],ot=Object.assign(new xe({color:new bt(3528447).multiplyScalar(2.4),side:ze}),{userData:{own:!0}});for(let C=0;C<9;C++){let B=R(.05+C*.105+g()*.03),V=m[B];if(V.lift||m[B+6].lift)continue;let z=dt(V.curve*260,-4,4),ht=new We;for(let ct=0;ct<3;ct++){let ut=new Yt(new ko($),ot);ut.rotation.x=Math.PI/2,ut.position.z=ct*2-2,ht.add(ut)}k(ht,B,z,.12),Q.push({i:B,x:ht.position.x,z:ht.position.z})}let O=[.65,1.3].flatMap(C=>[0,1,2,3,4,5].map(B=>[Ct(.4,.42,.2),B%2?16250094:14689836,-1+B*.4,C,0])),nt=[-1,1].flatMap(C=>[[Ct(.14,1.55,.14),2764600,C,.78,.14],[Ct(.3,.1,.8),2764600,C,.05,.14],[Ct(.22,.22,.22),16757279,C,1.66,.14]]),st=[],at=Jt([...O,...nt]);for(let C=0;C<10&&!y.plain;C++){let B=R(.1+C*.088+g()*.02),V=m[B];if(m.slice(B-25,B+8).some(ct=>ct.lift||ct.tunnel)||Z.some(ct=>Math.abs(ct-B)<8))continue;let z=(V.curve>0?-1:V.curve<0||g()<.5?1:-1)*(2.5+g()*3),ht=new Yt(at,Gn);ht.castShadow=!0,ht.position.copy(V.pos).addScaledVector(V.r,z),ht.position.y=V.y+Zn(V,z),ht.rotation.y=Math.atan2(V.t.x,V.t.z),ht.userData.moving=!0,i.add(ht),st.push({i:B,x:ht.position.x,z:ht.position.z,y:ht.position.y,off:z,mesh:ht})}return an.paint(),rR(i,o,[ot,an.surface]),{id:t,name:a,layout:c,S:m,n:M,start:S,finish:A,cps:Z,pads:Q,hazards:st,tunnels:D,biome:f,biomeName:l,mirror:u,wet:H,night:!!f.night,lights:f.night?V0(i):null,beside:et,world:i,sky:w,extra:s,slices:[...r.values()]}}var oR=[15,25,36,47,60,80],Xy=Math.PI*.75,aR=Math.PI*2.25;function dh(n,t=oR){let e=n/3.6,i=1;for(;i<t.length&&e>=t[i-1]*.97;)i++;return{gear:i,rpm:Math.min(1,Math.max(.1,e/t[i-1]))}}function qy(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,{gear:a,rpm:l},c,h){r+=(Math.min(1,l)-r)*Math.min(1,h*22);let u=i/2,d=s/2,p=Math.min(i,s)/2-9,f=g=>Xy+(aR-Xy)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,d,p+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=c?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,v=x<r;t.beginPath(),t.arc(u,d,p,f(x),f(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?c?14:6:0,t.stroke()}t.shadowBlur=0;let y=f(r);return t.beginPath(),t.moveTo(u+Math.cos(y)*p*.68,d+Math.sin(y)*p*.68),t.lineTo(u+Math.cos(y)*(p+5),d+Math.sin(y)*(p+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(a)}}}var Z0=.621371,lR=3.28084,cR=()=>/-(US|GB|LR)$/i.test(navigator.language||""),sr=xt.get("miles")??cR(),Yy=()=>sr;function Zy(n){sr=n,xt.set("miles",n)}var J0=()=>sr?"mph":"km/h",K0=n=>n*(sr?Z0:1),Cr=n=>`${Math.round(K0(n))} ${J0()}`,ss=(n,t=1)=>`${(n*(sr?Z0:1)).toFixed(t)} ${sr?"miles":"km"}`,Ko=n=>sr?`${+(n*Z0).toFixed(n<50?1:0)} miles`:`${n} km`,Ns=(n,t=1)=>`${Math.round(n*(sr?lR:1)/t)*t} ${sr?"ft":"m"}`,Jy=n=>sr?`${(Math.round(n*2.20462/10)*10).toLocaleString("en")} lb`:`${n.toLocaleString("en")} kg`;var Q0=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,ph=["","Bronze","Silver","Gold"],hR=["","\u{1F949}","\u{1F948}","\u{1F947}"],Od=3528447,uR=11889663,fR=16761375,tg={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Q0},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:Cr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Ns(n)}},j0=(n,t)=>t==null||!t?0:n.medals.filter(e=>tg[n.kind].low?t<=e:t>=e).length;function Ky(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(H,rt)=>[Math.sin(H)*rt,Math.cos(H)*rt],h=(H,rt,U,Y)=>Array.from({length:Y},(yt,lt)=>c(rt+(U-rt)*(lt+1)/Y,H)),u=(H,rt,U,Y)=>Array.from({length:Y},(yt,lt)=>c(s[H],rt+(U-rt)*(lt+1)/Y));function d(H,rt,U){let Y=[],yt=H;for(let lt=0;lt<U;lt++){yt+=.2;let vt=c(yt,rt);for(let Et=0;Et<40;Et++){let[Rt,Tt]=c(yt+t.random()*.06,rt+(lt%2?1:-1)*(12+t.random()*34));if(r(Rt,Tt,9)){vt=[Rt,Tt];break}}Y.push(vt)}return Y}let p=t.trials({arc:h,spoke:u,wild:d,ring:e,S:s,TURN:l}).map((H,rt)=>({id:`trial${rt}`,kind:"trial",...H}));for(let H of p){let[rt,U]=H.route[0],[Y,yt]=H.from,lt=Math.atan2(rt-Y,U-yt),vt=[Y,yt];t:for(let Et=0;Et<60;Et+=4)for(let Rt of H.open?[0,6,-6]:[i+4.5,-i-4.5]){let Tt=Y-Math.sin(lt)*Et+Math.cos(lt)*Rt,Gt=yt-Math.cos(lt)*Et-Math.sin(lt)*Rt;if(r(Tt,Gt,5)){vt=[Tt,Gt];break t}}[H.px,H.pz]=vt,H.h=Math.atan2(rt-H.px,U-H.pz),H.x=H.px-Math.sin(H.h)*14,H.z=H.pz-Math.cos(H.h)*14}t.zones.forEach(([H,rt,U=e],Y)=>{let[yt,lt]=c(H-34/U,U);p.push({id:`drift${Y}`,kind:"drift",name:t.zoneNames[Y],medals:t.driftMedals,from:H,to:rt,r:U,x:yt,z:lt,h:H-34/U+Math.PI/2});for(let vt of[-i+.5,i-.5])o(Array.from({length:21},(Et,Rt)=>c(H+(rt-H)*Rt/20,U+vt)),.4,.07,uR);for(let vt of[H,rt])g("DRIFT ZONE",...c(vt,U),vt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((H,rt)=>{let[U,Y]=c(H.a,40);p.push({id:`trap${rt}`,kind:"trap",name:t.trapNames[rt],medals:[180,210,235],x:U,z:Y,h:H.a})});{let H=t.ramp;p.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:H.x-Math.sin(H.dir)*70,z:H.z-Math.cos(H.dir)*70,h:H.dir})}let f=H=>Object.assign(H,{userData:{own:!0}}),y=(H,rt=1)=>f(new xe({color:new bt(H).multiplyScalar(1.6),transparent:rt<1,opacity:rt,depthWrite:rt>=1,side:ze}));function g(H,rt,U,Y,yt,lt,vt,Et){let Rt=new We,Tt=t.steel,Gt=yt/2-.3;for(let _t of[-Gt,Gt]){let Pt=new Yt(new On(Et?.5:.16,lt,Et?.5:.16),Tt);Pt.position.set(_t,lt/2,0),Rt.add(Pt)}let Qt=fo(H,yt,Et?2:1.1,"#11141d",vt);Qt.position.y=lt,Rt.add(fl(Qt)),Rt.position.set(rt,0,U),Rt.rotation.y=Y+Math.PI,n.add(Rt)}let x=new Dc(3.1,4,36),v=new vi(.5,.5,26,8,1,!0),w=y(Od),b=y(Od,.2);for(let H of p)if(H.kind==="trial"){let rt=new Yt(x,w),U=new Yt(v,b);rt.rotation.x=-Math.PI/2,rt.position.set(H.px,.08,H.pz),U.position.set(H.px,13,H.pz),n.add(rt,U),g("TIME TRIAL",H.px+Math.sin(H.h)*5,H.pz+Math.cos(H.h)*5,H.h,4.4,3.4,"#35d6ff")}let E=new si(i-.6,.26,8,40),M=new vi(.6,.6,60,8,1,!0),m=[1,.3].map((H,rt)=>{let U=new We,Y=y(Od,H);return U.add(new Yt(E,Y)),rt||U.add(new Yt(M,b)),U.children[0].position.y=1.6,U.visible=!1,U.userData.skin=Y,n.add(U),U});function S(){m.forEach((H,rt)=>{let U=R&&R.route[D+rt];if(H.visible=!!U,!U)return;let Y=R.route[D+rt-1]||[R.px,R.pz];H.position.set(U[0],0,U[1]),H.rotation.y=Math.atan2(U[0]-Y[0],U[1]-Y[1]),H.userData.skin.color.set(D+rt===R.route.length-1?fR:Od).multiplyScalar(1.6)})}let A=()=>{let H=xt.get("events"+a);return H&&typeof H=="object"?H:{}},T=H=>H.kind==="trap"?xt.get(`trap${a}${H.id.slice(4)}`):H.kind==="jump"?xt.get("jump"+a):A()[H.id],R=null,D=0,N=0,X=null,Z=0,j=null,K={};function ft(){let H=xt.get("eventWins")||{},rt=Object.fromEntries(p.map(U=>[t.id+"/"+U.id,j0(U,K[U.id])]).filter(([U,Y])=>Y>(H[U]||0)));Object.keys(rt).length&&xt.set("eventWins",{...H,...rt})}K=Object.fromEntries(p.map(H=>[H.id,T(H)])),ft();let F=H=>Math.max(j0(H,K[H.id]),xt.get("eventWins")?.[t.id+"/"+H.id]||0);function W(H,rt){let U=K[H.id],Y=tg[H.kind],yt=!U||(Y.low?rt<U:rt>U),lt=j0(H,rt),vt=F(H);yt&&((H.kind==="trial"||H.kind==="drift")&&xt.set("events"+a,{...A(),[H.id]:+rt.toFixed(2)}),K[H.id]=rt,ft());let Et=lt<3?`${ph[lt+1]} is ${Y.show(H.medals[lt])}`:"";return{text:`${hR[lt]} ${Y.show(rt)}${yt&&U?"  NEW BEST":""}`.trim(),more:`${H.name}. ${lt?`${ph[lt]} medal. `:""}${Et}`,secs:2.4,tone:lt?1040:520,medal:lt,fresh:lt>vt}}let tt=()=>{R=null,X=null,S()};return{events:p,stop:tt,get target(){return R?{x:R.route[D][0],z:R.route[D][1],name:D===R.route.length-1?"Finish":`Gate ${D+1}`}:null},get line(){if(R){let H=[...R.medals].reverse().find(rt=>N<=rt);return`\u23F1\uFE0F ${Q0(N)}   Gate ${D+1} of ${R.route.length}${H?`   ${ph[R.medals.indexOf(H)+1]} ${Q0(H)}`:""}`}if(X){let H=X.medals.find(rt=>Z<rt);return`\u{1F300} ${Math.round(Z)} points${H?`   ${ph[X.medals.indexOf(H)+1]} ${H}`:"   Gold!"}`}return""},table:()=>p.map(H=>{let rt=K[H.id],U=F(H),Y=tg[H.kind];return{...H,icon:Y.icon,word:Y.word,medal:U,best:rt?Y.show(rt):"",want:U<3?`${ph[U+1]}: ${Y.show(H.medals[U])}`:"Gold won"}}),won:()=>p.filter(F).length,record(H,rt){let U=p.find(yt=>yt.id===H);return W(U,rt)},update(H,rt,U){if(U)return null;let Y=p.find(Rt=>Rt.kind==="trial"&&Math.hypot(H.x-Rt.px,H.z-Rt.pz)<4.2)||null,yt=Y&&Y!==j;if(j=Y,yt)return R=Y,D=0,N=0,X=null,S(),{text:Y.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(R){N+=rt;let[Rt,Tt]=R.route[D];if(Math.hypot(H.x-Rt,H.z-Tt)<i+1){if(D++,D<R.route.length)return S(),{tone:700+D*20};let Gt=R,Qt=N;return tt(),W(Gt,Qt)}return N>R.medals[0]*1.6+8?(tt(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let lt=Math.hypot(H.x,H.z),vt=(Math.atan2(H.x,H.z)+l*2)%l,Et=p.find(Rt=>Rt.kind==="drift"&&Math.abs(lt-Rt.r)<i+6&&((vt-Rt.from)%l+l)%l<Rt.to-Rt.from)||null;if(Et&&!X)return X=Et,Z=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(X&&Et===X)H.drifting&&!H.air&&(Z+=Math.abs(Math.sin(dt(H.lead,-1.2,1.2)))*Math.hypot(H.vx,H.vz)*rt*29);else if(X){let Rt=X,Tt=Z;if(X=null,Tt>20)return W(Rt,Tt)}return null}}}var jy=3.4,dR=26,Qy=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Fs={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},pR={"Apex Annie":56,"Dusty Miles":52,"Backfire Bob":47.5},eg=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Bt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Ud=(n,t,e)=>[[Ct(1.5,.18,.06),16774088,0,e,n],[Ct(1.5,.18,.06),16726576,0,e,-t]],mR=[()=>Jt([[Ct(1.8,.62,4),16777215,0,.72],[Ct(1.6,.58,2.2),1778224,0,1.3,-.35],[Ct(1.5,.12,1.8),16777215,0,1.62,-.4],...Ud(2.02,2.02,.78),...eg(.82,1.25)]),()=>Jt([[Ct(1.95,1.75,4.6),16777215,0,1.4],[Ct(1.75,.62,.1),1778224,0,1.75,2.3],[Ct(1.99,.5,1),1778224,0,1.75,1.35],...Ud(2.33,2.33,.8),...eg(.86,1.5)]),()=>Jt([[Ct(1.9,.6,4.9),16777215,0,.85],[Ct(1.7,.75,1.6),1778224,0,1.45,.45],[Ct(1.6,.12,1.4),16777215,0,1.86,.4],[Ct(1.5,.1,1.9),2764602,0,1.17,-1.4],...Ud(2.47,2.47,.9),...eg(.86,1.55)])];function ng(n,t,e,i){let s=t.v*t.turn/26,r=Math.abs(s)>.55&&t.v>18?Math.sign(s)*n.slide*dt(Math.abs(s),0,1.1):0;for(let c=Math.min(e,.1);c>0;c-=1/60){let h=Math.min(c,.016666666666666666);t.slipV=(t.slipV||0)+((r-(t.slip||0))*24-(t.slipV||0)*6.4)*h,t.slip=(t.slip||0)+t.slipV*h}n.slip=t.slip||0,n.x=t.x,n.z=t.z,n.air=(t.y||0)>(t.ground||0)+.2;let{car:o}=n,a=o.userData;o.visible=t.size>.02,o.position.set(t.x,0,t.z),o.scale.setScalar(Math.max(.02,t.size)),o.rotation.set(0,t.h+n.slip,0),n.v=t.v,a.body.rotation.z=dt(t.v*t.turn/42,-1,1)*.085,a.body.rotation.x=-dt(t.push/36,-1,1)*.065;let l=t.push<-7;a.halo.visible=l,a.brake.emissiveIntensity=l?3.4:2;for(let c of a.wheels)c.spin.rotation.x+=t.v*e/.52,c.front&&(c.hub.rotation.y=dt(t.turn*.5-n.slip*1.1,-.5,.5));for(let c of a.flames)c.visible=i,i&&c.scale.set(1,1,.7+Math.random()*.5)}function tM(n,t,e){let i=Math.PI*2,s=(F,W)=>[Math.sin(F)*W,Math.cos(F)*W],r=(F,W,tt)=>{let H=Math.ceil(Math.abs(tt-W)*F/3);return Array.from({length:H},(rt,U)=>s(W+(tt-W)*U/H,F))},o=(F,W,tt)=>{let H=Math.ceil(Math.abs(tt-W)/3);return Array.from({length:H},(rt,U)=>s(F,W+(tt-W)*U/H))};function a(F){let W=F.length,tt=yt=>F[(yt+W)%W],H=F.map((yt,lt)=>{let[vt,Et]=tt(lt-1),[Rt,Tt]=tt(lt+1),Gt=Math.hypot(Rt-vt,Tt-Et)||1;return[yt[0]-(Tt-Et)/Gt*jy,yt[1]+(Rt-vt)/Gt*jy]});for(let yt=0;yt<3;yt++)H=H.map((lt,vt)=>{let Et=[0,0];for(let Rt=-3;Rt<=3;Rt++){let Tt=H[(vt+Rt+W)%W];Et[0]+=Tt[0]/7,Et[1]+=Tt[1]/7}return Et});let rt=H.map((yt,lt)=>Math.hypot(H[(lt+1)%W][0]-yt[0],H[(lt+1)%W][1]-yt[1])||.01),U=H.map((yt,lt)=>Math.atan2(H[(lt+1)%W][0]-yt[0],H[(lt+1)%W][1]-yt[1])),Y=U.map((yt,lt)=>Math.abs(Pe(U[(lt+W-2)%W],U[(lt+2)%W]))/(rt[lt]*4));return{pts:H,len:rt,h:U,bend:Y,N:W}}let l=t.spokes,c=[];for(let F of t.rings)c.push(a(r(F,0,i)),a(r(F,i,0)));l.forEach((F,W)=>{let tt=l[W+1]??l[0]+i,H=[...o(F,0,t.ring),...r(t.ring,F,tt),...o(tt,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,u=new on,d=21,p=mR.map(F=>{let W=new Ri(F(),Gn,d/3);return W.castShadow=!0,W.frustumCulled=!1,n.add(W),W}),f=F=>new ii(6,17).rotateX(-Math.PI/2).translate(0,.085,F+8),y=t.night&&gl(16773324,.3),g=(F,W,tt,H)=>{let rt=new Ri(F,W,H);return rt.instanceMatrix=tt,rt.frustumCulled=!1,n.add(rt),rt},x=new Qr(new Float32Array(48),16);if(t.night){let F=Object.assign(new xe({vertexColors:!0,color:new bt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([W,tt],H)=>{g(Jt(Ud(W,W,tt)),F,p[H].instanceMatrix,d/3),g(f(W),y,p[H].instanceMatrix,d/3)}),g(f(2),y,x,3)}let v=Array.from({length:d},(F,W)=>{let tt=W%3,H=Math.floor(W/3),rt=c[W%c.length];return p[tt].setColorAt(H,new bt(Qy[Math.floor(h()*Qy.length)])),{kind:tt,slot:H,road:rt,at:h()*rt.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),w=e.map((F,W)=>({rival:F,road:c[W*2%c.length],at:(W+.5)/3*c[W*2%c.length].N,v:0,top:24+W*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),b=[...v,...w],E=(F,W)=>{for(;W>0;){let tt=Math.floor(F.at)%F.road.N,H=(1-F.at%1)*F.road.len[tt];if(W<H){F.at+=W/F.road.len[tt];break}W-=H,F.at=Math.floor(F.at)+1,F.at>=F.road.N&&(F.at-=F.road.N)}};function M(F){let{pts:W,h:tt,N:H}=F.road,rt=Math.floor(F.at)%H,U=F.at%1,Y=W[rt],yt=W[(rt+1)%H];F.x=se(Y[0],yt[0],U)+F.knock[0],F.z=se(Y[1],yt[1],U)+F.knock[1],F.h=tt[rt]+Pe(tt[rt],tt[(rt+1)%H])*U}for(let F of b)M(F);let m=(F,W)=>{let tt=Math.floor(F.at),H=99;for(let rt=0;rt<14;rt++)H=Math.min(H,Math.sqrt(W/Math.max(1e-4,F.road.bend[(tt+rt)%F.road.N])+rt*3*14));return H},S=null,A=null,T=4,R=!1,D=new We;{let F=(H,rt)=>Object.assign(new xe({color:new bt(16761375).multiplyScalar(rt),transparent:H<1,opacity:H,depthWrite:H>=1,side:ze}),{userData:{own:!0}}),W=new Yt(new si(6.4,.26,8,40),F(1,1.6)),tt=new Yt(new vi(.7,.7,70,8,1,!0),F(.22,1.4));W.position.y=1.6,tt.position.y=35,D.add(W,tt),D.visible=!1,n.add(D)}function N(F){let{road:W}=F,tt=[],H=Math.floor(F.at),rt=0;for(;tt.length<Fs.rings;)rt+=W.len[H%W.N],H++,rt>=Fs.length*(tt.length+1)/Fs.rings&&tt.push({x:W.pts[H%W.N][0],z:W.pts[H%W.N][1],h:W.h[H%W.N],after:rt});for(let U of tt)U.after=rt-U.after;S={c:F,count:3,clock:0,route:tt,next:0,left:rt,mine:rt},X(),A={text:`DUEL: ${F.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let X=()=>{let F=S.route[S.next];D.position.set(F.x,0,F.z),D.rotation.y=F.h,D.visible=!0};function Z(F){S=null,D.visible=!1,T=Fs.rest,A=F||A}function j(F,W,tt){let H=S?.c===F&&S.count<=0,rt=Math.sin(F.h),U=Math.cos(F.h);if(H)return Math.min(m(F,24),pR[F.rival.name]*(1-dt((S.mine-S.left)/1400,-.05,.07)));let Y=Math.min(F.top,m(F,9));if(S?.c===F)return Math.min(m(F,18),Math.max(Y,Math.min(38,tt)));let yt=!1;for(let lt of[...b,{x:W.x,z:W.z,v:tt,h:W.h,me:!0}]){if(lt===F||lt.size<.5)continue;let vt=lt.x-F.x,Et=lt.z-F.z,Rt=vt*rt+Et*U;if(Rt<0||Rt>dR||Math.abs(vt*U-Et*rt)>2.3)continue;let Tt=Math.cos(Pe(F.h,lt.h));!lt.me&&Tt<.4||(Y=Math.min(Y,Math.max(0,lt.v*Tt)+Math.max(0,Rt-8)*.9),lt.me&&Rt<12&&tt<3&&(yt=!0))}return F.blocked=yt,K(F,W,tt)?0:Y}function K(F,W,tt){if(tt<8||F.v<.1&&F.calm||Math.abs(F.x-W.x)>160||Math.abs(F.z-W.z)>160||Math.abs(Math.cos(Pe(F.h,Math.atan2(W.vx,W.vz))))>.75)return!1;let H=F.x-W.x,rt=F.z-W.z;if(Math.abs(H*W.vz-rt*W.vx)/tt<4.2)return!1;let Y=Math.max(F.v,7),yt=Math.sin(F.h)*Y,lt=Math.cos(F.h)*Y;for(let vt=.1;vt<2.1;vt+=.1)if(Math.hypot(H+(yt-W.vx)*vt,rt+(lt-W.vz)*vt)<6.5)return!0;return!1}function ft(F,W){t.night&&(u.position.set(W.x,0,W.z),u.rotation.set(0,W.h,0),u.scale.setScalar(Math.max(.001,W.size)),u.updateMatrix(),u.matrix.toArray(x.array,F*16),x.needsUpdate=!0)}return{beam:ft,solids:(F,W)=>b.filter(tt=>tt.size>.9&&Math.abs(tt.x-F)<14&&Math.abs(tt.z-W)<14).map(tt=>({x:tt.x,z:tt.z,r:1.15,car:tt})),bump(F,W,tt){F.shove[0]=dt(F.shove[0]-W*.9,-2,2),F.shove[1]=dt(F.shove[1]-tt*.9,-2,2),F.calm||(F.v*=.7),F.calm=2},get target(){if(!S)return null;let{x:F,z:W}=S.route[S.next];return{x:F,z:W,name:S.next===Fs.rings-1?"Finish":`Ring ${S.next+1}`}},get line(){if(!S)return"";if(S.count>0)return`\u{1F3C1} Duel with ${S.c.rival.name}`;let F=Math.round(S.left-S.mine);return`\u{1F3C1} ${Ns(S.mine,5)} to go, ${F<0?"behind":"ahead"} by ${Ns(Math.abs(F))}`},get busy(){return!!S||T>Fs.rest-3},get duel(){return S},cars:v,cruisers:w,get dots(){return e[0].car.visible&&!R?w.map(F=>({x:F.x,z:F.z,paint:F.rival.paint})):[]},get heard(){return b.filter(F=>F.size>.5)},lend(F){R=F;for(let W of w)W.size=0,W.rival.car.visible=!1},stop:()=>{S&&Z({text:"",more:"Duel called off",tone:300})},summon(F,W){let tt=w[F],H=0,rt=1e9;return tt.road.pts.forEach((U,Y)=>{let yt=(U[0]-W.x)**2+(U[1]-W.z)**2;yt<rt&&(rt=yt,H=Y)}),tt.at=H,M(tt),T=0,tt},update(F,W,tt){let H=Math.hypot(F.vx,F.vz),rt=Math.sin(F.h),U=Math.cos(F.h),Y=!1;for(let lt of b){let vt=lt.x-F.x,Et=lt.z-F.z;if(Math.abs(vt)>20||Math.abs(Et)>20||lt.size<.9){lt.side=9;continue}let Rt=vt*rt+Et*U,Tt=Math.abs(vt*U-Et*rt);lt.side>0&&lt.side<9&&Rt<=0&&Tt<3.5&&Tt>1.9&&!lt.calm&&H>27&&H-lt.v*Math.cos(Pe(F.h,lt.h))>14&&(Y=!0),lt.side=Rt>0?Math.min(8,Rt):0,Rt<0&&(lt.side=-1)}if(S){let lt=S,vt=Math.ceil(lt.count),Et=lt.route[lt.next],Rt=Math.hypot(F.x-Et.x,F.z-Et.z);if(lt.mine=Rt+Et.after,lt.count>0)lt.count-=W,lt.count<=0?A={text:"GO",secs:.8,tone:990}:Math.ceil(lt.count)<vt&&(A={text:String(Math.ceil(lt.count)),secs:.8,tone:440});else{lt.clock+=W;let Tt=lt.c.rival.name;Rt<Fs.reach&&lt.next<Fs.rings-1?(lt.next++,X(),A={tone:700+lt.next*60}):Rt<Fs.reach?Z({text:"YOU WIN!",more:`You beat ${Tt} by ${Ns(Math.max(1,lt.left))}`,secs:2.2,tone:1040,won:!0}):lt.left<=0?Z({text:`${Tt.toUpperCase()} WINS`,more:`You were ${Ns(lt.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Rt>700||lt.clock>90)&&Z({text:"",more:`${Tt} drove off`,tone:300})}}else if(tt){T=Math.max(0,T-W);for(let lt of w){let vt=Math.hypot(lt.x-F.x,lt.z-F.z);if(lt.near=!T&&lt.size>.9&&vt<Fs.near&&H>9&&Math.abs(Pe(lt.h,F.h))<1?lt.near+W:0,lt.near>Fs.wait){lt.near=0,N(lt);break}}}let yt=A;return A=null,yt||(Y?{near:!0}:null)},frame(F,W,tt,H,rt){let U=Math.hypot(F.vx,F.vz);for(let Y of b){let yt=tt(Y)&&!(H&&Y.slot>3),lt=Math.hypot(Y.x-F.x,Y.z-F.z);yt&&Y.size<.05&&lt<60&&W||(Y.size=dt(Y.size+(yt?1:-1)*W*3,0,1));let vt=j(Y,F,U),Et=S?.c===Y&&S.count<=0;Y.calm=Math.max(0,(Y.calm||0)-W);let Rt=Y.calm&&!Et?Math.min(vt,3):vt;Y.push=dt((Rt-Y.v)*3,-22,Et?13*Math.max(.1,1-(Y.v/60)**1.5)+1:6),Y.v=Math.max(0,Y.v+Y.push*W),E(Y,Y.v*W),Et&&(S.left-=Y.v*W);for(let Gt of[0,1])Y.shove[Gt]*=Math.exp(-W*.9),Y.knock[Gt]+=(Y.shove[Gt]-Y.knock[Gt])*Math.min(1,W*16);let Tt=Y.h;if(M(Y),Y.turn=W?Pe(Tt,Y.h)/W:0,Y.blocked&&lt<14?(Y.stuck+=W,Y.stuck>1.6&&(Y.stuck=-5,rt())):Y.stuck>0?Y.stuck=0:Y.stuck=Math.min(0,Y.stuck+W),!Y.rival){u.position.set(Y.x,0,Y.z),u.rotation.set(0,Y.h,0),u.scale.setScalar(Math.max(.001,Y.size)),u.updateMatrix(),p[Y.kind].setMatrixAt(Y.slot,u.matrix);continue}R||(ft(w.indexOf(Y),Y),ng(Y.rival,Y,W,Et&&Y.push>5))}for(let Y of p)Y.instanceMatrix.needsUpdate=!0;D.children[0].rotation.y+=W*.8}}}var mh={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>Jt([[Bt(.3,.22,.5,10),16251131,0,-.95],[Bt(.42,.3,.5,10),16251131,0,-.45],[Bt(.2,.42,.8,10),16251131,0,.2],[Bt(.22,.2,.22,10),14689836,0,.64],[new Un(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>Jt([[Ct(1.24,1.24,1.24),13208906],[Ct(1.3,.16,1.3),10118448,0,.57],[Ct(1.3,.16,1.3),10118448,0,-.57],[Ct(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>Jt([[Bt(.5,.5,1.3,12),3112182],[Bt(.53,.53,.1,12),16054011,0,.3],[Bt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>Jt([[tn(.36,1.1,10),16738842],[Bt(.17,.24,.2,10),16777215,0,.1],[Ct(.85,.08,.85),16738842,0,-.51]])}},ig=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),gR={pins:ig([1,2,3,4],1.7,0,1.5),crates:ig([4,3,2],1.36,1.3,0),barrels:ig([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},xR=["pins","crates","barrels","pins","cones","crates"],vR=26,yR=130;function eM(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>xR.forEach(p=>{for(let f=0;f<400;f++){let y=d+(e()-.5)*2,g=60+e()*300,x=Math.sin(y)*g,v=Math.cos(y)*g,w=t.near(x,v);if(w.d<24||w.d>46||!t.clear(x,v)||i.some(T=>Math.hypot(T.x-x,T.z-v)<48))continue;let b=Math.atan2(x-w.x,v-w.z),E=Math.sin(b),M=Math.cos(b),m=p==="cones"?24:5,S=t.free(x,v,6);for(let T=-w.d+9;S&&T<=m;T+=5)S=t.free(x+E*T,v+M*T,3.4);if(!S)continue;let A={kind:p,x,z:v,h:b,items:[],awake:!1,down:0,clock:0};i.push(A);for(let[T,R,D]of gR[p]){let X={home:{x:x+M*T+E*R,y:D+mh[p].h/2,z:v-E*T+M*R,face:b},n:s[p].length};s[p].push(X),A.items.push(X),r(X)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new on;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(mh).map(([d,p])=>{let f=new Ri(p.make(),Gn,Math.max(1,s[d].length));return f.castShadow=!0,f.frustumCulled=!1,n.add(f),s[d].forEach(y=>l(f,y)),[d,f]}));function l(d,p){o.position.set(p.x,p.y,p.z),o.rotation.set(p.roll,p.face,0),o.updateMatrix(),d.setMatrixAt(p.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,p,f,y,g){p.hit||(p.hit=!0,d.down++,c++),Object.assign(p,{vx:f,vz:y,vy:Math.max(p.vy,g),moving:!0,tip:!1});let x=Math.hypot(f,y);x>.5&&(p.face=Math.atan2(f,y),p.spin=Math.min(14,1.5+x/mh[d.kind].h*.8)),d.awake=!0}function u(d,p,f){let y=mh[d.kind],g=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(p.roll));if(p.tip){let w=Math.PI/2,b=d.kind==="crates"?Math.round(p.roll/w)*w:(Math.floor(p.roll/Math.PI)+.5)*Math.PI;p.roll+=(b-p.roll)*Math.min(1,f*9),Math.abs(b-p.roll)<.02&&(p.roll=b,p.moving=!1),p.y=g();return}if(p.vy-=vR*f,p.x+=p.vx*f,p.y+=p.vy*f,p.z+=p.vz*f,p.roll+=p.spin*f,p.y<1.6){let w=Math.exp(-f*1.3);p.vx*=w,p.vz*=w,p.spin*=w}let x=g();if(p.y>x)return;p.y=x,p.vy=p.vy<-2?-p.vy*y.spring:0;let v=Math.exp(-f*2.2);p.vx*=v,p.vz*=v,p.spin=Math.min(p.spin,1+Math.hypot(p.vx,p.vz)/y.flat*.5),Math.hypot(p.vx,p.vz)<1&&p.vy<=0&&(p.vx=p.vz=p.spin=0,p.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,p){let f=null,y=Math.sin(d.h),g=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let v of i){let w=Math.hypot(d.x-v.x,d.z-v.z);if(w>yR){if(v.down&&!v.awake){for(let E of v.items)r(E),l(a[v.kind],E);v.down=0}}else if(w<60&&x>1.5&&d.y<1.6){let{r:E}=mh[v.kind],M=!v.down;for(let m of v.items){if(m.y-d.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let S=m.x-d.x,A=m.z-d.z,T=dt(S*y+A*g,-1.2,1.2),R=S-y*T,D=A-g*T,N=Math.hypot(R,D);if(N>E+.95)continue;let X=.8+Math.random()*.35,Z=(1+x*.07)/Math.max(.3,N);h(v,m,d.vx*X+R*Z,d.vz*X+D*Z,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(M&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let m of v.items)if(!m.hit){let S=.25+Math.random()*.45;h(v,m,d.vx*S+Math.random()*4-2,d.vz*S+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(f={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let E of v.items)if(E.moving&&(u(v,E,p),v.awake=v.awake||E.moving,E.moved=!0,v.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of v.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(v,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let b=v.clock;v.clock+=p,v.kind==="pins"&&b<1.5&&v.clock>=1.5&&(f=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return f},frame(d){for(let p of i)for(let f of p.items)f.moved&&(l(a[p.kind],f),f.moved=!1);for(let p in a)a[p].visible=i.some(f=>f.kind===p&&Math.hypot(f.x-d.x,f.z-d.z)<260)}}}var sg=150,nM=20,MR=.36;function _R(n,t,e){let i=Math.floor(e/sg),s=e-i*sg,r=o=>He(nn(`${n} weather ${o} ${t}`))()<MR;return r(i)?Math.min(1,r(i-1)?1:s/nM,r(i+1)?1:(sg-s)/nM):0}function iM(n,t,e,i,s=1){let r=new Un(545,24,24),o=new $t(new Float32Array(r.attributes.position.count*3),3);r.setAttribute("color",o);let a=Object.assign(new xe({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),l=new Yt(r,a);l.visible=!1,l.renderOrder=-1,n.traverse(x=>{x.renderOrder=-2}),n.add(l);let c=i?.16:1,h=x=>new bt(x).multiplyScalar(c),u="",d=0,p="",f=null,y=new bt;function g(x){u=x;let[v,w,b]=mo[x].sky.map(h),E=new bt,M=r.attributes.position;y=h(mo[x].fog);for(let m=0;m<M.count;m++){let S=M.getY(m);S<80?E.lerpColors(b,w,dt(S/80,0,1)):E.lerpColors(w,v,dt((S-80)/200,0,1)),o.setXYZ(m,E.r,E.g,E.b)}o.needsUpdate=!0}return{on:!0,get kind(){return d>.3?u:""},get level(){return d},get fog(){return y},get dust(){return mo[u].dust},force(x){f=x},word(){let x=p;return p="",x},frame(x,v){let w=f===null?k0[e[x]]||"rain":f.kind,b=this.on?f===null?_R(t,x,Date.now()/1e3)*s:f.level:0,E=u&&w!==u?0:b;d<.02&&b>.02&&w!==u&&g(w);let M=d;d+=dt((w===u?b:E)-d,-v*.4,v*.4),M<=.1&&d>.1&&b>.1&&(p=`${mo[u].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[u]} over ${Ee[e[x]].label}`),l.visible=d>.01,a.opacity=d*.86},haze(x){return d>0&&u?x.lerp(y,d*.85):x},thick:x=>u?x+(mo[u].haze*.8-x)*d:x,get light(){return u?1-(1-mo[u].dim)*d*.85:1}}}var Os=520,ai=300,Ji=7,gh=160,sM=.0023,zi=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),jo={roam:{names:["woods","desert","highlands"],sky:()=>Ee.desert,seed:"free-roam",save:"",rings:[ai],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Ee.coast,peak:Ee.volcano.peak}),seed:"isles",save:"-isles",rings:[ai,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Ee.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...Ee.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[ai,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}},"roam-lake":{names:["lake","blossom","woods"],sky:()=>Ee.lake,haze:.7,seed:"lakeside",save:"-lake",rings:[ai,215],ramps:[[238,34,0],[204,-46,Math.PI],[395,18,Math.PI/2]],lake:{region:0,turn:0,far:0,r:172,wide:!0,place:"lake",word:"wet",grip:2.9,color:Ee.lake.sea.color}}},rg=n=>172+12*Math.sin(n*3+.6)+7*Math.sin(n*7+1),go=n=>46+4*Math.sin(n*2+1)+2*Math.sin(n*5),xo=Ji+4,kd=16761375,vo=Math.PI*2/3,og={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[42,34,30]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[58,50,45]}],zones:[0,1,2].map(n=>[n*vo+.38,n*vo+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[72,64,58]}],zones:[0,1,2].map(n=>[n*vo+.38,n*vo+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[70,58,51]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[50,43,39]}],zones:[0,1,2].map(n=>[n*vo+.38,n*vo+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[50,80,105]},"roam-lake":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Shoreline Lap",from:n(215,s[0],s[0]+.1,1)[0],route:n(215,s[0]+.14,s[0]+r,13),medals:[58,50,40]},{name:"Three Causeways",from:t(1,60,62,1)[0],route:[...t(1,70,200,3),...n(215,s[1]+.12,s[2]-.12,4),...t(2,200,20,3),...t(0,30,200,3),...n(215,s[0]+.12,s[1]-.12,4)],medals:[62,52,45]},{name:"Reeds and Roots",from:n(256,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,256,8),medals:[52,44,39]}],zones:[0,1,2].map(n=>[n*vo+.38,n*vo+.92]),zoneNames:["Reed Slide","Garden Slide","Timber Slide"],trapNames:["Marsh Trap","Garden Trap","Timber Trap"]}},rM=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Ir=(n,t)=>Math.floor(rM(n,t)/(Math.PI*2/3))%3;function bR(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of zi){let a=dt(t*Math.sin(o)+e*Math.cos(o),0,ai),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var SR=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=zi[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),fi={len:16,width:10,high:3,soft:2.5};function wR(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>fi.len+fi.soft||a>fi.width/2+fi.soft)continue;let l=o<=fi.len?o/fi.len:1-(o-fi.len)/fi.soft;return fi.high*l*dt((fi.width/2+fi.soft-a)/fi.soft,0,1)}return 0}function oM(n,t,e="roam",i=()=>{},s=[],r=!1){Y0(n,t);let o=jo[e]||jo.roam,a=o.names,l=SR(o),c=o.save,h=(k,$)=>bR(o.rings,k,$),u=(k,$)=>wR(l,k,$),d=zi[o.lake.region]+o.lake.turn,p={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r,wide:o.lake.wide},f=(k,$,Q=0)=>Math.hypot(k-p.x,$-p.z)<(p.wide?rg(Math.atan2(k,$)):p.r)+Q,y=(k,$)=>f(k,$)&&(!p.wide||Math.hypot(k,$)>go(Math.atan2(k,$))&&!zi.some(Q=>k*Math.sin(Q)+$*Math.cos(Q)>0&&Math.abs(k*Math.cos(Q)-$*Math.sin(Q))<xo)),g=new We,x=new We;g.add(x),n.add(g);let v=He(nn(o.seed)),w=r?z0(o.sky()):o.sky(),b=(k,$)=>(k.set(Ee[a[$]].fog),o.haze&&k.lerp(E,o.haze),r?Uy(k):k),E=new bt(w.fog),M=q0(w,He(5));n.add(M),n.fog=new Do(w.fog,sM);let m=iM(M,o.save.slice(1)||"lands",a,r,o.lake.wide?.42:1),S=[],A=k=>{let $=Rd(w,{clouds:w.clouds&&hh(w.clouds),sun:qo(w),...k});return S.push($),$},T=k=>Object.assign(k,{userData:{own:!0}}),R=(k,$,Q=!1)=>{let ot=new Yt(k,$);return ot.receiveShadow=Q,g.add(ot),ot},D=(k,$,Q,ot)=>{let O=new we;return O.setAttribute("position",new $t(k,3)),O.setAttribute("color",new $t($,3)),Q&&O.setAttribute("uv",new $t(Q,2)),O.computeVertexNormals(),R(O,T(new yi({vertexColors:!0,side:ze,map:ot||null})),!0)},N=new bt(Ee.lake.ground),X=k=>{let $=new bt(Ee[k].ground);return p.wide?$.lerp(N,.55):$};{let k=[],$=[],Q=a.map(C=>X(C)),ot=new bt,O=180,nt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],st=C=>{let B=(C/(Math.PI*2/3)%3+3)%3,V=Math.floor(B),z=B-V;return ot.copy(Q[V]),z<.06?ot.lerp(Q[(V+2)%3],.5-z/.12):z>.94&&ot.lerp(Q[(V+1)%3],.5-(1-z)/.12),[ot.r,ot.g,ot.b]},at=(C,B)=>{let V=o.lake.wide?Math.max(B,rg(C)):B;return[Math.sin(C)*V,-.02,Math.cos(C)*V]};for(let C=0;C<O;C++){let B=C/O*Math.PI*2,V=(C+1)/O*Math.PI*2;for(let z=0;z<nt.length-1;z++)for(let[ht,ct]of[[B,nt[z]],[V,nt[z+1]],[V,nt[z]],[B,nt[z]],[B,nt[z+1]],[V,nt[z+1]]])k.push(...at(ht,ct)),$.push(...st(ht))}if(D(k,$),o.sea){let C=R(new no(3e3,40),A({color:o.sea}));C.rotation.x=-Math.PI/2,C.position.y=-1.2}}let Z=(k,$,Q,ot,O)=>{let nt=[],st=[],at=[],C=new bt(ot),B=k.length,V=0,z=B>3&&Math.hypot(k[0][0]-k[B-1][0],k[0][1]-k[B-1][1])<.01,ht=k.map(([ct,ut],Ft)=>{let[kt,re]=k[Ft?Ft-1:z?B-2:0],[Ye,ln]=k[Ft<B-1?Ft+1:z?1:Ft],gi=Math.hypot(Ye-kt,ln-re),Xn=(ln-re)/gi*$,Fn=-(Ye-kt)/gi*$;return[ct+Xn,ut+Fn,ct-Xn,ut-Fn]});for(let ct=0;ct<B-1;ct++){let[ut,Ft]=k[ct],[kt,re]=k[ct+1],Ye=Math.hypot(kt-ut,re-Ft),[ln,gi,Xn,Fn]=ht[ct],[Tn,fe,me,un]=ht[ct+1];for(let[cn,An,Sn,wn]of[[ln,gi,0,V],[Xn,Fn,1,V],[me,un,1,V+Ye],[ln,gi,0,V],[me,un,1,V+Ye],[Tn,fe,0,V+Ye]])nt.push(cn,Q,An),st.push(C.r,C.g,C.b),at.push(Sn,wn/16);V+=Ye}D(nt,st,at,O)},j=o.rings.map(k=>Array.from({length:145},($,Q)=>[Math.sin(Q/144*Math.PI*2)*k,Math.cos(Q/144*Math.PI*2)*k])),K=[...j,...zi.map(k=>[[0,0],[Math.sin(k)*ai,Math.cos(k)*ai]])];K.forEach((k,$)=>{if(Z(k,Ji,.02+$*.002,5858432,Rr),$>=j.length)for(let Q=14;Q<ai-14;Q+=9){let[ot,O]=k[1],nt=Q/ai,st=(Q+4)/ai;Z([[ot*nt,O*nt],[ot*st,O*st]],.16,.05,16774872)}});for(let k of j)Z(k,.16,.05,16774872);let ft=o.lake.word==="ice",F=R(new no(p.wide?200:p.r,48),ft?T(new Yi({color:Ee[o.lake.place].patch,roughness:.15,metalness:.4})):A({...Ee.lake.sea,color:o.lake.color}),!0);if(F.rotation.x=-Math.PI/2,F.position.set(p.x,p.wide?-.09:.04,p.z),p.wide){let k=[],$=[],Q=new bt,ot=(st,at,C,B)=>{k.push(st,at,C),Q.copy(X(a[Ir(st,C)])).multiplyScalar(B),$.push(Q.r,Q.g,Q.b)},O=(st,at,C,B,V,z)=>{ot(...st,V),ot(...at,z),ot(...C,z),ot(...st,V),ot(...C,z),ot(...B,V)},nt=(st,at,C)=>[Math.sin(st)*at,C,Math.cos(st)*at];for(let st=0;st<72;st++){let at=st/72*Math.PI*2,C=(st+1)/72*Math.PI*2;O(nt(at,0,-.01),nt(at,go(at),-.01),nt(C,go(C),-.01),nt(C,0,-.01),1,1),O(nt(at,go(at),-.01),nt(at,go(at)+2,-.3),nt(C,go(C)+2,-.3),nt(C,go(C),-.01),1,.5)}for(let st of zi)for(let at=30;at<200;at+=5)for(let C of[-1,1]){let B=(V,z,ht)=>[Math.sin(st)*V+Math.cos(st)*z*C,ht,Math.cos(st)*V-Math.sin(st)*z*C];O(B(at,0,-.012),B(at,xo,-.012),B(at+5,xo,-.012),B(at+5,0,-.012),1,1),O(B(at,xo,-.012),B(at,xo+1.6,-.3),B(at+5,xo+1.6,-.3),B(at+5,xo,-.012),1,.5)}D(k,$)}let W=new Map,tt=new Map,H=new on,rt=(k,$,Q)=>Math.floor(k/Q)+","+Math.floor($/Q),U=(k,$,Q,ot=0)=>{let O=(Q===x?"x":"w")+ot+rt(k,$,gh);if(!W.has(O)){let nt=new We;nt.userData={near:ot,x:(Math.floor(k/gh)+.5)*gh,z:(Math.floor($/gh)+.5)*gh},Q.add(nt),W.set(O,nt)}return W.get(O)},Y=(k,$,{parent:Q=g,shadow:ot=!1,material:O=Gn,vary:nt=0,near:st=0}={})=>{let at=new Map;for(let C of $){let B=U(C.x,C.z,Q,st);at.has(B)||at.set(B,[]),at.get(B).push(C)}for(let[C,B]of at){let V=new Ri(k,O,B.length);B.forEach((z,ht)=>{H.position.set(z.x,0,z.z),H.rotation.set(0,z.rot||0,0),H.scale.setScalar(z.sc||1),H.updateMatrix(),V.setMatrixAt(ht,H.matrix),nt&&V.setColorAt(ht,X0(z.x,z.z,nt))}),V.castShadow=ot,V.computeBoundingSphere(),C.add(V)}},yt=a.map(()=>[[],[],[],[]]),lt=a.map(k=>Ee[k].thick),vt=(k,$)=>l.some(Q=>Math.hypot(k-Q.x-Math.sin(Q.dir)*24,$-Q.z-Math.cos(Q.dir)*24)<52),Et=[],Rt=[[],[],[]];if(o.towers){let k=He(nn(o.seed+" towers"));for(let $ of[68,132,168,232,268,334,372,412])a.forEach((Q,ot)=>{if(Q!=="city")return;let O=Math.floor($*Math.PI*2/3/34);for(let nt=0;nt<O;nt++){let st=ot*Math.PI*2/3+(nt+.5)/O*Math.PI*2/3,at=Math.sin(st)*$,C=Math.cos(st)*$,B=Math.floor(k()*3),V=Math.floor(k()*3);if(k()<.3||h(at,C).d<Ji+13||vt(at,C))continue;Et.push({x:at,z:C}),Rt[B].push({x:at,z:C,rot:st,tone:V});let z=rt(at,C,20);tt.has(z)||tt.set(z,[]),tt.get(z).push({x:at,z:C,r:9})}});Nd().forEach(({geo:$,material:Q,frames:ot},O)=>{Y($,Rt[O],{shadow:!0,material:Q}),ot.forEach((nt,st)=>Y(nt,Rt[O].filter(at=>at.tone===st),{material:Ds}))})}for(let k=-Os;k<Os;k+=21)for(let $=-Os;$<Os;$+=21){let Q=k+v()*17,ot=$+v()*17,O=Math.hypot(Q,ot),nt=v(),st=.7+v()*.7,at=v()*7;if(O>Os-8||O<36||h(Q,ot).d<Ji+7||f(Q,ot,5)||vt(Q,ot)||nt<.3||Et.some(z=>Math.hypot(z.x-Q,z.z-ot)<14))continue;let C=Ir(Q,ot),B=nt<.55?3:nt<.72?0:nt<.88?1:2;if(yt[C][B].push({x:Q,z:ot,sc:st,rot:at}),B===3)continue;let V=rt(Q,ot,20);tt.has(V)||tt.set(V,[]),tt.get(V).push({x:Q,z:ot,r:lt[C][B]*st})}a.forEach((k,$)=>{let[Q,ot,O,nt,st]=fh[k](),at={shadow:!0,vary:.22};Ar(Q),Ar(ot),Ar(O,.6);let C=yt[$][3].filter(V=>Math.hypot(V.x,V.z)<ai),B=yt[$][3].filter(V=>Math.hypot(V.x,V.z)>=ai);for(let V of C){let z=rt(V.x,V.z,20);tt.has(z)||tt.set(z,[]),tt.get(z).push({x:V.x,z:V.z,r:lt[$][0]*V.sc})}Y(Q,[...yt[$][0],...C],at),Y(Q,B,{parent:x,vary:.22}),Y(ot,yt[$][1],at),Y(O,yt[$][2]),nt&&Y(nt,yt[$][1],{material:Ds}),st&&Y(st,yt[$][2],{material:Ds})});let Tt=He(nn(o.seed+" grass")),Gt=a.map(()=>[]),Qt=(k,$)=>{let{lawn:Q}=Ee[a[Ir(k,$)]];Q&&Tt()*7<Q[0]&&h(k,$).d>Ji+1.2&&!vt(k,$)&&!y(k,$)&&Gt[Ir(k,$)].push({x:k,z:$,sc:.7+Tt()*.7,rot:Tt()*7})},_t=()=>(Ji+1.4+Tt()**1.8*12)*(Tt()<.5?-1:1);for(let k of o.rings)for(let $=0;$<Math.PI*2*k;$+=.7){let Q=$/k,ot=k+_t();Qt(Math.sin(Q)*ot,Math.cos(Q)*ot)}for(let k of zi)for(let $=40;$<ai;$+=.7){let Q=_t();Qt(Math.sin(k)*$+Math.cos(k)*Q,Math.cos(k)*$-Math.sin(k)*Q)}if(Gt.forEach((k,$)=>{let Q=Ee[a[$]];k.length&&Y(ml(X(a[$]),Q.tuft[1],9,Q.lawn[1]),k.sort((ot,O)=>ot.rot-O.rot),{parent:x,material:Zo,vary:.2,near:150})}),p.wide){let k=[],$=(ot,O)=>{let nt=Math.sin(ot)*O,st=Math.cos(ot)*O;h(nt,st).d>Ji+2&&!vt(nt,st)&&k.push({x:nt,z:st,sc:.7+Tt()*.7,rot:Tt()*7})};for(let ot=0;ot<1500;ot++){let O=Tt()*Math.PI*2;Math.sin(O*5)+Tt()*1.6>.5&&$(O,rg(O)+Tt()*9-7),ot%4===0&&$(O,go(O)+Tt()*4-1)}for(let ot of zi)for(let O=48;O<170;O+=.8)if(Math.sin(O*.09+ot)+Tt()>.7){let nt=(xo+Tt()*2.5)*(Tt()<.5?-1:1);$(ot+Math.atan2(nt,O),Math.hypot(O,nt))}Y(ml(2106906,Ee.lake.tuft[1],11,2.1),k.sort((ot,O)=>ot.rot-O.rot),{parent:x,material:Zo,vary:.25,near:260});let Q=[.62,.93,2.5,3,4.75,5.2].map((ot,O)=>({x:Math.sin(ot)*(27+O%3*5),z:Math.cos(ot)*(27+O%3*5),sc:1+O%3*.18,rot:ot*3}));Y(Ar(fh.lake()[0]),Q,{shadow:!0,vary:.2});for(let ot of Q){let O=rt(ot.x,ot.z,20);tt.has(O)||tt.set(O,[]),tt.get(O).push({x:ot.x,z:ot.z,r:.7})}}let Pt=Array.from({length:360},(k,$)=>({x:Math.sin($/360*Math.PI*2)*(Os+2),z:Math.cos($/360*Math.PI*2)*(Os+2),rot:$/360*Math.PI*2}));Y(Jt([[Ct(.4,1.4,.4),14689836,0,.7],[Ct(9,.2,.1),16250094,0,1]]),Pt);for(let k of l){let $=fi.width+fi.soft*2,Q=fi.len+fi.soft,ot=new ii($,Q,Math.round($/1.25),Math.round(Q/1.25)).toNonIndexed(),O=ot.attributes.position,nt=[];for(let st=0;st<O.count;st++){let at=O.getX(st),C=O.getY(st)+Q/2,B=k.x+Math.sin(k.dir)*C+Math.cos(k.dir)*at,V=k.z+Math.cos(k.dir)*C-Math.sin(k.dir)*at;O.setXYZ(st,B,u(B,V)+.06,V);let z=new bt(Math.abs(at)>fi.width/2||C>fi.len?16742938:4033535);nt.push(z.r,z.g,z.b)}ot.setAttribute("color",new $t(nt,3)),ot.computeVertexNormals(),R(ot,T(new yi({vertexColors:!0,side:ze})),!0)}let Lt=zi.map((k,$)=>{let Q=new We,ot=185;for(let nt of[-Ji-1.2,Ji+1.2]){let st=new Yt(new On(.6,8,.6),Jo);st.position.set(nt,4,0),Q.add(st)}let O=fo("SPEED TRAP",Ji*2+3,2.2,"#11141d","#ffd21f");return O.position.y=8,Q.add(fl(O)),Q.position.set(Math.sin(k)*ot,0,Math.cos(k)*ot),Q.rotation.y=k+Math.PI,g.add(Q),{k:$,a:k,far:ot}}),Vt=new Set((xt.get("wheels"+c)||[]).filter(k=>Number.isInteger(k))),Dt=[];for(let[k,$]of zi.entries()){Dt.push([Math.sin($)*80,Math.cos($)*80,1.3],[Math.sin($)*265,Math.cos($)*265,1.3]);let Q=$+Math.PI/3;Dt.push([Math.sin(Q)*ai,Math.cos(Q)*ai,1.3]);let ot=l[k*o.ramps.length];Dt.push([ot.x+Math.sin(ot.dir)*30,ot.z+Math.cos(ot.dir)*30,3.6])}for(Dt.push(p.wide?[Math.sin(1.9)*118,Math.cos(1.9)*118,1.3]:[p.x,p.z,1.3]);Dt.length<24;){let k=v()*Math.PI*2,$=90+v()*(Os-140),Q=Math.sin(k)*$,ot=Math.cos(k)*$;h(Q,ot).d>25&&!vt(Q,ot)&&!(tt.get(rt(Q,ot,20))||[]).some(O=>Math.hypot(O.x-Q,O.z-ot)<O.r+4)&&Dt.push([Q,ot,1.3])}a.forEach((k,$)=>{let Q=Dd[k]();for(let ot=0;ot<200;ot++){let O=zi[$]+(v()-.5)*1.7,nt=70+v()*190,st=Math.sin(O)*nt,at=Math.cos(O)*nt,C=h(st,at),B=C.d>24&&!vt(st,at)&&!f(st,at,14)&&!Dt.some(([ht,ct])=>Math.hypot(ht-st,ct-at)<18);for(let ht=-1;ht<=1&&B;ht++)for(let ct=-1;ct<=1;ct++)(tt.get(rt(st+ht*20,at+ct*20,20))||[]).some(ut=>Math.hypot(ut.x-st,ut.z-at)<9+ut.r)&&(B=!1);if(!B&&ot<199)continue;let V=[{x:st,z:at,rot:Math.atan2(C.x-st,C.z-at)}];Y(Q.solid,V,{shadow:!0}),Q.glow&&Y(Q.glow,V,{material:Ds});let z=rt(st,at,20);tt.has(z)||tt.set(z,[]),tt.get(z).push({x:st,z:at,r:5});break}});let pe=new vi(.35,.35,30,8,1,!0),Zt=Jt([[new si(.8,.22,8,20),kd],[new Un(.22,8,6),kd],...[0,1,2,3,4].map(k=>{let $=k/5*Math.PI*2,Q=Ct(.14,.75,.14);return Q.rotateZ($),[Q,kd,-Math.sin($)*.38,Math.cos($)*.38]})]),Me=T(new xe({color:new bt(1.8,1.8,1.8),vertexColors:!0})),Re=T(new xe({color:kd,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:ze})),Ce=Dt.map(([k,$,Q],ot)=>{let O=new We,nt=new Yt(Zt.clone(),Me),st=new Yt(pe,Re);return nt.position.y=Q,st.position.y=Q+17,O.add(nt,st),O.position.set(k,0,$),O.visible=!Vt.has(ot),g.add(O),{n:ot,x:k,y:Q,z:$,group:O,spinner:nt}});Zt.dispose();let et=(k,$,Q)=>{if(Math.hypot(k,$)>Os-12||vt(k,$))return!1;for(let ot=-1;ot<=1;ot++)for(let O=-1;O<=1;O++)if((tt.get(rt(k+ot*20,$+O*20,20))||[]).some(nt=>Math.hypot(nt.x-k,nt.z-$)<nt.r+Q))return!1;return!0},qe=Ky(g,{...og[jo[e]?e:"roam"],id:jo[e]?e:"roam",ring:ai,half:Ji,spokes:zi,free:et,pave:Z,steel:Jo,save:c,random:He(nn(o.seed+" events")),traps:Lt,ramp:l[0],driftMedals:[120,260,400],jumpMedals:og[jo[e]?e:"roam"].jumpMedals||[25,40,55]}),be=eM(g,{spokes:zi,near:h,free:et,random:He(nn(o.seed+" smash")),clear:(k,$)=>Math.hypot(k,$)<Os-40&&!f(k,$,12)&&!Dt.some(([Q,ot])=>Math.hypot(Q-k,ot-$)<16)&&!qe.events.some(Q=>Math.hypot(Q.x-k,Q.z-$)<22||Q.px!==void 0&&Math.hypot(Q.px-k,Q.pz-$)<22)}),Be=tM(g,{rings:o.rings,ring:ai,spokes:zi,random:He(nn(o.seed+" traffic")),night:r},s),Ot=og[jo[e]?e:"roam"].zones,an=(k,$)=>Math.abs(Math.hypot(k,$)-ai)<20&&Ot.some(([Q,ot])=>{let O=rM(k,$);return O>Q-.06&&O<ot+.06}),te=ky(g,{rings:o.rings,ring:ai,spokes:zi,half:Ji,night:r,clear:(k,$)=>!vt(k,$)&&!an(k,$)&&!f(k,$,4)&&!Lt.some(Q=>Math.hypot(Math.sin(Q.a)*Q.far-k,Math.cos(Q.a)*Q.far-$)<18)}),le={pos:new J,t:new J(0,0,1),r:new J(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},G={...w},P=new bt,pt=0,At=null,St=null,Nt=0,Ut=null;return{id:jo[e]?e:"roam",roam:!0,S:[le],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:G,biomeName:a[0],placeAt:k=>a[Ir(k.x,k.z)],world:g,sky:M,extra:x,wheels:Ce,found:Vt,roads:K,lake:p,edge:Os,heightAt:u,events:qe,traffic:Be,smash:be,lamps:te,night:r,weather:m,fallen:()=>be.count()+te.count(),count:()=>`${Vt.size}/${Ce.length} wheels, ${qe.won()}/${qe.events.length} events`,surface(k){pt=Ir(k.x,k.z);let $=y(k.x,k.z),Q=Ee[a[pt]];le.patch=$||h(k.x,k.z).d>Ji+.5&&Math.hypot(k.x,k.z)>18,G.grip=$?o.lake.grip:Q.patchName==="ice"?4.2:Q.grip,G.patchName=$?o.lake.word:Q.patchName==="ice"?"snow":Q.patchName,G.dust=$&&!ft?12175826:Q.dust,G.gravity=Q.gravity},near(k,$){let Q=[],ot=Math.floor(k/20),O=Math.floor($/20);for(let nt=-1;nt<=1;nt++)for(let st=-1;st<=1;st++){let at=tt.get(`${ot+nt},${O+st}`);at&&Q.push(...at)}return Q.push(...Be.solids(k,$)),Q},nearestRoad:(k,$)=>h(k,$),update(k,$,Q){let ot=Q?null:qe.update(k,$,Be.busy),O=Be.update(k,$,!Q&&!qe.line);ot=ot||O,te.update(k,$);let nt=be.update(k,$);nt&&!ot&&(ot=qe.line?{nitro:nt.nitro,strike:nt.strike}:nt);for(let at of Ce)!Vt.has(at.n)&&Math.hypot(at.x-k.x,at.z-k.z)<3.2&&Math.abs(k.y+1-at.y)<3&&(Vt.add(at.n),xt.set("wheels"+c,[...Vt]),at.group.visible=!1,ot={text:Vt.size===Ce.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Vt.size}/${Ce.length}`,secs:2,tone:880});let st=Math.round(Math.hypot(k.vx,k.vz)*3.6);for(let at of Lt){let C=k.x*Math.sin(at.a)+k.z*Math.cos(at.a),B=Math.abs(k.x*Math.cos(at.a)-k.z*Math.sin(at.a));if(At&&B<Ji+1&&(At[at.k]-at.far)*(C-at.far)<0&&st>40){let V=xt.get("trap"+c+at.k)||0;st>V&&xt.set("trap"+c+at.k,st),ot=qe.record("trap"+at.k,st)}}if(At=Lt.map(at=>k.x*Math.sin(at.a)+k.z*Math.cos(at.a)),k.air&&!St&&(St={x:k.x,z:k.z,t:0}),St&&k.air&&(St.t+=$),St&&!k.air){let at=Math.round(Math.hypot(k.x-St.x,k.z-St.z));if(St.t>.45&&at>=5){let C=xt.get("jump"+c)||0;at>C&&xt.set("jump"+c,at),ot=qe.record("jump",at)}St=null}return ot},moved(){At=null,St=null,qe.stop(),Be.stop()},frame(k,$,Q,ot,O){Be.frame(k,$,()=>!Q&&!qe.target,ot,O),be.frame(k),te.frame(k),Nt+=$,m.frame(Ir(k.x,k.z),$);let nt=Ld[m.kind]||Ee[a[Ir(k.x,k.z)]].air;nt!==Ut&&(Ut=nt,i(nt));for(let st of Ce)st.spinner.rotation.y=Nt*2+st.n;for(let st of W.values())st.visible=Math.hypot(st.userData.x-k.x,st.userData.z-k.z)<(st.userData.near||430);n.fog.color.lerp(m.haze(b(P,Ir(k.x,k.z))),Math.min(1,$*1.5)),n.fog.density=m.thick(sM);for(let st of S)st.userData.veil(m.fog,m.level*.8)}}}var ER="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",aM=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>ER[n%32]).join(""),ag=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,lg=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],xh="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d|20)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-9][sz]?[b-df-hj-np]{6,20}",cg=["roam","roam-isles","roam-frontier","roam-lake"],Pr=cg.map(n=>n.slice(4)),ED=new RegExp(`^(?:${cg.join("|")})$`),TD=new RegExp(`^(?:${cg.join("|")}|${xh})$`);var Qo=40,TR=.045;function lM(n,t,e){let i=new Map,s=new J;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let d=new Float32Array(Qo*12),p=new Float32Array(Qo*16),f=[];for(let v=0;v<Qo-1;v++)for(let w of[0,2]){let b=v*4+w;f.push(b,b+1,b+5,b,b+5,b+4)}let y=new we;y.setIndex(f),y.setAttribute("position",new pn(d,3)),y.setAttribute("color",new pn(p,4));let g=new Yt(y,new xe({vertexColors:!0,transparent:!0,depthWrite:!1,side:ze,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:u,ribbon:g,geo:y,pos:d,col:p,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=TR,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Qo-1&&l.trail.shift());let d=[...l.trail,c],p=new bt(c.colour);for(let f=0;f<Qo;f++){let y=d[Math.max(0,f-(Qo-d.length))],g=dt((f-(Qo-d.length))/d.length,0,1),x=2.2,v=y.x-Math.sin(y.h)*x,w=y.z-Math.cos(y.h)*x,b=.3+g*.55,E=Math.cos(y.h)*b,M=-Math.sin(y.h)*b;l.pos.set([v-E,y.y+.75,w-M,v+E,y.y+.75,w+M,v,y.y+.45,w,v,y.y+1.15,w],f*12);for(let m=0;m<4;m++)l.col.set([p.r,p.g,p.b,g*.8],(f*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let p of i.keys())l.some(f=>f.id===p)||o(p);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360),d=[];for(let p of l){let f=i.get(p.id)||r(p.id);a(f,p,h),s.set(p.x,p.y+2.7,p.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,g=Math.max(1,Math.abs(s.z)),x=s.x/(g*u*t.aspect),v=y?-1:s.y/(g*u),w=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=dt(x,-.86,.86),v=dt(v,innerHeight>innerWidth?-.42:-.62,.7);let b=Math.hypot(p.x-c.x,p.z-c.z),E=`${w}${p.name} ${Ns(b,b<100?1:10)}`;E!==f.said&&(f.said=E,f.text.textContent=E);let M=Math.min(innerWidth/2,E.length*3.9+20),m=innerWidth-(innerHeight>innerWidth||v>-.2?0:175),S=dt((x+1)/2*innerWidth,M,m-M),A=(1-v)/2*innerHeight;for(let T of d)Math.abs(T.px-S)<T.half+M&&Math.abs(T.py-A)<26&&(A=T.py+(v<-.4?27:-27));d.push({px:S,py:A,half:M}),f.tag.style.transform=`translate(-50%,-100%) translate(${S.toFixed(1)}px,${A.toFixed(1)}px)`,f.dot.style.background=p.colour,f.tag.classList.toggle("hot",!!p.hot),f.tag.style.opacity=b<9&&!w?.35:1}}}}var li={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},Bd=n=>Math.round(n*10)/10;function cM(n,t){let e=null,i=(o,a=li.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:li.rest,times:{},told:{},late:{},missed:li.round-a,over:0,lost:0,alone:0,wait:li.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:Bd(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=li.rest,e.lost=0,e.wait=li.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=li.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>li.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=li.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=li.rest,e.lost=0,e.wait=li.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let p=e.over;e.over+=o,p<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(f=>e.told[f.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,u=l.filter(p=>p.id!==h),d=l.find(p=>p.id===h);if((e.alone=u.length?0:e.alone+o)>li.alone)return e=null,t("off");if((e.lost=l.some(p=>p.id===e.it)?0:e.lost+o)>li.gone+(e.n?0:li.head)&&l.length&&(r(l.map(p=>p.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&d){let p=u.map(f=>({id:f.id,d:Math.hypot(f.x-d.x,f.z-d.z),up:Math.abs(f.y-d.y)})).filter(f=>f.up<2.6).sort((f,y)=>f.d-y.d)[0];e.rest<=0&&p?.d<li.reach?(r(p.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=li.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let p=e.missed>li.round/3;if(p&&(e.late[a]=!0),c)for(let f of l)e.told[f.id]=!0,e.times[f.id]=Bd(e.times[f.id]||0);e.times[a]=Bd(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:p}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:Bd(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var AR={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},RR=13,CR=130;function hM(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let u=o.find(y=>y.id===a),d=r.h,p=AR[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),g=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,v)=>x.d-v.d)[0];if(g&&l&&(g.p.id!==r.after?(r.after=g.p.id,r.effort=0):(r.effort+=h)>RR&&(r.tired=r.after,r.after="")),g){let x=Math.min(1.1,Math.hypot(g.p.x-r.x,g.p.z-r.z)/60);d=Math.atan2(g.p.x+g.p.vx*x-r.x,g.p.z+g.p.vz*x-r.z)}p=l?p+c:12}else if(u&&Math.hypot(u.x-r.x,u.z-r.z)<CR){let y=Math.hypot(u.x-r.x,u.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),d=Math.atan2(r.x-u.x,r.z-u.z)+(r.bend||0)}else r.mood+=h*.35,p=30,d=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let f=Math.hypot(r.x,r.z);if(f>t.edge-90){let y=Math.atan2(r.x,r.z),g=Pe(y,d);Math.abs(g)<1.9&&(d=y+(g<0?-1:1)*(1.45+dt((f-t.edge+90)/90,0,1)*.8))}return{way:d,pace:p,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:u}=a,d=Math.max(12,r.v*.8),p=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],f=null;for(let E of p){let M=E.x-r.x,m=E.z-r.z,S=M*l+m*c,A=M*c-m*l,T=E.r+2;S>0&&S<d&&Math.abs(A)<T&&(!f||S<f.ahead)&&(f={ahead:S,aside:A,need:T});let R=Math.hypot(M,m),D=E.r+1.1;R<D&&R>.01&&r.y<2.5&&(r.x-=M/R*(D-R),r.z-=m/R*(D-R),r.v*=Math.exp(-o*2.5))}let y=Pe(r.h,h);f&&(y=(f.aside>0?-1:1)*Math.max(.35,Math.atan2(f.need-Math.abs(f.aside),f.ahead)*2.2));let g=Math.min((a.hunts?2.2:1.7)*Math.min(1,r.v/12+.3),(a.hunts?29:25)/Math.max(5,r.v)),x=dt(y*4,-g,g);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let v=u*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=dt((v-r.v)*3,-22,15*Math.max(.15,1-(r.v/62)**1.5)),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let w=Math.hypot(r.x,r.z);w>t.edge-1&&(r.x*=(t.edge-1)/w,r.z*=(t.edge-1)/w);let b=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=dt((r.ground-b)/o,0,14),r.y=r.ground,r.ground<b-.3&&(r.y=b+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let u=Math.min(h,.025);for(let d of e)s(d,u,i(d,o,a,l,a===d.id?c(d.id):0,u))}e.forEach((h,u)=>{ng(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(u,h)})},stop(){t.traffic.lend(!1)}}}var uM="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",fM=280,Lr={go:.15,side:.25,turn:.06,high:.3};function hg(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(fM,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],p=h%1,f=se(u[0],d[0],p),y=se(u[1],d[1],p),g=se(u[2],d[2],p),x=u[3]+Pe(u[3],d[3])*p,v=1/0,w=o;for(let R=Math.max(0,o-10);R<=Math.min(i.length-1,o+45);R++){let D=(i[R].pos.x-f)**2+(i[R].pos.z-g)**2;D<v&&(v=D,w=R)}o=w;let b=i[o],E=f-b.pos.x,M=g-b.pos.z,m=E*b.r.x+M*b.r.z,S=dt(Math.round(((o-s)*Ue+E*b.t.x+M*b.t.z-a)/Lr.go),0,255);a+=S*Lr.go;let A=y-b.pos.y-Zn(b,m)-(E*b.t.x+M*b.t.z)*IR(i,o),T=S*65536+dt(Math.round(m/Lr.side)+32,0,63)*1024+dt(Math.round(Pe(Math.atan2(b.t.x,b.t.z),x)/Lr.turn)+16,0,31)*32+dt(Math.round(A/Lr.high),0,31);for(let R of[262144,4096,64,1])l+=uM[Math.floor(T/R)%64]}return l}var IR=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/Ue:0;function ug(n,t,e){if(n.length%4||n.length<40||n.length>fM*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+uM.indexOf(u),0);o+=Math.floor(c/65536)*Lr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Lr.side,turn:(Math.floor(c/32)%32-16)*Lr.turn,high:c%32*Lr.high})}let a=(l,c,h)=>{let[u,d,p,f]=[c-1,c,c+1,c+2].map(y=>r[dt(y,0,r.length-1)][l]);return d+.5*h*(p-u+h*(2*u-5*d+4*p-f+h*(3*(d-p)+f-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),d=h-u,p=dt(s+a("gone",u,d)/Ue,0,i.length-1.001),f=Math.floor(p),y=p-f,g=i[f],x=i[f+1],v=dt(a("side",u,d),-8,8),w=Math.atan2(g.t.x,g.t.z),b=E=>se(g.pos[E]+g.r[E]*v,x.pos[E]+x.r[E]*v,y);return[b("x"),se(g.pos.y,x.pos.y,y)+Zn(g,v)+Math.max(0,se(r[u].high,r[u+1].high,d)),b("z"),w+Pe(w,Math.atan2(x.t.x,x.t.z))*y+se(r[u].turn,r[u+1].turn,d)]})}var yo={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>uo.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},fg=Object.keys(yo),PR=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${fg.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${yo[n].glsl};`).join(`
`)}
  return 0.0;
}
`,zd="1.5",dM=n=>n.setRGB(n.r**zd,n.g**zd,n.b**zd);function pM(n){let t={uPattern:{value:0},uSecond:{value:new bt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+PR).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+zd+" ) );")},t}var mM=(n,t,e)=>{n.uPattern.value=Math.max(0,fg.indexOf(t)),n.uSecond.value.set(e)},gM=(n,t,e,i)=>yo[fg[n.uPattern.value]].look(t,e,i);var LR=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Vd=n=>Object.assign(new Nc(n),{onBeforeCompile:LR}),DR=(n,t)=>new xe({color:new bt(n).multiplyScalar(t)}),xM=Vd({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Hd=Vd({color:14278374,metalness:1,roughness:.18}),NR=new Yi({color:1316379,metalness:.2,roughness:.6}),vM=new Yi({color:1052948,roughness:.85}),FR=DR(16773583,2.3),OR=new Yi({color:14100014,roughness:.4});function Gd(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=uo.clamp((t-r)/(a-r),0,1),d=a-r,p=(l-s)/Math.max(.001,a-i)*d,f=(h-o)/Math.max(.001,c-r)*d,y=u*u,g=y*u;return(2*g-3*y+1)*o+(g-2*y+u)*p+(-2*g+3*y)*l+(g-y)*f}}var Le=-2.16,fn=2.3,bM={Comet:{width:[[Le,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[fn,.8]],shoulder:[[Le,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[fn,.47]],deck:[[Le,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[fn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Le,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[fn,.96]],shoulder:[[Le,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[fn,.72]],deck:[[Le,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[fn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Le,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[fn,.6]],shoulder:[[Le,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[fn,.4]],deck:[[Le,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[fn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Le,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[fn,1]],shoulder:[[Le,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[fn,.8]],deck:[[Le,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[fn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Le,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[fn,.72]],shoulder:[[Le,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[fn,.52]],deck:[[Le,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[fn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Le,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[fn,.74]],shoulder:[[Le,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[fn,.74]],deck:[[Le,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[fn,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Le,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[fn,1]],shoulder:[[Le,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[fn,.9]],deck:[[Le,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[fn,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},UR=n=>({width:Gd(n.width),shoulder:Gd(n.shoulder),deck:Gd(n.deck)}),Dr=.46,yl=[[1.36,.99],[-1.32,1.05]];function kR(n){let t=.32;for(let[e]of yl){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Dr+Math.sqrt(s*s-i*i)))}return t}function BR({width:n,shoulder:t,deck:e},i){let s=n(i),r=kR(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function vl(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,d)=>{for(let p=e;p<=i;p++)r.push(n[d][p][0]*c,n[d][p][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let d=0;d<a-1;d++){let p=h+u*a+d,f=p+1,y=p+a,g=y+1;c>0?o.push(p,f,y,f,g,y):o.push(p,y,f,f,y,g)}}let l=new we;return l.setAttribute("position",new $t(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function yM(n,t,e){let i=new qi([...n.map(([r,o])=>new wt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new wt(-r,o))]),s=new ko(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function MM(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Qe().compose(new J(i,s,r),new $i().setFromEuler(new ms(o,a,l)),new J(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,po(e)]))}}}var ge=(n,t,e)=>new On(n,t,e),Vn=(n,t,e=16,i=n)=>new vi(n,i,t,e),zR={};function HR(n){let t=bM[n],e=UR(t),{width:i,deck:s}=e,r=MM(),o=[];for(let M=0;M<=72;M++)o.push(Le+(fn-Le)*M/72);let a=o.map(M=>BR(e,M));r.add("trim",vl(a,o,0,3)),r.add("paint",vl(a,o,3,9)),r.add("paint",yM(a[0],Le,!1)),r.add("paint",yM(a.at(-1),fn,!0));let l=Gd(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),S=s(M)-.02,A=Math.max(0,m-S),T=Math.min(1,A/.5);return[[.86-.06*T,S],[.84-.26*T,S+A*.9],[(.84-.26*T)*.86,S+A*.975],[0,S+A]]});r.add("glass",vl(h,c,0,1)),r.add("paint",vl(h,c,1,2));let u=t.front-.72;r.add("paint",vl(h,c,2,3,M=>M>t.glassTail&&M<u)),r.add("glass",vl(h,c,2,3,M=>M<=t.glassTail||M>=u));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),S=s(m);r.add("paint",ge(.05,l(m)-S,.11),M*.71,(l(m)+S)/2-.02,m,0,0,M*.42);for(let A of[-.62,.62])r.add("trim",ge(.012,.42,.018),M*(i(A)+.003),.66,A,0,0,M*-.04);r.add("chrome",ge(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let d=i(2.2),p=s(fn)-.43;if(r.add("trim",ge(d*1.85,.05,.24),0,.29,2.2),r.add("trim",ge(d*1.1,.1+p*.7,.05),0,.38+p*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",Vn(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",Vn(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",ge(.5,.03,.03),0,.62,2.32),r.add("chrome",ge(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",ge(d*1.8,.2,.04),0,s(fn)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Vn(.115,.05,18),M,s(fn)-.13,2.32,Math.PI/2),r.add("head",Vn(.09,.05,18),M,s(fn)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",ge(.74,.014,.03),0,s(fn)+M,2.325)}else if(n==="Wisp")r.add("head",ge(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",ge(.56,.04,.24),M*d/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",ge(.46,.045,.085),M*d/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",ge(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let A=0;A<3;A++)r.add("trim",ge(.05,.035,.5),M*(i(-.9)-.06+A*.012),.56+A*.085,-.9,.12);let m=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",ge(.2,.035,.05),M*(S-.14),m-.03,t.front-.28),r.add("paint",ge(.14,.085,.1),M*S,m,t.front-.28,0,M*.2)}let f=i(Le),y=s(Le)-.16;if(r.add("trim",ge(f*1.8,.26,.05),0,y-.02,Le-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",Vn(.075,.05,16),M*(f-.2),y-.08+m,Le-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",ge(.15,.16,.04),M*(f-.2-m*.2),y,Le-.045);else{if(r.add("brake",ge(f*1.67,.085,.04),0,y+.02,Le-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",ge(.3,.05,.04),M,y-.08,Le-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",Vn(.07,.05,16),M*.62,y-.1,Le-.04,Math.PI/2)}r.add("chrome",ge(.44,.12,.02),0,y-.085,Le-.05),r.add("trim",ge(.34,.05,.02),0,y-.085,Le-.055),r.add("trim",ge(1.7,.14,.3),0,.36,Le+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",ge(.035,.13,.36),M,.31,Le);for(let M of[-.55,.55])r.add("chrome",Vn(.095,.2),M,.47,Le-.04,Math.PI/2),r.add("trim",Vn(.068,.02),M,.47,Le-.145,Math.PI/2);for(let[M,m]of yl)for(let S of[-1,1])r.add("trim",Vn(.25,.04,20),S*(m+.08),Dr,M,0,0,Math.PI/2),r.add("caliper",ge(.07,.14,.2),S*(m+.125),Dr+.15,M);if(n==="Comet"){let M=new qi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new Mr(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",ge(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",ge(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",ge(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",ge(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ge(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",ge(.19,.14,.09),m,1.65,.02),r.add("head",ge(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",ge(.36,.32,.04),m*1.02,.3,-1.92);let M=new si(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of yl)for(let S of[-1,1])r.add("trim",M,S*(i(m)-.01),Dr-.02,m)}else if(n==="Thumper"){let M=(m,S,A)=>{for(let T of[-1,1])for(let R=0;R<16;R++){let D=m+(S-m)*R/16,N=m+(S-m)*(R+1)/16,X=A(D),Z=A(N);r.add("trim",ge(.2,.012,Math.hypot(N-D,Z-X)+.012),T*.2,(X+Z)/2+.034,(D+N)/2,-Math.atan2(Z-X,N-D))}};M(t.front,fn-.06,s),M(t.glassTail,u,m=>l(m)-.03),r.add("paint",ge(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ge(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ge(2,.07,.26),0,s(Le)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ge(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",ge(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",ge(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",ge(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",ge(.88,.03,.04),0,2,M);r.add("caliper",ge(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",ge(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",Vn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new vs(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",ge(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",ge(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",ge(2,.34,.09),0,1.05,-2.1),r.add("trim",ge(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",Vn(.05,.72,10),m*.82,1.52,-.86),r.add("trim",Vn(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",Vn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",Vn(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",Vn(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",Vn(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",Vn(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",Vn(.05,.95,10),1,1.42,.78),r.add("trim",ge(.13,.13,.16),1,1.9,.82);let M=new si(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of yl)for(let S of[-1,1])r.add("trim",M,S*(i(m)-.01),Dr-.02,m);r.add("caliper",Vn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new si(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new qi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new Mr(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",m,S*.9,.96,-1.65),r.add("paint",Vn(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[Dr,-.08],[Dr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new wt(M,m)),x=new Lc(g,24);x.rotateZ(Math.PI/2);let v=MM(),w=t.spokes,b=new si(.29,.035,8,24);b.rotateY(Math.PI/2);for(let M of[-1,1]){v.add("rim",b,M*.19);for(let m=0;m<w*2;m++){let S=(Math.floor(m/2)/w+(m%2?.2:-.2)/w)*Math.PI*2;v.add("rim",ge(.035,.27,.15/w+.006),M*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}v.add("rim",Vn(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let S=new io(M,m,12,1,!0);return S.translate(0,m/2,0),S.rotateX(-Math.PI/2),S};return{lamp:y,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var SM=(n,t)=>new xe({color:new bt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,side:ze}),GR=SM(16738836,1.15),VR=SM(3120383,1.25),WR=new Oi({map:Is(),color:16722462,transparent:!0,opacity:0,blending:Bn,depthWrite:!1});function dg(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Vd({color:t,metalness:.75,roughness:.24,envMap:Hd.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var _M=85,$R=new yi({vertexColors:!0});function XR(n,t,e,i){let s=i.uSecond.value,r=new bt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new bt,c=(u,d,p=0,f=0,y=0,g=1)=>{let x=u.index?u.toNonIndexed():u.clone(),v=x.attributes.position.count,w=new Float32Array(v*3);l.set(d);for(let b=0;b<v;b++)l.toArray(w,b*3);if(d===e)for(let b=0,E=x.attributes.position;b<v;b++)dM(r.copy(l).lerp(s,gM(i,E.getX(b),E.getY(b),E.getZ(b)))).toArray(w,b*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(p,f,y),x.setAttribute("color",new pn(w,3)),a.push(x)};for(let[u,d]of Object.entries(n.body))o[u]!==void 0&&c(d,o[u],0,t.lift,0);for(let[u,d]of yl)for(let p of[-1,1]){let f=[p*d,Dr*t.wheel,u,t.wheel];c(n.tyre,1052948,...f),c(n.rim,13225430,...f)}let h=new Yt(po(a).scale(t.size||1,t.size||1,t.size||1),$R);return h.castShadow=!0,h.visible=!1,a.forEach(u=>u.dispose()),h}function pg(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?_M-10:_M);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function vh(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),mM(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function rr(n=15659509,t=!1,e="Comet"){let i=bM[e],s=zR[e]||=HR(e),r=new We,o=new We,a=i.size||1;r.add(o);let l=new We;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Vd({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=pM(c),u=new Yi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:NR,glass:xM,chrome:Hd,head:FR,brake:u,caliper:OR,rubber:vM};for(let[x,v]of Object.entries(s.body)){let w=new Yt(v,d[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let p=[],f=[];for(let[x,v]of yl)for(let w of[-1,1]){let b=new We,E=new We;b.position.set(w*v*a,Dr*i.wheel*a,x*a),b.scale.setScalar(i.wheel*a),b.add(E);let M=new Yt(s.tyre,vM);M.castShadow=!0;let m=new Yt(s.rim,Hd);f.push(m),E.add(M,m),r.add(b),p.push({hub:b,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let v=new We;v.position.set(x,.47,Le-.14),v.visible=!1,v.add(new Yt(s.flameOuter,GR),new Yt(s.flameInner,VR)),l.add(v),y.push(v)}let g=new Xi(WR.clone());if(g.position.set(0,s.lamp,Le-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new xe({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>XR(s,i,c.color,h),body:o,wheels:p,rims:f,flames:y,halo:g,skin:c,brake:u,shiny:[c,xM,Hd]},r}var ta={mass:1250,power:400,top:0,gears:[15,25,36,47,60,80],shift:.2,rear:1,front:.48,base:2.6,tall:.5,lag:.13,lazy:1,swing:1.05,grip:1.02,loose:1,tail:.96,soft:1,fill:1,drag:9e-4,glide:.2},Jn={Comet:{...ta,about:"All-rounder coupe: balanced, rear-wheel drive",need:null},Badger:{...ta,about:"Rally hatch: four-wheel drive, soft springs, at home on loose ground",mass:1180,power:395,top:-2,rear:.55,front:.55,base:2.5,tall:.58,lag:.17,loose:1.35,soft:1.35,need:{medal:1,wheels:3}},Arrow:{...ta,about:"Speedster: engine behind you, quick to turn and quick to slide",mass:1080,power:440,top:3,gears:[16,27,39,51,64,82],shift:.11,front:.42,base:2.55,tall:.4,lag:.09,lazy:.88,swing:.92,grip:1.01,loose:.9,tail:.9,soft:.65,need:{medal:3,wheels:8}},Thumper:{...ta,about:"Muscle car: huge pull, heavy nose, long slides",mass:1720,power:450,top:1,gears:[18,32,47,62,82],shift:.3,front:.55,base:2.8,tall:.55,lag:.18,lazy:1.18,swing:1.2,grip:.98,tail:.9,soft:1.3,need:{medals:4,wheels:14}},Wisp:{...ta,about:"Featherweight: sticks to corners, runs out of speed on straights",mass:760,power:360,top:-3,shift:.14,front:.47,base:2.35,tall:.4,lag:.08,lazy:.82,swing:.9,grip:1.1,loose:.85,soft:.6,need:{golds:5,wheels:24}},Pebble:{...ta,about:"Tiny bubble car: front-wheel drive, light, fills its nitro fast",mass:690,power:360,top:-3,gears:[14,23,33,44,57,78],shift:.18,rear:0,front:.6,base:2.05,tall:.55,lag:.12,lazy:.9,swing:1,grip:1.06,soft:1.25,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{...ta,about:"Monster pickup: two and a half tonnes, slow to turn, shrugs off barriers",mass:2600,power:385,top:-1,gears:[15,27,41,57,78],shift:.32,rear:.5,front:.54,base:3.2,tall:.85,lag:.25,lazy:1.35,swing:1.25,grip:.97,loose:1.4,tail:1,soft:1.7,need:{medals:11,wheels:32}}},mg=n=>dt(1-.27*(1250/n.mass)**1.2,.6,.9),ea={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Wd={Bronze:1,Silver:2,Gold:3},na=()=>{let n=xt.get("tour");return n&&typeof n=="object"?n:{}},wM=(n,t)=>{let e=Wd[n]||0;e>(xt.get("rank")||0)&&xt.set("rank",e);let i=na();t.startsWith("tour-")&&e>(i[t]||0)&&xt.set("tour",{...i,[t]:e})},EM=n=>Wd[n]||0,gg=n=>Object.keys(Wd).find(t=>Wd[t]===n)||"",qR=()=>Pr.reduce((n,t)=>n+(xt.get("wheels"+t)?.length||0),0),xg=n=>{let t=Jn[n].need;if(!t)return!0;let e=Object.values(na());return qR()>=t.wheels||t.medal&&(xt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},TM=n=>{let t=Jn[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Hi=26,yg=.115,AM=.74,YR=6,ZR=.45,JR=3,vg=.6,RM=1,KR=15,IM=16,CM=n=>{let t=Math.abs(n)/yg;return Math.sign(n)*(t<1?t*(1.5-.5*t*t):AM+(1-AM)/(1+(t-1)**2*.9))},jR=n=>dt(.62+1.25*n-1.02*n*n,.3,1),PM=n=>({front:n.front,wheel:0,yaw:0,steer:0,lead:0,spin:0,wide:0,out:0,slack:0,hold:1,gear:1,rpm:.1,shift:0,load:1,felt:0,feltSide:0});function LM(n,t,e,i,s){let r=Math.sin(n.h),o=Math.cos(n.h),a=n.vx*r+n.vz*o,l=n.vx*o-n.vz*r,c=Math.hypot(a,l),h=t.base*(1-t.front),u=t.base*t.front,d=t.gears,p=d.length;n.shift>0?n.shift-=s:n.gear<p&&n.rpm>.97&&a>d[n.gear-1]*.9?(n.gear++,n.shift=t.shift):n.gear>1&&a<d[n.gear-2]*(e.gas?.72:.8)&&(n.gear--,n.shift=t.shift*.5);let f=Math.max(0,a)/d[n.gear-1]*(1+n.spin*.5);n.rpm+=(dt(n.shift>0?f*.8:Math.max(f,e.gas?.22:.1),0,1.04)-n.rpm)*(1-Math.exp(-s*16));let y=0;e.gas&&n.shift<=0&&a>-.5&&(y=t.power/d[n.gear-1]*jR(n.rpm)*dt((e.top+1.5-a)/3,0,1));let g=e.gas?0:1.1+1.6*n.rpm;n.front+=(dt(t.front-n.felt/Hi*t.tall/t.base,.12,.9)-n.front)*(1-Math.exp(-s/t.lag));let x=t.grip*i.grip,v=n.front*n.load,w=(1-n.front)*n.load,b=x*Hi*v*(1-.22*(v/t.front-1)),E=x*Hi*w*(1-.22*(w/(1-t.front)-1)),M=0,m=0;e.gas&&(a<-.5?(M=b*.9,m=E*.9):(M=y*(1-t.rear),m=y*t.rear)),e.brake&&(a>1?(M-=b*.92*e.brake,m-=E*.8*e.brake):a>-11&&(M-=4,m-=4));let S=Math.max(0,m/Math.max(.1,E)-1),A=Math.max(0,M/Math.max(.1,b)-1);n.spin+=(dt(Math.max(S,A*.7)*1.6,0,1)-n.spin)*(1-Math.exp(-s*14)),M=dt(M,-b,b*.92),m=dt(m,-E,E*.92);let T=Math.sqrt(1-(M/Math.max(.1,b))**2*.8),R=Math.sqrt(1-(m/Math.max(.1,E))**2*.8);n.out=dt(n.out+(e.drift?s/(ZR+t.lag*1.8):-s/.45),0,1);let D=n.slack=n.out*n.out*(3-2*n.out);n.hold+=dt((e.hand&&a>8?.42:e.drift?t.tail:1)-n.hold,-1.5*s,2.2*s);let N=Math.sign(e.steer)!==Math.sign(n.steer)||!e.steer?7.5:se(7,3.7,dt(c/55,0,1));n.steer+=dt(e.steer-n.steer,-N*s/t.lazy,N*s/t.lazy);let X=Math.max(Math.abs(a),5),Z=Math.atan2(l+h*n.yaw,X);n.lead=Math.abs(a)>5?-Math.atan2(l,Math.abs(a)):0;let j=n.steer,K=n.yaw-n.feltSide/Math.max(8,c),ft=n.lead+K*se(.16,.06,D),F=dt((Math.abs(ft)-se(.13,.3,D))/se(.16,.22,D),0,2)*(e.help?1:.6);a>8&&Math.sign(j)!==-Math.sign(ft)&&(j-=Math.sign(ft)*F);let W=se(vg*.8,yg*1.12,dt((Math.abs(a)-3)/15,0,1)),tt=dt((a>3?Z:0)+dt(j,-1,1)*W,Math.abs(n.lead)>.2?-RM:-vg,Math.abs(n.lead)>.2?RM:vg);n.wheel+=dt(tt-n.wheel,-7*s,7*s);let H=n.wheel-Z,rt=-Math.atan2(l-u*n.yaw,X),U=n.hold*se(1-n.spin*.35*t.rear,1,D),Y=b*T*CM(H),yt=E*1.06*R*U*CM(rt);n.wide=dt((Math.abs(H)/yg-1)*2,0,1);let lt=M*Math.cos(n.wheel)+m-Y*Math.sin(n.wheel);e.hand&&a>8&&(lt-=E*.16),e.gas&&a>-.5&&(lt+=((e.nitro?KR:0)+(e.push||0))*dt((e.top-a)/6,0,1)),lt-=Math.sign(a)*(t.drag*a*a+(Math.abs(a)>.3?.35+g:0))+i.slope*9+(e.nitro?0:i.drag*a),a>e.top&&(lt-=(a-e.top)*1.4);let vt=Y*Math.cos(n.wheel)+yt+i.bank+D*YR*dt(n.lead/.3,-1,1)*dt(a/25,0,1)*i.grip,Et=(h*Y-u*yt)/(t.swing*t.base*t.base*.25),Rt=dt((Math.abs(a)-2.5)/4,0,1);if(n.yaw+=(Et-K*(se(e.help?7:4.5,3,D)+D*Math.abs(K)*JR))*s*Rt,n.yaw=se(a*Math.tan(n.wheel)/t.base,n.yaw,Rt),n.h+=n.yaw*s,n.vx+=(lt*r+vt*o)*s,n.vz+=(lt*o-vt*r)*s,Rt<1){let Gt=Math.sin(n.h),Qt=Math.cos(n.h),_t=n.vx*Gt+n.vz*Qt,Pt=(n.vx*Qt-n.vz*Gt)*Rt;n.vx=_t*Gt+Pt*Qt,n.vz=_t*Qt-Pt*Gt,!e.gas&&!e.brake&&Math.abs(_t)<.25&&(n.vx=n.vz=0)}let Tt=Math.hypot(n.vx,n.vz);if(e.drift&&Tt>1&&Math.abs(n.lead)>.08){let Gt=Math.abs(vt*Math.sin(n.lead))*t.glide*s;n.vx+=n.vx/Tt*Gt,n.vz+=n.vz/Tt*Gt}n.felt=lt,n.feltSide=vt}var rs=6.5,$d=2.7,yh=5.2,ia=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function DM({S:n}){let e=6*Ue,i=Math.floor((n.length-1)/6)+1,s=5.2,r=2e-9,o=ia(n.map(h=>h.curve),3),a=Array.from({length:i+4},(h,u)=>o[dt((u-2)*6,0,n.length-1)]),l=new Array(i+4).fill(0),c=h=>a[h]+(l[h-1]-2*l[h]+l[h+1])/(e*e);for(let h=0;h<420;h++)for(let u=2;u<i+2;u++){let d=(c(u-1)-2*c(u)+c(u+1))/(e*e)+r*l[u];l[u]=dt(l[u]-d*e**4/6.5,-s,s)}return ia(n.map((h,u)=>{let d=u/6+2,p=Math.floor(d),f=d-p;return se(l[p],l[Math.min(p+1,i+3)],f*f*(3-2*f))}),4)}function _g({S:n,biome:t},e,{top:i,corner:s,brake:r}){let o=t.slick||1,a=n.map((l,c)=>Math.min(i,Math.sqrt(s*o*(l.patch?.8:1)/Math.max(Math.abs(e[c]),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+2*r*o*Ue));return a}function Xd(n,t,e){let{S:i,start:s}=n,{top:r,accel:o}=e,a=_g(n,t,e);a[s]=0;for(let l=s+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*o*Math.max(.05,1-(a[l-1]/(r+3))**1.5)*Ue));return a}function qd({S:n,start:t},e){let i=new Array(n.length).fill(0);for(let s=t+1;s<n.length;s++)i[s]=i[s-1]+Ue/Math.max(3,(e[s]+e[s-1])/2);return i}function NM(n,t,e){let{S:i}=t,s=i.length,r=h=>h*h*(3-2*h),o=e.map((h,u)=>se(n.lane,dt(h*n.width+n.habit,-5.6,5.6),r(dt((u-t.start-4)/70,0,1)))),a=(h,u,d,p)=>{for(let f=-d;f<=p;f++){let y=h+f;y<0||y>=s||(o[y]=se(o[y],u,r(dt(1-(f<0?-f-3:f-3)/((f<0?d:p)-3),0,1))))}};for(let h of t.pads){let u=i[h.i],d=(h.x-u.pos.x)*u.r.x+(h.z-u.pos.z)*u.r.z;Math.abs(d-o[h.i])<n.pads&&a(h.i,d,34,26)}for(let h of t.hazards){let u=o[h.i]>=h.off?1:-1,d=3.2;Math.abs(o[h.i]-h.off)>d||a(h.i,Math.abs(h.off+u*d)<6?h.off+u*d:h.off-u*d,34,24)}let l=i.map((h,u)=>[h.pos.x+h.r.x*o[u],h.pos.z+h.r.z*o[u]]),c=l.map((h,u)=>{let d=l[Math.min(u,s-2)],p=l[Math.min(u,s-2)+1];return Math.atan2(p[0]-d[0],p[1]-d[1])});n.plan={line:o,h:c,bend:ia(c.map((h,u)=>u?Pe(c[u-1],h)/Ue:0),4),pull:t.biome.gravity||30},n.run=null}function QR(n,t,e){let i=u=>({top:Math.min(60,57*u**.3),corner:26*u,brake:15*u**.6,accel:15.5*u**.25}),s=.08,r=2.6,o,a,l=ia(n.plan.bend,3);for(let u=0;u<13;u++){let d=Math.sqrt(s*r);o=Xd(t,l,i(d)),a=qd(t,o),a[t.finish]>e?s=d:r=d}let c=Math.sqrt(s*r),h=e/a[t.finish];n.run={goal:e,v:o,times:a.map(u=>u*h),...i(c),grip:26*c*(t.biome.slick||1)}}var Nr=(n,t)=>{let e=dt(Math.floor(t),0,n.length-2);return se(n[e],n[e+1],t-e)},Mg=n=>Math.random()<n;function bg(n,t,e=t.start,i=!1){FM(n,t),Object.assign(n,{at:e,i:Math.floor(e),dodge:0,dodgeV:0,v:i?Nr(n.run.v,e):0,slip:0,slipV:0,nose:0,push:0,y:null,vy:0,air:!1,out:0,goal:Nr(n.run.times,e),late:i?0:n.asleep*Math.random(),tank:.3,nitro:0,tow:0,oops:0,wide:0,pass:null,cover:0,sliding:0,feint:0,chasing:!1,braking:!1})}function FM(n,t){let e=n.finishTime/(n.form||1);if(n.run&&Math.abs(n.run.goal-e)<.01)return;let i=n.run?dt(n.goal-Nr(n.run.times,n.at),-1.5,1.5):0;QR(n,t,e),n.goal=Nr(n.run.times,n.at)+i}function OM(n,t,e,i){FM(n,e);let{S:s}=e,{plan:r,run:o}=n,a=Nr(r.line,n.at),l=a+n.dodge,c=j=>Nr(r.bend,Math.min(s.length-2,n.at+n.v*j/Ue)),h=t.find(j=>j.who==="you"),u=h?(n.at-h.at)*Ue:0,d=dt((.95-(Math.max(n.at,h?.at||0)-e.start)/(e.finish-e.start))/.15,0,1);if(n.goal+=i*(1-Math.sign(u)*dt((Math.abs(u)-30)/1200,0,.08)*d),n.late>0){n.late-=i;return}let p=n.goal-Nr(o.times,n.at),f=Nr(o.v,Math.min(s.length-2,n.at+1+n.v*.12/Ue))*(1+dt(p*.04,-.08,.07)),y=0,g=j=>(j.at-n.at)*Ue,x=null,v=99,w=!1;n.tow=0;for(let j of t){if(j.who===n)continue;let K=g(j),ft=j.off-l;K<-20||K>45||(K>3&&K<20&&Math.abs(ft)<1.9&&n.v>28&&j.v>24&&(n.tow=1),K>0&&K<v&&Math.abs(ft+(j.side||0)*.3)<2.4&&(v=K,x=j))}n.pass&&((n.pass.time-=i)<0||g(n.pass.who)<-yh||g(n.pass.who)>50)&&(n.pass=null);let b=x?f-x.v:0;if(x&&!n.pass&&!n.oops&&b>.4&&v<9+b*1.8+n.v*.12){let j=W=>Math.abs(W)>rs?99:Math.abs(W-Nr(r.line,n.at+n.v*.8/Ue))*.6+Math.abs(W-l)*.4+t.reduce((tt,H)=>tt+(H.who!==n&&H!==x&&Math.abs(g(H))<16&&Math.abs(H.off-W)<$d?8:0),0)+e.hazards.reduce((tt,H)=>tt+(!H.hit&&H.i>n.at&&(H.i-n.at)*Ue<n.v*1.6&&Math.abs(H.off-W)<3?9:0),0),[K,ft]=[-1,1].map(W=>({s:W,cost:j(x.off+W*$d)})),F=K.cost<ft.cost?K:ft;F.cost<8&&(n.pass={who:x,s:F.s,time:3.5})}if(n.pass){let j=t.find(K=>K.who===n.pass.who.who);j&&(n.pass.who=j,y=dt(j.off+n.pass.s*$d,-rs,rs)-a)}x&&v<yh+1.5+Math.max(0,n.v-x.v)*.7&&(f=Math.min(f,Math.max(0,x.v+(v-yh-.6)*1.6))),n.cover-=i,h&&!n.pass&&u>8&&u<24&&h.v>n.v+.5&&Math.abs(h.off-l)>.8&&n.cover<-3.5&&Math.abs(c(.8))<.006&&(n.cover=Mg(n.guard)?1.3:-1),n.cover>0&&h&&u>yh+1.5&&(y=dt(h.off-a,n.dodge-2,n.dodge+2)*.8);let E=c(.38),M=n.v*n.v*Math.abs(E)/o.grip,m=Math.sign(E),S=dt((n.v-17)/14,0,1);!n.sliding&&M>.8&&Math.abs(E)>n.brave&&S>.2&&!n.air?(n.sliding=m,!n.oops&&Mg(n.slips*(u>0&&u<14?2.5:1))&&(n.oops=1.2,n.wide=m)):n.sliding&&(M<.5||Math.abs(E)<n.brave*.6||m!==n.sliding)&&(n.sliding=0);let A=c(.95);n.feint=n.flick&&!n.sliding&&n.v*n.v*Math.abs(A)/o.grip>.95&&Math.abs(E)<.004?-Math.sign(A)*.13:0;let T=n.sliding?n.sliding*n.slide*S*dt(M,.75,1.1)*(n.oops?1.25:1):n.feint;n.slipV+=((n.air?n.slip:T)-n.slip)*24*i-n.slipV*6.4*i,n.slip+=n.slipV*i,n.oops>0&&(n.oops=Math.max(0,n.oops-i),y=-n.wide*3.4,f*=.86),Math.abs(n.slip)>.12&&(n.tank=Math.min(1,n.tank+i*.2)),n.nitro>0?n.nitro-=i:n.tank>.5&&n.v>25&&n.at<e.finish&&!n.oops&&p>-.6&&[.2,.7,1.2,1.7].every(j=>Math.abs(c(j))<.005)&&(p>.25||h&&Math.abs(u)<40)&&Mg(i*1.6)&&(n.nitro=1.1,n.tank-=.5),n.chasing=n.nitro>0,n.chasing&&(f=f*1.03+5),n.tow&&(f+=2.5);for(let j of e.pads)Math.abs(j.i-n.at)<1.2&&Math.hypot(j.x-n.x,j.z-n.z)<3&&n.nitro<.5&&(n.nitro=.6);let R=dt(a+y,-rs,rs);for(let j of t){if(j.who===n||Math.abs(g(j))>yh+1)continue;let K=l<j.off||l===j.off&&n.lane<0?-1:1,ft=j.off+K*$d;(K<0?R>ft:R<ft)&&(R=ft,Math.abs(R)>rs&&(w=!0))}for(let j of e.hazards)if(!j.hit&&j.i>n.at-1&&(j.i-n.at)*Ue<Math.max(16,n.v*.9)&&Math.abs(R-j.off)<3){let K=Math.abs(l-j.off)>1?Math.sign(l-j.off):j.off>0?-1:1;R=Math.abs(j.off+K*3.1)<rs+.3?j.off+K*3.1:j.off-K*3.1}R=dt(R,-rs,rs),w&&(f-=3),n.out&&(n.out+=i,R=l<0?-rs:rs,f=Math.max(0,n.v-1.7),n.sliding=0);let D=n.air||n.v<4?0:1;n.dodgeV+=dt((R-a-n.dodge)*5-n.dodgeV*4.2,-15,15)*i*D,n.dodge+=n.dodgeV*i*(n.v<4?n.v/4:1);let N=a+n.dodge-dt(a+n.dodge,-rs-.6,rs+.6);N&&(n.dodge-=N,n.dodgeV*N>0&&(n.dodgeV=0)),n.nose+=(Math.atan2(n.dodgeV,Math.max(12,n.v))-n.nose)*Math.min(1,i*9),n.at>e.finish&&(f=Math.min(f,Math.sqrt(Math.max(0,(s.length-5-n.at)*Ue*2*17))));let X=o.accel*1.1*Math.max(.08,1-(n.v/(o.top+4))**1.5)+(n.nitro>0?9:0)+(n.tow?3:0),Z=n.air?0:dt((f-n.v)*8,n.at>e.finish?-26:-20,X);n.push+=(Z-n.push)*Math.min(1,i*18),n.v=Math.max(0,n.v+Z*i),n.at=Math.min(s.length-2.001,n.at+n.v*i/(Ue*Math.max(.6,1-l*s[n.i].curve))),n.i=Math.floor(n.at)}function UM(n,t){n.v*=t,n.slipV+=(Math.random()<.5?-1:1)*2.2,n.nitro=0,n.oops=Math.max(n.oops,.3)}function Yd(n,t){let e=null,i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>25)return null;for(let r of[1.15,-1.15])for(let o of[1.15,-1.15]){let a=i+Math.sin(n.h)*r-Math.sin(t.h)*o,l=s+Math.cos(n.h)*r-Math.cos(t.h)*o,c=Math.hypot(a,l),h=2-c;h>0&&(!e||h>e.deep)&&c>.01&&(e={nx:a/c,nz:l/c,deep:h})}return e}function Mh(n,t,e,i,s,r){let o=t.S[n.i];n.v=Math.max(0,n.v+e*o.t.x+i*o.t.z),n.dodgeV+=e*o.r.x+i*o.r.z;let a=l=>dt(l,-.05,.05);n.dodge+=a(s*o.r.x+r*o.r.z),n.at=dt(n.at+a(s*o.t.x+r*o.t.z)/Ue,0,t.S.length-2.001)}var Sg=[{name:"Apex Annie",medal:"Gold",ease:1.08,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:58,corner:26,accel:16,lane:3.6,width:1,habit:0,pads:4.5,slide:.3,brave:.017,slips:.012,guard:.75,flick:!1,asleep:.12},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56,corner:22,accel:14,lane:-3.6,width:.86,habit:-.4,pads:3,slide:.46,brave:.015,slips:.035,guard:.35,flick:!1,asleep:.25},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:51,corner:18,accel:12,lane:0,width:.7,habit:.5,pads:2,slide:.6,brave:.011,slips:.07,guard:.1,flick:!0,asleep:.4}];function kM(n){return Sg.map(t=>{let e=rr(t.paint,!1,t.body);return vh(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,mass:Jn[t.body].mass,times:[],at:0,i:0,x:0,z:0,v:0,dodge:0,dodgeV:0,slip:0,nose:0,clock:0}})}var tC=n=>ia(n.S.map(t=>t.curve),7),eC=(n,t)=>qd(n,Xd(n,t,{top:57,corner:26,brake:14,accel:15}))[n.finish]*.994;function BM(n,t){let e=tC(t),i=eC(t,e),s=DM(t);for(let r of n){r.times=qd(t,Xd(t,e,{...r,brake:16}));let o=i*r.ease/r.times[t.finish];r.times=r.times.map(a=>a*o),r.finishTime=r.times[t.finish],NM(r,t,s)}t.safe=_g(t,ia(n[0].plan.bend,3),{top:99,corner:27,brake:15})}function zM(n){for(let t of n)t.luck=1+(Math.random()-.5)*.036}var nC={Gold:.972,Silver:.99,Bronze:1.018},iC={Gold:.985,Silver:1.01,Bronze:1.04};function wg(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(r.ease/iC[r.medal],r.finishTime/(s*nC[r.medal]*(r.luck||1)));return s/i}function Eg(n,t){for(let e of n)bg(e,t),Tg(e,t,0),_h(e,t)}function HM(n,t,e){bg(n,t,e,!0),Tg(n,t,0),_h(n,t)}function GM(n,t,e,i){let s=n.map(r=>({who:r,at:r.at,off:se(r.plan.line[r.i],r.plan.line[r.i+1],r.at-r.i)+r.dodge,v:r.v,side:r.dodgeV}));i&&s.push({who:"you",...i});for(let r of n)OM(r,s,t,e);n.forEach((r,o)=>{for(let a of n.slice(o+1)){let l=Math.abs(r.at-a.at)<3&&Yd(Zd(r),Zd(a));if(!l)continue;let{nx:c,nz:h,deep:u}=l,d=a.mass/(r.mass+a.mass);Mh(r,t,c*2.4*d,h*2.4*d,c*u*d*.5,h*u*d*.5),Mh(a,t,-c*2.4*(1-d),-h*2.4*(1-d),-c*u*(1-d)*.5,-h*u*(1-d)*.5)}});for(let r of n)Tg(r,t,e),_h(r,t)}var Zd=n=>({x:n.x,z:n.z,h:n.car.rotation.y});function VM(n,{S:t}){let e=t[n.i],i=t[n.i+1],s=n.at-n.i;return se(e.y,i.lift<e.lift-1?e.y:i.y,s)+Zn(e,se(n.plan.line[n.i],n.plan.line[n.i+1],s)+n.dodge)}function Tg(n,t,e){let i=VM(n,t);if(n.y===null||!e){n.y=i,n.vy=0,n.air=!1;return}n.y>i+.25||n.air&&n.y+n.vy*e>i?(n.air=!0,n.vy-=n.plan.pull*e,n.y=Math.max(i,n.y+n.vy*e)):(n.vy=dt((i-n.y)/e,-20,15),n.y=i,n.air=!1)}function _h(n,t){let{S:e}=t,i=n.i=dt(Math.floor(n.at),0,e.length-2),s=n.at-i,r=e[i],o=e[i+1],a=n.plan,l=se(a.line[i],a.line[i+1],s)+n.dodge,c=n.car.userData;n.clock=se(n.times[i],n.times[i+1],s),n.x=se(r.pos.x+r.r.x*l,o.pos.x+o.r.x*l,s),n.z=se(r.pos.z+r.r.z*l,o.pos.z+o.r.z*l,s),n.car.position.set(n.x,n.y,n.z);let h=n.air?n.vy/Math.max(20,n.v)*.6:Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/Ue,u=se(a.bend[i],a.bend[i+1],s);n.skew=n.nose+n.slip,n.car.rotation.set(-Math.atan(h),a.h[i]+Pe(a.h[i],a.h[i+1])*s+n.skew,n.air?0:Math.atan(r.bank)),c.body.rotation.z=dt(n.v*n.v*u/Hi,-1,1)*.08,c.body.rotation.x=-dt(n.push/Hi,-1,1)*.06,n.braking=n.push<-5&&n.v>1,c.brake.emissiveIntensity=n.braking?3.4:2,c.halo.visible=n.braking;for(let d of c.wheels)d.spin.rotation.x=n.at*Ue/.52,d.front&&(d.hub.rotation.y=dt(u*9-n.slip*1.1,-.5,.5))}var Jd=7,Kd=n=>[+n.at.toFixed(3),+n.dodge.toFixed(2),+n.skew.toFixed(3),+(n.y||0).toFixed(2),+n.v.toFixed(1),+n.push.toFixed(1),+n.chasing];function Ag(n,t,[e,i,s,r,o,a,l]){Object.assign(n,{at:e,dodge:i,dodgeV:0,nose:0,slip:s,y:r,v:o,push:a,chasing:l>.5,air:!1}),_h(n,t)}function WM(n,t,e){let i=n.times[n.i]>e?t.start:n.i;for(;i<t.S.length-2&&n.times[i+1]<=e;)i++;let s=Math.min(t.S.length-2.001,i+dt((e-n.times[i])/Math.max(.001,n.times[i+1]-n.times[i]),0,1));Object.assign(n,{at:s,i,dodge:0,dodgeV:0,nose:0,slip:0,push:0,chasing:!1,v:e>0&&s<t.S.length-3?Ue/Math.max(.01,n.times[i+1]-n.times[i]):0}),n.y=VM(n,t),_h(n,t)}var ks=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Us="week",Sh=2;function bh(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var Rg=null;function Qd(n=bh()){if(Rg?.week===n)return Rg;let t=He(nn("week "+n)),e=He(nn("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(uh(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Pd(t)));return Rg={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var sa=n=>n.k===Us?Qd(n.week):ks[n.k],wh={Relaxed:.93,Normal:1,Expert:1.05},$M=[10,7,5,3],ra="You",Cg=(n,t)=>({k:n,...n===Us&&{week:bh()},level:t,race:0,points:Object.fromEntries([ra,...Sg.map(e=>e.name)].map(e=>[e,0])),last:[]}),tp=n=>n.k===Us?sa(n).tracks[n.race]:`tour-${ks[n.k].tracks[n.race]}${ks[n.k].how||""}`,Ml=n=>n.race>=sa(n).tracks.length,sC={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function XM(n,t){let[e,i]=sC[t.medal],s=He(nn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*wh[n.level]}function qM(n,t){t.forEach((e,i)=>{n.points[e]+=$M[i]}),n.last=t,n.race++,xt.set("cupNow",Ml(n)?null:n)}var Ig=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:$M[n.last.indexOf(t)]||0})),oa=()=>{let n=xt.get("cups");return n&&typeof n=="object"?n:{}};function YM(n,t){if(n.k===Us){let s=ZM(),r=t===1&&s.place!==1;return n.week<s.week?!1:(xt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=oa(),i=ks[n.k].name;t<(e[i]||9)&&xt.set("cups",{...e,[i]:t})}function ZM(){let n=xt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===bh()?{week:n.week,place:n.place,won:t}:{week:bh(),place:0,won:t}}function ep(){let n=xt.get("cupNow"),t=n&&(ks[n.k]||n.k===Us&&n.week===bh())&&wh[n.level]&&Cg(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ml(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var jd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function JM(n){let t=oa(),e=ep(),i=ZM(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Us,Qd()],...ks.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Us?o.tracks.map(f=>{let y=Ms(f);return`${Yo(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(f=>`${(o.how==="s"?B0(Pi[f-1][1]):Ee[Pi[f-1][1]]).emoji} ${Pi[f-1][0]}`).join(", ");let u=t[o.name],d=u?`${jd[u]||""} Best: ${s(u)}`:`Win it for ${o.prize} paint`,p=`${i.place?`${jd[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${Sh} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Us?p:d,a.type="button",a.className="cuppick"+(r===Us?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var KM=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],rC=[14723374,12174550,12154431];function jM(n){let t=null,e=0,i=new J;function s(){t=new We,KM.slice(0,3).forEach(({x:o,h:a},l)=>{Ii(3.7,a,5.6,1778227,o,a/2,0,t),Ii(3.8,.12,5.7,rC[l],o,a-.04,0,t);let c=fo(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:u,car:d},p)=>{let{x:f,h:y,z:g=0}=KM[p],x=new J(f,y+.02,g).applyAxisAngle(new J(0,1,0),c).add(t.position);u?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Eh=20,np=["TV","Chase","Low","Above","Free"],QM=["roadside","low","roadside","above","front","roadside","chase","circle"],n_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.flatMap(Kd)],t_=10,e_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function i_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,d=0,p=0,f=new J,y=new J;function g(b,E,M){let m=Math.max(0,E),S=1/0;for(let A=m;A<=Math.min(t.n,M);A++){let T=t.S[A].pos,R=(T.x-b[0])**2+(T.z-b[2])**2;R<S&&(S=R,m=A)}return m}let x=(b,E=b.i)=>{let M=t.S[E];return(b.x-M.pos.x)*M.r.x+(b.z-M.pos.z)*M.r.z};function v(b){let E=n.position,M=g([E.x,0,E.z],b.i-10,b.i+10),m=t.S[M],S=x(E,M),A=S-dt(S,-ne-.3,ne+.3);E.x-=m.r.x*A,E.z-=m.r.z*A,E.y=Math.max(E.y,m.y+Zn(m,S)+.5)}function w(b,E,M){h-=M;let m=c==="roadside"&&b.i>p&&Math.hypot(f.x-b.x,f.z-b.z)>46;if(h>0&&!m)return c;let S=A=>t.S.slice(b.i,b.i+A).some(T=>T.tunnel);if(c=QM[l++%QM.length],h=4.2+l*7%5*.4,u=b.h,c==="roadside"){let A=b.i+Math.round(dt(E*1.5,24,88)/Ue),T=l%4<2?1:-1,R=0,D=0;for(let N=0;N<24&&!D;N++){let X=A+(N>>1)*2,Z=N%2?-T:T;!t.beside.some(([j,K,ft])=>K===Z&&Math.abs(j-X)<=ft)&&!t.S.slice(Math.max(0,X-30),X+4).some(j=>j.lift)&&(R=X,D=Z)}if(!D||R>t.n-3||S(R-b.i+14))c="low";else{let N=t.S[R],X=D*(ne+2.6);f.set(N.pos.x+N.r.x*X,N.pos.y+Zn(N,X)+1.8+l%3*.9,N.pos.z+N.r.z*X),p=R,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Eh)},load(b){({track:t,path:e,tape:i=null,hits:s=[]}=b),l=0,this.seek(0)},seek(b){r=dt(b,0,this.length),a=0,h=0;let E=Math.floor(r*Eh);o=i?i[E][0]:g(e[E],0,t.n)},play(b){return this.paused?!1:r>=this.length?(a+=b)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+b*this.speed),!1)},pose(b,E){let M=Math.min(e.length-2,Math.floor(r*Eh)),m=dt(r*Eh-M,0,1),S=F=>e[dt(F,0,e.length-1)],[A,T,R,D]=[M-1,M,M+1,M+2].map(S),N=Math.hypot(R[0]-T[0],R[2]-T[2])>12;b.x=N?T[0]:e_(A[0],T[0],R[0],D[0],m),b.z=N?T[2]:e_(A[2],T[2],R[2],D[2],m),b.y=N?T[1]:se(T[1],R[1],m),b.h=T[3]+Pe(T[3],R[3])*m,b.flair=b.slack=0;let X=r>=this.length||N?0:Eh;if(b.vx=(R[0]-T[0])*X,b.vz=(R[2]-T[2])*X,b.vy=(R[1]-T[1])*X,!i)return b.i=o=g(T,o-2,o+12),b.drifting=b.air=!1,b.boost=b.steer=b.charge=0,null;let Z=i[M],j=i[M+1]||Z,K=F=>se(Z[F],j[F],m);b.i=Z[0],b.drifting=!!Z[1],b.boost=Z[2],b.air=!!Z[3],b.steer=K(4),b.charge=Z[5],b.lead=K(6),E.roll=K(7),E.pitch=K(8),E.y=K(9);let ft=Z.slice(t_).map((F,W)=>K(t_+W));return Array.from({length:ft.length/Jd},(F,W)=>ft.slice(W*Jd,(W+1)*Jd))},hitsSoFar:()=>s.filter(b=>b.at<=r),film(b,E){let M=Math.hypot(b.vx,b.vz),m=n.aspect<1?1.35:1;u+=Pe(u,b.h)*(1-Math.exp(-7*E)),d+=E*.3;let S=(R,D,N)=>n.position.set(b.x+Math.sin(R)*D*m,b.y+N,b.z+Math.cos(R)*D*m),A=50;y.set(b.x,b.y+.8,b.z);let T=this.shot==="TV"?w(b,M,E):this.shot.toLowerCase();if(T==="roadside")n.position.copy(f),A=dt(Math.atan(5.5*m/Math.max(4,f.distanceTo(y)))*115,12,62);else if(T==="chase")S(u+Math.PI,7.4,2.7),y.y+=.5,A=62;else if(T==="low")S(u+Math.PI*(x(b)>0?1.2:.8),5,.75),y.x+=Math.sin(b.h)*3,y.z+=Math.cos(b.h)*3,A=66;else if(T==="front")S(u+.35,6.4,1.3),A=56;else if(T==="above")S(u+Math.PI*.85,19,15),A=44;else if(T==="circle")S(d,9.5,2.6),A=52;else{let{yaw:R,up:D,far:N}=this.free,X=Math.cos(D)*N;n.position.set(b.x+Math.sin(R)*X,b.y+.7+Math.sin(D)*N,b.z+Math.cos(R)*X)}["chase","low","front","circle"].includes(T)&&v(b),n.lookAt(y),n.fov=A,n.updateProjectionMatrix()}}}async function s_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(p=>s.toBlob(p,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(p){if(p.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var _l={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},r_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,o_=()=>Object.fromEntries(Object.entries(_l).map(([n,[,t]])=>[n,[...t]])),os=o_();{let n=xt.get("keys");n&&Object.keys(_l).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>r_.test(e)))&&(os=Object.fromEntries(Object.keys(_l).map(t=>[t,n[t].slice(0,2)])))}var ip=n=>Object.keys(os).find(t=>os[t].includes(n));function a_(n,t){if(!r_.test(t))return!1;let e=os[n][0],i=ip(t);return i===n?os[n].sort((s,r)=>(r===t)-(s===t)):(i&&(os[i]=os[i].filter(s=>s!==t),os[i].length||(os[i]=[e])),os[n][0]=t),xt.set("keys",os),!0}function l_(){os=o_(),xt.drop(n=>n==="keys")}var c_=null,h_=async()=>{try{c_=await navigator.keyboard?.getLayoutMap?.()}catch{}},Pg={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},oC=n=>(!Pg[n]||Pg[n].length===1&&!n.startsWith("Arrow"))&&c_?.get(n)?.toUpperCase()||Pg[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Kn=n=>[...new Set(os[n].map(oC))];var f_="BOOTSPRINT1.",Fr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Th=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},bl=(n,t,e=()=>!1)=>{let i={...Th(n)};for(let[s,r]of Object.entries(Th(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Fr(r)&&(i[s]=Fr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Lg=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),Sl={tour:bl,drifts:bl,stats:bl,eventWins:bl,cups:(n,t)=>bl(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!Fr(t.won)||!Fr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>Lg(n,t,e=>typeof e=="string"&&!!Ls(e)).slice(0,8),badges:(n,t)=>Lg(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Fr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of Pr)Sl["events"+n]=(t,e)=>bl(t,e,i=>i.startsWith("trial")),Sl["wheels"+n]=(t,e)=>Lg(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...Pr.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])Sl[n]=(t,e)=>Fr(e)?Fr(t)?Math.max(t,e):e:t;var aC=new RegExp(`^(?:${xh})$`),sp=2,d_=n=>Object.fromEntries(Object.entries(Th(n)).filter(([t])=>!t.startsWith("trial")));function p_(){if(xt.get("drive")!==sp){xt.set("drive",sp),xt.drop(n=>n==="pace"||/^best[2-4]?\./.test(n));for(let n of Pr){let t=xt.get("events"+n);t&&xt.set("events"+n,d_(t))}}}async function m_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var u_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},lC=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function g_(){let n={drive:sp,best:{}};for(let e in Sl){let i=xt.get(e);i!==null&&(n[e]=i)}for(let e of xt.names())if(e.startsWith("best5.")&&!e.includes("practice")){let i=xt.get(e);Fr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return f_+(typeof CompressionStream=="function"?"z"+u_(await m_(t,new CompressionStream("deflate-raw"))):"p"+u_(t))}async function x_(n){let t=new RegExp(`${f_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=lC(t[2]);if(t[1]==="z"&&(s=await m_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Th(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}if(e.drive!==sp){e.best={};for(let s of Pr)e["events"+s]=d_(e["events"+s])}for(let s in Sl)if(e[s]!==void 0&&e[s]!==null){let r=Sl[s](xt.get(s),e[s]);r!=null&&xt.set(s,r)}let i=0;for(let[s,r]of Object.entries(Th(e.best)).slice(0,1e3)){if(!aC.test(s)||!Array.isArray(r)||!r.every(Fr)||r[0]<12||r.length>8)continue;let o=xt.get("best5."+s);o&&o.time<=r[0]||(xt.set("best5."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var cC=80,hC=5,Dg=60,v_=60,Ng=n=>({id:n,score:0,chain:0,metres:0,gap:0,far:0,top:0}),wl=n=>Math.min(hC,1+Math.floor(n.metres/cC));function y_(n,t,e){let i=Math.hypot(t.vx,t.vz),s=t.i>=n.far-2;if(n.far=Math.max(n.far,t.i),t.drifting&&!t.air){if(s){let r=.15+.85*t.worth;n.chain+=Math.sin(dt(Math.abs(t.lead),0,1.2))*i*e*14*dt(i/45,.4,1.2)*r,n.metres+=i*e*r}n.gap=0}else n.chain&&!t.air&&(n.gap+=Math.max(5,i)*e)}function M_(n){let t=Math.round(n.chain*wl(n));return n.score+=t,n.top=Math.max(n.top,t),n.chain=n.metres=n.gap=0,t>=v_?t:0}function __(n){let t=Math.round(n.chain*wl(n));return n.chain=n.metres=n.gap=0,t>=v_?t:0}var El=[["Gold",9e3],["Silver",5500],["Bronze",2500]],Ah=n=>El.find(([,t])=>n>=t)?.[0]||"",Tl=()=>{let n=xt.get("drifts");return n&&typeof n=="object"?n:{}};function b_(n){let t=Tl();n.score>(t[n.id]||0)&&xt.set("drifts",{...t,[n.id]:n.score})}var jn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),w_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Mi=()=>w_(new Date),uC=()=>{let n=new Date;return n.setDate(n.getDate()-1),w_(n)};function Fg(){let n=xt.get("streak");return n&&(n.day===Mi()||n.day===uC())?n.n|0:0}function E_(){let n=xt.get("streak");if(n?.day===Mi())return n.n|0;let t=Fg()+1;return xt.set("streak",{day:Mi(),n:t}),t}function T_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Og(n){let t=new RegExp(`^#race=(${xh}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!Ls(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Al(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function A_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var aa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},S_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function R_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",p=[`\u{1F525} ${S_(l,"drift boost")}`,c?`\u{1F4A5} ${S_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${aa[r||""]} ${jn(s)}, ${o} place`,a.map(f=>aa[f]).join(""),p.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var D_=n=>{let t=xt.get(n);return t&&typeof t=="object"?t:{}},Rl=D_("stats"),rp=D_("goals"),Cl=!1;function op(){let n=Mi();return rp.day!==n&&(rp={day:n,n:{},done:[]}),rp}var Ug=!1,kg=n=>{Ug=n};function Ze(n,t=1){if(Ug)return;let e=op();Rl[n]=(Rl[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Cl=!0}function or(n,t){if(Ug)return;let e=op();t>(Rl[n]||0)&&(Rl[n]=t,Cl=!0),t>(e.n[n]||0)&&(e.n[n]=t,Cl=!0)}function Ur(){!Cl||Ur.off||(Cl=!1,xt.set("stats",Rl),xt.set("goals",rp))}function Bg(){Cl=!1,Ur.off=!0}var Ae=n=>Rl[n]||0,Or=n=>n===1?"":"s",C_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Or(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Or(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Or(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Or(n)}`,[1,2]],["km",n=>`Drive ${Ko(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Ko(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Or(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Or(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Or(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Or(n)} in free roam`,[1,2]],...Object.entries(Ee).slice(0,9).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Or(e)} in ${t.label}`,[1,2]])];function ap(){let n=op(),t=He(nn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=C_[Math.floor(t()*C_.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${ss(o).split(" ")[0]} of ${Ko(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function zg(){let n=ap().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)op().done.push(t.i),Ze("stars");return n.length&&Ur(),n}var la=()=>Math.floor(Ae("stars")),I_=()=>Pr.reduce((n,t)=>n+(xt.get("wheels"+t)?.length||0),0),Rh=(n,t=1)=>Object.entries(na()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,P_=()=>Object.values(oa()).filter(n=>n===1).length,L_=n=>Ko(Math.floor(n)),fC=[["\u{1F3C1}","First Finish","Finish a race",()=>Ae("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ae("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ae("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ae("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ae("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ae("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ae("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ae("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${Cr(285)}`,()=>Ae("top"),285,Cr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ae("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Ko(500)}`,()=>Ae("km"),500,L_],["\u{1F949}","Medal Wall","Win a medal on 18 tracks",()=>Rh(""),18],["\u{1F947}","Golden","Win gold on 18 tracks",()=>Rh("",3),18],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Rh("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>Rh("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Rh("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",P_,1],["\u{1F451}","Clean Sweep",`Win all ${ks.length} cups`,P_,ks.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",I_,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(xt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ae("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ae("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ae("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ae("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ae("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Ko(15)} in one marathon`,()=>Ae("marathonKm"),15,L_],["\u{1F94A}","Last One Standing","Win 5 rounds in one knockout",()=>Ae("knockRounds"),5],["\u{1F32A}\uFE0F","Slide Show","Win a drift medal on 6 tracks",()=>Object.values(Tl()).filter(Ah).length,6],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ae("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>Ae("tagWins"),1],["\u{1F6F8}","Pathfinder","Find 72 gold wheels in the open maps",I_,72]],Ch=()=>fC.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function Hg(){let n=xt.get("badges")||[],t=Ch().filter(e=>e.won&&!n.includes(e.name));return t.length&&xt.set("badges",[...n,...t.map(e=>e.name)]),t}function N_(){let n=[...xt.get("made")||[],...Qd().tracks];xt.drop(i=>/^best5\.practice-/.test(i)||/^best5\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of xt.names())if(/^best5\.\d{4}-/.test(i)&&i.slice(6)<e){let s=xt.get(i);s?.path&&xt.set(i,{time:s.time,splits:s.splits})}}var dC={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Ih=[56,20,56],F_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},pC=F_.rain.drops,mC=120,Gg=30,Vg=1400;function O_(n,t){n.add(t);let e=Array.from({length:mC},()=>{let D=new Xi(new Oi({map:Is(),transparent:!0,depthWrite:!1}));return D.visible=!1,n.add(D),{m:D,life:0,max:1,v:new J,grow:0,alpha:1}}),i=new ii(.38,1);i.rotateX(-Math.PI/2);let s=new Ri(i,new xe({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Vg);s.frustumCulled=!1,s.count=0,n.add(s);let r=[null,null],o=new on,a=new J,l=new Float32Array(Gg*6),c=new we;c.setAttribute("position",new pn(l,3));let h=new tl(c,new Oo({color:new bt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Bn}));h.frustumCulled=!1,n.add(h);let u=Array.from({length:Gg},()=>({p:new J,v:new J,life:0})),d=0,p=0,f=0,y=420,g=Float32Array.from({length:y*4},()=>Math.random()),x=new Float32Array(y*3),v=new we;v.setAttribute("position",new pn(x,3));let w=new vr({map:Is(),transparent:!0,depthWrite:!1,opacity:.85}),b=new eo(v,w);b.frustumCulled=!1,b.visible=!1,n.add(b);let E=null,M=0,m=new Float32Array(pC*6),S=new we;S.setAttribute("position",new pn(m,3));let A=new tl(S,new Oo({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));A.frustumCulled=!1,A.visible=!1,n.add(A);let T=null,R=(D,N)=>(D%N+N)%N;return{air(D){if(T=F_[D]||null,T&&A.material.color.set(T.color).multiplyScalar(T.bright),E=dC[D]||null,!E)return;let[N,X,,,Z,j]=E;w.color.set(N).multiplyScalar(j?2:1),w.size=X*2,w.blending=j?Bn:lo,w.needsUpdate=!0,v.setDrawRange(0,Z)},drift(D,N,X,Z){if(A.visible=!!T&&X,M+=D,A.visible){let{box:tt,up:H,speed:rt,drift:U,tail:Y}=T,yt=Math.floor(T.drops*(Z?.4:1)),lt=[N.x,N.y+H,N.z];S.setDrawRange(0,yt*2);for(let vt=0;vt<yt;vt++){let Et=g[vt*2%g.length],Rt=g[(vt*2+1)%g.length],Tt=g[vt*3%g.length],Gt=rt*(1+Et*.32),Qt=[Et*97*tt[0]/44+M*U[0],Rt*61*tt[1]/22-M*Gt,Tt*83*tt[2]/44+M*U[1]];for(let _t=0;_t<3;_t++)Qt[_t]=lt[_t]+R(Qt[_t]-lt[_t],tt[_t])-tt[_t]/2;m.set([Qt[0],Qt[1],Qt[2],Qt[0]+Y[0],Qt[1]+Y[1],Qt[2]+Y[2]],vt*6)}S.attributes.position.needsUpdate=!0}if(b.visible=!!E&&X,!b.visible)return;let[,,j,K,ft,,F=0]=E,W=[N.x,N.y+2,N.z];for(let tt=0;tt<ft;tt++){let H=g[tt*4],rt=g[tt*4+1],U=g[tt*4+2],Y=.7+g[tt*4+3]*.6,yt=[H*Ih[0]+M*F*Y+Math.sin(M*Y+H*40)*K,rt*Ih[1]-M*j*Y,U*Ih[2]+Math.cos(M*Y*.8+U*40)*K];for(let lt=0;lt<3;lt++)x[tt*3+lt]=W[lt]+R(yt[lt]-W[lt],Ih[lt])-Ih[lt]/2}v.attributes.position.needsUpdate=!0},puff(D,N,X,Z,j=0,K=1,ft=0,F=.7,W=2,tt=.6,H=.65){let rt=e[d++%e.length];rt.m.position.set(D,N,X),rt.m.scale.setScalar(tt),rt.m.material.color.set(Z),rt.m.visible=!0,rt.v.set(j,K,ft),rt.life=rt.max=F,rt.grow=W,rt.alpha=H},mark(D,N,X,Z){a.set(N,X+.06,Z);let j=r[D];if(!j||j.distanceTo(a)>6){r[D]=a.clone();return}let K=j.distanceTo(a);K<.7||(o.position.copy(j).lerp(a,.5),o.lookAt(a),o.scale.set(1,1,K*1.05),o.updateMatrix(),s.setMatrixAt(p++%Vg,o.matrix),s.count=Math.min(p,Vg),s.instanceMatrix.needsUpdate=!0,j.copy(a))},lift(){r[0]=r[1]=null},spark(D,N,X,Z,j){let K=u[f++%Gg];K.p.set(D,N,X),K.v.set(Z+(Math.random()-.5)*9,2+Math.random()*5,j+(Math.random()-.5)*9),K.life=.25+Math.random()*.3},clear(){e.forEach(D=>{D.life=0,D.m.visible=!1}),u.forEach(D=>D.life=0),p=s.count=0,this.lift()},update(D){for(let N of e)N.life<=0||(N.life-=D,N.m.position.addScaledVector(N.v,D),N.m.scale.addScalar(N.grow*D),N.m.material.opacity=Math.max(0,N.life/N.max)*N.alpha,N.m.visible=N.life>0);u.forEach((N,X)=>{N.life>0&&(N.life-=D,N.v.y-=22*D,N.p.addScaledVector(N.v,D));let Z=N.life>0?.025:0;l.set([N.p.x,N.p.y,N.p.z,N.p.x-N.v.x*Z,N.p.y-N.v.y*Z,N.p.z-N.v.z*Z],X*6)}),c.attributes.position.needsUpdate=!0}}}function U_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(p,f,y,g)=>{t.save(),t.translate(p,f),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(p,f,y){let g=w=>i/2-(w-p.x)*h,x=w=>s/2-(w-p.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill(),c.lake.wide&&(t.fillStyle="rgba(20,24,34,.55)",t.beginPath(),t.arc(g(0),x(0),46*h,0,Math.PI*2),t.fill());for(let[w,b]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=b;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],S)=>S?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let b=g(w.px??w.x),E=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&b>-5&&b<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(b,E,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=w.from+(w.to-w.from)*M/8;t.lineTo(g(Math.sin(m)*w.r),x(Math.cos(m)*w.r))}t.stroke()}}t.fillStyle="#ffffff";for(let w of c.smash.sites){let b=g(w.x),E=x(w.z);b>0&&b<i&&E>0&&E<s&&t.fillRect(b-2,E-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(dt(g(v.x),7,i-7),dt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let b=dt(g(w.x),5,i-5),E=dt(x(w.z),5,s-5),M=b===g(w.x)&&E===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(b,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let w of y){let b=dt(g(w.x),9,i-9),E=dt(x(w.z),9,s-9);t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(b,E,5,0,Math.PI*2),t.fill(),t.stroke(),w.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(b,E,8,0,Math.PI*2),t.stroke())}u(i/2,s/2,p.h,f)}return{load(p){if(c=p.roam?p:null,c)return;let f=p.S.slice(p.start,p.finish).map(S=>S.pos),y=f.map(S=>S.x),g=f.map(S=>S.z),x=Math.min(...y),v=Math.max(...y),w=Math.min(...g),b=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,b-w));a=S=>i/2-(S.x-(x+v)/2)*E,l=S=>s/2-(S.z-(w+b)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[S,A]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=S,M.strokeStyle=A,M.beginPath(),f.forEach((T,R)=>R?M.lineTo(a(T),l(T)):M.moveTo(a(T),l(T))),M.stroke();let m=f.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(p,f,y){if(c)return d(p,y,f);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of f)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(p),l(p),p.h,y)}}}var Je,Ki,Il,Lh,Dh,Nh,Wg,$g,Xg,Fh,qg,Yg,Zg,Jg,Kg,Oh,Uh,lp,Gi={muted:!!xt.get("muted"),volume:dt(xt.get("volume")??.7,0,1)};function cp(n){Object.assign(Gi,n),xt.set("muted",Gi.muted),xt.set("volume",Gi.volume),Ki&&(Ki.gain.value=Gi.muted?0:Gi.volume*1.4)}var Qn=(n,t,...e)=>{let i=n==="gain"?Je.createGain():Je.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Ph=()=>{let n=Je.createBufferSource();return n.buffer=Il,n.loop=!0,n.start(),n};function hp(){if(Je)return void(Je.state==="suspended"&&Je.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Je=new n,Ki=Qn("gain",{}),Ki.connect(Je.destination),cp({}),Nh=Qn("lowpass",{frequency:600}),Wg=Qn("gain",{gain:0}),Nh.connect(Wg).connect(Ki),Lh=Je.createOscillator(),Lh.type="sawtooth",Lh.connect(Nh),Lh.start(),Dh=Je.createOscillator(),Dh.type="square";let t=Qn("gain",{gain:.35});Dh.connect(t).connect(Nh),Dh.start(),Oh=Je.createOscillator(),Oh.type="sawtooth",Uh=Qn("gain",{gain:0}),lp=Je.createStereoPanner?.(),Oh.connect(Qn("lowpass",{frequency:900})).connect(Uh),(lp?Uh.connect(lp):Uh).connect(Ki),Oh.start(),Il=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);let e=Il.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;$g=Qn("bandpass",{frequency:1250,Q:14}),Xg=Qn("bandpass",{frequency:2100,Q:18}),Fh=Qn("gain",{gain:0}),Ph().connect($g).connect(Fh),Ph().connect(Xg).connect(Fh),Fh.connect(Ki),qg=Qn("gain",{gain:0}),Ph().connect(Qn("highpass",{frequency:2600})).connect(qg).connect(Ki),Zg=Qn("bandpass",{frequency:500,Q:.7}),Yg=Qn("gain",{gain:0}),Ph().connect(Zg).connect(Yg).connect(Ki),Kg=Qn("bandpass",{frequency:2400,Q:.4}),Jg=Qn("gain",{gain:0}),Ph().connect(Kg).connect(Jg).connect(Ki)}var k_=()=>({ac:Je,master:Ki,noise:Il,silent:Gi.muted||!Gi.volume});function he(n,t=.15,e=.08){if(!Je||Gi.muted)return;let i=Je.createOscillator(),s=Qn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Je.currentTime),s.gain.exponentialRampToValueAtTime(.001,Je.currentTime+t),i.connect(s).connect(Ki),i.start(),i.stop(Je.currentTime+t)}function B_(){if(!Je||Gi.muted)return;let n=Je.currentTime,t=Je.createBufferSource(),e=Qn("bandpass",{Q:1.3}),i=Qn("gain",{gain:0});t.buffer=Il,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ki),t.start(n),t.stop(n+.95)}function jg(n=1){if(!Je||Gi.muted)return;let t=Je.currentTime,e=Je.createBufferSource(),i=Qn("lowpass",{frequency:700+Math.random()*900}),s=Qn("gain",{gain:0});e.buffer=Il,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Ki),e.start(t,Math.random()*.5),e.stop(t+.25)}function up(n,t=99,e=0,i=0,s=0){if(!Je)return;let r=Je.currentTime,{gear:o,rpm:a}=dh(i*3.6);Oh.frequency.setTargetAtTime((50+a*128+o*6)*dt(1+s/160,.75,1.3),r,.05),Uh.gain.setTargetAtTime(n?.085*dt(1-t/38,0,1)**2:0,r,.06),lp?.pan.setTargetAtTime(dt(e,-1,1)*.8,r,.06)}function z_(n,t){Je&&(Kg.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Je.currentTime,.1),Jg.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Je.currentTime,.15))}function fp(n,t=0,e=0,i=!1,s=!1,{gear:r,rpm:o,mass:a=1250,pull:l=1}=dh(t*3.6)){if(!Je)return;n||up(!1);let c=Je.currentTime,h=(d,p,f=.04)=>d.setTargetAtTime(p,c,f),u=(34+o*132+r*5+(i?16:0))*dt((1250/a)**.3,.78,1.22);h(Lh.frequency,u,.025),h(Dh.frequency,u*.5,.025),h(Nh.frequency,260+o*(420+620*l)),h(Wg.gain,n?.026+o*.012+l*.024:0),h($g.frequency,1150+e*250+Math.random()*120),h(Xg.frequency,2e3+Math.random()*220),h(Fh.gain,n?e*.5:0,.05),h(qg.gain,n&&s?.07:0,.02),h(Zg.frequency,400+t*10),h(Yg.gain,n?i?.09:t*6e-4:0,.08)}var kh=[0,2,3,5,7,8,10],H_=[0,2,4,5,7,9,11],Qg=[0,2,3,5,7,9,10],dp={woods:{bpm:124,key:45,scale:kh,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Qg,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:kh,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:H_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:kh,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:H_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:kh,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Qg,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:kh,chords:[0,6,3,4],warm:1,swing:.12},lake:{bpm:110,key:44,scale:Qg,chords:[0,3,5,4],warm:.95,swing:.06}},gC=n=>440*2**((n-69)/12);function nx(n,t,e){let i=(g,x)=>{let v=n.createGain();return v.gain.value=g,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,v,w,b,E,M,m=0,S=0,A=.006)=>{let T=n.createOscillator(),R=n.createBiquadFilter(),D=i(0);if(T.type=g,T.frequency.value=x,T.detune.value=S,R.type="lowpass",R.Q.value=1.2,R.frequency.automationRate="k-rate",R.frequency.setValueAtTime(E,v),R.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),v+w),D.gain.setValueAtTime(1e-4,v),D.gain.linearRampToValueAtTime(b,v+A),D.gain.setValueAtTime(b,v+Math.max(A,w*.55)),D.gain.exponentialRampToValueAtTime(1e-4,v+w),T.connect(R).connect(D).connect(M),m){let N=i(m,a);D.connect(N)}T.start(v),T.stop(v+w+.02)},u=(g,x,v,w,b)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=w,M.frequency.value=b,m.gain.setValueAtTime(v,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},d=(g,x)=>{let v=n.createOscillator(),w=i(0);v.frequency.setValueAtTime(150,g),v.frequency.exponentialRampToValueAtTime(46,g+.11),w.gain.setValueAtTime(x,g),w.gain.exponentialRampToValueAtTime(1e-4,g+.24),v.connect(w).connect(o),v.start(g),v.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},p=null,f="";function y(g){let x=He(nn("tune "+g)),v=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=dt(E+Math.floor(x()*5)-2,0,9),E))},[w,b]=[v(),v()];p=[w,w,b,w],f=g,p.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,v,w,b){w!==f&&y(w);let E=dp[v]||dp.woods,M=60/E.bpm,m=g%16,S=Math.floor(g/16),A=E.chords[S%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let T=(N,X=0)=>gC(E.key+12*X+E.scale[(N%7+7)%7]+12*Math.floor(N/7)),R=[0,2,4,5,7,9,11];if(m===0)for(let N of[0,2,4])for(let X of[-7,7])h("sawtooth",T(A+N,1),x,M*3.95,.022,620*E.warm+b*700,r,0,X,.12);(b>.1||m%2===0)&&h("square",T(A+[0,2,4,7][p.picks[m]],2),x,M*.3,b>.1?.024:.016,(900+b*1500)*E.warm,r,.5),b>.1&&(m%2===0&&h("sawtooth",T(A,m%8===6?1:0),x,M*.42,.1,340+b*260,r),u(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),b>.3&&(m%4===0&&d(x,.42),m%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&m>12&&u(x,.08,.04+(m-12)*.02,"bandpass",1500));let D=p[S%4][m];if(b>.6&&D!==null&&S%8<4+(b>.85?4:0)){let N=T(A+R[D%7]%7+(D>6?7:0),2);h("triangle",N,x,M*.85,.06,2600,s,.45),h("sawtooth",N,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(dp[g]||dp.woods).bpm/4}}var ca={volume:dt(xt.get("music")??.5,0,1)},pp=null,mp=null,Pl=null,tx=0,Ll=0,ex={place:"woods",seed:"",heat:0,muffled:!1};function ix(n){ca.volume=dt(n,0,1),xt.set("music",ca.volume),mp&&(mp.gain.value=ca.volume*1.1)}function G_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=k_();if(s){if(pp||(Pl=s.createBiquadFilter(),Pl.type="lowpass",Pl.frequency.value=12e3,mp=s.createGain(),Pl.connect(mp).connect(r),pp=nx(s,Pl,o),ix(ca.volume)),ex.muffled!==i&&Pl.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),ex.place!==n&&(tx=Math.ceil(tx/16)*16),ex={place:n,seed:t,heat:e,muffled:i},a||!ca.volume||document.hidden||s.state!=="running"){Ll=0;return}for(Ll<s.currentTime&&(Ll=s.currentTime+.05);Ll<s.currentTime+.2;)pp.step(tx++,Ll,n,t,e),Ll+=pp.beat(n)}}function V_(n){let t=xt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",brake:"Hold Brake before a sharp bend",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Kn("gas").join(" or ")} just before GO`,brake:`Hold ${Kn("brake").join(" or ")} to brake before a sharp bend`,drift:`Tap ${Kn("drift")[0]}${l?` or ${Kn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Kn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,I("#tip").textContent=o?i[o]:"",I("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,fast:l,speed:c,drifting:h,ready:u,nitro:d}){r(o?!t.start&&"start"||"":h&&u?"release":!t.nitro&&d&&!h?"nitro":!t.brake&&a&&l?"brake":!t.drift&&a&&c>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,xt.set("learned2",t))},hide:()=>r("")}}var ha=[{title:"Speed up",keys:()=>`Hold ${Kn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Kn("left").join(" or ")} and right with ${Kn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Brake",keys:()=>`Your car is heavy, so slow down before a sharp bend, not in it. Hold ${Kn("brake").join(" or ")} now.`,touch:"Your car is heavy, so slow down before a sharp bend, not in it. Hold Brake now.",pad:"Your car is heavy, so slow down before a sharp bend, not in it. Hold the left trigger now.",need:(n,t)=>t.brake>.5},{title:"Drift",keys:()=>`Steer and hold ${Kn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${Cr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Kn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Kn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],xC=14,vC=1.3;function W_({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=ha[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,brake:0,drift:0,boost:0,nitro:0,reset:0,secs:0},ha[e]?.begin?.(l)};return{get at(){return e},steps:ha.length,did(l){i&&i[l]++},update(l,c,h,u){if(e<0&&a(h),e>=ha.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=ha.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l),c.braking&&(i.brake+=l);let d=ha[e],p=d.need(c,i)&&i.secs>1.2,f=p?"Nice!":o(u)+(d.help&&i.secs>xC?" "+(d.help.call?d.help():d.help):"");f!==r&&(r=f,I("#lesson").className=p?"good":"",I("#lessonStep").textContent=`${e+1} of ${ha.length}: ${d.title}`,I("#lessonText").textContent=f),p&&(s=vC,n(e))}}}var yC=8,$_=Object.keys(Ee).slice(0,10),X_=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],MC={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function sx(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...Id(t).out],c=l.map(b=>b.x),h=l.map(b=>b.z),u=Math.min(...c),d=Math.max(...c),p=Math.min(...h),f=Math.max(...h),y=Math.min((o-s*2)/Math.max(d-u,1),(a-s*2)/Math.max(f-p,1),i?.5:.2),g=b=>o/2-(b.x-(u+d)/2)*y,x=b=>a/2-(b.z-(p+f)/2)*y,v=(b,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[b]),x(l[b]));for(let S=b;S<E;S++){let[A,T,R,D]=[l[Math.max(0,S-1)],l[S],l[S+1],l[Math.min(l.length-1,S+2)]];r.bezierCurveTo(g(T)+(g(R)-g(A))/6,x(T)+(x(R)-x(A))/6,g(R)-(g(D)-g(T))/6,x(R)-(x(D)-x(T))/6,g(R),x(R))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let w=l.length-1;v(0,w,e+6,"rgba(8,11,20,.8)"),v(0,w,e,"#ffffff"),i&&([...t].forEach((b,E)=>{let M=MC[ys[b].has];M&&v(1+E*3,4+E*3,e,M)}),t.length&&v(w-3,w,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function q_({race:n,best:t}){let e=String(xt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,u,d)=>ys[h]&&!pl(d.slice(0,u),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(xt.get("made")||[]).filter(h=>typeof h=="string"&&Ls(h)),a=Object.entries(ys).map(([h,u])=>{let d=document.createElement("button"),p=document.createElement("span"),f;return u.icon?(f=document.createElement("i"),f.textContent=u.icon):(f=document.createElement("canvas"),f.width=f.height=64,sx(f,h,{wide:7,extras:!1,room:9})),f.ariaHidden="true",p.textContent=u.name,d.type="button",d.append(f,p),d.onclick=()=>{let y=pl(i,h);if(y){I("#buildInfo").textContent=y;return}i.push(h),l()},[h,d]});I("#pieceList").replaceChildren(...a.map(([,h])=>h)),I("#buildPlace").append(...$_.map((h,u)=>new Option(`${Ee[h].emoji} ${Ee[h].label}`,u)));function l(){xt.set("draft",`${s}.${r}.${i.join("")}`),I("#buildPlace").value=s;for(let[p,f]of X_)I(p).ariaPressed=String(f===r);sx(I("#buildMap"),i.join(""));let h=Iy-i.length,u=(i.length*186+230)/1e3;I("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(p=>ys[p].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",I("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${Ms(uh(s,r,i)).name}: ${ss(u)}, ${i.length} of ${N0} pieces.`;for(let[p,f]of a)f.ariaDisabled=String(!!pl(i,p));I("#buildGo").disabled=h>0,I("#buildUndo").disabled=I("#buildClear").disabled=!i.length;let d=o();I("#madeHead").hidden=I("#madeNote").hidden=!d.length,I("#madeList").replaceChildren(...d.map(p=>{let{pieces:f}=Ls(p),y=Ms(p),g=document.createElement("button"),x=document.createElement("canvas"),v=document.createElement("span"),w=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",sx(x,f,{wide:4,room:10}),v.textContent=`${Ee[y.place].emoji} ${y.name}`,w.textContent=t(p)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,v," ",w),g.onclick=()=>{c(p),I("#buildGo").focus()},g}))}function c(h){let u=Ls(h);u&&(s=u.place,r=u.sky,i=[...u.pieces],l())}I("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,u]of X_)I(h).onclick=()=>{r=u,l()};return I("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},I("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},I("#buildLuck").onclick=()=>{i=Pd(),s=Math.floor(Math.random()*$_.length),l()},I("#buildGo").onclick=()=>n(uh(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let u=o();if(!u.length)return;let d=document.createElement("optgroup");d.label="Built tracks",h.append(d),d.append(...u.map(p=>{let f=Ms(p);return new Option(`${Ee[f.place].emoji} ${f.name}${f.storm?", storm":f.night?", night":""}`,p)}))},remember(h){Ls(h)&&xt.set("made",[h,...o().filter(u=>u!==h)].slice(0,yC))}}}var ua=[1,3],_C=1.3,bC=1.65,SC=.965,wC=[1,1.012,1.03];function Y_(n,t){let e=Math.max(...n.map(s=>s.ease)),i={round:0,first:Math.min(bC,Math.max(_C,(t||1.1)*e*1.02)),bag:[],id:""};return rx(i)}function rx(n){n.bag.length||(n.bag=Pi.map((i,s)=>s+1).sort(()=>Math.random()-.5)),n.round++,n.cut=n.over=0,n.won=!1;let t=n.bag.pop(),e=(i,s)=>n.round>=i&&Math.random()<s;return n.id=`tour-${t}${e(3,.5)?"m":""}${e(6,.4)?"s":e(4,.4)?"n":""}`,n}function Z_(n,t){let e=[...wC].sort(()=>Math.random()-.5),i=n.first*SC**(n.round-1);t.forEach((s,r)=>{s.out=0,s.form=s.ease/(i*e[r])})}var J_=n=>ua.includes(n),gp=(n,t)=>ua.map(e=>n.cps[e]).find(e=>e>t)??n.finish,Bh=n=>ua.length+2-n.cut;function K_(n,t,e,i){let s=n.cut<ua.length?t.cps[ua[n.cut]]:t.finish,r=i.filter(l=>!l.out),o=r.filter(l=>l.i<s);if(e<s)return o.length?null:"you";if(o.length>1)return null;n.cut++;let a=o[0]||r.sort((l,c)=>l.i-c.i)[0];return a.out=.001,a}function j_(n){let t=null;return{show(e){t||(t=ua.map(()=>{let i=fl(fo("LAST CAR OUT",ne*1.5,1.5,"#c0281f"));return i.material.color.setScalar(1.25),n.add(i),i})),t.forEach((i,s)=>{let{pos:r,y:o,t:a}=e.S[e.cps[ua[s]]];i.position.set(r.x-a.x*.2,o+6.55,r.z-a.z*.2),i.rotation.y=Math.atan2(-a.x,-a.z),i.visible=!0})},hide(){for(let e of t||[])e.visible=!1}}}var EC=2,ox=2,TC=45,AC=5,RC=n=>1.54*.885**(n-1);function Q_(){let n={stage:0,left:AC,metres:0,out:0,id:"",bag:[]};return ax(n),n}function ax(n){n.bag.length||(n.bag=Pi.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function lx(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*RC(n.stage)}function xp(n,t){n.left=Math.min(TC,Math.max(0,n.left)+t),n.out=0}var vp=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*EC)/1e3,tb=[330,190,75],eb=.8;var CC=["Red","Blue","White","Lime"],IC=[5,3,2,1];function nb(n,t){let e=CC.slice(0,n),i=Pi.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var zh=n=>n.tracks[n.race],Nl=n=>n.order[n.turn],Dl=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Hh=n=>Dl(n).find(t=>t.time!==null)||null;function ib(n,t){return n.runs.push({seat:Nl(n),...t}),n.turn++,n.turn<n.order.length?!1:(Dl(n).forEach((e,i)=>{e.got=e.time===null?0:IC[i],n.points[e.seat]+=e.got}),!0)}var cx=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function sb(n){n.order=yp(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var yp=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Dl(n).findIndex(i=>i.seat===t.seat)-Dl(n).findIndex(i=>i.seat===e.seat));var rb=null;function ob(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=rb=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(y),e[g]=l(g);let u=a.axes[0]||0,d=a.axes[1]||0,p=Math.max(Math.abs(u),Math.abs(d))>.6,f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":p?Math.abs(d)>=Math.abs(u)?d<0?"up":"down":u<0?"left":"right":"";return f&&(f!==i||o>s)&&(s=o+(f===i?130:380),t(f)),i=f,!0}}function ab(n,t){let e=Math.min(1,n);try{rb?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var PC="button, a[href], select, input, textarea";function hx(n,t){let e=[...n.querySelectorAll(PC)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let u=h.getBoundingClientRect(),d=u.left+u.width/2-a,p=u.top+u.height/2-l,f=t==="up"?o.top-u.bottom:t==="down"?u.top-o.bottom:t==="left"?o.left-u.right:u.left-o.right;if(f<-4)continue;let y=s?Math.max(0,Math.abs(p)-(o.height+u.height)/2)*3+Math.abs(p)*.2:Math.max(0,u.left-o.right,o.left-u.right)+Math.abs(d)*.2;f+y<c&&(c=f+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},LC=new zo(-1,1,1,-1,0,1),ux=class extends we{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},DC=new ux,Bs=class{constructor(t){this._mesh=new Yt(DC,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,LC)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mp=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof kn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Er.clone(t.uniforms),this.material=new kn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Bs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Gh=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_p=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bp=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new wt);this._width=i.width,this._height=i.height,e=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mp(Fl),this.copyPass.material.blending=_r,this.timer=new Gc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gh!==void 0&&(o instanceof Gh?i=!0:o instanceof _p&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sp=class extends Vi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var lb={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ol=class n extends Vi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new In(r,o,{type:zn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new In(r,o,{type:zn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=lb;this.highPassUniforms=Er.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Er.clone(Fl.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:Fl.vertexShader,fragmentShader:Fl.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new xe,this._fsQuad=new Bs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new kn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new kn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ol.BlurDirectionX=new wt(1,0);Ol.BlurDirectionY=new wt(0,1);var Vh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wp=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Er.clone(Vh.uniforms),this.material=new sl({name:Vh.name,uniforms:this.uniforms,vertexShader:Vh.vertexShader,fragmentShader:Vh.fragmentShader}),this._fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fx=22,cb="varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",dx=class extends Vi{constructor(t){super(),this.needsSwap=!1,this.camera=t,this.power=0,this.small=new In(1,1,{type:zn}),this.smear=new Bs(new kn({uniforms:{picture:{value:null},sun:{value:new wt},wide:{value:1}},vertexShader:cb,fragmentShader:`varying vec2 at; uniform sampler2D picture; uniform vec2 sun; uniform float wide;
        void main() {
          vec2 step = ( sun - at ) / float( ${fx} ) * 0.92, spot = at + step * fract( sin( dot( at, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
          float beam = 0.0, fade = 1.0;
          for ( int i = 0; i < ${fx}; i ++ ) {
            vec3 c = min( texture2D( picture, spot ).rgb, vec3( 3.0 ) ); vec2 d = ( spot - sun ) * vec2( wide, 1.0 );
            beam += smoothstep( 0.75, 1.7, max( c.r, max( c.g, c.b ) ) ) * smoothstep( 0.34, 0.02, length( d ) ) * fade; fade *= 0.955; spot += step;
          }
          gl_FragColor = vec4( vec3( beam / float( ${fx} ) ), 1.0 );
        }`,depthTest:!1,depthWrite:!1})),this.add=new Bs(new kn({uniforms:{beams:{value:this.small.texture},colour:{value:new bt},dot:{value:new wt}},vertexShader:cb,fragmentShader:`varying vec2 at; uniform sampler2D beams; uniform vec3 colour; uniform vec2 dot;
        // Four neighbours together, so the grain of the small copy doesn't show.
        void main() { gl_FragColor = vec4( colour * 0.25 * ( texture2D( beams, at + dot ).r + texture2D( beams, at - dot ).r + texture2D( beams, at + dot * vec2( 1.0, -1.0 ) ).r + texture2D( beams, at - dot * vec2( 1.0, -1.0 ) ).r ), 1.0 ); }`,blending:Bn,transparent:!0,depthTest:!1,depthWrite:!1}))}setSize(t,e){this.small.setSize(Math.max(1,t>>2),Math.max(1,e>>2)),this.smear.material.uniforms.wide.value=t/e,this.add.material.uniforms.dot.value.set(4/t,4/e)}aim(t,e,i=Ps){this.power=t,this.colour=e,this.sun=i}render(t,e,i){if(!this.power||this.sun.clone().transformDirection(this.camera.matrixWorldInverse).z>-.25)return;let r=this.sun.clone().multiplyScalar(640).add(this.camera.position);r.y-=this.camera.position.y,r.project(this.camera);let o=Math.max(Math.abs(r.x),Math.abs(r.y)),a=this.power*uo.clamp((1.7-o)/.7,0,1);if(!a)return;let l=this.smear.material.uniforms;l.picture.value=i.texture,l.sun.value.set(r.x/2+.5,r.y/2+.5);let c=t.autoClear;t.autoClear=!1,t.setRenderTarget(this.small),this.smear.render(t),this.add.material.uniforms.colour.value.set(this.colour).multiplyScalar(a*.85),t.setRenderTarget(this.renderToScreen?null:i),this.add.render(t),t.autoClear=c}dispose(){this.small.dispose(),this.smear.material.dispose(),this.smear.dispose(),this.add.material.dispose(),this.add.dispose()}},hb=n=>new dx(n);var px=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],ub=n=>px.filter(([t,e],i)=>!i||px[i-1][0]!==t||Math.min(n,px[i-1][1])!==Math.min(n,e));function fb(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Ep={low:{sharp:1,shadowSize:1024,lawn:0,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,lawn:.5,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:2048,lawn:1,detail:!0,shadows:!0,glow:!0,particles:!0}},fa=["shadows","glow","shake","particles"];function db(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function pb({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=E=>({level:E,...Ep[E],shake:s}),o=xt.get("gfx"),a=o&&Ep[o.level]&&fa.every(E=>typeof o[E]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(fa.map(E=>[E,o[E]]))}:r(db()),h=null,u=()=>Math.floor(Date.now()/864e5),d=7,p=null;function f(){let E=ub(devicePixelRatio||1),M=xt.get("autogfx"),m=M&&u()-M.day<d?E.findIndex(([T,R])=>T===M.level&&R===M.sharp):-1,S=m>=0?m:E.findIndex(T=>T[0]===db()),A=([T,R])=>Object.assign(c,r(T),{sharp:R});A(E[S]),p=m>=0&&M.settled?null:fb(E,S,(T,R)=>{A(T),xt.set("autogfx",{level:T[0],sharp:T[1],settled:R,day:u()}),w()})}a||f();let y=null,g=null,x=null;function v(){y=new bp(n,new In(1,1,{type:zn,samples:4}));let E=new Ol(new wt(256,256),.42,.62,1.75),M=E.materialHighPassFilter;M.fragmentShader=M.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),M.fragmentShader=M.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),x=hb(e),y.addPass(new Sp(t,e)),y.addPass(x),y.addPass(E),y.addPass(new wp)}function w(){let E=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(E),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&v(),y&&(y.setPixelRatio(E),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",w),w();let b=()=>{l=!0,xt.set("gfx",Object.fromEntries(["level",...fa].map(E=>[E,c[E]])))};return{settings:c,watch(E){h=E,E(c)},get chosen(){return l},get match(){return fa.every(E=>E==="shake"||c[E]===Ep[c.level][E])?c.level:""},pick(E){Object.assign(c,Ep[E],{level:E}),b(),w()},toggle(E,M){c[E]=M,b(),w()},automatic(){l=!1,xt.set("gfx",null),xt.set("autogfx",null),f(),w()},report(E){return!l&&!!p?.report(E)},reflections(E){let M=new No,[m,S,A]=E.sky.map(F=>new bt(F)),T=new bt(E.ground),R=new bt,D=new Un(20,32,24),N=D.attributes.position,X=[];for(let F=0;F<N.count;F++){let W=N.getY(F)/20;W<0?R.copy(T).multiplyScalar(.45):W<.25?R.lerpColors(A,S,W*4):R.lerpColors(S,m,Math.min(1,(W-.25)*2)),X.push(R.r,R.g,R.b)}D.setAttribute("color",new $t(X,3)),M.add(new Yt(D,new xe({vertexColors:!0,side:Pn})));let Z=(F,W)=>new xe({color:new bt(F).multiplyScalar(W)}),j=new Yt(new Un(2.6,12,8),Z(E.sun,6));j.position.set(8,6,16),M.add(j);for(let F of[-12,12]){let W=new Yt(new On(.5,1.6,22),Z(16777215,2));W.position.set(F,9,0),M.add(W)}let K=new cl(n),ft=K.fromScene(M,.02);return K.dispose(),M.traverse(F=>{F.geometry?.dispose(),F.material?.dispose()}),g?.dispose(),g=ft,g.texture},shafts(E,M,m){x&&c.glow&&x.aim(E,M,m)},render(){c.glow?y.render():n.render(t,e)}}}var pi={top:57,driftFrom:20,longDrift:1,fill:.3,railHit:[.32,.026],railMost:.4,again:1.4,rally:8,railDrag:6,railSpeed:17},mx={roll:[80,9],pitch:[92,9.5],heave:[170,12]},qr;try{qr=new Sd({canvas:I("#game"),antialias:!0})}catch(n){throw I("#nogl").hidden=!1,n}qr.shadowMap.enabled=!0;qr.shadowMap.type=Ho;qr.toneMapping=Vo;qr.toneMappingExposure=1;Rr.anisotropy=qr.capabilities.getMaxAnisotropy();var En=new No,Ne=new Ai(62,1,.5,1600),Ex=new Oc(14478591,5591103,2.3);En.add(Ex);En.add(new Hc(16765600,.35));var cs=new zc(16763024,3.3);Object.assign(cs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});cs.shadow.bias=-4e-4;cs.shadow.normalBias=.03;cs.shadow.radius=1.5;En.add(cs,cs.target);var yn=pb({renderer:qr,scene:En,camera:Ne,sun:cs}),Wn=matchMedia("(prefers-reduced-motion: reduce)").matches,Pb=U_(I("#map")),FC=qy(I("#tach")),$n=Jn[xt.get("car")]&&xg(xt.get("car"))?xt.get("car"):"Comet",mi=rr(16777215,!1,$n);mi.rotation.order="YXZ";var Lb=rr(16777215,!0);En.add(mi,Lb);var ae=kM(En),hn=O_(En,Ne),ei={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},Jh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Tx=n=>ks.find(t=>t.prize===n),qp=n=>!Tx(n)||oa()[Tx(n).name]===1,ur=ei[xt.get("paint")]&&qp(xt.get("paint"))?xt.get("paint"):"White",Db=()=>Ch().filter(n=>n.won).length,OC=n=>Db()>=yo[n].need,Gl=yo[xt.get("pattern")]&&OC(xt.get("pattern"))?xt.get("pattern"):"Plain",Kh=ei[xt.get("second")]&&qp(xt.get("second"))?xt.get("second"):"Blue",Wr=(n=ei[ur],t=Gl,e=ei[Kh])=>vh(mi,n,t,e);Wr();var $e={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Ax=1/3,bi=matchMedia("(pointer: coarse)").matches,$r=V_(bi),Rx=n=>{bi&&!Wn&&navigator.vibrate?.(n)},hs=xt.get("auto")??bi,Dp=!!xt.get("night"),Np=xt.get("weather")!==!1,gx=()=>q.roam?q.weather.kind:q.biome.storm,Fp=xt.get("matched")??!0,da=0,Cx=0,Cp=0,UC=.95,$l=xt.get("help")??!0,hr=xt.get("brakeDrift")??!1,Op=xt.get("brakeHelp")??!0,us=Og(location.hash),q=null,It="menu",nu={boosts:0,crashes:0},_,Xr,cr,as,_e=0,Ge=0,di=0,ar=0,Ix=0,_i=0,Ul=null,Up=new J,ti={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},kl=0,Xh=0,qh=0,Ip=0,Yh=0,xx=0,mb=0,Br=0,Zh=0,Vl=0,jh=0,vx=0,yx=!1,kp=!1,gb=0,Wt=null,xa=null,Gr=new Map,kC=lM(En,Ne,I("#tags")),zs=null,ie=null,Vr=new Map,ue=null,Te=null,Bp=j_(En),ke=null,zx=()=>!!(Wt||zs||ie||ke),Wl=()=>zx()?[]:ae,va=()=>Wt?[...Wt.peers.values()].filter(n=>n.p&&n.k===q.id):[],Px=0,xn=(n,t=1.4)=>{I("#msg").textContent=n,Ix=t},ya=n=>"best5."+n;p_();var Nb=[-1.05,1.05],Hx=(n=!!q.night)=>{for(let t of ae)Fd(t.car,n&&!q.roam);for(let t of Gr.values())Fd(t,n)};function Yp(n){let t=n.startsWith("roam")&&Dp;if(q?.id===n&&!!q.night===t)return;q=n.startsWith("roam")?oM(En,q,n,i=>hn.air(i),ae,t):$y(En,n,q),hn.air(Ld[q.biome.storm]||q.biome.air),q.roam&&(q.weather.on=Np),q.roam||BM(ae,q);for(let i of ae)i.car.visible=!q.roam&&!Wt&&!ie,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!q.roam),Pb.load(q),cs.color.set(q.biome.light),Ex.color.set(q.biome.fill[0]),Ex.groundColor.set(q.biome.fill[1]),cs.intensity=3.3*(q.biome.dim||1);let e=xa=yn.reflections(q.biome);for(let i of Gr.values())tm(i,e);for(let i of[mi,...ae.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Jo.envMap=e,Jo.needsUpdate=!0,q.wet&&(q.wet.envMap=e,q.wet.envMapIntensity=.8),Fb(yn.settings),Hx()}function Fb({detail:n,lawn:t}){q&&(q.extra.visible=n),q?.extra.traverse(e=>{e.material===Zo&&(e.userData.all??=e.count,e.count=Math.ceil(e.userData.all*t))});for(let e of[mi,...ae.map(i=>i.car)])e.userData.skin.clearcoat=n?1:0}yn.watch(Fb);function bo(n){let t=q.S[n];_={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,latG:0,longG:0,flair:0,ease:0,pride:0,knocks:0,weary:0,rested:!0,side:0,carve:0,worth:0,...PM(Jn[$n])};for(let e in ti)ti[e]=0;jh=0,Up.set(_.x-t.t.x*9,_.y+4.2,_.z-t.t.z*9),Br=_.h,Zh=0,kl=_.y,Xh=qh=Ip=Yh=0}var De=null,ru=jM(En),Wi=null;function BC(){let n=!ke&&us?.id===q.id?us.ghost:null,t=Object.keys(Jn)[n?.car],e=Object.keys(ei)[n?.paint];Wi&&(En.remove(Wi.car),Wi=null);let i=t&&e&&ug(n.run,us.time,q);i&&(Wi={path:i,colour:e,car:rr(ei[e],!0,t)},En.add(Wi.car))}function Mn(n){hp(),Yp(n),Hx(),De&&n!==tp(De)&&(De=null),n.startsWith("made-")&&!De&&nm.remember(n),ie&&n!==zh(ie)&&$x(),ue&&n!==ue.id&&(ue=null),Te&&n!==Te.id&&(Te=null),ke&&(ke=n===ke.id?Ng(n):null),n!==Xe.map&&Kx();for(let t of ae)t.form=De?XM(De,t):1;if(!De&&!ue&&!Te&&!q.roam&&Fp){let t=xt.get("pace");zM(ae),da=wg(ae,t??UC,xt.get(ya(n))?.time),Cp=t?.07:.5,Cx=da}else da=0;ru.hide(),BC(),Jl(),Fx++,Ob(n==="lesson"),as=q.roam||ue||Te||ke?null:ie?Hh(ie):xt.get(ya(n)),nu={boosts:0,crashes:0},I("#split").textContent="",Xr=[],Jp=[],Hp=[],cr=[],_e=0,Ge=q.roam||zs||ue?.stage>1?0:3,di=0,ar=q.start,Ul=null,_i=0,bo(q.roam?0:q.start-3),hn.clear(),q.roam||Eg(ae,q),au(),Li=0;for(let t of ae)q.roam||(t.car.visible=!zx()),t.ahead=!1;It="race",Ke(null),I("#where").textContent=q.roam?"":(De?`Race ${De.race+1} of ${sa(De).tracks.length}: `:Te?`Round ${Te.round}: `:ke?"Drift run: ":ie?`${Nl(ie)}'s turn: `:"")+q.name+lu(q),q.roam?(q.moved(),xn("Find the gold wheels",2.2)):ue?.stage>1?xn(`Stage ${ue.stage}`,1.6):zs||xn("3",1),ue&&JC(),Te?(Z_(Te,ae),Bp.show(q)):Bp.hide(),he(440)}function Ob(n){document.body.classList.toggle("lesson",n),zs=n?W_({done:()=>{he(660,.12),he(880,.25)},over:()=>{xt.set("lesson",!0),So(),Ke("taught")}}):null}function zC(){let n=Math.hypot(_.vx,_.vz),{nitro:t}=_;bo(q.start),Object.assign(_,{vx:Math.sin(_.h)*n,vz:Math.cos(_.h)*n,nitro:t}),di=0,ar=q.start,Xr=[],Jp=[],_e=0,xn("Round again",1)}function Gx(n,t,e){let{nitro:i}=_;bo(0),Object.assign(_,{x:n,z:t,h:e,nitro:i}),Br=e,Up.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),q.moved(),hn.clear()}function Zp(){let{nitro:n,x:t,z:e}=_;if(qb(),q.roam){let i=q.nearestRoad(t,e);Gx(i.x,i.z,i.h)}else bo(ar);_.nitro=n,zs?.did("reset"),he(220),xn(q.roam?"Back on the road":"Back to checkpoint")}var _s=(n,t="")=>{_.boost=Math.max(_.boost,n),_.punch=1,t&&xn(t,.9),xb[t]&&Ze(xb[t]),B_()},xb={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function ou(){if(!(It!=="race"||Ge>0||Te?.over)){if(_.nitro<Ax-.001){xn("DRIFT TO FILL NITRO",.7),he(150,.08);return}_.nitro=Math.max(0,_.nitro-Ax),$r.learn("nitro"),zs?.did("nitro"),_s(Math.min(2.6,Math.max(0,_.boost)+1.3),"NITRO")}}function Qh(n){let t=_.charge;_.drifting=!1,_.charge=0,_.latch=0,!(!n||t<pi.longDrift)&&($r.learn("drift"),zs?.did("boost"),nu.boosts++,t>2.4?_s(1.7,"MEGA BOOST"):t>1.7?_s(1.2,"SUPER BOOST"):_s(.8,"BOOST"))}function au(){for(let n of q.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(q.S[n.i].t.x,q.S[n.i].t.z),0)}var Li=0,tu=()=>1+(ie?ie.runs.filter(n=>di&&n.splits?.[di-1]<cr[di-1]).length:Wt?va().filter(n=>n.p[6]>_.i).length:ae.filter(n=>n.i>_.i).length),Mo=n=>n+(["th","st","nd","rd"][n]||"th");function HC(){if(Wt||ke)return"";if(ue)return ss(vp(ue,q,_.i));if(ie){let i=Hh(ie);return i?`${i.seat}: ${jn(i.time)}`:""}let n=ae.filter(i=>i.i>_.i).sort((i,s)=>i.i-s.i)[0],t=n||ae.filter(i=>!i.out).sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[_.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Mx(n,t,e,[i,s],r){ti[t]+=((e-ti[n])*i-ti[t]*(Wn?2*Math.sqrt(i):s))*r,ti[n]+=ti[t]*r}function Ub(n,t,e){if(q.roam&&_.vy>2&&_.y+_.vy*n>t+.008||_.y>t+.25||_.air&&_.y+_.vy*n>t){_.air=!0,_.airTime+=n,_.vy-=(q.biome.gravity||30)*n,_.y=Math.max(t,_.y+_.vy*n);return}if(_.air&&_.airTime>.25){if(yn.settings.particles)for(let r=0;r<10;r++)hn.spark(_.x,_.y+.2,_.z,_.vx*.6,_.vz*.6);he(90,.2),_i=.35,ti.yV-=Math.min(3.4,-_.vy*.22),ti.pitchV+=Math.min(.7,-_.vy*.05),Math.abs(Pe(_.h,e))<.25&&_.airTime>.45&&_s(.6,"CLEAN LANDING")}let s=dt((t-_.y)/n,-20,15);_.load+=(dt(1+(s-_.vy)/n/Hi*.5,.3,1.8)-_.load)*Math.min(1,n*7),_.air=!1,_.airTime=0,_.vy=s,_.y=t}function kb(n){let{soft:t}=Jn[$n],e=([r,o])=>[r/t,o/Math.sqrt(t)];Mx("roll","rollV",dt(_.latG/Hi,-1.1,1.1)*.095*t,e(mx.roll),n),Mx("pitch","pitchV",-dt(_.longG/Hi,-1.1,1.1)*.07*t,e(mx.pitch),n);let s=(_.kerb&&!_.air?Math.sin(_e*95)*.03*Math.min(1,Math.hypot(_.vx,_.vz)/25):0)+(!_.air&&q.S[_.i].patch?Math.min(1,Math.hypot(_.vx,_.vz)/30)*(Math.random()-.5)*.05*t:0);Mx("y","yV",_.air?.06:(1-_.load)*.09*t+s,e(mx.heave),n)}function GC(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=_.vx-r,l=_.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,u=t,d=e;if(h>.7){let p=a*e-l*t>0?1:-1,f=a/c,y=l/c;u=y*p*2.2,d=-f*p*2.2,t=-f*.7+y*p*.714,e=-y*.7-f*p*.714}_.vx=a,_.vz=l,s(t,e,i,dt((1250/Jn[$n].mass)**.8,.5,1.5)),_.vx+=r,q.traffic.bump(n,u,d)}function VC(n,t){let e=(o,a,l,c=1)=>{_.x+=o*l,_.z+=a*l;let h=_.vx*o+_.vz*a;if(h>=0)return;let u=Math.hypot(_.vx,_.vz);_.vx-=o*h,_.vz-=a*h;let d=Math.hypot(_.vx,_.vz),p=u*(1-dt((-h-3)/50,0,.55)*c);d>1&&d<p&&(_.vx*=p/d,_.vz*=p/d),(t||u>8)&&(_.h+=Math.sign(Pe(_.h,Math.atan2(d>1?_.vx:a,d>1?_.vz:-o)))*3*n),-h>9&&_.scrape<=0&&(he(110,.12),_i=Math.min(.5,-h/40),_.scrape=.25)};for(let o of q.near(_.x,_.z)){let a=_.x-o.x,l=_.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&_.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}GC(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(_.x,_.z);i>q.edge&&e(-_.x/i,-_.z/i,i-q.edge),Ub(n,q.heightAt(_.x,_.z),Math.atan2(_.vx,_.vz)),kb(n);let s=q.update(_,n,Xe.on),r=q.fallen();if(r&&(Ze("smash",r),jg(r),_i=Math.max(_i,.12),yn.settings.particles))for(let o=0;o<4;o++)hn.spark(_.x+Math.sin(_.h)*2,_.y+.8,_.z+Math.cos(_.h)*2,_.vx*.7,_.vz*.7);s?.nitro&&(_.nitro=Math.min(1,_.nitro+s.nitro)),s?.strike&&(Ze("strike"),Li=1.2),s?.near?_s(.45,"NEAR MISS"):s&&(s.text&&xn(s.text,s.secs),s.more&&bs(s.more),s.tone&&he(s.tone,.2),s.medal&&Ze("events"),s.won&&(Ze("duels"),Li=1.2,_s(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>he(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Li=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>he(o,.18),120+a*110)))),_.wrong=0}function WC(n,t,e){let{S:i,biome:s,roam:r}=q,o=i[_.i],a=Jn[$n],l=_.boost>0,c=_.draft>.3,h=dt(($e.left?1:0)-($e.right?1:0)+($e.axis||0),-1,1),u=Math.abs(h)>.2?Math.sign(h):0;if(_.air){_.steer+=(h-_.steer)*Math.min(1,n*6),_.yaw+=(_.steer*.6-_.yaw)*Math.min(1,n*5),_.h+=_.yaw*n,_.lead=_.spin=_.wide=0,_.rpm+=((t?1:.3)-_.rpm)*Math.min(1,n*4),_.load+=(.5-_.load)*Math.min(1,n*12),vb(n,0);return}_.weary=Math.max(0,_.weary-n*.5);let d=_.drifting&&Math.abs(_.lead)>.07?Math.sign(_.lead):0;if(d&&d===-_.side&&(_.weary+=.6),d&&(_.side=d),_.weary>1.15?(_.drifting&&Qh(!0),_.rested=!1):_.weary<.5&&(_.rested=!0),_.carve+=(_.feltSide/Math.max(10,e)-_.carve)*Math.min(1,n/1.3),_.worth=dt((Math.abs(_.carve)-.1)/.14,0,1),!r&&_.drifting)for(let x=Math.max(0,_.i-8),v=Math.min(q.n,_.i+16);x<=v;x+=2)_.worth=Math.max(_.worth,dt((i[x].curve*Math.sign(_.lead)-.002)/.003,0,1));!_.drifting&&_.rested&&($e.drift||$e.brake&&hr||_.tap>0)&&u&&e>pi.driftFrom&&Mb(u,yb),_.sliding=Math.abs(_.lead)>.2&&e>pi.driftFrom?(_.sliding||0)+n:0,!_.drifting&&_.rested&&_.sliding>.12&&Mb(Math.sign(_.lead),0);let p=!1;if($e.brake&&e>20&&!(hr&&u)&&$r.learn("brake"),_.drifting&&(_.kick-=n,_.kick>0&&(_.lead*_.latch>.2||!u)&&(_.kick=0),_.kick>0&&(_.yaw+=_.latch*2*dt((yb-_.kick)/.3,0,1)*n),p=_.kick>0||$e.drift&&u!==0&&_.lead*u<.16,$e.drift&&u&&(_.latch=u),_.loose=Math.abs(_.lead)<.09&&_.kick<-.1&&Math.abs(_.yaw-_.feltSide/e)<.6?_.loose+n:0,e<12?Qh(!1):_.loose>($e.drift?.5:.22)&&Qh(!0)),_.drifting&&Math.abs(_.lead)>.1){let x=n*dt(Math.abs(_.lead)/.26,.5,1.3)*_.worth,v=_.charge;_.charge+=x,_.nitro=Math.min(1,_.nitro+x*pi.fill*a.fill),v<pi.longDrift&&_.charge>=pi.longDrift&&he(990,.09,.05)}if(!r){let x=i[Math.min(q.n,_.i+5+Math.round(e*.06))].t,v=Pe(Math.atan2(x.x,x.z),_.h-(_.drifting?_.lead:0));$l&&Math.sign(v)===u&&Math.abs(v)<1.5&&(h*=dt(1-(Math.abs(v)-.26)/.34,0,1))}let f=o.patch?Math.min(1,Math.sqrt(s.grip/7.5)*a.loose):1;if(_.ease=0,!r&&Op&&!$e.brake&&e>15){let x=q.safe[Math.min(q.n,_.i+2+Math.round(e*.05))]*Math.sqrt(a.grip);_.ease=dt((e-x*(_.drifting?1.14:1.05))/6,0,.85)}_.pride=Math.max(0,_.pride-n*9);let y=_.pride-e>6&&t&&_.knocks<1.2?pi.rally:0;_.hand=p,vb(n,_.lead*.5*_.slack),LM(_,a,{gas:t&&_.ease<.2,brake:$e.brake?1:_.ease,hand:p,steer:h,nitro:l,push:(c?5:0)+y,help:$l,drift:_.drifting,top:pi.top+a.top+(l?IM:0)+(c?6:0)+Gp},{grip:f*(s.slick||1),drag:o.patch&&s.patchName!=="ice"&&!l?.09:0,slope:r?0:(i[Math.min(q.n,_.i+2)].pos.y-o.pos.y)/4*Math.sign(o.t.x*Math.sin(_.h)+o.t.z*Math.cos(_.h)),bank:r?0:-(o.bank||0)*20},n);let g=r?0:Pe(Math.atan2(o.t.x,o.t.z),_.h);$l&&_.drifting&&Math.abs(g)>1.05&&Math.sign(_.yaw)===Math.sign(g)&&(_.yaw*=1-Math.min(1,n*14))}var vb=(n,t)=>{_.flair+=(t-_.flair)*Math.min(1,n*12)},yb=.9;function Mb(n,t){_.drifting=!0,_.latch=n,_.kick=t,_.loose=0,_.charge=0}function Bb(n){if(Ge>0){let A=$e.gas||hs&&bi&&$e.drift;A&&Ul===null&&(Ul=Ge),A||(Ul=null);let T=Math.ceil(Ge);Ge-=n,Math.ceil(Ge)<T&&(xn(Ge>0?String(Math.ceil(Ge)):"GO",.8),he(Ge>0?440:880,.25),Ge<=0&&Ul!==null&&Ul<.7&&(_s(1.1,"PERFECT START"),$r.learn("start")));return}if(_e+=n,_.hurt-=n,_.boost-=n,_.scrape-=n,_.tap-=n,_.punch=Math.max(0,_.punch-n*2.5),ue&&(ue.left-=n)<=0){if(ue.out||(xn("TIME'S UP",2),he(196,.5,.1),_.boost=0),ue.out+=n,ue.out>7||ue.out>1&&Math.hypot(_.vx,_.vz)<4)return jC()}else ue&&ue.left<5&&Math.ceil(ue.left)!==Math.ceil(ue.left+n)&&he(620,.08);if(Te?.over&&(Te.over-=n)<=0)return bb();let t=!(ue?.left<=0)&&!Te?.over&&($e.gas||hs&&!$e.brake);q.roam&&q.surface(_);let{S:e,roam:i}=q,s=Math.sin(_.h),r=Math.cos(_.h),o=_.vx*s+_.vz*r,a=Math.hypot(_.vx,_.vz),l=Math.atan2(_.vx,_.vz);WC(n,t,o),_.x+=_.vx*n,_.z+=_.vz*n;let c=Math.hypot(_.vx,_.vz),h=_.air||Ge>0?0:dt((c-a)/n,-45,45),u=_.air||a<3?0:dt(c*Pe(l,Math.atan2(_.vx,_.vz))/n,-45,45);if(_.longG+=(h-_.longG)*Math.min(1,n*14),_.latG+=(u-_.latG)*Math.min(1,n*14),i)return VC(n,t);let d=_.i,p=1/0;for(let A=Math.max(0,_.i-8);A<=Math.min(q.n,_.i+12);A++){let T=(e[A].pos.x-_.x)**2+(e[A].pos.z-_.z)**2;T<p&&(p=T,d=A)}_.i=d;let f=e[d],y=Math.atan2(f.t.x,f.t.z),g=(_.x-f.pos.x)*f.r.x+(_.z-f.pos.z)*f.r.z,x=(_.x-f.pos.x)*f.t.x+(_.z-f.pos.z)*f.t.z,v=ne-.55;if(_.kerb=!_.air&&Math.abs(g)>ne-1,_.rub=Math.max(0,_.rub-n*.6),_.knocks=Math.max(0,_.knocks-n*.16),Math.abs(g)>v){let A=Math.sign(g),T=g-A*v;_.x-=f.r.x*T,_.z-=f.r.z*T;let R=_.vx*f.r.x+_.vz*f.r.z;if(R*A>0){let D=Math.hypot(_.vx,_.vz),N=Math.abs(R),X=_.vx*f.t.x+_.vz*f.t.z,Z=Math.sign(X)||(Math.cos(Pe(_.h,y))<0?-1:1),j=1+_.knocks*pi.again;N>3&&(_.knocks=Math.min(3,_.knocks+Math.min(1,N/9))),X=Z*Math.max(Math.abs(X)-(Math.max(0,N-1.5)*pi.railHit[0]+N*N*pi.railHit[1])*j,D*(1-Math.min(.62,pi.railMost*j))),_.rub=Math.min(1,_.rub+n*4+Math.max(0,N-4)*.012),X-=Z*Math.max(0,Math.abs(X)-pi.railSpeed)*_.rub**1.5*pi.railDrag*n,_.vx=f.t.x*X,_.vz=f.t.z*X;let K=y+(Z<0&&D>12?Math.PI:0),ft=Pe(_.h,K),F=A*(Math.sin(_.h)*f.r.x+Math.cos(_.h)*f.r.z)>.05;N>7&&F?(_.h+=ft*.7,_.yaw*=.3):(F||D<8)&&(t||D>8)&&(_.h+=Math.sign(ft)*Math.min(Math.abs(ft),2.8*n)),N>4&&(_.pride=Math.max(_.pride,D*.95)),N>7&&ke&&Dx(),N>9&&_.scrape<=0&&(he(110,.12),_i=Math.min(.5,N/40)),N>16&&_.drifting&&Qh(!1)}Math.hypot(_.vx,_.vz)>8&&(_.scrape=.12,yn.settings.particles&&Math.random()<n*90&&hn.spark(_.x+f.r.x*A*.9,_.y+.5,_.z+f.r.z*A*.9,_.vx*.5,_.vz*.5)),g=A*v}if(d===0&&x<0){_.x-=f.t.x*x,_.z-=f.t.z*x,_.vx=_.vz=0;let A=Pe(_.h,y);t&&(_.h+=Math.sign(A)*Math.min(Math.abs(A),2.8*n))}let w=e[dt(d+(x>=0?1:-1),0,q.n)],b=dt(Math.abs(x)/Ue,0,1),E=(Math.abs(w.lift-f.lift)>1?f.y:f.y+(w.y-f.y)*b)+Zn({bank:f.bank+(w.bank-f.bank)*b},g);Ub(n,E,y),kb(n);for(let A of q.pads)!_.air&&Math.hypot(A.x-_.x,A.z-_.z)<3&&_.boost<.9&&_s(1.1,"BOOST PAD");for(let A of q.hazards){for(let D of Wl())if(!A.hit&&Math.abs(D.i-A.i)<3&&D.y-A.y<1.6&&Math.hypot(A.x-D.x,A.z-D.z)<2){let N=D.car.rotation.y;A.hit=!0,A.fly={x:Math.sin(N)*D.v*.7,y:9,z:Math.cos(N)*D.v*.7},Hp.push({at:_e,hz:A,fly:{...A.fly}}),UM(D,mg(Jn[D.body])),Math.abs(D.i-_.i)<45&&jg(2)}let T=Math.hypot(A.x-_.x,A.z-_.z),R=_.y-A.y<1.6;if(!A.hit&&R&&T<2.3){A.hit=!0,A.fly={x:_.vx*.7,y:9,z:_.vz*.7},Hp.push({at:_e,hz:A,fly:{...A.fly}});let D=mg(Jn[$n]);_.pride=Math.hypot(_.vx,_.vz),_.vx*=D,_.vz*=D,_.hurt=1,_.boost=0,Qh(!1),_i=.6,nu.crashes++,xn("CRASH!"),he(70,.35,.14),Rx(60),qb()}else if(!A.hit&&!A.passed&&_.i>A.i&&(A.passed=!0,R&&T<4.2&&Math.hypot(_.vx,_.vz)>30&&(_s(.45,"NEAR MISS"),yn.settings.particles)))for(let D=0;D<9;D++)hn.spark((_.x+A.x)/2,_.y+.5+Math.random(),(_.z+A.z)/2,_.vx*.7,_.vz*.7)}GM(ae,q,n,Wt||zx()?null:{at:d+x/Ue,off:g,v:_.vx*f.t.x+_.vz*f.t.z,side:_.vx*f.r.x+_.vz*f.r.z});for(let A of Wl())A.i>_.i+2?A.ahead=!0:A.ahead&&_.i>A.i+2&&(A.ahead=!1,Ze("passed"),ue&&xp(ue,ox),xn(ue?`Passed ${A.name}  +${ox} s`:`Passed ${A.name}!`,.9),he(600,.12));let M=!1;for(let A of Wl()){let T=(A.x-_.x)*s+(A.z-_.z)*r,R=Math.abs((A.x-_.x)*r-(A.z-_.z)*s);T>3&&T<18&&R<2.2&&o>30&&(M=!0)}let m=_.draft;_.draft=M?_.draft+n:Math.max(0,_.draft-n*2),m<=.3&&_.draft>.3&&xn("SLIPSTREAM",.8),_.draft>1.6&&(_s(.9,"SLINGSHOT"),_.draft=0);for(let A of Wl()){let T=Math.abs(_.y-A.y)<1.6&&Yd(_,Zd(A));if(!T)continue;let{nx:R,nz:D,deep:N}=T,X=Jn[$n].mass,Z=A.mass/(X+A.mass),j=A.car.rotation.y-A.slip,K=(_.vx-Math.sin(j)*A.v)*R+(_.vz-Math.cos(j)*A.v)*D;_.x+=R*N*Z,_.z+=D*N*Z;let ft=0;if(K<0&&(ft=-K*1.15,_.vx+=R*ft*Z*.8,_.vz+=D*ft*Z*.8),Mh(A,q,-R*ft*(1-Z),-D*ft*(1-Z),-R*N*(1-Z),-D*N*(1-Z)),_i=Math.max(_i,Math.min(.4,.08+ft*.02)),ft>2.5&&_.scrape<=0&&(_.scrape=.2,he(100,.1,.07),yn.settings.particles))for(let F=0;F<5;F++)hn.spark((_.x+A.x)/2,_.y+.6,(_.z+A.z)/2,_.vx*.8,_.vz*.8)}if(Te&&!Te.over&&QC(n))return;if(ke&&(y_(ke,_,n),ke.gap>Dg&&Dx()),zs){if(d>=q.cps[di]&&(ar=q.cps[di++]),zs.update(n,{speed:Math.hypot(_.vx,_.vz),steer:_.steer,drifting:_.drifting,braking:$e.brake&&Math.hypot(_.vx,_.vz)>6},_,{touch:bi,auto:hs,pad:kp}),It!=="race")return}else if(di<q.cps.length&&d>=q.cps[di]){if(ke){ar=q.cps[di++],cr.push(_e),he(780);return}if(Te){ar=q.cps[di++],cr.push(_e),he(780),!Te.over&&Te.told!==_e&&xn(J_(di-1)?"You are through!":"LAST CAR OUT NEXT",1.6);return}if(ue){ar=q.cps[di++],cr.push(_e);let D=lx(ue,q,ae[0],di);xp(ue,D),xn(`Checkpoint  +${D.toFixed(0)} s`),he(780);return}ar=q.cps[di];let A=as?.splits?.[di];cr.push(_e),di++,xn(`Checkpoint ${di} \xB7 ${Mo(tu())}`),da&&(da=dt(se(da,_e/ae[2].times[ar],Cp>.1?.8:.4),Cx*(1-Cp),Cx*(1+Cp)),wg(ae,da));let T=_e-(A||ae[0].times[ar]),R=T<0;if(I("#split").textContent=`${R?"\u2212":"+"}${Math.abs(T).toFixed(2)}`,!A){let D=document.createElement("span");D.textContent=" to gold",I("#split").append(D)}I("#split").className=R?"gain":"loss",Px=3,he(R?780:560)}_.wrong=Math.abs(Pe(_.h,y))>2&&Math.hypot(_.vx,_.vz)>3?_.wrong+n:0,_.wrong>1&&xn(bi?"WRONG WAY":`WRONG WAY  (${Kn("reset")[0]} to reset)`,.3);let S=Math.floor(_e*20);for(;Xr.length<=S;)Xr.push([+_.x.toFixed(2),+_.y.toFixed(2),+_.z.toFixed(2),+Zx().toFixed(3)]),Jp.push(n_(_,ti,ae));d>=q.finish&&(zs?zC():Te?bb():ke?eI():$C())}var lu=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),wa="",zp="";function $C(){if(ie)return Jb(_e);if(ue)return KC();It="done",cu=1.5;let n=!as||_e<as.time,t=1+(Wt?va().filter(f=>f.time&&f.timeOn===q.id&&f.time<_e).length:ae.filter(f=>f.i>=q.finish).length);n&&xt.set(ya(q.id),{time:_e,splits:cr,path:Xr});let e=ae.find(f=>_e<=f.finishTime)?.medal,i=dt(_e/ae[2].finishTime,.6,1.6),s=xt.get("pace");xt.set("pace",+(s?se(s,i,.4):i).toFixed(3)),wM(e,q.id),Ze("races"),Ze("in-"+q.biomeName),t===1&&Ze("wins"),e&&Ze("medals"),e==="Gold"&&Ze("golds"),nu.crashes||Ze("clean"),q.biome.storm&&Ze("storm"),q.mirror&&Ze("mirror"),q.id===Mi()&&(Ze("daily"),xt.get("streak")?.day!==Mi()&&Ze("days"));let r=[...ae].reverse().find(f=>f.finishTime<_e);Li=1.6,I("#resTitle").textContent=e&&!De?`${e} medal, ${Mo(t)} place`:`${Mo(t)} place`,I("#resTime").textContent=jn(_e);let o=as&&Math.abs(_e-as.time)<.005;I("#resNote").textContent=o?`Exactly your best (${jn(as.time)})`:n?as?`New best, ${(as.time-_e).toFixed(2)} s faster`:"First finish on this track":`+${(_e-as.time).toFixed(2)} s off your best (${jn(as.time)})`,I("#resGoal").textContent=r?`Only ${(_e-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",I("#resMedals").replaceChildren(...ae.map(f=>Yx(f,_e<=f.finishTime,`${f.medal}
${jn(f.finishTime)}`)));let a=A_(cr,_e,ae,[...q.cps,q.finish]);I("#resPace").textContent=a.map(f=>aa[f]).join(" "),I("#resPace").ariaLabel="Pace, part by part: "+a.map(f=>f.toLowerCase()||"slower than bronze").join(", "),I("#resWhere").textContent=`${Ee[q.biomeName].emoji} ${q.name}${lu(q)}`,De&&qM(De,[{name:ra,at:_e},...ae.map(f=>({name:f.name,at:_e+(f.finishTime-f.clock)/f.form}))].sort((f,y)=>f.at-y.at).map(f=>f.name)),YC(),Hb();let l=T_(cr,_e,as);I("#resSplits").replaceChildren(...l.map((f,y)=>{let g=document.createElement("li"),x=Math.abs(f)<.005;return g.className=x?"":f<0?"gain":"loss",g.textContent=`Part ${y+1}
${x?"even":(f<0?"\u2212":"+")+Math.abs(f).toFixed(2)}`,g})),I("#resSplits").hidden=!l.length;let c=q.id.startsWith("made-")&&!De;I("#rebuild").hidden=!c,c&&Ze("built");let h=q.id===Mi()?E_():0;I("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let u=us?.id===q.id?_e-us.time:null;I("#resChallenge").textContent=u===null?"":u<0?`You beat their time by ${(-u).toFixed(2)} s. Send it back!`:`${u.toFixed(2)} s behind the time you were sent`;let d=Al(q.id,_e);wa=R_({game:ki.gameName,id:q.id,name:q.name,emoji:q.biome.emoji,time:_e,medal:e,place:Mo(t),pace:a,...nu,days:h,link:d});let p=(f,y)=>Object.keys(f).indexOf(y).toString(36);zp=q.id&&Al(q.id,_e,`${p(Jn,$n)}${p(ei,ur)}${hg(Xr,_e,q)}`),I("#shareGhost").textContent="Send my ghost",I("#shareGhost").hidden=!zp,I("#share").textContent="Share result",Wt&&Wt.done(q.id,+_e.toFixed(2)),Ox(),Ke("results"),[523,659,784].forEach((f,y)=>setTimeout(()=>he(f,.2),y*130))}var _x=0,Tp=0,_b=0;function zb(n){if(It!=="race"||Ge>0)return;let t=Math.hypot(_.vx,_.vz),e=t*n/1e3;if(Ze("km",e),Ze("secs",n),q.roam&&Ze("roamKm",e),or("top",t*3.6),_.drifting&&!_.air?(_x+=n,Ze("drift",n),or("longDrift",_x)):_.drifting||(_x=0),_.air?(Tp+=n,Tp>.25&&Ze("air",n),or("longAir",Tp)):Tp=0,(_b-=n)<0){_b=1;for(let i of zg())bs(`\u2B50 Goal done: ${i.text}`,!0)}}var Lx=0,bs=(n,t=!1)=>{I("#toast").textContent=n,Lx=4,t&&he(1040,.18,.05)};function Hb(n="#resNews"){let t=[...zg().map(e=>`\u2B50 Goal done: ${e.text}`),...Hg().map(e=>`${e.icon} New badge: ${e.name}`)];I(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),I(n).hidden=!t.length,Ur()}var dn="",Jp=[],Hp=[],pa=null,cu=0,sn=i_(Ne);Wn&&(sn.shot="Chase");var Gb=0;function Vb(n,t={path:Xr,tape:Jp,hits:Hp,time:_e}){if(n!=="photo"&&!pa){if(t.path.length<40)return;Gb=t.time,pa={car:{..._},rivals:ae.map(e=>({...e}))},sn.load({track:q,...t}),hn.clear(),au(),Li=0}dn=n}function Jl(){pa&&(Object.assign(_,pa.car),ae.forEach((n,t)=>{Object.assign(n,pa.rivals[t]),q.roam||Ag(n,q,Kd(n))}),hn.clear()),dn="",pa=null,sn.paused=!1}function XC(n){sn.play(n)&&(hn.clear(),au());let t=sn.pose(_,ti);ae.forEach((e,i)=>t?Ag(e,q,t[i]):WM(e,q,sn.time));for(let{hz:e,fly:i}of sn.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});dn==="watch"&&document.activeElement!==I("#filmAt")&&(I("#filmAt").value=sn.time),I("#filmTime").textContent=jn(sn.time)}function Vx(n,t){Vb(n,t),dn===n&&(I("#film").dataset.how=n,I("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",I("#filmAt").max=sn.length,I("#filmNote").textContent="Drag the picture to look around",hu(),Ke("film"))}function Wx(){if(dn==="photo")return dn="",Ke("pause");if(It==="menu")return So(),uS(),Ke("records");Wn||Wt||ie?Jl():dn="back",Ke("results")}function hu(){I("#filmPlay").textContent=sn.paused?"Play":"Pause",I("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[sn.speed]}`,I("#filmShot").textContent=`Camera: ${sn.shot}`}var qC=()=>{dn==="watch"&&sn.shot!=="Free"&&(sn.shot="Free",sn.free.yaw=Math.atan2(Ne.position.x-_.x,Ne.position.z-_.z),hu())},Pp=(n,t,e=1)=>{qC();let i=sn.free;i.yaw+=n,i.up=dt(i.up+t,.02,1.45),i.far=dt(i.far*e,3.6,40)};function YC(){I("#resCup").hidden=!De,I("#again").textContent=De?Ml(De)?"To the podium":"Next race":"Race again",De&&(I("#resCupName").textContent=`${sa(De).name}, ${Ml(De)?"final points":`after race ${De.race} of ${sa(De).tracks.length}`}`,I("#resCupList").replaceChildren(...Ig(De).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===ra&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function Wb(n){let t=ep();if(Wt){I("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}De=t?.k===n?t:Cg(n,I("#cupLevel").value),Mn(tp(De))}function ZC(){let n=Ig(De),t=1+n.findIndex(l=>l.name===ra),{name:e,prize:i}=sa(De),s=oa()[e]===1,r=De.k===Us;Jl();let o=YM(De,t);o&&Ze("stars",Sh),xt.set("cupLevel",De.level),Hx(!1),It="podium";let a=ru.show(q,n.map(l=>l.name===ra?{me:!0}:{car:ae.find(c=>c.name===l.name).car}));Object.assign(_,{x:a.x,y:a.y,z:a.z,h:a.h,i:q.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Vl=0;for(let l in ti)ti[l]=0;hn.clear(),Li=t<4?6:0,I("#podTitle").textContent=`${jd[t]||"\u{1F3C1}"} ${Mo(t)} in the ${e}`,I("#podText").textContent=r?o?`You won this week's cup and earned ${Sh} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${De.level}.`:`Win it to earn ${Sh} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${De.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,I("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===ra&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),I("#podAgain").onclick=(l=>()=>Wb(l))(De.k),De=null,sS(),Ke("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>he(l,.3),c*170))}function $b(){I("#cupList").replaceChildren(...JM(Wb)),I("#cupLevel").value=wh[xt.get("cupLevel")]?xt.get("cupLevel"):"Normal",I("#cupNote").textContent=ep()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Kp(){Wt&&uu(),ue=Q_(),Mn(ue.id)}function JC(){ae.forEach((n,t)=>{n.form=eb,HM(n,q,Math.min(q.finish,q.start+tb[t])),n.ahead=!0}),xp(ue,lx(ue,q,ae[0],0))}function KC(){let n=Math.hypot(_.vx,_.vz),{nitro:t}=_;ue.metres=vp(ue,q,q.finish)*1e3,ax(ue),Mn(ue.id),bo(q.start),Object.assign(_,{vx:Math.sin(_.h)*n,vz:Math.cos(_.h)*n,nitro:t}),Ze("races"),he(660,.12),setTimeout(()=>he(880,.2),120)}function jC(){let n=vp(ue,q,_.i),t=Ae("marathonKm"),e=n>t;or("marathonKm",n),or("marathonStage",ue.stage),e&&(Li=1.6),Qp("Time's up",ss(n,2),`You reached stage ${ue.stage}, ${q.name}.`,e?t?`New best, ${ss(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${ss(t,2)}, on stage ${Ae("marathonStage")}.`),wa=`${ki.gameName} marathon: ${ss(n,2)}, stage ${ue.stage}
How far can you get?
${Al("",0).split("#")[0]}`,[523,440,392].forEach((i,s)=>setTimeout(()=>he(i,.25),s*150))}function jp(){Wt&&uu(),Te=Y_(ae,xt.get("pace")),Mn(Te.id)}function QC(n){if(_.i>=q.finish)return tI(),!0;let t=K_(Te,q,_.i,ae),e=(gp(q,_.i)-_.i)*Ue;return tu()===Bh(Te)&&e<320&&(Vp-=n)<=0&&(Vp=dt(e/260,.3,1),he(150,.08,.06)),t?(Te.told=_e,t==="you"?(Te.over=2,_.boost=0,xn("KNOCKED OUT",2),he(196,.5,.1),!1):(xn(`${t.name} is out!`,1.6),he(660,.12),setTimeout(()=>he(880,.2),120),!1)):!1}function Qp(n,t,e,i){It="done",cu=1e9,Bp.hide(),I("#overTitle").textContent=n,I("#overKm").textContent=t,I("#overStage").textContent=e,I("#overBest").textContent=i,I("#overAgain").textContent=Te?.won?"Next round":"Go again",I("#overShare").hidden=!!Te?.won,I("#overShare").textContent="Share result",I("#overMedals").replaceChildren(),I("#overTracks").hidden=!ke,Hb("#overNews"),Ke("over")}function tI(){let n=Ae("knockRounds");Te.won=!0,Ze("races"),Ze("wins"),Ze("knockWins"),or("knockRounds",Te.round),Li=1.6,Qp(`Round ${Te.round} won`,jn(_e),`The last car running on ${q.name}. The next round is a little faster.`,Te.round>n?n?"That is your best knockout so far.":"":`Your best is ${n} ${n===1?"round":"rounds"}.`),[523,659,784].forEach((t,e)=>setTimeout(()=>he(t,.2),e*130))}function bb(){let n=Te.round-1,t=Ae("knockRounds"),e=i=>`${i} ${i===1?"round":"rounds"}`;Ze("races"),wa=`${ki.gameName} knockout: ${e(n)} won
How long can you stay in?
${Al("",0).split("#")[0]}`,Qp("Knocked out",`${e(n)} won`,`You went out ${Mo(Bh(Te))} in round ${Te.round}, on ${q.name}.`,t>n?`Your best is ${e(t)}.`:t?"That equals your best.":"Win a round and the next one is a little faster."),[523,440,392].forEach((i,s)=>setTimeout(()=>he(i,.25),s*150))}function Xb(n){ke=Ng(n),Mn(n)}function Dx(){let n=M_(ke);n&&(xn(`+${n.toLocaleString("en")}`,.9),he(880,.1))}function qb(){if(!ke||It!=="race")return;let n=__(ke);n&&(xn(`CHAIN LOST  \u2212${n.toLocaleString("en")}`,1.2),he(150,.25))}function eI(){Dx();let n=Tl()[ke.id]||0,{score:t}=ke,e=Ah(t),i=[...El].reverse().find(([,r])=>r>t),s=r=>r.toLocaleString("en");b_(ke),or("driftScore",t),or("driftChain",ke.top),Ze("races"),It="done",cu=1e9,e&&t>n&&(Li=1.6),Qp(e?`${e} drift medal`:"Drift run",s(t),`points on ${q.name}${lu(q)}. ${ke.top?`Your best chain was ${s(ke.top)}.`:"Drift through the bends to score."}`,[t>n?n?`New best, ${s(t-n)} more.`:"":`Your best here is ${s(n)}.`,i&&`${s(i[1]-t)} more for ${i[0].toLowerCase()}.`].filter(Boolean).join(" ")),I("#overMedals").replaceChildren(...El.map(([r,o])=>Yx({medal:r},t>=o,`${r}
${s(o)}`))),wa=`${ki.gameName} drift run: ${s(t)} points on ${q.name}${e?`, ${e.toLowerCase()} medal`:""}
Can you slide further?
${Al("",0).split("#")[0]}`,(e?[523,659,784]:[523,440]).forEach((r,o)=>setTimeout(()=>he(r,.2),o*130))}function Yb(n,t){$x(),So(),ie=nb(n,t),kg(!0);for(let e of ie.seats){let i=rr(ei[e],!0,$n);i.visible=!1,En.add(i),Vr.set(e,i)}I("#restart").textContent="Skip this turn",Xx("Get ready")}function $x(){if(ie){ie=null,kg(!1);for(let n of Vr.values())En.remove(n);Vr.clear(),I("#restart").textContent="Restart",I("#podDone").hidden=!1,Wr()}}function Xx(n){let t=Nl(ie);if(Wr(ei[t],"Plain"),q.id!==zh(ie)){Yp(zh(ie)),bo(q.start-3),_e=0,hn.clear(),It="menu";for(let e of ae)e.car.visible=!1}I("#turnTitle").textContent=`${t}, it's your turn`,I("#turnNews").textContent=n,I("#turnTrack").textContent=`${q.biome.emoji||Ee[q.biomeName].emoji} ${q.name}, track ${ie.race+1} of ${ie.tracks.length}`,Zb(),I("#turnGo").textContent=`Start ${t}'s turn`,Ke("turns")}function Zb(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};I("#turnTimes").replaceChildren(...Dl(ie).map(e=>n(e.seat,e.time===null?"skipped":jn(e.time),e.got===void 0?"":` (+${e.got})`))),I("#turnTimes").hidden=!ie.runs.length;let t=ie.tracks.length>1&&(ie.race>0||ie.turn>=ie.order.length);I("#turnPoints").hidden=I("#turnPointsName").hidden=!t,I("#turnPoints").replaceChildren(...yp(ie).map(e=>n(e.seat,e.points)))}function Jb(n){let t=Nl(ie),e=Hh(ie),i=ib(ie,n===null?{time:n}:{time:n,splits:cr,path:Xr});It="done",cu=1e9;let s=Hh(ie);n!==null&&(Li=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>he(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${jn(n)}.`;if(!i)return Xx(r);I("#turnTitle").textContent=s?`${s.seat} wins ${q.name}`:"Nobody finished",I("#turnNews").textContent=r,I("#turnTrack").textContent=`Track ${ie.race+1} of ${ie.tracks.length} is done.`,Zb(),I("#turnGo").textContent=cx(ie)?"To the podium":"Next track",Ke("turns")}function qx(){if(It==="podium")return;if(ie.turn<ie.order.length)return Mn(zh(ie));if(!cx(ie))return sb(ie),Xx("The player in front drives first.");let n=yp(ie),t=n[0];Wr(ei[t.seat],"Plain");for(let[i,s]of Vr){En.remove(s);let r=rr(ei[i],!1,$n);En.add(r),xa&&tm(r,xa),r.visible=!1,Vr.set(i,r)}Jl(),It="podium";let e=ru.show(q,n.map((i,s)=>s?{car:Vr.get(i.seat)}:{me:!0}));Object.assign(_,{x:e.x,y:e.y,z:e.z,h:e.h,i:q.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Vl=0;for(let i in ti)ti[i]=0;hn.clear(),Li=6,I("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",I("#podText").textContent="",I("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),I("#podDone").hidden=!0,I("#podAgain").onclick=((i,s)=>()=>Yb(i,s))(ie.seats.length,ie.tracks.length),Ke("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>he(i,.3),s*170))}function Yx(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Zx=(n=_)=>n.h+(n.flair||0);function tm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=yn.settings.detail?1:0}function nI(n,t){let e=new Set;for(let a of dn&&dn!=="photo"?[]:va()){let l=Gr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(En.remove(l),l=null),l||(l=rr(ei[a.paint],!1,a.car),l.userData.kind=a.car,En.add(l),Gr.set(a.id,l),Fd(l,!!q.night),xa&&tm(l,xa),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,vh(l,ei[a.paint],a.pattern,ei[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&dg(l,ea[a.rims][0]));let[h,u,d,p,f,y]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+f*g,v=d+y*g,w=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(se(l.position.x,x,w),se(l.position.y,u,w),se(l.position.z,v,w)),l.rotation.y+=Pe(l.rotation.y,p)*w;for(let b of l.userData.wheels)b.spin.rotation.x+=Math.hypot(f,y)*n/.52;e.add(a.id)}let i=It==="race"||It==="paused"||It==="done",s=Wi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Jh[Wi.colour],x:Wi.car.position.x,y:Wi.car.position.y,z:Wi.car.position.z,h:Wi.car.rotation.y}]:[];if(Ln)for(let a of Ln.all)s.push({id:a.id,hot:Xe.it===a.id,name:(Xe.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(ie)for(let[a,l]of Vr)l.visible&&s.push({id:a,name:a,colour:Jh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=q.roam&&It==="race"&&(q.events.target||q.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];kC.update(i&&(!dn||dn==="photo")?va().map(a=>{let l=Gr.get(a.id);return{id:a.id,hot:Xe.it===a.id,name:(Xe.it===a.id?"IT: ":"")+Ma(a),colour:Jh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],_,n);for(let[a,l]of Gr)l.visible=e.has(a)&&It!=="menu",(Wt&&!Wt.peers.has(a)||!Wt)&&(En.remove(l),Gr.delete(a))}function Ma(n){let t=i=>`${i.paint} ${i.car}`,e=Wt?[{id:Wt.id,paint:ur,car:$n},...Wt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function Kb(){let n=document.createElement("li");n.textContent=`You: ${Ma({id:Wt?.id,paint:ur,car:$n})}`;let t=Wt&&[...Wt.peers.values()].find(e=>e.k);I("#mpFollow").hidden=!t,I("#mpWins").textContent=Jx(),t&&(I("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),I("#mpList").replaceChildren(n,...Wt?[...Wt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Ma(e)}`,i}):[])}var _o={},Nx=0,Fx=0,Jx=()=>Wt&&Object.keys(_o).length?`Wins so far: you: ${_o.me||0}${[...Wt.peers.values()].map(n=>`, ${Ma(n)}: ${_o[n.id]||0}`).join("")}`:"";function Ox(){let n=Wt&&!q.roam?[...Wt.peers.values()].filter(e=>e.time&&e.timeOn===q.id):[];if(I("#resFriends").hidden=!n.length,!(Wt&&!q.roam&&It==="done"?va().some(e=>!(e.time&&e.timeOn===q.id)):!0)&&n.length&&Nx!==Fx&&!n.some(e=>e.counted)){Nx=Fx;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+_e.toFixed(2)?e.id:"me";_o[i]=(_o[i]||0)+1}I("#resWins").textContent=Jx();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Wt;I("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Ma(e)}: ${jn(e.time)}`,i}))}var iI=(n=pa?.car||_)=>({k:It==="menu"||!n?"":q.id,p:n?[n.x,n.y,n.z,Zx(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function lr(n){let t=!!(ki.multiplayer.url&&ki.multiplayer.key),e=xt.get("mpAge");I("#mpWho").hidden=!t,I("#mpAge").hidden=!t||e!==null,I("#mpOut").hidden=!t||!!Wt||e!==!0,I("#mpIn").hidden=!Wt,I("#mpHere").hidden=!!Wt,I("#mpRoom").textContent=Wt?Wt.code:"",n!==void 0?I("#mpNote").textContent=n:t?e===!1&&(I("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):I("#mpNote").textContent="Playing with friends isn't switched on yet.",Kb()}var Sb=null,Ux=0,Bl=null,sI=()=>Sb||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Sb=null,e.remove(),t()},document.head.append(e)});async function jb(n){if(xt.get("mpAge")!==!0)return;uu(),lr("Joining\u2026");let t=++Ux,e;try{e=await sI()}catch{return lr("Can't load the friends part of the game. Check your connection and try again.")}t!==Ux||Wt||(Wt=e.joinRoom(ki.multiplayer,n,{paint:ur,car:$n,pattern:Gl,second:Kh,rims:ga},{paint:Object.keys(ei),car:Object.keys(Jn),pattern:Object.keys(yo),second:Object.keys(ei),rims:Object.keys(ea)},iI,{players(){Kb()},go(i){It==="race"&&q.id===i&&!q.roam||Mn(i)},done(){It==="done"&&Ox()},tag(i,s){Xe.hear(s,i.id,q.roam&&It!=="menu"?q.id:"")},tagged(i,s){Xe.heard(s,i.id)},news(i,s){bs(`${Ma(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${lg[s]}`}`),he(s==="out"?330:740,.1,.05),It==="done"&&Ox()},status(i){i==="full"?(Wt=null,lr(`That room is full (${4} players).`)):lr(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Bl?bs("Connection to your friends lost. Trying again\u2026"):i==="in"&&Bl===!1&&bs("Back with your friends"),i==="in"?Bl=!0:Bl&&(Bl=!1)}}),lr("Joining\u2026"))}function uu(){Kx(),Ux++,Bl=null,_o={},Nx=0;let n=Wt;Wt=null,n?.leave(),lr("")}var Gp=0,Vp=0,Ln=null,Xe=cM(n=>Wt?.tell(n),oI),Kx=()=>{Xe.stop(),Gp=0,Ln?.stop(),Ln=null},ls=()=>Wt?Wt.id:"me",zl=n=>n===ls()?"You":Ln?Ln.all.find(t=>t.id===n)?.name:Wt?.peers.has(n)?Ma(Wt.peers.get(n)):"Someone who left",Qb=()=>Wt?[Wt.id,...Wt.peers.keys()]:["me",...ae.map((n,t)=>"bot"+t)],tS=n=>[...q.roam&&It!=="menu"?[{id:ls(),x:_.x,y:_.y,z:_.z,vx:_.vx,vz:_.vz}]:[],...Ln?Ln.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...va().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],rI=()=>{let n=Math.ceil(Xe.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return Xe.it===ls()?`You're it! Touch another car  ${t}`:`${zl(Xe.it)} is it. Keep away!  ${t}`};function eS(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Wt&&!Wt.peers.size){I("#mpNote").textContent=I("#mapNote").textContent=t,It!=="menu"&&bs(t);return}hp(),Xe.begin(typeof n=="string"?n:q.roam&&It!=="menu"?q.id:"roam",Qb())}function oI(n,t){if(n==="go"){Mn(t.k);let e=s=>Qb().sort().indexOf(s)*Math.PI/2,i=e(ls());if(Gx(Math.sin(i)*14,Math.cos(i)*14,i),!Wt){Ln=hM(ae,q);for(let s of Ln.all)Ln.line(s,e(s.id))}Ge=t.it===ls()?li.head:0,xn(Ge?"YOU'RE IT!":"DRIVE AWAY!",2),bs(Ge?"Count to five, then touch another car":`${zl(t.it)} is it`),Rx([60,40,60])}else if(n==="it"){let e=t.id===ls();t.joined?bs(`A game of tag is on. ${e?"You are":`${zl(t.id)} is`} it`):t.by===ls()?(xn("GOT THEM!",1.4),_s(.8),Ze("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>he(i,.15),s*90))):e?(xn("YOU'RE IT!",2),_i=Math.max(_i,.35),he(180,.4,.1),Rx([80,40,80])):(bs(`${zl(t.id)} is it now`),he(520,.1,.05))}else if(n==="time")xn("TIME'S UP",2),he(196,.5,.1);else if(n==="off")bs("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===ls()?"me":r;if(Wt)for(let r of t)r.won&&(_o[e(r.id)]=(_o[e(r.id)]||0)+1);let i=t.find(r=>r.id===ls())?.won,s=t.filter(r=>r.won).map(r=>zl(r.id));if(i&&Ze("tagWins"),It==="menu"||!q.roam)return;It==="race"&&fu(),I("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",I("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+zl(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),I("#tagWins").textContent=Jx(),Jl(),Ke("tagDone"),i&&(Li=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>he(r,.25),o*130))),Ln?.stop(),Ln=null}}function nS(n,t){if(Gp=0,!Xe.map||Ln&&It!=="race")return;let e=Ln?Math.min(.1,n):n,i=tS(t);if(Xe.step(e,ls(),i,!!Ln),Ln)for(let o of i)o.secs=Xe.timeOf(o.id);if(Ln?.step(e,i,Xe.it,Xe.ready,o=>Xe.chase(o,i)),!Xe.on)return;if(Xe.it===ls()){Gp=Xe.ready?Xe.chase(ls(),i):0,It==="race"&&Ge<=0&&(_.nitro=Math.min(1,_.nitro+e*.05));return}let s=i.find(o=>o.id===Xe.it),r=s?Math.hypot(s.x-_.x,s.z-_.z):999;r<70&&It==="race"&&(Vp-=e)<=0&&(Vp=dt(r/60,.3,1),he(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])I(n).onclick=eS;I("#tagRoam").onclick=()=>Yl();function bx(n,t){let e=Math.max(0,_e-Xp)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(It==="race"||It==="paused")&&Ge<=0&&!!r,n.visible&&(n.position.set(se(s[0],r[0],o),se(s[1],r[1],o),se(s[2],r[2],o)),n.rotation.y=s[3]+Pe(s[3],r[3])*o)}function aI(n,t,e,i){if(q.roam)return Math.atan((q.heightAt(n+e*1.4,t+i*1.4)-q.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=q.S[Math.max(0,_.i-1)],r=q.S[Math.min(q.n,_.i+1)];return s.lift>r.lift+1?jh:Math.atan((r.y-s.y)/(2*Ue))*(s.t.x*e+s.t.z*i)}function lI(n,t){for(let e of q.roam?ae.filter(i=>i.car.visible):Wl()){let i=q.roam?Math.hypot(e.x-_.x,e.z-_.z)<120:Math.abs(e.i-_.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&It==="race";if(!q.roam)for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!yn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Nb)Math.random()<n*26&&hn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,!q.roam&&q.S[e.i].patch?q.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function iu(n,t){let e=Math.hypot(_.vx,_.vz),i=It==="race"||!!dn,s=_.boost>0&&i,r=Math.sin(_.h),o=Math.cos(_.h),a=mi.userData;mi.position.set(_.x,_.y,_.z),mi.rotation.y=Zx();let l=Wn?.5:1;a.body.rotation.z=dt(ti.roll,-.15,.15)*l,a.body.rotation.x=dt(ti.pitch+(_.air?-.06:0),-.12,.12)*l,a.body.position.y=dt(ti.y,-.22,.1)*l;for(let U of q.hazards)U.fly&&U.hit&&It!=="paused"&&(U.mesh.position.x+=U.fly.x*n,U.mesh.position.y+=U.fly.y*n,U.mesh.position.z+=U.fly.z*n,U.fly.y-=24*n,U.mesh.rotation.x+=9*n,U.mesh.position.y<-60&&(U.fly=null));let c=($e.brake||_.ease>.25)&&It==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Vl=se(Vl,_.air?0:Math.atan(q.S[_.i].bank),Math.min(1,n*10)),mi.rotation.z=Vl,jh=se(jh,_.air?Math.atan(_.vy/Math.max(20,e))*.6:aI(_.x,_.z,r,o),Math.min(1,n*14)),mi.rotation.x=-jh;for(let U of a.flames)U.visible=s,s&&U.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?1:.75+Math.random()*.6);let{particles:h,shake:u}=yn.settings,d=!!gx(),p=!q.roam&&!!q.S[_.i].tunnel;dn&&dn!=="photo"&&(_.wheel=dt(_.steer*.15-(_.drifting?_.lead*.9:0),-.6,.6));for(let U of a.wheels)U.spin.rotation.x+=e*n/.52*(U.front?1:i&&_.hand?0:1+(_.spin||0)*1.5),U.front&&(U.hub.rotation.y=dt(_.wheel||0,-.6,.6));if(i&&!_.air&&Ge<=0){let U=!_.drifting&&_.wide>.4&&e>14,Y=!_.drifting&&_.spin>.3,yt=!_.drifting&&$e.brake&&e>14&&_.longG<-Hi*.7,lt=Math.abs(Pe(_.h,Math.atan2(_.vx,_.vz)));if(Nb.forEach((vt,Et)=>{let Rt=_.x-r*1.32+o*vt,Tt=_.z-o*1.32-r*vt,Gt=_.y+Math.sin(Vl)*vt;(_.drifting&&(_.hand||lt>.06)||Y||yt)&&hn.mark(Et,Rt,Gt,Tt),h&&(_.drifting?(Math.random()<n*44*dt(lt/.3,.1,1)&&hn.puff(Rt,Gt+.35,Tt,_.charge>2.4?16743092:_.charge>1.7?16755797:_.charge>=pi.longDrift?8837375:16053752,-_.vx*.1,1.4,-_.vz*.1,.7,2.5,.7,.42),_.charge>=pi.longDrift&&Math.random()<n*14&&hn.spark(Rt,Gt+.1,Tt,_.vx*.55,_.vz*.55)):d&&e>16&&!q.S[_.i].tunnel?Math.random()<n*e*.5&&hn.puff(Rt,Gt+.25,Tt,q.roam?q.weather.dust:q.biome.dust,_.vx*.35,1.6,_.vz*.35,.5,3,.4,.3):q.S[_.i].patch&&e>10?Math.random()<n*25&&hn.puff(Rt,Gt+.3,Tt,q.biome.dust,-_.vx*.08,1,-_.vz*.08):(U||Y||yt)&&Math.random()<n*(Y?50:26)&&hn.puff(Rt,Gt+.25,Tt,14672874,_.vx*(Y?.2:.6),.7,_.vz*(Y?.2:.6),.4,2.6,Y?.4:.26,.34))}),h&&!s&&($e.gas||hs)&&!$e.brake)for(let vt of[-.55,.55])Math.random()<n*10&&hn.puff(_.x-r*2.45+o*vt,_.y+.47,_.z-o*2.45-r*vt,11449792,_.vx*.86,.4,_.vz*.86,.24,1.2,.2,.3)}if((!_.drifting||_.air||!i)&&hn.lift(),Li>0&&!Wn&&h){Li-=n;for(let U=0;U<3;U++)hn.puff(_.x+r*12+(Math.random()-.5)*14,_.y+6+Math.random()*3,_.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}hn.update(n),hn.drift(n,Ne.position,!p&&!Wn&&(h||!!gx()),!h);let f=It==="race"||dn==="watch"&&!sn.paused;if(z_(f||It==="menu"?gx():"",p),d&&!q.roam&&h&&i&&Ge<=0){for(let U of Wl())if(Math.abs(U.i-_.i)<45&&Math.random()<n*14){let Y=q.S[U.i].t;hn.puff(U.x-Y.x*1.6,U.car.position.y+.4,U.z-Y.z*1.6,q.biome.dust,Y.x*14,1.8,Y.z*14,.55,3.4,.5,.3)}}if(It!=="paused"&&lI(n,i&&Ge<=0),bx(Lb,ie?null:as?.path),Wi&&bx(Wi.car,Wi.path),ie)for(let[U,Y]of Vr)It!=="podium"&&bx(Y,ie.runs.find(yt=>yt.seat===U)?.path);let y=Ne.aspect<1?1.3:1,g=ma==="Far"?1.6:1,x=Wn?0:dt(e/pi.top,0,1.2)**1.5,v=(8.4-x*1.5+(s&&!Wn?1:0))*y*g,w=3.35-x*.6,b=_.h+(e>5?Pe(_.h,Math.atan2(_.vx,_.vz))*.55*(_.slack||0):0);if(Yh=se(Yh,Wn||It!=="race"||_.air?0:dt(_.longG/Hi,-1,.8),Math.min(1,n*5)),Wn||It!=="race")Br=b,Zh=0;else for(let U=n;U>0;U-=.01){let Y=Math.min(.01,U);Zh+=(Pe(Br,b)*200-Zh*24)*Y,Br+=Zh*Y}let E=new J(_.x-Math.sin(Br)*(v+Yh*1.1),_.y+w*y*g,_.z-Math.cos(Br)*(v+Yh*1.1));Up.lerp(E,1-Math.exp(-11*n)),Ne.position.copy(Up);let M=_.vx*o-_.vz*r,m=!Wn&&It==="race";for(let U=n;U>0;U-=.01){let Y=Math.min(.01,U);Ip+=(((m?dt(-M*.09,-1.7,1.7):0)-qh)*55-Ip*11)*Y,qh+=Ip*Y,Xh+=((_.y+(m?ti.y*2.2:0)-kl)*110-Xh*15)*Y,kl+=Xh*Y}m||(kl=_.y,Xh=0),Ne.position.x+=Math.cos(Br)*qh,Ne.position.z-=Math.sin(Br)*qh,Ne.position.y=kl+w*y*g,kp&&u&&_i>gb+.04&&ab(_i*1.5,90+_i*350),gb=_i=Math.max(0,_i-n*1.6);let S=u?_i+(s?.06:0)+dt((e-42)/12,0,1)*.03:0;if(Ne.position.x+=(Math.random()-.5)*S,Ne.position.y+=(Math.random()-.5)*S,Ne.lookAt(_.x+r*6,se(_.y,kl,.5)+1.5,_.z+o*6),ma==="Bonnet"&&It!=="menu"){let U=Math.sin(b),Y=Math.cos(b);Ne.position.set(_.x+U*.8,_.y+1.62,_.z+Y*.8),Ne.position.x+=(Math.random()-.5)*S*.4,Ne.position.y+=(Math.random()-.5)*S*.4,Ne.lookAt(_.x+U*14,_.y+1.1,_.z+Y*14)}if(It==="podium")ru.film(Ne,n);else if(jx){Hl+=Wn?0:n*.35;let U=Ne.aspect<1?9.5:7.4;Ne.position.set(_.x+Math.sin(_.h+Hl)*U,_.y+2.3,_.z+Math.cos(_.h+Hl)*U),Ne.lookAt(_.x,_.y+.75,_.z)}else if(It==="menu"){Hl+=Wn?0:n*.13;let U=_.h+Math.sin(Hl)*.55-.35,Y=Ne.aspect<1?17:13;Ne.position.set(_.x+r*3+Math.sin(U)*Y,_.y+2.6,_.z+o*3+Math.cos(U)*Y),Ne.lookAt(_.x+r*3,_.y+1.1,_.z+o*3)}oS(dn!=="watch"&&["podium","menu","done"].includes(It)),xx=se(xx,Wn||It!=="race"?0:dt(ti.roll,-.1,.1)*.45,Math.min(1,n*6)),Ne.rotateZ(-xx);let A=Wn?64:62+x*19+(s?7+_.punch*9:0);if(Ne.fov=se(Ne.fov,A,Math.min(1,n*(s&&_.punch>.5?10:5))),Ne.updateProjectionMatrix(),dn&&sn.film(_,n),nI(n,performance.now()),q.sky.position.set(Ne.position.x,0,Ne.position.z),!Wn&&It!=="paused"&&(lh.value+=n),yn.shafts(q.biome.storm||!q.roam&&q.S[_.i].tunnel||q.roam&&q.weather.kind?0:q.biome.night?.35:q.biome.stars?.3:1,q.biome.sun,qo(q.biome)),q.roam?q.frame(_,It==="paused"?0:n,!!Wt||!!Ln,yn.settings.level==="low",()=>{he(392,.35,.05),he(494,.35,.05)}):q.lights?.frame(_),q.roam){cs.intensity=3.3*(q.biome.dim||1)*q.weather.light;let U=q.weather.word();U&&It==="race"&&bs(U)}for(let U of ae)U.car.visible&&pg(U.car,Ne);for(let U of Gr.values())U.visible&&pg(U,Ne);for(let U of q.slices)U.visible=U.userData.z-_.z>-350&&U.userData.z-_.z<750;q.biome.low?cs.position.set(_.x+15,_.y+27,_.z+46):cs.position.set(_.x-38,_.y+44,_.z-28),cs.target.position.set(_.x,_.y,_.z),I("#time").textContent=ue?Math.max(0,ue.left).toFixed(1):jn(_e),I("#clockChip").classList.toggle("hurry",!!ue&&ue.left<6);let T=Xe.on?rI():q.roam?q.events.line||q.traffic.line:"";I("#event").classList.toggle("hot",Xe.on&&Xe.it===ls()),I("#event").textContent!==T&&(I("#event").textContent=T),Px>0&&(Px-=n)<=0&&(I("#split").textContent="");let R=I("#lights"),D=It==="race"&&!q.roam&&!(ue?.stage>1)&&_e<.8?Ge>0?String(3-Math.ceil(Ge)+1):"go":"";R.dataset.n!==D&&(R.dataset.n=D),R.classList.toggle("now",Ge>0&&Ge<.7);let N=Math.round(e*3.6);I("#speed").textContent=Math.round(K0(e*3.6));let X=dn&&dn!=="photo"?{...dh(N,Jn[$n].gears),pull:.8}:{gear:_.gear,rpm:_.rpm,pull:_.shift>0?0:$e.gas||hs&&!$e.brake?1:.15};Ge>0&&It==="race"&&(X.rpm=$e.gas||hs&&bi&&$e.drift?.8+Math.sin(t*.03)*.06:.12),X.mass=Jn[$n].mass,I("#gear").textContent=FC.draw(N,X,s,n),I("#place").textContent=q.roam?q.count():ke?`${ke.score.toLocaleString("en")} points`:ue?`Stage ${ue.stage}`:Te?`${Mo(tu())} of ${Bh(Te)}`:Mo(tu());let Z=!!Te&&It==="race"&&Ge<=0&&tu()===Bh(Te);I("#partsChip").classList.toggle("last",Z),Te&&It==="race"&&!Te.over&&(I("#split").textContent=`${gp(q,_.i)<q.finish?"Cut":"Finish"} in ${Ns(Math.max(0,gp(q,_.i)-_.i)*Ue,10)}`,I("#split").className=Z?"loss":"gain");let j=ke&&It==="race"&&ke.chain>=1;if(I("#chain").hidden=!j,j&&(I("#chainPoints").textContent=Math.round(ke.chain).toLocaleString("en"),I("#chainTimes").textContent=`\xD7${wl(ke)}`,I("#chain").dataset.n=wl(ke),I("#chain").style.opacity=dt(1.15-ke.gap/Dg,.25,1)),ke&&It==="race"){let U=[...El].reverse().find(([,Y])=>Y>ke.score);I("#split").textContent=U?`${U[0]} ${U[1].toLocaleString("en")}`:"Gold!",I("#split").className=U?"":"gain"}(mb-=n)<=0&&(mb=.2,I("#gap").textContent=It==="race"&&Ge<=0&&!q.roam?HC():""),I("#progress").style.width=dt((_.i-q.start)/(q.finish-q.start),0,1)*100+"%";let K=_.nitro>=Ax-.001&&It==="race"&&Ge<=0;I("#charge").style.width=_.nitro*100+"%",I("#meter").classList.toggle("ready",K),I("#tNitro").classList.toggle("ready",K);let ft=K?bi?"NITRO READY":kp?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Kn("nitro")[0].toUpperCase()}`:"NITRO";I("#meterName").textContent!==ft&&(I("#meterName").textContent=ft),I("#rush").classList.toggle("on",s&&!Wn);let F=0,W=dt(Math.round(e*1.8/Ue),25,70);for(let U=_.i+8;U<Math.min(q.n,_.i+W);U++)if(Math.abs(q.S[U].curve)>.016){F=Math.sign(q.S[U].curve);break}(It!=="race"||Ge>0)&&(F=0);let tt=!1;if(F&&!q.roam)for(let U=_.i+3;U<Math.min(q.n-6,_.i+W)&&!tt;U+=2){let Y=Math.abs(q.S[U].curve+q.S[U+2].curve+q.S[U+4].curve)/3,yt=Math.sqrt(Hi*1.05*(q.biome.slick||1)/Math.max(Y,1e-4));tt=e>(yx?.98:1.06)*Math.sqrt(yt*yt+34*(U-_.i)*Ue)}(F!==vx||tt!==yx)&&(F&&F!==vx?he(F>0?700:760,.07,.045):tt&&he(520,.12,.06),yx=tt,I("#turn").classList.toggle("brake",tt),vx=F,I("#turn").textContent=F?(tt?"BRAKE! ":"")+(F>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6"):""),It==="race"&&!zs?$r.update({counting:Ge>0,bend:F,fast:tt,speed:e,drifting:_.drifting,ready:_.charge>=pi.longDrift,nitro:K}):$r.hide(),Pb.draw(_,Wt?va().map(U=>({x:U.p[0],z:U.p[2],hot:Xe.it===U.id,paint:parseInt(Jh[U.paint].slice(1),16)})):ie?[...Vr].filter(([,U])=>U.visible).map(([U,Y])=>({x:Y.position.x,z:Y.position.z,paint:parseInt(Jh[U].slice(1),16)})):Ln?Ln.all.map(U=>({x:U.x,z:U.z,paint:U.rival.paint,hot:Xe.it===U.id})):q.roam?q.traffic.dots:ae,ei[ie&&Nl(ie)||ur]);let H=Math.max(_.spin*.6,e>12?_.wide*.45:0,$e.brake&&e>10&&_.longG<-Hi*.7?.3:0,dt((Math.abs(_.latG)/Hi-.82)*1.6,0,.28)),rt=_.air||It!=="race"&&!dn?0:_.drifting?dt(.12+Math.abs(Pe(_.h,Math.atan2(_.vx,_.vz)))*1.8,0,1):dn?0:H*(q.S[_.i].patch?.3:1);fp(f,e,rt,s,It==="race"&&_.scrape>0,X),cI(f&&Ge<=0,n,r,o),iS()}var Wh=0;function cI(n,t,e,i){let s=99,r=null,o=Wt?[...Gr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(_.vx,_.vz)})):Ln?Ln.all:q.roam?q.traffic.heard:ae.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-_.x,c.z-_.z);h<s&&(s=h,r=c)}if(!r||!n){up(!1),Wh=0;return}let a=r.x-_.x,l=r.z-_.z;up(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Wh&&t>0&&Math.abs(Wh-s)<6?(Wh-s)/t:0),Wh=s}var $h=0;function iS(){let n=q.roam?.3:dt((_.i-q.start)/(q.finish-q.start),0,1),t=It==="podium"?.9:It==="paused"?$h:It!=="race"?0:Ge>0?.2:_.boost>0||_.charge>1?1:n>.8?.9:.4+n*.4;$h+=(t-$h)*(t>$h?.05:.01),G_(q.roam?q.placeAt(_):q.biomeName,q.id,$h,It==="paused")}function Ke(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&I(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==jx&&dI(n==="garage"),n==="title"&&q&&hI()}function hI(){let n=xt.get(ya(q.id)),t=us?.id===q.id,e=n&&ae.find(r=>n.time<=r.finishTime)?.medal,i=Ee[q.biomeName];I("#trackName").textContent=`${i.emoji} ${q.id===Mi()?"Today: ":""}${q.name}, ${i.label}${lu(q)}`,I("#bestLine").textContent=n?`Your best on this track: ${jn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",I("#titleMedals").replaceChildren(...ae.map(r=>Yx(r,n&&n.time<=r.finishTime,`${r.medal}
${jn(r.finishTime)}`)));let s=Fg();I("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",I("#challenge").hidden=!t,t&&(I("#challenge").textContent=`You've been challenged: beat ${jn(us.time)} on this track.${us.ghost?" Their ghost will race you.":""}`),I("#daily").textContent=t?"Race the challenge":"Race today's track",I("#lessonOpen").hidden=t||Ae("races")>0||!!xt.get("lesson"),I("#toToday").hidden=!t||q.id===Mi()}function So(){Kx(),Jl(),Ur(),It="menu",De=null,ue=Te=ke=null,Bp.hide(),$x(),Ob(!1),ru.hide(),Yp(us?.id||Mi()),bo(q.start-3),_e=0,hn.clear(),Eg(ae,q),au(),Li=0,Ke("title")}var fu=()=>{if(It==="race"){Ur(),It="paused";for(let n in $e)$e[n]=!1;I("#tagGo").hidden=!q.roam||Xe.on&&!!Wt,I("#tagGo").textContent=Xe.on?"New game of tag":"Play tag",I("#restart").hidden=Xe.on,I("#events").classList.toggle("off",Xe.on),Ke("pause")}},Yl=()=>{It==="paused"&&(It="race",Ke(null))};document.title=`${ki.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=ki.gameName);var sS=()=>I("#paints").replaceChildren(...Object.entries(ei).map(([n,t])=>{let e=document.createElement("button"),i=qp(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===ur),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Wr(t),I("#paintNote").textContent=i?"":`Win the ${Tx(n).name} to unlock ${n} paint.`,!!i){ur=n,xt.set("paint",n),Wt?.change({paint:n});for(let s of I("#paints").children)s.ariaPressed=String(s===e)}},e}));sS();var uI=()=>{let n=Db();I("#patterns").replaceChildren(...Object.entries(yo).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Gl),i.onclick=()=>{if(Wr(void 0,t),I("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Gl=t,xt.set("pattern",t),Wt?.change({pattern:Gl}),I("#seconds").hidden=t==="Plain";for(let r of I("#patterns").children)r.ariaPressed=String(r===i)}},i})),I("#seconds").hidden=Gl==="Plain",I("#seconds").replaceChildren(...Object.entries(ei).filter(([t])=>qp(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Kh),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Kh=t,xt.set("second",t),Wr(),Wt?.change({second:Kh});for(let s of I("#seconds").children)s.ariaPressed=String(s===i)},i}))},ga=ea[xt.get("rims")]&&la()>=ea[xt.get("rims")][1]?xt.get("rims"):"Chrome",em=n=>{(n!=="Chrome"||mi.userData.rimSkin)&&dg(mi,ea[n][0])},fI=()=>I("#rims").replaceChildren(...Object.entries(ea).map(([n,[t,e]])=>{let i=document.createElement("button"),s=la()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===ga),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(em(n),I("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${la()}. Daily goals and the Cup of the Week earn them.`,!!s){ga=n,xt.set("rims",n),Wt?.change({rims:ga});for(let r of I("#rims").children)r.ariaPressed=String(r===i)}},i}));em(ga);function rS(){I("#cars").replaceChildren(...Object.entries(Jn).map(([n,t])=>{let e=document.createElement("button"),i=xg(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===$n),e.onclick=()=>{if(!i){Qx(n),wb(n),I("#carNote").textContent=TM(n);return}pI(n),rS(),I("#cars [aria-pressed=true]").focus()},e})),wb($n)}function wb(n){let t=Jn[n];I("#carNote").textContent=t.about,I("#carStats").replaceChildren(...[[`Weight: ${Jy(t.mass)}`,t.mass/270],["Speed",6+t.top],["Pull",(t.power-330)/13],["Grip",5+(t.grip-1)*40],["Quick to turn",10-(t.lazy-.75)*13],["Dirt, sand, ice",5+(t.loose-1)*11]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var jx=!1,Hl=0;function dI(n){jx=n,Hl=.6;for(let t of ae)t.car.visible=!n&&!q?.roam&&!Wt&&!ie;n?(rS(),fI(),uI(),I("#paintNote").textContent=I("#rimNote").textContent=I("#patternNote").textContent=""):(Qx($n),Wr(),em(ga))}function oS(n){if(!n){Ne.view?.enabled&&Ne.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=I(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return oS(!1);t>e?Ne.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ne.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function pI(n){Qx(n),n!==$n&&($n=n,xt.set("car",n),Wt?.change({car:n}))}var Eb=$n;function Qx(n){if(n===Eb)return;Eb=n;let t=mi;mi=rr(ei[ur],!1,n),mi.position.copy(t.position),mi.rotation.copy(t.rotation),Wr(),em(ga),En.remove(t),En.add(mi),xa&&tm(mi,xa),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Lp=["Chase","Far","Bonnet"],ma=Lp.includes(xt.get("view"))?xt.get("view"):"Chase",aS=()=>{I("#view").textContent=`Camera: ${ma}`};function lS(){ma=Lp[(Lp.indexOf(ma)+1)%Lp.length],xt.set("view",ma),aS(),It==="race"&&xn(`${ma} camera`,.8)}I("#view").onclick=lS;aS();I("#daily").onclick=()=>Mn(us?.id||Mi());var cS=()=>{I("#byDay").ariaPressed=String(!Dp),I("#byNight").ariaPressed=String(Dp)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])I(n).onclick=()=>{Dp=t,xt.set("night",t),cS()};I("#fickle").checked=Np;I("#fickle").onchange=n=>{Np=n.target.checked,xt.set("weather",Np)};cS();var hS=!1,mI=[I("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])I(n).onclick=()=>{hS=t,I("#toExplore").ariaPressed=String(!t),I("#toTag").ariaPressed=String(t),I("#mapNote").textContent=mI[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"],["#lakeside","roam-lake"]])I(n).onclick=()=>hS?eS(t):Mn(t);I("#tourOpen").onclick=()=>{du(),Ke("tour")};I("#podDone").onclick=()=>{So(),$b(),Ke("cups")};I("#garageOpen").onclick=()=>Ke("garage");I("#endlessOpen").onclick=()=>{let n=Ae("marathonKm"),t=Ae("knockRounds");Ke("endless"),I("#endlessBest").textContent=[n&&`Your longest marathon is ${ss(n,2)}.`,t&&`Your best knockout is ${t} ${t===1?"round":"rounds"}.`].filter(Boolean).join(" ")};I("#cupsOpen").onclick=()=>{$b(),Ke("cups")};I("#cupLevel").append(...Object.keys(wh).map(n=>new Option(n,n)));I("#cupLevel").onchange=n=>xt.set("cupLevel",n.target.value);I("#recordsOpen").onclick=()=>{uS(),Ke("records")};function uS(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};I("#starCount").textContent=`You have ${la()} star${la()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,I("#goalList").replaceChildren(...ap().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;I("#totals").replaceChildren(...[["Races",Ae("races")],["First places",Ae("wins")],["Distance",ss(Ae("km"),Ae("km")<10?1:0)],["Time driving",e(Ae("secs"))],["Top speed",Cr(Ae("top"))],["Longest drift",`${Ae("longDrift").toFixed(1)} s`],["Longest jump",`${Ae("longAir").toFixed(1)} s`],["Near misses",Ae("near")],["Rivals passed",Ae("passed")],["Things knocked over",Ae("smash")],["Strikes",Ae("strike")],["Longest marathon",ss(Ae("marathonKm"))],["Best knockout",Ae("knockRounds")],["Best drift run",Ae("driftScore").toLocaleString("en")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Ch();I("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,I("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=xt.names().filter(a=>/^best5\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=na(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];I("#bestNone").hidden=!!o.length,I("#bestRuns").replaceChildren(...o.map(a=>{let l=xt.get(ya(a)),c=Ms(a),h=n("li",""),u=`${c.name}${lu({mirror:c.mirror,biome:Yo(c)})}`;h.append(n("span",`${Ee[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?aa[gg(r[a])]+" ":""}${jn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${u}`,d.onclick=()=>Mn(a),h.append(d),l.path){let p=n("button","Watch");p.ariaLabel=`Watch ${u}`,p.onclick=()=>{Yp(a),bo(q.start),Vx("watch",{path:l.path,time:l.time})},h.append(p)}return h}))}var Wp=!1,Xl="",Hr=!1,Tb=()=>(Wp?"m":"")+Xl;I("#tourMirror").onclick=()=>{Wp=!Wp,du()};I("#tourDrift").onclick=()=>{Hr=!Hr,du()};I("#slideGo").onclick=I("#overTracks").onclick=()=>{Wt&&uu(),Hr=!0,du(),Ke("tour")};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])I(n).onclick=()=>{Xl=Xl===t?"":t,du()};function du(){Wt&&(Hr=!1),I("#tourDrift").hidden=!!Wt,I("#tourDrift").ariaPressed=String(Hr);let n=Tl(),t=Hr?Object.fromEntries(Object.entries(n).map(([i,s])=>[i,EM(Ah(s))])):na(),e=Object.fromEntries(Pi.map((i,s)=>`tour-${s+1}${Tb()}`).filter(i=>t[i]).map(i=>[i,t[i]]));I("#tourMirror").ariaPressed=String(Wp),I("#tourNight").ariaPressed=String(Xl==="n"),I("#tourStorm").ariaPressed=String(Xl==="s"),I("#tourCount").textContent=`Medals on ${Object.keys(e).length} of ${Pi.length} tracks, ${Object.values(e).filter(i=>i===3).length} of them gold.${Hr?` Drive alone and slide for points: ${[...El].reverse().map(([i,s])=>`${i.toLowerCase()} ${s.toLocaleString("en")}`).join(", ")}.`:""}`,I("#tourList").replaceChildren(...Pi.map(([i,s],r)=>{let o=`tour-${r+1}${Tb()}`,a=document.createElement("button"),l=xt.get(ya(o)),c=gg(e[o]),h=document.createElement("canvas"),u=document.createElement("span"),d=document.createElement("small");return h.width=h.height=96,h.ariaHidden="true",gI(h,o),u.textContent=`${Yo({place:s,storm:Xl==="s"}).emoji} ${i}`,d.textContent=Hr?n[o]?`${c?aa[c]+" ":""}${n[o].toLocaleString("en")}`:"No score yet":l?`${c?aa[c]+" ":""}${jn(l.time)}`:"Not raced yet",a.type="button",a.className="trackpick",a.append(h,u," ",d),a.ariaLabel=`${u.textContent} ${d.textContent}, ${Ee[s].label}${c?`, ${c.toLowerCase()} medal`:""}`,a.onclick=()=>{if(Hr)return Xb(o);ke=null,Wt?.go(o),Mn(o)},a}))}function gI(n,t){let e=Wy(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,u-h),p=y=>o/2-(y.x-(l+c)/2)*d,f=y=>o/2-(y.z-(h+u)/2)*d;i.lineJoin=i.lineCap="round";for(let[y,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=g,i.beginPath(),i.moveTo(p(e[0]),f(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(p(e[x]),f(e[x]),(p(e[x])+p(e[x+1]))/2,(f(e[x])+f(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(p(e.at(-1))-5,f(e.at(-1))-5,10,10)}var nm=q_({race:n=>{Wt?.go(n),Mn(n)},best:n=>{let t=xt.get(ya(n));return t?jn(t.time):""}});I("#buildOpen").onclick=()=>{nm.refresh(),Ke("build")};I("#rebuild").onclick=()=>{let{id:n}=q;So(),nm.edit(n),Ke("build")};I("#mpOpen").onclick=()=>{let n=I("#mpTrack").value;nm.offer(I("#mpTrack")),I("#mpTrack").value=n,I("#mpTrack").selectedIndex<0&&(I("#mpTrack").value=""),Ke("mp"),lr(""),lr()};I("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));I("#ageGo").onclick=()=>{let n=+I("#ageMonth").value,t=+I("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){I("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);xt.set("mpAge",i>=13),I("#ageYear").value="",I("#ageMonth").value="",I("#mpNote").textContent="",lr(),I("#mp h2").focus()};I("#mpCreate").onclick=()=>jb(aM());var fS=()=>{let n=ag(I("#mpCode").value);n?jb(n):I("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};I("#mpJoin").onclick=fS;I("#mpCode").onkeydown=n=>{n.key==="Enter"&&fS()};I("#mpLeave").onclick=uu;I("#mpFollow").onclick=()=>{let n=Wt&&[...Wt.peers.values()].find(t=>t.k);n&&Mn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...lg.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Wt){Wt.say(e),bs(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));I("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Wt.code}`:Wt.code;try{await navigator.clipboard.writeText(t),I("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{I("#mpNote").textContent=t}};I("#mpTrack").append(new Option("Today's track",""),...Pi.map(([n,t],e)=>new Option(`${Ee[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>I("#mpTrack").value.startsWith("made-")?I("#mpTrack").value:I("#mpTrack").value?I("#mpTrack").value+(I("#mpMirror").checked?"m":"")+I("#mpSky").value:Mi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"],["#mpLake",()=>"roam-lake"]])I(n).onclick=()=>{let e=t();Wt?.go(e),Mn(e)};addEventListener("pagehide",()=>{Ur(),Wt?.leave()});I("#toToday").onclick=()=>{us=null,So()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Mn("lesson");I("#taughtRace").onclick=()=>Mn(Mi());I("#random").onclick=()=>Mn("practice-"+Math.random().toString(36).slice(2,8));var im=()=>ue?Kp():Te?Te.won?Mn(rx(Te).id):jp():ie?qx():De?Ml(De)?ZC():Mn(tp(De)):(Wt?.go(q.id),Mn(q.id));I("#again").onclick=im;I("#marathonGo").onclick=()=>Kp();I("#knockGo").onclick=()=>jp();I("#overAgain").onclick=im;I("#overShare").onclick=n=>t1(n.currentTarget,wa);I("#turnGo").onclick=()=>qx();I("#partyGo").onclick=()=>Yb(+I("#partySize").value,+I("#partyRaces").value);I("#restart").onclick=()=>ie?Jb(null):ue?Kp():Te?jp():Mn(q.id);I("#resume").onclick=Yl;async function t1(n,t){if(bi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{I("#resNote").textContent=t}}I("#watch").onclick=()=>{sn.paused=!1,Vx("watch")};I("#events").onclick=()=>{xI(),Ke("eventList")};I("#eventsBack").onclick=()=>Ke("pause");function xI(){I("#eventRows").replaceChildren(...q.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{Gx(n.x,n.z,n.h),Yl(),xn(n.name,1.6)},t.append(e,i,r),t}))}I("#photo").onclick=()=>{sn.shot="Free",sn.free.yaw=_.h+2.6,Vx("photo")};I("#filmBack").onclick=Wx;I("#filmPlay").onclick=()=>{sn.paused=!sn.paused,hu()};I("#filmSpeed").onclick=()=>{sn.speed={1:.5,.5:.25,.25:1}[sn.speed],hu()};I("#filmShot").onclick=()=>{sn.shot=np[(np.indexOf(sn.shot)+1)%np.length],hu()};I("#filmAt").oninput=n=>{sn.seek(+n.target.value),hn.clear(),au()};I("#filmSnap").onclick=async()=>{yn.render();let n=[ki.gameName,q.name+(q.mirror?" (mirrored)":""),dn==="watch"&&jn(Gb)].filter(Boolean).join(", ");I("#filmNote").textContent=await s_(qr.domElement,n,`boot-sprint-${q.id}.png`,bi)};{let n=new Map,t=I("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Pp(-r*.008,o*.006):n.size===2&&Pp(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Pp(0,0,Math.exp(dt(i.deltaY,-120,120)*.002)),{passive:!0})}I("#share").onclick=n=>t1(n.currentTarget,wa);I("#shareGhost").onclick=n=>t1(n.currentTarget,zp);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?So():Ke(n.dataset.go));I("#mute").textContent=Gi.muted?"Sound off":"Sound on";I("#mute").onclick=n=>{cp({muted:!Gi.muted}),n.currentTarget.textContent=Gi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Ab=document.querySelectorAll("input.vol");for(let n of Ab)n.value=Math.round(Gi.volume*100),n.oninput=()=>{cp({volume:n.value/100});for(let t of Ab)t.value=n.value},n.onchange=()=>he(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(ca.volume*100),n.oninput=()=>{ix(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,hp,{capture:!0});I("#auto").checked=hs;I("#matched").checked=Fp;I("#miles").checked=Yy();I("#steerHelp").checked=$l;I("#brakeHelp").checked=Op;I("#brakeDrift").checked=hr;I("#auto").onchange=n=>{e1(n.target.checked),xt.set("auto",hs)};var dS=()=>{I("#unit").textContent=J0()};I("#miles").onchange=n=>{Zy(n.target.checked),dS()};dS();I("#matched").onchange=n=>{Fp=n.target.checked,xt.set("matched",Fp)};I("#brakeHelp").onchange=n=>{Op=n.target.checked,xt.set("brakeHelp",Op)};I("#steerHelp").onchange=n=>{$l=n.target.checked,xt.set("help",$l)};I("#brakeDrift").onchange=n=>{hr=n.target.checked,xt.set("brakeDrift",hr),$r.words(bi,hs,hr)};function e1(n){hs=n,I("#auto").checked=n,document.body.classList.toggle("auto",n),$r.words(bi,hs,hr)}e1(hs);I("#pauseBtn").onclick=n=>{n.currentTarget.blur(),fu()};function sm(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===yn.match);for(let n of fa)I("#gfx-"+n).checked=yn.settings[n];I("#gfxAuto").hidden=!yn.chosen,I("#gfxNote").textContent=yn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${yn.settings.level[0].toUpperCase()+yn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var pS=()=>{sm(),Ke("gfx")},$p=()=>Ke(It==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=pS;I("#gfxBack").onclick=$p;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{yn.pick(n.dataset.preset),sm()};for(let n of fa)I("#gfx-"+n).onchange=t=>{yn.toggle(n,t.target.checked),sm()};I("#gfxAuto").onclick=()=>{yn.automatic(),sm(),I("#gfxBack").focus()};var _a=null;function ba(n=""){I("#keyRows").replaceChildren(...Object.entries(_l).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Kn(t).join(" or "),o.textContent=_a===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{_a=t,ba(`Press the new key for "${e}". Esc cancels.`),I(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),I("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Kn(t.dataset.key).join(" or ");$r.words(bi,hs,hr)}function vI(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=_a,e=_l[t][0];_a=null,n.code==="Escape"?ba("Nothing changed."):ba(a_(t,n.code)?`"${e}" is now ${Kn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),I(`#keyRows [data-action=${t}]`).focus()}I("#keysOpen").onclick=()=>{ba(),Ke("keys")};I("#keysReset").onclick=()=>{_a=null,l_(),ba("The keys are back to how they started.")};I("#keysBack").onclick=I("#savesBack").onclick=()=>{_a=null,pS()};ba();h_().then(()=>ba());var kx=!1;I("#savesOpen").onclick=()=>{kx=!1,I("#wipe").textContent="Delete everything saved",I("#saveNote").textContent="",I("#saveText").value="",Ke("saves")};I("#saveCopy").onclick=async()=>{Ur();let n=await g_();I("#saveText").value=n;try{await navigator.clipboard.writeText(n),I("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{I("#saveText").select(),I("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};I("#saveLoad").onclick=async()=>{let n=await x_(I("#saveText").value);if(n<0)return void(I("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");I("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Bg(),setTimeout(()=>location.reload(),1400)};I("#wipe").onclick=()=>{if(!kx){kx=!0,I("#wipe").textContent="Press again to delete it all",I("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Bg(),xt.drop(()=>!0),location.reload()};var mS=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(I("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Wx():e&&n.target!==I("#filmAt")?(n.preventDefault(),Pp(...e)):n.code==="Space"&&dn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),I("#filmPlay").click());return}if(_a)return void vI(n);if(n.code==="Escape")return I("#gfx").classList.contains("on")?$p():void(It==="paused"?Yl():fu());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(It==="done")return im();if(It==="menu"&&I("#title").classList.contains("on"))return Mn(us?.id||Mi());if(I("#turns").classList.contains("on"))return qx()}if(It!=="race"&&It!=="done")return;let t=ip(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ie&&!(De&&It==="done"))return ue?Kp():Te?jp():Mn(q.id);if(It==="race"){if(t==="camera")return lS();if(t==="reset"&&Ge<=0)return Zp();if(t==="nitro"){n.preventDefault(),n.repeat||ou();return}mS.includes(t)&&($e[t]=!0,n.preventDefault(),bi&&gS(!1),!n.repeat&&(t==="drift"||t==="brake"&&hr)&&(_.tap=.2))}}});addEventListener("keyup",n=>{let t=ip(n.code);mS.includes(t)&&($e[t]=!1)});addEventListener("blur",fu);addEventListener("contextmenu",n=>{It==="race"&&n.preventDefault()});function gS(n){n===bi&&document.body.classList.contains("touch")===n||(bi=n,document.body.classList.toggle("touch",n),e1(xt.get("auto")??n))}bi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&gS(!0)},{capture:!0});var yI=ob($e,n=>{if(I("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Wx();return}n==="pause"?I("#gfx").classList.contains("on")?$p():It==="paused"?Yl():fu():n==="reset"&&It==="race"&&Ge<=0?Zp():n==="nitro"&&ou();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return hx(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():It==="done"?im():t.id==="title"?Mn(us?.id||Mi()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Yl():t.id==="gfx"?$p():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),$e[n.dataset.k]=e,e&&_&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&hr)&&(_.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Sa=I("#steer"),Bx=Sa.querySelectorAll("b"),su=null,xS=n=>{let t=Sa.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);$e.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Bx[0].classList.toggle("on",$e.axis>0),Bx[1].classList.toggle("on",$e.axis<0)},MI=n=>{if(n.pointerId===su){su=null,$e.axis=0;for(let t of Bx)t.classList.remove("on")}};Sa.addEventListener("pointerdown",n=>{n.preventDefault(),su=n.pointerId,Sa.setPointerCapture?.(su),xS(n)});Sa.addEventListener("pointermove",n=>{n.pointerId===su&&xS(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Sa.addEventListener(n,MI);Sa.addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),ou()});I("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").onclick=n=>{n.detail===0&&ou()};I("#tReset").onclick=()=>{It==="race"&&Ge<=0&&Zp()};var Ap=0,Rp=0;function _I(n){It==="race"&&(++Ap<=0||(Rp+=Math.min(1,n),!(Ap<120&&Rp<3)&&(Ap=yn.report(Ap/Rp)?-30:0,Rp=0)))}var ql=!!xt.get("fps"),Sx=0,wx=performance.now();I("#fps").hidden=!ql;I("#gfx-fps").checked=ql;I("#gfx-fps").onchange=n=>{ql=n.target.checked,xt.set("fps",ql),I("#fps").hidden=!ql};function bI(n){Sx++,!(n-wx<500)&&(ql&&(I("#fps").textContent=`${Math.round(Sx*1e3/(n-wx))} fps`),Sx=0,wx=n)}var Zl=1/120,Rb=performance.now(),eu=0,Xp=0,Cb=0,kr=null,zr=ae.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function SI(){kr={P:_,x:_.x,y:_.y,z:_.z,h:_.h},ae.forEach((n,t)=>zr[t].from.copy(zr[t].to)),Bb(Zl),zb(Zl),ae.forEach((n,t)=>{zr[t].to.copy(n.car.position),zr[t].from.distanceToSquared(zr[t].to)>16&&zr[t].from.copy(zr[t].to)})}function wI(n,t){if(It!=="race"||kr?.P!==_||Math.hypot(_.x-kr.x,_.z-kr.z)>4)return Xp=0,iu(n,t);let e=eu/Zl,{x:i,y:s,z:r,h:o}=_;Xp=Zl-eu,_.x=se(kr.x,i,e),_.y=se(kr.y,s,e),_.z=se(kr.z,r,e),_.h=kr.h+Pe(kr.h,o)*e,q.roam||ae.forEach((a,l)=>a.car.position.lerpVectors(zr[l].from,zr[l].to,e)),iu(n,t),Object.assign(_,{x:i,y:s,z:r,h:o})}function vS(n){let t=(n-Rb)/1e3,e=Math.min(.1,t);for(Rb=n,eu+=e,kp=yI(),_I(t),bI(n),nS(t,n);eu>=Zl;)It==="race"&&SI(),eu-=Zl;It==="done"&&!dn&&!Wt&&!Wn&&(cu-=e)<0&&Vb("back"),dn==="photo"?(iu(0,n),fp(!1,0)):dn?(XC(e),iu(sn.paused?0:e*sn.speed,n)):It!=="paused"?wI(e,n):(fp(!1,0),iS()),Ix>0&&(Ix-=e)<=0&&(I("#msg").textContent=""),Lx>0&&(Lx-=e)<=0&&(I("#toast").textContent=""),(It!=="paused"||dn||(Cb-=e)<=0)&&(yn.render(),Cb=1/6),requestAnimationFrame(vS)}N_();Hg();So();addEventListener("hashchange",()=>{(Og(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var Ib=location.hash.startsWith("#room=")&&ag(location.hash);Ib&&(I("#mpCode").value=Ib,Ke("mp"),lr(ki.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(vS);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={get slides(){return ke},startSlides:Xb,times:wl,keys:$e,step:n=>{Bb(n),zb(n)},start:Mn,rivals:ae,nitro:ou,get P(){return _},get track(){return q},get state(){return It},get clock(){return _e},gfx:yn,skip:()=>{Ge=0},respawn:Zp,get share(){return wa},get ghostLink(){return zp},get guest(){return Wi},get rec(){return Xr},packGhost:hg,unpackGhost:ug,makeBand:nx,get cup(){return De},add:Ze,most:or,goals:ap,badges:Ch,total:Ae,stars:la,reel:sn,get film(){return dn},get late(){return Xp},camera:Ne,renderer:qr,scene:En,draw:iu,moveFocus:hx,tag:{get it(){return Xe.it},get on(){return Xe.on},get left(){return Xe.left},players:()=>tS(performance.now()),frame:n=>nS(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
