(()=>{var tg=0,sd=1,eg=2;var Rr=1,ng=2,Fo=3,ir=0,bn=1,Ue=2,Ts=0,sr=1,Vn=2,rd=3,od=4,ig=5;var Cr=100,sg=101,rg=102,og=103,ag=104,lg=200,cg=201,hg=202,ug=203,ad=204,ld=205,fg=206,dg=207,pg=208,mg=209,gg=210,xg=211,_g=212,vg=213,yg=214,Gc=0,Vc=1,Wc=2,_o=3,Xc=4,qc=5,$c=6,Yc=7,tl=0,Mg=1,Sg=2,os=0,el=1,nl=2,il=3,Ir=4,sl=5,rl=6,ol=7;var cd=300,As=301,rr=302,al=303,ll=304,Ys=1e3,ji=1001,Zc=1002,nn=1003,bh=1004;var hd=1005;var Kn=1006,bg=1007;var Pr=1008;var ui=1009,ud=1010,fd=1011,Oo=1012,Eh=1013,Wi=1014,ei=1015,En=1016,wh=1017,Th=1018,Lr=1020,dd=35902,pd=35899,md=1021,gd=1022,Xi=1023,ts=1026,as=1027,Ah=1028,Rh=1029,or=1030,Ch=1031;var Ih=1033,cl=33776,hl=33777,ul=33778,fl=33779,Ph=35840,Lh=35841,Dh=35842,Nh=35843,Uh=36196,Fh=37492,Oh=37496,Bh=37488,zh=37489,dl=37490,kh=37491,Hh=37808,Gh=37809,Vh=37810,Wh=37811,Xh=37812,qh=37813,$h=37814,Yh=37815,Zh=37816,Jh=37817,Kh=37818,jh=37819,Qh=37820,tu=37821,eu=36492,nu=36494,iu=36495,su=36283,ru=36284,pl=36285,ou=36286;var Ea=2300,Jc=2301,kc=2302,qf=2303,$f=2400,Yf=2401,Zf=2402;var Eg=3200;var Bo=0,wg=1,Rs="",Sn="srgb",wa="srgb-linear",Ta="linear",Ne="srgb";var Hc=7680;var Tg=519,Ag=512,Rg=513,Cg=514,xd=515,Ig=516,Pg=517,_d=518,vd=519,yd=35044;var Md="300 es",Ci=2e3,vo=2001;function C_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var I_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I_.Float16Array=Float16Array);function P_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lg(){let n=Aa("canvas");return n.style.display="block",n}var hm={},yo=null;function Ra(...n){let t="THREE."+n.shift();yo?yo("log",t,...n):console.log(t,...n)}function Dg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=Dg(n);let t="THREE."+n.shift();if(yo)yo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ae(...n){n=Dg(n);let t="THREE."+n.shift();if(yo)yo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ii(...n){let t=n.join(" ");t in hm||(hm[t]=!0,oe(...n))}function Ng(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ug={[Gc]:Gc,[Wc]:$c,[Xc]:Xc,[_o]:qc,[Vc]:Vc,[$c]:Wc,[Yc]:Yc,[qc]:_o},es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],um=1234567,ya=Math.PI/180,Mo=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Sd(n,t){return(n%t+t)%t}function L_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function D_(n,t,e){return n!==t?(e-n)/(t-n):0}function Ma(n,t,e){return(1-e)*n+e*t}function N_(n,t,e,i){return Ma(n,t,1-Math.exp(-e*i))}function U_(n,t=1){return t-Math.abs(Sd(n,t*2)-t)}function F_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function O_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function B_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function z_(n,t){return n+Math.random()*(t-n)}function k_(n){return n*(.5-Math.random())}function H_(n){n!==void 0&&(um=n);let t=um+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G_(n){return n*ya}function V_(n){return n*Mo}function W_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function X_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ml(n){return Math.pow(2,Math.floor(Math.log2(n)))}function q_(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*h,a*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ed(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var lu={DEG2RAD:ya,RAD2DEG:Mo,generateUUID:Cs,clamp:me,euclideanModulo:Sd,mapLinear:L_,inverseLerp:D_,lerp:Ma,damp:N_,pingpong:U_,smoothstep:F_,smootherstep:O_,randInt:B_,randFloat:z_,randFloatSpread:k_,seededRandom:H_,degToRad:G_,radToDeg:V_,isPowerOfTwo:W_,ceilPowerOfTwo:X_,floorPowerOfTwo:ml,setQuaternionFromProperEuler:q_,normalize:Ed,denormalize:bd},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==p||c!==m||h!==g){let d=l*p+c*m+h*g+u*_;d<0&&(p=-p,m=-m,g=-g,_=-_,d=-d);let x=1-a;if(d<.9995){let M=Math.acos(d),E=Math.sin(M);x=Math.sin(x*M)/E,a=Math.sin(a*M)/E,l=l*x+p*a,c=c*x+m*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+p*a,c=c*x+m*a,h=h*x+g*a,u=u*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*p,t[e+1]=l*g+h*p+c*u-a*m,t[e+2]=c*g+h*m+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"YZX":this._x=p*h*u+c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u-p*m*g;break;case"XZY":this._x=p*h*u-c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u+p*m*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new H,fm=new Pi,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],m=i[5],g=i[8],_=s[0],d=s[3],x=s[6],M=s[1],E=s[4],y=s[7],w=s[2],v=s[5],f=s[8];return r[0]=o*_+a*M+l*w,r[3]=o*d+a*E+l*v,r[6]=o*x+a*y+l*f,r[1]=c*_+h*M+u*w,r[4]=c*d+h*E+u*v,r[7]=c*x+h*y+u*f,r[2]=p*_+m*M+g*w,r[5]=p*d+m*E+g*v,r[8]=p*x+m*y+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,m=c*r-o*l,g=e*u+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yf=new de,dm=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pm=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $_(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:dm,fromXYZ:pm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:dm,fromXYZ:pm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Me=$_();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,Kc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jr===void 0&&(jr=Aa("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y_=0,So=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mf(s[o].image)):r.push(Mf(s[o]))}else r=Mf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Z_=0,Sf=new H,jn=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Kn,o=Pr,a=Xi,l=ui,c=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Cs(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=cd;jn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],g=l[9],_=l[2],d=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(m+1)/2,w=(x+1)/2,v=(h+p)/4,f=(u+_)/4,S=(g+d)/4;return E>y&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=v/i,r=f/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=f/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(u-_)/M,this.z=(p-h)/M,this.w=Math.acos((c+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new So(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends jc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ca=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d)}set(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=p,x[3]=m,x[7]=g,x[11]=_,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,m=l*u,g=c*h,_=c*u;e[0]=p+_*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,m=l*u,g=c*h,_=c*u;e[0]=p-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=p-_*u}else if(t.order==="XZY"){let p=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J_,t,K_)}lookAt(t,e,i){let s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Ws.crossVectors(i,mi),Ws.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Ws.crossVectors(i,mi)),Ws.normalize(),rc.crossVectors(mi,Ws),s[0]=Ws.x,s[4]=rc.x,s[8]=mi.x,s[1]=Ws.y,s[5]=rc.y,s[9]=mi.y,s[2]=Ws.z,s[6]=rc.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],m=i[13],g=i[2],_=i[6],d=i[10],x=i[14],M=i[3],E=i[7],y=i[11],w=i[15],v=s[0],f=s[4],S=s[8],P=s[12],A=s[1],L=s[5],B=s[9],U=s[13],O=s[2],$=s[6],et=s[10],z=s[14],V=s[3],W=s[7],Y=s[11],F=s[15];return r[0]=o*v+a*A+l*O+c*V,r[4]=o*f+a*L+l*$+c*W,r[8]=o*S+a*B+l*et+c*Y,r[12]=o*P+a*U+l*z+c*F,r[1]=h*v+u*A+p*O+m*V,r[5]=h*f+u*L+p*$+m*W,r[9]=h*S+u*B+p*et+m*Y,r[13]=h*P+u*U+p*z+m*F,r[2]=g*v+_*A+d*O+x*V,r[6]=g*f+_*L+d*$+x*W,r[10]=g*S+_*B+d*et+x*Y,r[14]=g*P+_*U+d*z+x*F,r[3]=M*v+E*A+y*O+w*V,r[7]=M*f+E*L+y*$+w*W,r[11]=M*S+E*B+y*et+w*Y,r[15]=M*P+E*U+y*z+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],g=t[3],_=t[7],d=t[11],x=t[15],M=l*m-c*p,E=a*m-c*u,y=a*p-l*u,w=o*m-c*h,v=o*p-l*h,f=o*u-a*h;return e*(_*M-d*E+x*y)-i*(g*M-d*w+x*v)+s*(g*E-_*w+x*f)-r*(g*y-_*v+d*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],g=t[12],_=t[13],d=t[14],x=t[15],M=e*a-i*o,E=e*l-s*o,y=e*c-r*o,w=i*l-s*a,v=i*c-r*a,f=s*c-r*l,S=h*_-u*g,P=h*d-p*g,A=h*x-m*g,L=u*d-p*_,B=u*x-m*_,U=p*x-m*d,O=M*U-E*B+y*L+w*A-v*P+f*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/O;return t[0]=(a*U-l*B+c*L)*$,t[1]=(s*B-i*U-r*L)*$,t[2]=(_*f-d*v+x*w)*$,t[3]=(p*v-u*f-m*w)*$,t[4]=(l*A-o*U-c*P)*$,t[5]=(e*U-s*A+r*P)*$,t[6]=(d*y-g*f-x*E)*$,t[7]=(h*f-p*y+m*E)*$,t[8]=(o*B-a*A+c*S)*$,t[9]=(i*A-e*B-r*S)*$,t[10]=(g*v-_*y+x*M)*$,t[11]=(u*y-h*v-m*M)*$,t[12]=(a*P-o*L-l*S)*$,t[13]=(e*L-i*P+s*S)*$,t[14]=(_*E-g*w-d*M)*$,t[15]=(h*w-u*E+p*M)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,m=r*h,g=r*u,_=o*h,d=o*u,x=a*u,M=l*c,E=l*h,y=l*u,w=i.x,v=i.y,f=i.z;return s[0]=(1-(_+x))*w,s[1]=(m+y)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(m-y)*v,s[5]=(1-(p+x))*v,s[6]=(d+M)*v,s[7]=0,s[8]=(g+E)*f,s[9]=(d-M)*f,s[10]=(1-(p+_))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,h=1/a,u=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Ci)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Ci)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qr=new H,Bi=new Le,J_=new H(0,0,0),K_=new H(1,1,1),Ws=new H,rc=new H,mi=new H,mm=new Le,gm=new Pi,xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gm.setFromEuler(this),this.setFromQuaternion(gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j_=0,xm=new H,to=new Pi,gs=new Le,oc=new H,ca=new H,Q_=new H,tv=new Pi,_m=new H(1,0,0),vm=new H(0,1,0),ym=new H(0,0,1),Mm={type:"added"},ev={type:"removed"},eo={type:"childadded",child:null},bf={type:"childremoved",child:null},Ef=!0,wf=!0,sn=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new xi,i=new Pi,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new de}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Ef,this.matrixWorldAutoUpdate=wf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(_m,t)}rotateY(t){return this.rotateOnAxis(vm,t)}rotateZ(t){return this.rotateOnAxis(ym,t)}translateOnAxis(t,e){return xm.copy(t).applyQuaternion(this.quaternion),this.position.add(xm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_m,t)}translateY(t){return this.translateOnAxis(vm,t)}translateZ(t){return this.translateOnAxis(ym,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oc.copy(t):oc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(ca,oc,this.up):gs.lookAt(oc,ca,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),to.setFromRotationMatrix(gs),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mm),eo.child=t,this.dispatchEvent(eo),eo.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ev),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mm),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,Q_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,tv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ef}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ef=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wf=t}};sn.DEFAULT_UP=new H(0,1,0);var Ae=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nv={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,i),x=this._getHandJoint(c,_);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Tf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Sd(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Fg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Me.workingToColorSpace(Gn.copy(this),t),Math.round(me(Gn.r*255,0,255))*65536+Math.round(me(Gn.g*255,0,255))*256+Math.round(me(Gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Sn){Me.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(gr),zi.s===0&&(zi.h=gr.h),gr.s===0&&(gr.h=zi.h);let i=Ma(zi.h,gr.h,e),s=Ma(zi.s,gr.s,e),r=Ma(zi.l,gr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new bt;bt.NAMES=Fg;var Mr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new H,xs=new H,Af=new H,_s=new H,no=new H,io=new H,Sm=new H,Rf=new H,Cf=new H,If=new H,Pf=new Ge,Lf=new Ge,Df=new Ge,Eo=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),xs.subVectors(i,e),Af.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(xs),l=ki.dot(Af),c=xs.dot(xs),h=xs.dot(Af),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,i),Df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pf,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),xs.subVectors(t,e),ki.cross(xs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),ki.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,i),io.subVectors(r,i),Rf.subVectors(t,i);let l=no.dot(Rf),c=io.dot(Rf);if(l<=0&&c<=0)return e.copy(i);Cf.subVectors(t,s);let h=no.dot(Cf),u=io.dot(Cf);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(no,o);If.subVectors(t,r);let m=no.dot(If),g=io.dot(If);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(io,a);let d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return Sm.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Sm,a);let x=1/(d+_+p);return o=_*x,a=p*x,e.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ha),lc.subVectors(this.max,ha),so.subVectors(t.a,ha),ro.subVectors(t.b,ha),oo.subVectors(t.c,ha),!Nf(iv,so,ro,oo,lc)))return!1;Xs.subVectors(ro,so),qs.subVectors(oo,ro),xr.subVectors(so,oo);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-xr.z,xr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,xr.z,0,-xr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-xr.y,xr.x,0];return Nf(e,so,ro,oo,lc)?(cc.crossVectors(Xs,qs),e=[cc.x,cc.y,cc.z],Nf(e,so,ro,oo,lc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new H,new H,new H,new H,new H,new H,new H,new H],Hi=new H,ac=new ns,so=new H,ro=new H,oo=new H,Xs=new H,qs=new H,xr=new H,ha=new H,lc=new H,cc=new H,_r=new H,iv=[1,0,0,0,1,0,0,0,1];function Nf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_r.fromArray(n,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),h=i.dot(_r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new H,hc=new pt,sv=0,Ye=class extends es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yd,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hc.fromBufferAttribute(this,e),hc.applyMatrix3(t),this.setXY(e,hc.x,hc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var wo=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var To=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},rv=new ns,ua=new H,Uf=new H,is=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Uf)),this.expandByPoint(ua.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ov=0,Ri=new Le,Ff=new sn,ao=new H,gi=new ns,fa=new ns,Ji=new H,uc=new H,fc=new H,pe=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C_(t)?To:wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(uc.addVectors(this.boundingBox.min,gi.min),fc.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(uc),this.boundingBox.expandByPoint(fc)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(uc.addVectors(gi.min,fa.min),fc.addVectors(gi.max,fa.max),gi.expandByPoint(uc),gi.expandByPoint(fc)):(gi.expandByPoint(fa.min),gi.expandByPoint(fa.max))}gi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ji));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ji.fromBufferAttribute(a,c),l&&(ao.fromBufferAttribute(t,c),Ji.add(ao)),s=Math.max(s,i.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new H,l[P]=new H;let h=new H,u=new H,p=new H,m=new pt,g=new pt,_=new pt,d=new H,x=new H;function M(P,A,L){c[P]=c[A]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,L),m.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),p.sub(h),g.sub(m),_.sub(m);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(B),x.copy(p).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(B),a[P].add(d),a[A].add(d),a[L].add(d),l[P].add(x),l[A].add(x),l[L].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){let L=E[P],B=L.start,U=L.count;for(let O=B,$=Math.min(t.count,B+U);O<$;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new H,w=new H,v=new H,f=new H;function S(P){v.fromBufferAttribute(s,P),f.copy(v);let A=a[P];y.copy(A),y.sub(v.multiplyScalar(v.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(f.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(f,y).normalize()),w.crossVectors(f,A);let B=w.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,B)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ji.fromBufferAttribute(t,e),Ji.normalize(),t.setXYZ(e,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),m=0,g=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let x=0;x<h;x++)p[g++]=c[m++]}return new Ye(p,h,u)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=t(p,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new H,Ao=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?au(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.data.array)}},Of=new H,av=new H,lv=new de,Gi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Of.subVectors(i,e).cross(av.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lv.getNormalMatrix(t),s=this.coplanarPoint(Of).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cv=0,_i=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=sr,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=ld,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lo,da=new H,co=new H,ho=new H,uo=new pt,pa=new pt,Og=new Le,dc=new H,ma=new H,pc=new H,Em=new pt,Bf=new pt,wm=new pt,Vi=class extends sn{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pa(e,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new Ao(i,3,0,!1)),lo.setAttribute("uv",new Ao(i,2,3,!1))}this.geometry=lo,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),Og.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-ho.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;mc(dc.set(-.5,-.5,0),ho,o,co,s,r),mc(ma.set(.5,-.5,0),ho,o,co,s,r),mc(pc.set(.5,.5,0),ho,o,co,s,r),Em.set(0,0),Bf.set(1,0),wm.set(1,1);let a=t.ray.intersectTriangle(dc,ma,pc,!1,da);if(a===null&&(mc(ma.set(-.5,.5,0),ho,o,co,s,r),Bf.set(0,1),a=t.ray.intersectTriangle(dc,pc,ma,!1,da),a===null))return;let l=t.ray.origin.distanceTo(da);l<t.near||l>t.far||e.push({distance:l,point:da.clone(),uv:Eo.getInterpolation(da,dc,ma,pc,Em,Bf,wm,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function mc(n,t,e,i,s,r){uo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(pa.x=r*uo.x-s*uo.y,pa.y=s*uo.x+r*uo.y):pa.copy(uo),n.copy(t),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Og)}var ys=new H,zf=new H,gc=new H,xc=new H,Ro=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zf.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(zf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gc),a=xc.dot(this.direction),l=-xc.dot(gc),c=xc.lengthSq(),h=Math.abs(1-o*o),u,p,m,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zf).addScaledVector(gc,p),m}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,m=t.z-o.z,g=e.x-o.x,_=e.y-o.y,d=e.z-o.z,x=i.x-o.x,M=i.y-o.y,E=i.z-o.z,y=Math.abs(l),w=Math.abs(c),v=Math.abs(h),f,S,P,A,L,B,U,O,$,et,z,V;if(y>=w&&y>=v?(P=l,B=u,$=g,V=x,l>=0?(f=c,S=h,A=p,L=m,U=_,O=d,et=M,z=E):(f=h,S=c,A=m,L=p,U=d,O=_,et=E,z=M)):w>=v?(P=c,B=p,$=_,V=M,c>=0?(f=h,S=l,A=m,L=u,U=d,O=g,et=E,z=x):(f=l,S=h,A=u,L=m,U=g,O=d,et=x,z=E)):(P=h,B=m,$=d,V=E,h>=0?(f=l,S=c,A=u,L=p,U=g,O=_,et=x,z=M):(f=c,S=l,A=p,L=u,U=_,O=g,et=M,z=x)),P===0)return null;let W=f/P,Y=S/P,F=1/P,Q=A-W*B,lt=L-Y*B,K=U-W*$,gt=O-Y*$,ut=et-W*V,St=z-Y*V,mt=ut*gt-St*K,Ct=Q*St-lt*ut,Jt=K*lt-gt*Q;if(s){if(mt<0||Ct<0||Jt<0)return null}else if((mt<0||Ct<0||Jt<0)&&(mt>0||Ct>0||Jt>0))return null;let kt=mt+Ct+Jt;if(kt===0)return null;let Qt=F*(mt*B+Ct*$+Jt*V);return(kt>0?Qt<0:Qt>0)?null:this.at(Qt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tm=new Le,vr=new Ro,_c=new is,Am=new H,vc=new H,yc=new H,Mc=new H,Rm=new H,Cm=new H,Im=new H,Sc=new pt,bc=new pt,Ec=new pt,kf=new Ge,wc=new Ge,Pm=new H,Tc=new H,re=class extends sn{constructor(t=new pe,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(kf.fromBufferAttribute(o[c],e),a?wc.addScaledVector(kf,u):wc.addScaledVector(kf.sub(i),u))}i.add(wc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(_c.containsPoint(vr.origin)===!1&&(vr.intersectSphere(_c,Am)===null||vr.origin.distanceToSquared(Am)>(t.far-t.near)**2))&&(Tm.copy(r).invert(),vr.copy(t.ray).applyMatrix4(Tm),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let d=p[g],x=o[d.materialIndex],M=Math.max(d.start,m.start),E=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=M,w=E;y<w;y+=3){let v=a.getX(y),f=a.getX(y+1),S=a.getX(y+2);s=Ac(this,x,t,i,c,h,u,v,f,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,x=_;d<x;d+=3){let M=a.getX(d),E=a.getX(d+1),y=a.getX(d+2);s=Ac(this,o,t,i,c,h,u,M,E,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let d=p[g],x=o[d.materialIndex],M=Math.max(d.start,m.start),E=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let y=M,w=E;y<w;y+=3){let v=y,f=y+1,S=y+2;s=Ac(this,x,t,i,c,h,u,v,f,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=g,x=_;d<x;d+=3){let M=d,E=d+1,y=d+2;s=Ac(this,o,t,i,c,h,u,M,E,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function hv(n,t,e,i,s,r,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ir,a),l===null)return null;Tc.copy(a),Tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tc);return c<e.near||c>e.far?null:{distance:c,point:Tc.clone(),object:n}}function Ac(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,vc),n.getVertexAttribute("position",l,yc),n.getVertexAttribute("position",c,Mc);let h=hv(n,t,e,i,vc,yc,Mc,Pm);if(h){let u=new H;Eo.getBarycoord(Pm,vc,yc,Mc,u),s&&(n.getVertexAttribute("uv",a,Sc),n.getVertexAttribute("uv",l,bc),n.getVertexAttribute("uv",c,Ec),h.uv=new pt().addScaledVector(Sc,u.x).addScaledVector(bc,u.y).addScaledVector(Ec,u.z)),r&&(n.getVertexAttribute("uv1",a,Sc),n.getVertexAttribute("uv1",l,bc),n.getVertexAttribute("uv1",c,Ec),h.uv1=new pt().addScaledVector(Sc,u.x).addScaledVector(bc,u.y).addScaledVector(Ec,u.z)),o&&(n.getVertexAttribute("normal",a,Rm),n.getVertexAttribute("normal",l,Cm),n.getVertexAttribute("normal",c,Im),h.normal=new H().addScaledVector(Rm,u.x).addScaledVector(Cm,u.y).addScaledVector(Im,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};Eo.getNormal(vc,yc,Mc,p.normal),h.face=p,h.barycoord=u}return h}var La=class extends jn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,h=nn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Co=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fo=new Le,Lm=new Le,Rc=[],Dm=new ns,uv=new Le,ga=new re,xa=new is,Ss=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fo),Dm.copy(t.boundingBox).applyMatrix4(fo),this.boundingBox.union(Dm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fo),xa.copy(t.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),Lm.multiplyMatrices(i,fo),ga.matrixWorld=Lm,ga.raycast(t,Rc);for(let o=0,a=Rc.length;o<a;o++){let l=Rc[o];l.instanceId=r,l.object=this,e.push(l)}Rc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,Ah,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new is,fv=new pt(.5,.5),Cc=new H,Zs=class{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],m=r[7],g=r[8],_=r[9],d=r[10],x=r[11],M=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,x-g,w-M).normalize(),s[1].setComponents(c+o,m+h,x+g,w+M).normalize(),s[2].setComponents(c+a,m+u,x+_,w+E).normalize(),s[3].setComponents(c-a,m-u,x-_,w-E).normalize(),i)s[4].setComponents(l,p,d,y).normalize(),s[5].setComponents(c-l,m-p,x-d,w-y).normalize();else if(s[4].setComponents(c-l,m-p,x-d,w-y).normalize(),e===Ci)s[5].setComponents(c+l,m+p,x+d,w+y).normalize();else if(e===vo)s[5].setComponents(l,p,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=fv.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nm=new Le,th=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Nm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Js=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eh=new H,nh=new H,Um=new Le,_a=new Ro,Ic=new is,Hf=new H,Fm=new H,ih=class extends sn{constructor(t=new pe,e=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)eh.fromBufferAttribute(e,s-1),nh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=eh.distanceTo(nh);t.setAttribute("lineDistance",new Wt(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;Um.copy(s).invert(),_a.copy(t.ray).applyMatrix4(Um);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,d=g-1;_<d;_+=c){let x=h.getX(_),M=h.getX(_+1),E=Pc(this,t,_a,l,x,M,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(m),x=Pc(this,t,_a,l,_,d,g-1);x&&e.push(x)}}else{let m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=m,d=g-1;_<d;_+=c){let x=Pc(this,t,_a,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Pc(this,t,_a,l,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(eh.fromBufferAttribute(a,s),nh.fromBufferAttribute(a,r),e.distanceSqToSegment(eh,nh,Hf,Fm)>i)return;Hf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hf);if(!(c<t.near||c>t.far))return{distance:c,point:Fm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Om=new H,Bm=new H,br=class extends ih{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Om.fromBufferAttribute(e,s),Bm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Om.distanceTo(Bm);t.setAttribute("lineDistance",new Wt(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bs=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zm=new Le,Jf=new Ro,Lc=new is,Dc=new H,Ks=class extends sn{constructor(t=new pe,e=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,t.ray.intersectsSphere(Lc)===!1)return;zm.copy(s).invert(),Jf.copy(t.ray).applyMatrix4(zm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=p,_=m;g<_;g++){let d=c.getX(g);Dc.fromBufferAttribute(u,d),km(Dc,d,l,s,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=p,_=m;g<_;g++)Dc.fromBufferAttribute(u,g),km(Dc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function km(n,t,e,i,s,r,o){let a=Jf.distanceSqToPoint(n);if(a<e){let l=new H;Jf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends jn{constructor(t=[],e=As,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ss=class extends jn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends jn{constructor(t,e,i=Wi,s,r,o,a=nn,l=nn,c,h=ts,u=1){if(h!==ts&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new So(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends Es{constructor(t,e=Wi,i=As,s,r,o=nn,a=nn,l,c=ts){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(_,d,x,M,E,y,w,v,f,S,P){let A=y/f,L=w/S,B=y/2,U=w/2,O=v/2,$=f+1,et=S+1,z=0,V=0,W=new H;for(let Y=0;Y<et;Y++){let F=Y*L-U;for(let Q=0;Q<$;Q++){let lt=Q*A-B;W[_]=lt*M,W[d]=F*E,W[x]=O,c.push(W.x,W.y,W.z),W[_]=0,W[d]=0,W[x]=v>0?1:-1,h.push(W.x,W.y,W.z),u.push(Q/f),u.push(1-Y/S),z+=1}}for(let Y=0;Y<S;Y++)for(let F=0;F<f;F++){let Q=p+F+$*Y,lt=p+F+$*(Y+1),K=p+(F+1)+$*(Y+1),gt=p+(F+1)+$*Y;l.push(Q,lt,gt),l.push(lt,K,gt),V+=6}a.addGroup(m,V,P),m+=V,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var js=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let m=i+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],g=0,_=[],d=i/2,x=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(p,3)),this.setAttribute("uv",new Wt(m,2));function M(){let y=new H,w=new H,v=0,f=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,L=A*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,O=U*l+a,$=Math.sin(O),et=Math.cos(O);w.x=L*$,w.y=-A*i+d,w.z=L*et,u.push(w.x,w.y,w.z),y.set($,f,et).normalize(),p.push(y.x,y.y,y.z),m.push(U,1-A),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=_[P][S],L=_[P+1][S],B=_[P+1][S+1],U=_[P][S+1];(t>0||P!==0)&&(h.push(A,L,U),v+=3),(e>0||P!==r-1)&&(h.push(L,B,U),v+=3)}c.addGroup(x,v,0),x+=v}function E(y){let w=g,v=new pt,f=new H,S=0,P=y===!0?t:e,A=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,d*A,0),p.push(0,A,0),m.push(.5,.5),g++;let L=g;for(let B=0;B<=s;B++){let O=B/s*l+a,$=Math.cos(O),et=Math.sin(O);f.x=P*et,f.y=d*A,f.z=P*$,u.push(f.x,f.y,f.z),p.push(0,A,0),v.x=$*.5+.5,v.y=et*.5*A+.5,m.push(v.x,v.y),g++}for(let B=0;B<s;B++){let U=w+B,O=L+B;y===!0?h.push(O,O+1,U):h.push(O+1,O,U),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class n extends Qn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new H,y=new H,w=new H;for(let v=0;v<e.length;v+=3)m(e[v+0],E),m(e[v+1],y),m(e[v+2],w),l(E,y,w,M)}function l(M,E,y,w){let v=w+1,f=[];for(let S=0;S<=v;S++){f[S]=[];let P=M.clone().lerp(y,S/v),A=E.clone().lerp(y,S/v),L=v-S;for(let B=0;B<=L;B++)B===0&&S===v?f[S][B]=P:f[S][B]=P.clone().lerp(A,B/L)}for(let S=0;S<v;S++)for(let P=0;P<2*(v-S)-1;P++){let A=Math.floor(P/2);P%2===0?(p(f[S][A+1]),p(f[S+1][A]),p(f[S][A])):(p(f[S][A+1]),p(f[S+1][A+1]),p(f[S+1][A]))}}function c(M){let E=new H;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(M),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let M=new H;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let y=d(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let E=o[M+0],y=o[M+2],w=o[M+4],v=Math.max(E,y,w),f=Math.min(E,y,w);v>.9&&f<.1&&(E<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function m(M,E){let y=M*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){let M=new H,E=new H,y=new H,w=new H,v=new pt,f=new pt,S=new pt;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),v.set(o[A+0],o[A+1]),f.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(M).add(E).add(y).divideScalar(3);let L=d(w);_(v,A+0,M,L),_(f,A+2,E,L),_(S,A+4,y,L)}}function _(M,E,y,w){w<0&&M.x===1&&(o[E]=M.x-1),y.x===0&&y.z===0&&(o[E]=w/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},oi=class n extends Fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,s=[],r=[],o=[],a=new H,l=new Le;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(me(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*u+this.aX,c=p*u+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sh=class extends Io{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Hm=new H,Gm=new H,Gf=new wd,Vf=new wd,Wf=new wd,Po=class extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gm.subVectors(s[0],s[1]).add(s[0]),c=Gm);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hm),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),Gf.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,_,d),Vf.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,_,d),Wf.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(Gf.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Vf.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Wf.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Gf.calc(l),Vf.calc(l),Wf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function dv(n,t){let e=1-n;return e*e*t}function pv(n,t){return 2*(1-n)*n*t}function mv(n,t){return n*n*t}function Sa(n,t,e,i){return dv(n,t)+pv(n,e)+mv(n,i)}function gv(n,t){let e=1-n;return e*e*e*t}function xv(n,t){let e=1-n;return 3*e*e*n*t}function _v(n,t){return 3*(1-n)*n*n*t}function vv(n,t){return n*n*n*t}function ba(n,t,e,i,s){return gv(n,t)+xv(n,e)+_v(n,i)+vv(n,s)}var Oa=class extends vi{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ba(t,s.x,r.x,o.x,a.x),ba(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rh=class extends vi{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ba(t,s.x,r.x,o.x,a.x),ba(t,s.y,r.y,o.y,a.y),ba(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends vi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends vi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends vi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ah=class extends vi{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y),Sa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Vm(a,l.x,c.x,h.x,u.x),Vm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Kf=Object.freeze({__proto__:null,ArcCurve:sh,CatmullRomCurve3:Po,CubicBezierCurve:Oa,CubicBezierCurve3:rh,EllipseCurve:Io,LineCurve:Ba,LineCurve3:oh,QuadraticBezierCurve:za,QuadraticBezierCurve3:ah,SplineCurve:ka}),lh=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends lh{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ba(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new za(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Oa(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ka(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Io(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ai=class extends Ha{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function yv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=wv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let p=e;p<s;p+=e){let m=n[p],g=n[p+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ga(r,o,e,a,l,c,0),o}function Bg(n,t,e,i,s){let r;if(s===Fv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Wm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Wm(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(Wa(r),r=r.next),r}function Er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lo(e,e.next)||en(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ga(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Iv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sv(n,i,s,r):Mv(n)){t.push(l.i,n.i,c.i),Wa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=bv(Er(n),t),Ga(n,t,e,i,s,r,2)):o===2&&Ev(n,t,e,i,s,r):Ga(Er(n),t,e,i,s,r,1);break}}}function Mv(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),m=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=m&&va(s,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,m=Math.min(a,l,c),g=Math.min(h,u,p),_=Math.max(a,l,c),d=Math.max(h,u,p),x=jf(m,g,t,e,i),M=jf(_,d,t,e,i),E=n.prevZ,y=n.nextZ;for(;E&&E.z>=x&&y&&y.z<=M;){if(E.x>=m&&E.x<=_&&E.y>=g&&E.y<=d&&E!==s&&E!==o&&va(a,h,l,u,c,p,E.x,E.y)&&en(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=m&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&va(a,h,l,u,c,p,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=x;){if(E.x>=m&&E.x<=_&&E.y>=g&&E.y<=d&&E!==s&&E!==o&&va(a,h,l,u,c,p,E.x,E.y)&&en(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&va(a,h,l,u,c,p,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Lo(i,s)&&kg(i,e,e.next,s)&&Va(i,s)&&Va(s,i)&&(t.push(i.i,e.i,s.i),Wa(e),Wa(e.next),e=n=s),e=e.next}while(e!==n);return Er(e)}function Ev(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dv(o,a)){let l=Hg(o,a);o=Er(o,o.next),l=Er(l,l.next),Ga(o,t,e,i,s,r,0),Ga(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function wv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Bg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Lv(c))}s.sort(Tv);for(let r=0;r<s.length;r++)e=Av(s[r],e);return e}function Tv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Av(n,t){let e=Rv(n,t);if(!e)return t;let i=Hg(e,n);return Er(i,i.next),Er(e,e.next)}function Rv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,e))return e;do{if(Lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&zg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Va(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Cv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Cv(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function Iv(n,t,e,i){let s=n;do s.z===0&&(s.z=jf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function jf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function va(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&zg(n,t,e,i,s,r,o,a)}function Dv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Nv(n,t)&&(Va(n,t)&&Va(t,n)&&Uv(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||Lo(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lo(n,t){return n.x===t.x&&n.y===t.y}function kg(n,t,e,i){let s=Uc(en(n,t,e)),r=Uc(en(n,t,i)),o=Uc(en(e,i,n)),a=Uc(en(e,i,t));return!!(s!==r&&o!==a||s===0&&Nc(n,e,t)||r===0&&Nc(n,i,t)||o===0&&Nc(e,n,i)||a===0&&Nc(e,t,i))}function Nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uc(n){return n>0?1:n<0?-1:0}function Nv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Va(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function Uv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Hg(n,t){let e=Qf(n.i,n.x,n.y),i=Qf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wm(n,t,e,i){let s=Qf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var td=class{static triangulate(t,e,i=2){return yv(t,e,i)}},Qi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xm(t),qm(i,t);let o=t.length;e.forEach(Xm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qm(i,e[l]);let a=td.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ws=class n extends pe{constructor(t=new ai([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ov,E,y=!1,w,v,f,S;if(x){E=x.getSpacedPoints(h),y=!0,p=!1;let ft=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,ft),v=new H,f=new H,S=new H}p||(d=0,m=0,g=0,_=0);let P=a.extractPoints(c),A=P.shape,L=P.holes;!Qi.isClockWise(A)&&(A=A.reverse());for(let ft=0,Tt=L.length;ft<Tt;ft++){let q=L[ft];Qi.isClockWise(q)&&(L[ft]=q.reverse())}function U(ft){let q=10000000000000001e-36,at=ft[0];for(let tt=1;tt<=ft.length;tt++){let dt=tt%ft.length,ht=ft[dt],At=ht.x-at.x,It=ht.y-at.y,zt=At*At+It*It,k=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(at.x),Math.abs(at.y)),Ht=q*k*k;if(zt<=Ht){ft.splice(dt,1),tt--;continue}at=ht}}U(A),L.forEach(U);let O=L.length,$=A;for(let ft=0;ft<O;ft++){let Tt=L[ft];A=A.concat(Tt)}function et(ft,Tt,q){return Tt||ae("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Tt,q)}let z=A.length;function V(ft,Tt,q){let at,tt,dt,ht=ft.x-Tt.x,At=ft.y-Tt.y,It=q.x-ft.x,zt=q.y-ft.y,k=ht*ht+At*At,Ht=ht*zt-At*It;if(Math.abs(Ht)>Number.EPSILON){let Gt=Math.sqrt(k),te=Math.sqrt(It*It+zt*zt),Et=Tt.x-At/Gt,xe=Tt.y+ht/Gt,qt=q.x-zt/te,ee=q.y+It/te,D=((qt-Et)*zt-(ee-xe)*It)/(ht*zt-At*It);at=Et+ht*D-ft.x,tt=xe+At*D-ft.y;let T=at*at+tt*tt;if(T<=2)return new pt(at,tt);dt=Math.sqrt(T/2)}else{let Gt=!1;ht>Number.EPSILON?It>Number.EPSILON&&(Gt=!0):ht<-Number.EPSILON?It<-Number.EPSILON&&(Gt=!0):Math.sign(At)===Math.sign(zt)&&(Gt=!0),Gt?(at=-At,tt=ht,dt=Math.sqrt(k)):(at=ht,tt=At,dt=Math.sqrt(k/2))}return new pt(at/dt,tt/dt)}let W=[];for(let ft=0,Tt=$.length,q=Tt-1,at=ft+1;ft<Tt;ft++,q++,at++)q===Tt&&(q=0),at===Tt&&(at=0),W[ft]=V($[ft],$[q],$[at]);let Y=[],F,Q=W.concat();for(let ft=0,Tt=O;ft<Tt;ft++){let q=L[ft];F=[];for(let at=0,tt=q.length,dt=tt-1,ht=at+1;at<tt;at++,dt++,ht++)dt===tt&&(dt=0),ht===tt&&(ht=0),F[at]=V(q[at],q[dt],q[ht]);Y.push(F),Q=Q.concat(F)}let lt;if(d===0)lt=Qi.triangulateShape($,L);else{let ft=[],Tt=[];for(let q=0;q<d;q++){let at=q/d,tt=m*Math.cos(at*Math.PI/2),dt=g*Math.sin(at*Math.PI/2)+_;for(let ht=0,At=$.length;ht<At;ht++){let It=et($[ht],W[ht],dt);Ct(It.x,It.y,-tt),at===0&&ft.push(It)}for(let ht=0,At=O;ht<At;ht++){let It=L[ht];F=Y[ht];let zt=[];for(let k=0,Ht=It.length;k<Ht;k++){let Gt=et(It[k],F[k],dt);Ct(Gt.x,Gt.y,-tt),at===0&&zt.push(Gt)}at===0&&Tt.push(zt)}}lt=Qi.triangulateShape(ft,Tt)}let K=lt.length,gt=g+_;for(let ft=0;ft<z;ft++){let Tt=p?et(A[ft],Q[ft],gt):A[ft];y?(f.copy(w.normals[0]).multiplyScalar(Tt.x),v.copy(w.binormals[0]).multiplyScalar(Tt.y),S.copy(E[0]).add(f).add(v),Ct(S.x,S.y,S.z)):Ct(Tt.x,Tt.y,0)}for(let ft=1;ft<=h;ft++)for(let Tt=0;Tt<z;Tt++){let q=p?et(A[Tt],Q[Tt],gt):A[Tt];y?(f.copy(w.normals[ft]).multiplyScalar(q.x),v.copy(w.binormals[ft]).multiplyScalar(q.y),S.copy(E[ft]).add(f).add(v),Ct(S.x,S.y,S.z)):Ct(q.x,q.y,u/h*ft)}for(let ft=d-1;ft>=0;ft--){let Tt=ft/d,q=m*Math.cos(Tt*Math.PI/2),at=g*Math.sin(Tt*Math.PI/2)+_;for(let tt=0,dt=$.length;tt<dt;tt++){let ht=et($[tt],W[tt],at);Ct(ht.x,ht.y,u+q)}for(let tt=0,dt=L.length;tt<dt;tt++){let ht=L[tt];F=Y[tt];for(let At=0,It=ht.length;At<It;At++){let zt=et(ht[At],F[At],at);y?Ct(zt.x,zt.y+E[h-1].y,E[h-1].x+q):Ct(zt.x,zt.y,u+q)}}}ut(),St();function ut(){let ft=s.length/3;if(p){let Tt=0,q=z*Tt;for(let at=0;at<K;at++){let tt=lt[at];Jt(tt[2]+q,tt[1]+q,tt[0]+q)}Tt=h+d*2,q=z*Tt;for(let at=0;at<K;at++){let tt=lt[at];Jt(tt[0]+q,tt[1]+q,tt[2]+q)}}else{for(let Tt=0;Tt<K;Tt++){let q=lt[Tt];Jt(q[2],q[1],q[0])}for(let Tt=0;Tt<K;Tt++){let q=lt[Tt];Jt(q[0]+z*h,q[1]+z*h,q[2]+z*h)}}i.addGroup(ft,s.length/3-ft,0)}function St(){let ft=s.length/3,Tt=0;mt($,Tt),Tt+=$.length;for(let q=0,at=L.length;q<at;q++){let tt=L[q];mt(tt,Tt),Tt+=tt.length}i.addGroup(ft,s.length/3-ft,1)}function mt(ft,Tt){let q=ft.length;for(;--q>=0;){let at=q,tt=q-1;tt<0&&(tt=ft.length-1);for(let dt=0,ht=h+d*2;dt<ht;dt++){let At=z*dt,It=z*(dt+1),zt=Tt+at+At,k=Tt+tt+At,Ht=Tt+tt+It,Gt=Tt+at+It;kt(zt,k,Ht,Gt)}}}function Ct(ft,Tt,q){l.push(ft),l.push(Tt),l.push(q)}function Jt(ft,Tt,q){Qt(ft),Qt(Tt),Qt(q);let at=s.length/3,tt=M.generateTopUV(i,s,at-3,at-2,at-1);se(tt[0]),se(tt[1]),se(tt[2])}function kt(ft,Tt,q,at){Qt(ft),Qt(Tt),Qt(at),Qt(Tt),Qt(q),Qt(at);let tt=s.length/3,dt=M.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);se(dt[0]),se(dt[1]),se(dt[3]),se(dt[1]),se(dt[2]),se(dt[3])}function Qt(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function se(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kf[s.type]().fromJSON(s)),new n(i,t.options)}},Ov={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(p,1-g),new pt(_,1-x)]:[new pt(a,1-l),new pt(h,1-u),new pt(m,1-g),new pt(d,1-x)]}};function Bv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rs=class n extends Fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Xa=class n extends pe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new H,p=new pt,m=new H,g=new H,_=new H,d=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:d=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-d,m.z=x*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-d,m.z=x*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let M=0;M<=e;M++){let E=i+M*h*s,y=Math.sin(E),w=Math.cos(E);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*y,u.y=t[v].y,u.z=t[v].x*w,o.push(u.x,u.y,u.z),p.x=M/e,p.y=v/(t.length-1),a.push(p.x,p.y);let f=l[3*v+0]*y,S=l[3*v+1],P=l[3*v+0]*w;c.push(f,S,P)}}for(let M=0;M<e;M++)for(let E=0;E<t.length-1;E++){let y=E+M*t.length,w=y,v=y+t.length,f=y+t.length+1,S=y+1;r.push(w,v,S),r.push(f,S,v)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,m=[],g=[],_=[],d=[];for(let x=0;x<h;x++){let M=x*p-o;for(let E=0;E<c;E++){let y=E*u-r;g.push(y,-M,0),_.push(0,0,1),d.push(E/a),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let E=M+c*x,y=M+c*(x+1),w=M+1+c*(x+1),v=M+1+c*x;m.push(E,y,v),m.push(y,w,v)}this.setIndex(m),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},qa=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,m=new H,g=new pt;for(let _=0;_<=s;_++){for(let d=0;d<=i;d++){let x=r+d/i*o;m.x=u*Math.cos(x),m.y=u*Math.sin(x),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let _=0;_<s;_++){let d=_*(i+1);for(let x=0;x<i;x++){let M=x+d,E=M,y=M+i+1,w=M+i+2,v=M+1;a.push(E,y,v),a.push(y,w,v)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wr=class n extends pe{constructor(t=new ai([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,p=h.extractPoints(e),m=p.shape,g=p.holes;Qi.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,x=g.length;d<x;d++){let M=g[d];Qi.isClockWise(M)===!0&&(g[d]=M.reverse())}let _=Qi.triangulateShape(m,g);for(let d=0,x=g.length;d<x;d++){let M=g[d];m=m.concat(M)}for(let d=0,x=m.length;d<x;d++){let M=m[d];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let d=0,x=_.length;d<x;d++){let M=_[d],E=M[0]+u,y=M[1]+u,w=M[2]+u;i.push(E,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function zv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var li=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,p=new H,m=[],g=[],_=[],d=[];for(let x=0;x<=i;x++){let M=[],E=x/i,y=o+E*a,w=t*Math.cos(y),v=Math.sqrt(t*t-w*w),f=0;x===0&&o===0?f=.5/e:x===i&&l===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-v*Math.cos(A),u.y=w,u.z=v*Math.sin(A),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),d.push(P+f,1-E),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let E=h[x][M+1],y=h[x][M],w=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&m.push(E,y,v),(x!==i-1||l<Math.PI)&&m.push(y,w,v)}this.setIndex(m),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ti=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new H,m=new H,g=new H;for(let _=0;_<=i;_++){let d=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;m.x=(t+e*Math.cos(d))*Math.cos(M),m.y=(t+e*Math.cos(d))*Math.sin(M),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),g.subVectors(m,p).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){let x=(s+1)*_+d-1,M=(s+1)*(_-1)+d-1,E=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(x,M,y),l.push(M,E,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if($m(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if($m(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Wn(n){let t={};for(let e=0;e<n.length;e++){let i=Dr(n[e]);for(let s in i)t[s]=i[s]}return t}function $m(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Td(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Is={clone:Dr,merge:Wn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=kv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$a=class extends ci{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Tr=class extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hi=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ch=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hh=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function po(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uh=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yf:r=t,a=2*e-i;break;case Zf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yf:o=t,l=2*i-e;break;case Zf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),_=g*g,d=_*g,x=-p*d+2*p*_-p*g,M=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,E=(-1-m)*d+(1.5+m)*_+.5*g,y=m*d-m*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+M*o[c+w]+E*o[l+w]+y*o[u+w];return r}},fh=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},dh=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ph=class extends tr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*_+o[l+d]*g;return r}let p=a*2,m=t-1;for(let g=0;g!==a;++g){let _=o[c+g],d=o[l+g],x=m*p+g*2,M=u[x],E=u[x+1],y=t*p+g*2,w=h[y],v=h[y+1],f=Wv(i,e,M,w,s);r[g]=Gg(f,_,E,v,d)}return r}};function Gg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Wv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Gg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Vv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fc(t.settings)&&(i.settings={inTangents:po(t.settings.inTangents,Array),outTangents:po(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ph(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case kc:e=this.InterpolantFactoryMethodSmooth;break;case qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fc(this.settings)&&(Ym(this.settings.inTangents,t),Ym(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fc(this.settings)&&(Zm(this.settings.inTangents,t),Zm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,p=u-i,m=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[p+g]||_!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let m=0;m!==i;++m)e[p+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ym(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Jc;var er=class extends Mi{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ea;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};mh.prototype.ValueTypeName="color";var gh=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};gh.prototype.ValueTypeName="number";var xh=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ya=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Mi{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ea;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};_h.prototype.ValueTypeName="vector";var vh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vg=new vh,yh=class{constructor(t){this.manager=t!==void 0?t:Vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends No{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xf=new Le,Jm=new H,Km=new H,Mh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jm),Km.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Km),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oc=new H,Bc=new Pi,Ki=new H,Ja=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oc,Bc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Oc,Bc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$s=new H,jm=new pt,Qm=new pt,Jn=class extends Ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,jm,Qm),e.subVectors(Qm,jm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ar=class extends Ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ed=class extends Mh{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ja=class extends No{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var mo=-90,go=1,Uo=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new Jn(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new Jn(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new Jn(mo,go,t,e);a.layers=this.layers,this.add(a);let l=new Jn(mo,go,t,e);l.layers=this.layers,this.add(l);let c=new Jn(mo,go,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sh=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xv(){this._document.hidden===!1&&this.reset()}var Ad="\\[\\]\\.:\\/",qv=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",$v="[^"+Ad.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",Rd),Zv=/(WCOD+)?/.source.replace("WCOD",$v),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),jv=new RegExp("^"+Yv+Zv+Jv+Kv+"$"),Qv=["material","materials","bones","map"],zc=["__proto__","constructor","prototype"],nd=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qv,"")}static parseTrackName(t){let e=jv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(zc.includes(i)||zc.includes(e.objectIndex)||zc.includes(s)||zc.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=nd;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mw=new Float32Array(1);var id=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Cd(n,t,e,i){let s=ty(i);switch(e){case md:return n*t;case Ah:return n*t/s.components*s.byteLength;case Rh:return n*t/s.components*s.byteLength;case or:return n*t*2/s.components*s.byteLength;case Ch:return n*t*2/s.components*s.byteLength;case gd:return n*t*3/s.components*s.byteLength;case Xi:return n*t*4/s.components*s.byteLength;case Ih:return n*t*4/s.components*s.byteLength;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lh:case Nh:return Math.max(n,16)*Math.max(t,8)/4;case Ph:case Dh:return Math.max(n,8)*Math.max(t,8)/2;case Uh:case Fh:case Bh:case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oh:case dl:case kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eu:case nu:case iu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pl:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ty(n){switch(n){case ui:case ud:return{byteLength:1,components:1};case Oo:case fd:case En:return{byteLength:2,components:1};case wh:case Th:return{byteLength:2,components:4};case Wi:case Eh:case ei:return{byteLength:4,components:1};case dd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function u0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ry(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let m=0;for(let g=1;g<p.length;g++){let _=p[m],d=p[g];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++m,p[m]=d)}p.length=m+1;for(let g=0,_=p.length;g<_;g++){let d=p[g];n.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ay=`#ifdef USE_ALPHAHASH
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
#endif`,ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fy=`#ifdef USE_AOMAP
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
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,py=`#ifdef USE_BATCHING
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
#endif`,my=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_y=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vy=`#ifdef USE_IRIDESCENCE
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
#endif`,yy=`#ifdef USE_BUMPMAP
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
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cy=`#define PI 3.141592653589793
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
} // validated`,Iy=`vec3 transformedNormal = objectNormal;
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
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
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
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ky=`#ifdef USE_ANISOTROPY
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
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nM=`PhysicalMaterial material;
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
#endif`,iM=`uniform sampler2D dfgLUT;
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
}`,sM=`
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
#endif`,rM=`#if defined( RE_IndirectDiffuse )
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
#endif`,oM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mM=`#if defined( USE_POINTS_UV )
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
#endif`,gM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_M=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vM=`#if defined( USE_MORPHCOLORS )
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
#endif`,yM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MM=`#ifdef USE_MORPHTARGETS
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
#endif`,SM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RM=`#ifdef USE_NORMALMAP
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
#endif`,CM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,UM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,BM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WM=`float getShadowMask() {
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
}`,XM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qM=`#ifdef USE_SKINNING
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
#endif`,$M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YM=`#ifdef USE_SKINNING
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
#endif`,ZM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QM=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform float backgroundBlurriness;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,b1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:oy,alphahash_pars_fragment:ay,alphamap_fragment:ly,alphamap_pars_fragment:cy,alphatest_fragment:hy,alphatest_pars_fragment:uy,aomap_fragment:fy,aomap_pars_fragment:dy,batching_pars_vertex:py,batching_vertex:my,begin_vertex:gy,beginnormal_vertex:xy,bsdfs:_y,iridescence_fragment:vy,bumpmap_pars_fragment:yy,clipping_planes_fragment:My,clipping_planes_pars_fragment:Sy,clipping_planes_pars_vertex:by,clipping_planes_vertex:Ey,color_fragment:wy,color_pars_fragment:Ty,color_pars_vertex:Ay,color_vertex:Ry,common:Cy,defaultnormal_vertex:Iy,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Dy,emissivemap_pars_fragment:Ny,colorspace_fragment:Uy,colorspace_pars_fragment:Fy,envmap_fragment:Oy,envmap_common_pars_fragment:By,envmap_pars_fragment:zy,envmap_pars_vertex:ky,envmap_physical_pars_fragment:Ky,envmap_vertex:Hy,fog_vertex:Gy,fog_pars_vertex:Vy,fog_fragment:Wy,fog_pars_fragment:Xy,gradientmap_pars_fragment:qy,lightmap_pars_fragment:$y,lights_lambert_fragment:Yy,lights_lambert_pars_fragment:Zy,lights_pars_begin:Jy,lights_toon_fragment:jy,lights_toon_pars_fragment:Qy,lights_phong_fragment:tM,lights_phong_pars_fragment:eM,lights_physical_fragment:nM,lights_physical_pars_fragment:iM,lights_fragment_begin:sM,lights_fragment_maps:rM,lights_fragment_end:oM,lightprobes_pars_fragment:aM,logdepthbuf_fragment:lM,logdepthbuf_pars_fragment:cM,logdepthbuf_pars_vertex:hM,logdepthbuf_vertex:uM,map_fragment:fM,map_pars_fragment:dM,map_particle_fragment:pM,map_particle_pars_fragment:mM,metalnessmap_fragment:gM,metalnessmap_pars_fragment:xM,morphinstance_vertex:_M,morphcolor_vertex:vM,morphnormal_vertex:yM,morphtarget_pars_vertex:MM,morphtarget_vertex:SM,normal_fragment_begin:bM,normal_fragment_maps:EM,normal_pars_fragment:wM,normal_pars_vertex:TM,normal_vertex:AM,normalmap_pars_fragment:RM,clearcoat_normal_fragment_begin:CM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:PM,iridescence_pars_fragment:LM,opaque_fragment:DM,packing:NM,premultiplied_alpha_fragment:UM,project_vertex:FM,dithering_fragment:OM,dithering_pars_fragment:BM,roughnessmap_fragment:zM,roughnessmap_pars_fragment:kM,shadowmap_pars_fragment:HM,shadowmap_pars_vertex:GM,shadowmap_vertex:VM,shadowmask_pars_fragment:WM,skinbase_vertex:XM,skinning_pars_vertex:qM,skinning_vertex:$M,skinnormal_vertex:YM,specularmap_fragment:ZM,specularmap_pars_fragment:JM,tonemapping_fragment:KM,tonemapping_pars_fragment:jM,transmission_fragment:QM,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:y1,meshlambert_vert:M1,meshlambert_frag:S1,meshmatcap_vert:b1,meshmatcap_frag:E1,meshnormal_vert:w1,meshnormal_frag:T1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:L1,points_vert:D1,points_frag:N1,shadow_vert:U1,shadow_frag:F1,sprite_vert:O1,sprite_frag:B1},_l=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Kn),new Uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},uu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new re(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===As||t.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fu(n,t,e){return new _l(n,{minFilter:Pr,generateMipmaps:t,type:En,colorSpace:wa,depthBuffer:e})}function Ho(n,t,e){return new Cn({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:bn,blending:Ts,depthTest:!1,depthWrite:!1})}function Wg(n){return Ho(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xg(n){return Ho(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,qg=256,k1=512,Ld=class{constructor(t){this._cubeMapGenerator=new uu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ml(6/r),16),z1),a=Math.min(2*o,qg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=fu(o,!1,!1),i.texture.minFilter=Kn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=H1());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===As||t.mapping===rr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ml(s),qg),k1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function H1(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},cs={basic:{uniforms:Wn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Wn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Wn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Wn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Wn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new bt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Wn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Wn([Ot.points,Ot.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Wn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Wn([Ot.common,Ot.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Wn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Wn([Ot.sprite,Ot.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Wn([Ot.common,Ot.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Wn([Ot.lights,Ot.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};cs.physical={uniforms:Wn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var cu={r:0,b:0,g:0},G1=new Le,f0=new de;f0.set(-1,0,0,0,1,0,0,0,1);function V1(n,t,e,i,s,r){let o=new bt(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,m=new WeakMap,g=null;function _(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let f=v.mapping;(f===As||f===rr||f===al||f===ll)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=d(w):v=t.get(v)}return v}function d(w){let v=w.background,f=m.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(w,f));let S=w.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==S){let P=v.image;if(!(P&&(v.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Ld(n)),f.renderTarget=g.fromTexture(v,S,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function x(w){let v=!1,f=_(w);f===null?E(o,a):f&&f.isColor&&(E(f,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,v){let f=_(v);f&&f.isCubeTexture?(c===void 0&&(c=new re(new un(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Dr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(f0),c.material.toneMapped=Me.getTransfer(f.colorSpace)!==Ne,(h!==f||u!==f.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new re(new yi(2,2),new Cn({name:"BackgroundMaterial",uniforms:Dr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Me.getTransfer(f.colorSpace)!==Ne,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,v){w.getRGB(cu,Td(n)),e.buffers.color.setClear(cu.r,cu.g,cu.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:x,addToRenderList:M,dispose:y}}function W1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(L,B,U,O,$){let et=!1,z=u(L,O,U,B);r!==z&&(r=z,c(r.object)),et=m(L,O,U,$),et&&g(L,O,U,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,y(L,B,U,O),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,B,U,O){let $=O.wireframe===!0,et=i[B.id];et===void 0&&(et={},i[B.id]=et);let z=L.isInstancedMesh===!0?L.id:0,V=et[z];V===void 0&&(V={},et[z]=V);let W=V[U.id];W===void 0&&(W={},V[U.id]=W);let Y=W[$];return Y===void 0&&(Y=p(l()),W[$]=Y),Y}function p(L){let B=[],U=[],O=[];for(let $=0;$<e;$++)B[$]=0,U[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,B,U,O){let $=r.attributes,et=B.attributes,z=0,V=U.getAttributes();for(let W in V)if(V[W].location>=0){let F=$[W],Q=et[W];if(Q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(L,B,U,O){let $={},et=B.attributes,z=0,V=U.getAttributes();for(let W in V)if(V[W].location>=0){let F=et[W];F===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),$[W]=Q,z++}r.attributes=$,r.attributesNum=z,r.index=O}function _(){let L=r.newAttributes;for(let B=0,U=L.length;B<U;B++)L[B]=0}function d(L){x(L,0)}function x(L,B){let U=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;U[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),$[L]!==B&&(n.vertexAttribDivisor(L,B),$[L]=B)}function M(){let L=r.newAttributes,B=r.enabledAttributes;for(let U=0,O=B.length;U<O;U++)B[U]!==L[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function E(L,B,U,O,$,et,z){z===!0?n.vertexAttribIPointer(L,B,U,$,et):n.vertexAttribPointer(L,B,U,O,$,et)}function y(L,B,U,O){_();let $=O.attributes,et=U.getAttributes(),z=B.defaultAttributeValues;for(let V in et){let W=et[V];if(W.location>=0){let Y=$[V];if(Y===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let F=Y.normalized,Q=Y.itemSize,lt=t.get(Y);if(lt===void 0)continue;let K=lt.buffer,gt=lt.type,ut=lt.bytesPerElement,St=gt===n.INT||gt===n.UNSIGNED_INT||Y.gpuType===Eh;if(Y.isInterleavedBufferAttribute){let mt=Y.data,Ct=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Jt=Y.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)x(W.location+kt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let kt=0;kt<W.locationSize;kt++)d(W.location+kt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let kt=0;kt<W.locationSize;kt++)E(W.location+kt,Q/W.locationSize,gt,F,Ct*ut,(Jt+Q/W.locationSize*kt)*ut,St)}else{if(Y.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)x(W.location+mt,Y.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let mt=0;mt<W.locationSize;mt++)d(W.location+mt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let mt=0;mt<W.locationSize;mt++)E(W.location+mt,Q/W.locationSize,gt,F,Q*ut,Q/W.locationSize*mt*ut,St)}}else if(z!==void 0){let F=z[V];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(W.location,F);break;case 3:n.vertexAttrib3fv(W.location,F);break;case 4:n.vertexAttrib4fv(W.location,F);break;default:n.vertexAttrib1fv(W.location,F)}}}}M()}function w(){P();for(let L in i){let B=i[L];for(let U in B){let O=B[U];for(let $ in O){let et=O[$];for(let z in et)h(et[z].object),delete et[z];delete O[$]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let U in B){let O=B[U];for(let $ in O){let et=O[$];for(let z in et)h(et[z].object),delete et[z];delete O[$]}}delete i[L.id]}function f(L){for(let B in i){let U=i[B];for(let O in U){let $=U[O];if($[L.id]===void 0)continue;let et=$[L.id];for(let z in et)h(et[z].object),delete et[z];delete $[L.id]}}}function S(L){for(let B in i){let U=i[B],O=L.isInstancedMesh===!0?L.id:0,$=U[O];if($!==void 0){for(let et in $){let z=$[et];for(let V in z)h(z[V].object),delete z[V];delete $[et]}delete U[O],Object.keys(U).length===0&&delete i[B]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:d,disableUnusedAttributes:M}}function X1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Xi&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let S=f===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ui&&f!==ei&&!S&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:v}}function $1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||i!==0||s;return s=p,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let M=r?0:i,E=M*4,y=x.clippingState||null;l.value=y,y=h(g,p,E,m);for(let w=0;w!==E;++w)y[w]=e[w];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,m,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let x=m+_*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<x)&&(d=new Float32Array(x));for(let E=0,y=m;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var $g=256,Y1=3,Z1=20,d0=256,p0=16,J1=3,K1=new H,j1=new bt,ko=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=K1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(j1));let d=new Uo(i,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($g,ml(t))}_fromTexture(t,e){t.mapping===As||t.mapping===rr?this._setSize(t.image.length===0?$g:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fu(t,!1,!1),i=Math.log2(t)-Y1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=tS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/p0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-J1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(d0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Q1(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function tS(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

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
	`)}function eS(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z1}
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
	`)}function nS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===al||m===ll)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new _l(g.height);return _.fromEquirectangularTexture(n,p),t.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===al||m===ll,_=m===As||m===rr;if(g||_){let d=e.get(p),x=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new ko(n)),d=g?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let M=p.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new ko(n)),d=g?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function a(p,m){return m===al?p.mapping=As:m===ll&&(p.mapping=rr),p}function l(p){let m=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(p){let m=p.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function iS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function sS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],n.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,x=0;if(d===void 0)return;let M=_!==null?_.count:d.count-1,E=d.count>=65535?To:wo,y=new E(Math.ceil(M/3)*6,1),w=y.array;if(_!==null){let f=_.array;x=_.version;for(let S=0,P=0;S<M;S+=3){let A=f[S+0],L=f[S+1],B=f[S+2];w[P++]=A,w[P++]=L,w[P++]=L,w[P++]=B,w[P++]=B,w[P++]=A}}else{x=d.version;for(let f=0,S=0;f<M;f+=3){let P=f+0,A=f+1,L=f+2;w[S++]=P,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=P}}y.version=x;let v=r.get(g);v&&t.remove(v),r.set(g,y)}function p(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:m}}function rS(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,u*o,m),e.update(p,i,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let _=0;for(let d=0;d<m;d++)_+=p[d];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aS(n,t,e){let i=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let P=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;m===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*w*4*u),f=new Ca(v,y,w,u);f.type=ei,f.needsUpdate=!0;let S=E*4;for(let A=0;A<u;A++){let L=d[A],B=x[A],U=M[A],O=y*w*4*A;for(let $=0;$<L.count;$++){let et=$*S;m===!0&&(s.fromBufferAttribute(L,$),v[O+et+0]=s.x,v[O+et+1]=s.y,v[O+et+2]=s.z,v[O+et+3]=0),g===!0&&(s.fromBufferAttribute(B,$),v[O+et+4]=s.x,v[O+et+5]=s.y,v[O+et+6]=s.z,v[O+et+7]=0),_===!0&&(s.fromBufferAttribute(U,$),v[O+et+8]=s.x,v[O+et+9]=s.y,v[O+et+10]=s.z,v[O+et+11]=U.itemSize===4?s.w:1)}}p={count:u,texture:f,size:new pt(y,w)},i.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function lS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var cS={[el]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function hS(n,t,e,i,s,r){let o=new hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pe;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new re(h,u),m=new Ar(-1,1,1,-1,0,1),g=null,_=null,d=!1,x,M=null,E=[],y=!1,w=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),l!==null&&l.setSize(v,f);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(v,f)}},this.setEffects=function(v){E=v,y=E.length>0&&E[0].isRenderPass===!0;let f=o.width,S=o.height;E.length>0&&a===null&&(a=new hn(f,S,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new hn(f,S,{type:En,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Es(f,S),r===!0&&(c.format=as,c.type=Lr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let L=E[A];L.setSize&&L.setSize(f,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(v,f){if(d||v.toneMapping===os&&E.length===0)return!1;if(M=f,f!==null){let S=f.width,P=f.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return y===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=os,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=x,d=!0;let f=performance.now(),S=(f-w)/1e3;w=f;let P=o,A=a;for(let L=0;L<E.length;L++){let B=E[L];B.enabled!==!1&&(B.render(v,A,P,S),B.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},Me.getTransfer(g)===Ne&&(u.defines.SRGB_TRANSFER="");let L=cS[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(M),v.render(p,m),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var m0=new jn,g0=new Es(1,1),x0=new Na(1),_0=new Ca,v0=new Qc,y0=new Da,Yg=[],Zg=[],Jg=new Float32Array(16),Kg=new Float32Array(9),jg=new Float32Array(4);function Go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yg[s];if(r===void 0&&(r=new Float32Array(s),Yg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function wn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pu(n,t){let e=Zg[t];e===void 0&&(e=new Int32Array(t),Zg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function dS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function pS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function mS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,i))return;jg.set(i),n.uniformMatrix2fv(this.addr,!1,jg),Tn(e,i)}}function gS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,i))return;Kg.set(i),n.uniformMatrix3fv(this.addr,!1,Kg),Tn(e,i)}}function xS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,i))return;Jg.set(i),n.uniformMatrix4fv(this.addr,!1,Jg),Tn(e,i)}}function _S(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function yS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function MS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function SS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function ES(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function wS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function mu(n){return n.version===0&&(n.compareFunction=vd,n.needsUpdate=!0),n}function TS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mu(g0):r=m0,e.setTexture2D(t||r,s)}function AS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function RS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mu(x0):r=y0,e.setTextureCube(t||r,s)}function CS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_0,s)}function IS(n){switch(n){case 5126:return uS;case 35664:return fS;case 35665:return dS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return xS;case 5124:case 35670:return _S;case 35667:case 35671:return vS;case 35668:case 35672:return yS;case 35669:case 35673:return MS;case 5125:return SS;case 36294:return bS;case 36295:return ES;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return AS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return CS}}function PS(n,t){n.uniform1fv(this.addr,t)}function LS(n,t){let e=Go(t,this.size,2);n.uniform2fv(this.addr,e)}function DS(n,t){let e=Go(t,this.size,3);n.uniform3fv(this.addr,e)}function NS(n,t){let e=Go(t,this.size,4);n.uniform4fv(this.addr,e)}function US(n,t){let e=Go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function FS(n,t){let e=Go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function OS(n,t){let e=Go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function BS(n,t){n.uniform1iv(this.addr,t)}function zS(n,t){n.uniform2iv(this.addr,t)}function kS(n,t){n.uniform3iv(this.addr,t)}function HS(n,t){n.uniform4iv(this.addr,t)}function GS(n,t){n.uniform1uiv(this.addr,t)}function VS(n,t){n.uniform2uiv(this.addr,t)}function WS(n,t){n.uniform3uiv(this.addr,t)}function XS(n,t){n.uniform4uiv(this.addr,t)}function qS(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=mu(g0):o=m0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $S(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||v0,r[o])}function YS(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=mu(x0):o=y0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ZS(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_0,r[o])}function JS(n){switch(n){case 5126:return PS;case 35664:return LS;case 35665:return DS;case 35666:return NS;case 35674:return US;case 35675:return FS;case 35676:return OS;case 5124:case 35670:return BS;case 35667:case 35671:return zS;case 35668:case 35672:return kS;case 35669:case 35673:return HS;case 5125:return GS;case 36294:return VS;case 36295:return WS;case 36296:return XS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return YS;case 36289:case 36303:case 36311:case 36292:return ZS}}var Dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=IS(e.type)}},Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=JS(e.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Id=/(\w+)(\])?(\[|\.)?/g;function Qg(n,t){n.seq.push(t),n.map[t.id]=t}function KS(n,t,e){let i=n.name,s=i.length;for(Id.lastIndex=0;;){let r=Id.exec(i),o=Id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qg(e,c===void 0?new Dd(a,n,t):new Nd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ud(a),Qg(e,u)),e=u}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);KS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function t0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jS=37297,QS=0;function tb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var e0=new de;function eb(n){Me._getMatrix(e0,Me.workingColorSpace,n);let t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function n0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tb(n.getShaderSource(t),a)}else return r}function nb(n,t){let e=eb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ib={[el]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[Ir]:"ACESFilmic",[rl]:"AgX",[ol]:"Neutral",[sl]:"Custom"};function sb(n,t){let e=ib[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hu=new H;function rb(){Me.getLuminanceCoefficients(hu);let n=hu.x.toFixed(4),t=hu.y.toFixed(4),e=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ob(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function ab(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xl(n){return n!==""}function i0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(n){return n.replace(cb,hb)}function hb(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fd(e)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(n){return n.replace(ub,fb)}function fb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var db={[Rr]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function pb(n){return db[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[rr]:"ENVMAP_MODE_REFRACTION"};function gb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xb={[tl]:"ENVMAP_BLENDING_MULTIPLY",[Mg]:"ENVMAP_BLENDING_MIX",[Sg]:"ENVMAP_BLENDING_ADD"};function _b(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xb[n.combine]||"ENVMAP_BLENDING_NONE"}function vb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gb(e),u=_b(e),p=ob(e),m=ab(r),g=s.createProgram(),_,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xl).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xl).join(`
`),d.length>0&&(d+=`
`)):(_=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),d=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ge.tonemapping_pars_fragment:"",e.toneMapping!==os?sb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,nb("linearToOutputTexel",e.outputColorSpace),rb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xl).join(`
`)),o=Fd(o),o=i0(o,e),o=s0(o,e),a=Fd(a),a=i0(a,e),a=s0(a,e),o=r0(o),a=r0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=x+_+o,E=x+d+a,y=t0(s,s.VERTEX_SHADER,M),w=t0(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",O=L.trim(),$=B.trim(),et=U.trim(),z=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let W=n0(s,y,"vertex"),Y=n0(s,w,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+Y)}else O!==""?oe("WebGLProgram: Program Info Log:",O):($===""||et==="")&&(V=!1);V&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:$,prefix:_},fragmentShader:{log:et,prefix:d}})}s.deleteShader(y),s.deleteShader(w),f=new zo(s,g),S=lb(s,g)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,jS)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=QS++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var yb=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bd(t),e.set(t,i)),i}},Bd=class{constructor(t){this.id=yb++,this.code=t,this.usedTimes=0}};function Mb(n){return n===or||n===dl||n===pl}function Sb(n,t,e,i,s,r){let o=new Ia,a=new Od,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,S,P,A,L,B){let U=A.fog,O=L.geometry,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,et=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=t.get(f.envMap||$,et),V=p[f.type],W=i.precision;f.precision!==null&&(W=i.getMaxPrecision(f.precision),W!==f.precision&&oe("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,F=Y!==void 0?Y.length:0,Q=0;O.morphAttributes.position!==void 0&&(Q=1),O.morphAttributes.normal!==void 0&&(Q=2),O.morphAttributes.color!==void 0&&(Q=3);let lt,K,gt,ut;if(V){let Dt=cs[V];lt=Dt.vertexShader,K=Dt.fragmentShader}else{lt=f.vertexShader,K=f.fragmentShader;let Dt=a.getVertexShaderStage(f),ce=a.getFragmentShaderStage(f);a.update(f,Dt,ce),gt=Dt.id,ut=ce.id}let St=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,Jt=L.isBatchedMesh===!0,kt=!!f.map,Qt=!!f.matcap,se=!!z,ft=se&&z.isPMREMTexture===!0,Tt=!!f.aoMap,q=!!f.lightMap,at=!!f.bumpMap&&f.wireframe===!1,tt=!!f.normalMap,dt=!!f.displacementMap,ht=!!f.emissiveMap,At=!!f.metalnessMap,It=!!f.roughnessMap,zt=f.anisotropy>0,k=f.clearcoat>0,Ht=f.diffuseRoughness>0,Gt=f.dispersion>0,te=f.retroreflectivity>0,Et=f.iridescence>0,xe=f.sheen>0,qt=f.transmission>0,ee=zt&&!!f.anisotropyMap,D=k&&!!f.clearcoatMap,T=k&&!!f.clearcoatNormalMap,nt=k&&!!f.clearcoatRoughnessMap,Mt=Ht&&!!f.diffuseRoughnessMap,xt=Et&&!!f.iridescenceMap,Pt=Et&&!!f.iridescenceThicknessMap,Lt=xe&&!!f.sheenColorMap,I=xe&&!!f.sheenRoughnessMap,N=!!f.specularMap,G=!!f.specularColorMap,j=!!f.specularIntensityMap,C=qt&&!!f.transmissionMap,X=qt&&!!f.thicknessMap,it=!!f.gradientMap,_t=!!f.alphaMap,vt=f.alphaTest>0,Rt=!!f.alphaHash,jt=!!f.extensions,yt=os;f.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(yt=n.toneMapping);let fe=ft?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Vt={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:lt,fragmentShader:K,defines:f.defines,customVertexShaderID:gt,customFragmentShaderID:ut,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:Jt,batchingColor:Jt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:kt,matcap:Qt,envMap:se,envMapMode:se&&z.mapping,envMapPMREM:ft,envMapMaxLod:ft?fe.length-1:null,envMapSize:ft?fe[0].width:null,aoMap:Tt,lightMap:q,bumpMap:at,normalMap:tt,displacementMap:dt,emissiveMap:ht,normalMapObjectSpace:tt&&f.normalMapType===wg,normalMapTangentSpace:tt&&f.normalMapType===Bo,packedNormalMap:tt&&f.normalMapType===Bo&&Mb(f.normalMap.format),metalnessMap:At,roughnessMap:It,anisotropy:zt,anisotropyMap:ee,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:Ht,diffuseRoughnessMap:Mt,dispersion:Gt,retroreflection:te,iridescence:Et,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:xe,sheenColorMap:Lt,sheenRoughnessMap:I,specularMap:N,specularColorMap:G,specularIntensityMap:j,transmission:qt,transmissionMap:C,thicknessMap:X,gradientMap:it,opaque:f.transparent===!1&&f.blending===sr&&f.alphaToCoverage===!1,alphaMap:_t,alphaTest:vt,alphaHash:Rt,combine:f.combine,mapUv:kt&&m(f.map.channel),aoMapUv:Tt&&m(f.aoMap.channel),lightMapUv:q&&m(f.lightMap.channel),bumpMapUv:at&&m(f.bumpMap.channel),normalMapUv:tt&&m(f.normalMap.channel),displacementMapUv:dt&&m(f.displacementMap.channel),emissiveMapUv:ht&&m(f.emissiveMap.channel),metalnessMapUv:At&&m(f.metalnessMap.channel),roughnessMapUv:It&&m(f.roughnessMap.channel),anisotropyMapUv:ee&&m(f.anisotropyMap.channel),clearcoatMapUv:D&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:I&&m(f.sheenRoughnessMap.channel),specularMapUv:N&&m(f.specularMap.channel),specularColorMapUv:G&&m(f.specularColorMap.channel),specularIntensityMapUv:j&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:X&&m(f.thicknessMap.channel),alphaMapUv:_t&&m(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(tt||zt),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(kt||_t),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&tt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:kt&&f.map.isVideoTexture===!0&&Me.getTransfer(f.map.colorSpace)===Ne,decodeVideoTextureEmissive:ht&&f.emissiveMap.isVideoTexture===!0&&Me.getTransfer(f.emissiveMap.colorSpace)===Ne,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ue,flipSided:f.side===bn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:jt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&f.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function _(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)S.push(P),S.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(d(S,f),x(S,f)),S.push(f.customProgramCacheKey),S.join()}function d(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function x(f,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function M(f){let S=p[f.type],P;if(S){let A=cs[S];P=Is.clone(A.uniforms)}else P=f.uniforms;return P}function E(f,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new vb(n,S,f,s),c.push(P),h.set(S,P)),P}function y(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function w(f){a.remove(f)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:v}}function bb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function a0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function l0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,g,_,d,x){let M=n[t];return M===void 0?(M={id:p.id,object:p,geometry:m,material:g,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:d,group:x},n[t]=M):(M.id=p.id,M.object=p,M.geometry=m,M.material=g,M.materialVariant=o(p),M.groupOrder=_,M.renderOrder=p.renderOrder,M.z=d,M.group=x),t++,M}function l(p,m,g,_,d,x,M){M.reversedDepth===!0&&(d=-d);let E=a(p,m,g,_,d,x);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(p,m,g,_,d,x){let M=a(p,m,g,_,d,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,m){e.length>1&&e.sort(p||Eb),i.length>1&&i.sort(m||a0),s.length>1&&s.sort(m||a0)}function u(){for(let p=t,m=n.length;p<m;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function wb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new l0,n.set(i,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new bt};break;case"SpotLight":e={position:new H,direction:new H,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Rb=0;function Cb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ib(n){let t=new Tb,e=Ab(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Le,o=new Le;function a(c){let h=0,u=0,p=0,m=0,g=0,_=0,d=0,x=0,M=0,E=0,y=0,w=0,v=0,f=0,S=0,P=0;c.sort(Cb);for(let L=0,B=c.length;L<B;L++){let U=c[L],O=U.color,$=U.intensity,et=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===or?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=O.r*$,u+=O.g*$,p+=O.b*$;else if(U.isSunLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,Y=e.get(U);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=z;let F=W.getViewportCount();for(let Q=0;Q<F;Q++)i.sunShadowMatrix[_+Q]=W.getMatrix(Q),i.sunShadowCascade[_+Q]=W._cascadeData[Q];_+=F,g++}i.sun[m]=V,m++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,Y=e.get(U);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=U.shadow.matrix,w++}i.directional[d]=V,d++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(O).multiplyScalar($),V.distance=et,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,i.spot[M]=V;let W=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,W.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[M]=W.matrix,U.castShadow){let Y=e.get(U);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=z,f++}M++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(O).multiplyScalar($),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=V,E++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let W=U.shadow,Y=e.get(U);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=U.shadow.matrix,v++}i.point[x]=V,x++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar($),V.groundColor.copy(U.groundColor).multiplyScalar($),i.hemi[y]=V,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let A=i.hash;(A.sunLength!==m||A.directionalLength!==d||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==E||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==v||A.numSpotShadows!==f||A.numSpotMaps!==S)&&(i.sun.length=m,i.directional.length=d,i.spot.length=M,i.rectArea.length=E,i.point.length=x,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,A.sunLength=m,A.directionalLength=d,A.pointLength=x,A.spotLength=M,A.rectAreaLength=E,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=v,A.numSpotShadows=f,A.numSpotMaps=S,i.version=Rb++)}function l(c,h){let u=0,p=0,m=0,g=0,_=0,d=0,x=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let y=c[M];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let w=i.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),m++}else if(y.isHemisphereLight){let w=i.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),d++}}}return{setup:a,setupView:l,state:i}}function c0(n){let t=new Ib(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Pb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new c0(n),t.set(s,[a])):r>=o.length?(a=new c0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
}`,Nb=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ub=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],h0=new Le,gl=new H,Pd=new H;function Fb(n,t,e){let i=new Zs,s=new pt,r=new pt,o=new Ge,a=new ch,l=new hh,c={},h=e.maxTextureSize,u={[ir]:bn,[bn]:ir,[Ue]:Ue},p=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Lb,fragmentShader:Db}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let x=this.type;this.render=function(v,f,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||v.length===0)return;this.type===ng&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ts),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=x!==this.type;U&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach($=>$.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,$=v.length;O<$;O++){let et=v[O],z=et.shadow;if(z===void 0){oe("WebGLShadowMap:",et,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fo){if(et.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hn(s.x,s.y,{format:or,type:En,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),z.map.texture.name=et.name+".shadowMap",z.map.depthTexture=new Es(s.x,s.y,ei),z.map.depthTexture.name=et.name+".shadowMapDepth",z.map.depthTexture.format=ts,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn}else et.isPointLight?(z.map=new _l(s.x),z.map.depthTexture=new Na(s.x,Wi)):(z.map=new hn(s.x,s.y),z.map.depthTexture=new Es(s.x,s.y,Wi)),z.map.depthTexture.name=et.name+".shadowMap",z.map.depthTexture.format=ts,this.type===Rr?(z.map.depthTexture.compareFunction=W?_d:xd,z.map.depthTexture.minFilter=Kn,z.map.depthTexture.magFilter=Kn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();et.isPointLight!==!0&&z.updateMatrices(et,S);let F=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Q=0;Q<Y;Q++){let lt=z.getCamera(Q);if(et.isPointLight){let K=z.camera,gt=z.matrix,ut=et.distance||K.far;ut!==K.far&&(K.far=ut,K.updateProjectionMatrix()),gl.setFromMatrixPosition(et.matrixWorld),K.position.copy(gl),Pd.copy(K.position),Pd.add(Nb[Q]),K.up.copy(Ub[Q]),K.lookAt(Pd),K.updateMatrixWorld(),gt.makeTranslation(-gl.x,-gl.y,-gl.z),h0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(h0,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(z.map),n.clear());let K=z.getViewport(Q);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(o)}i=z.getFrustum(Q),y(f,S,lt,et,F,this.type)}z.isPointLightShadow!==!0&&this.type===Fo&&M(z,S),z.needsUpdate=!1}x=this.type,d.needsUpdate=!1,n.setRenderTarget(P,A,L)};function M(v,f){let S=t.update(_);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new hn(s.x,s.y,{format:or,type:En}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),p.uniforms.shadow_pass.value=v.map.depthTexture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(f,null,S,p,_,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(f,null,S,m,_,null)}function E(v,f,S,P){let A=null,L=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let B=A.uuid,U=f.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let $=O[U];$===void 0&&($=A.clone(),O[U]=$,f.addEventListener("dispose",w)),A=$}if(A.visible=f.visible,A.wireframe=f.wireframe,P===Fo?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:u[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=S}return A}function y(v,f,S,P,A,L){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Fo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let O=t.update(v),$=v.material;if(Array.isArray($)){let et=O.groups;for(let z=0,V=et.length;z<V;z++){let W=et[z],Y=$[W.materialIndex];if(Y&&Y.visible){let F=E(v,Y,P,L);v.onBeforeShadow(n,v,f,S,O,F,W),n.renderBufferDirect(S,null,O,F,v,W),v.onAfterShadow(n,v,f,S,O,F,W)}}}else if($.visible){let et=E(v,$,P,L);v.onBeforeShadow(n,v,f,S,O,et,null),n.renderBufferDirect(S,null,O,et,v,null),v.onAfterShadow(n,v,f,S,O,et,null)}}let U=v.children;for(let O=0,$=U.length;O<$;O++)y(U[O],f,S,P,A,L)}function w(v){v.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],A=v.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Ob(n,t){function e(){let C=!1,X=new Ge,it=null,_t=new Ge(0,0,0,0);return{setMask:function(vt){it!==vt&&!C&&(n.colorMask(vt,vt,vt,vt),it=vt)},setLocked:function(vt){C=vt},setClear:function(vt,Rt,jt,yt,fe){fe===!0&&(vt*=yt,Rt*=yt,jt*=yt),X.set(vt,Rt,jt,yt),_t.equals(X)===!1&&(n.clearColor(vt,Rt,jt,yt),_t.copy(X))},reset:function(){C=!1,it=null,_t.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,it=null,_t=null,vt=null;return{setReversed:function(Rt){if(X!==Rt){let jt=t.get("EXT_clip_control");Rt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),X=Rt;let yt=vt;vt=null,this.setClear(yt)}},getReversed:function(){return X},setTest:function(Rt){Rt?mt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(Rt){it!==Rt&&!C&&(n.depthMask(Rt),it=Rt)},setFunc:function(Rt){if(X&&(Rt=Ug[Rt]),_t!==Rt){switch(Rt){case Gc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Rt}},setLocked:function(Rt){C=Rt},setClear:function(Rt){vt!==Rt&&(vt=Rt,X&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){C=!1,it=null,_t=null,vt=null,X=!1}}}function s(){let C=!1,X=null,it=null,_t=null,vt=null,Rt=null,jt=null,yt=null,fe=null;return{setTest:function(Vt){C||(Vt?mt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(Vt){X!==Vt&&!C&&(n.stencilMask(Vt),X=Vt)},setFunc:function(Vt,Dt,ce){(it!==Vt||_t!==Dt||vt!==ce)&&(n.stencilFunc(Vt,Dt,ce),it=Vt,_t=Dt,vt=ce)},setOp:function(Vt,Dt,ce){(Rt!==Vt||jt!==Dt||yt!==ce)&&(n.stencilOp(Vt,Dt,ce),Rt=Vt,jt=Dt,yt=ce)},setLocked:function(Vt){C=Vt},setClear:function(Vt){fe!==Vt&&(n.clearStencil(Vt),fe=Vt)},reset:function(){C=!1,X=null,it=null,_t=null,vt=null,Rt=null,jt=null,yt=null,fe=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},p={},m=new WeakMap,g=[],_=null,d=!1,x=null,M=null,E=null,y=null,w=null,v=null,f=null,S=new bt(0,0,0),P=0,A=!1,L=null,B=null,U=null,O=null,$=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=V>=2);let Y=null,F={},Q=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),K=new Ge().fromArray(Q),gt=new Ge().fromArray(lt);function ut(C,X,it,_t){let vt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(C,Rt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<it;jt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(X+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Rt}let St={};St[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(_o),tt(!1),dt(sd),mt(n.CULL_FACE),q(Ts);function mt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Ct(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Jt(C,X){return C===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===X&&p[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),p[n.DRAW_FRAMEBUFFER]=X,p[n.READ_FRAMEBUFFER]=X,!0):p[C]===X?!1:(n.bindFramebuffer(C,X),p[C]=X,!0)}function kt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),p[C]||null}function Qt(C,X){let it=g,_t=!1;if(C){it=m.get(X),it===void 0&&(it=[],m.set(X,it));let vt=C.textures;if(it.length!==vt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,jt=vt.length;Rt<jt;Rt++)it[Rt]=n.COLOR_ATTACHMENT0+Rt;it.length=vt.length,_t=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,_t=!0);_t&&n.drawBuffers(it)}function se(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let ft={[Cr]:n.FUNC_ADD,[sg]:n.FUNC_SUBTRACT,[rg]:n.FUNC_REVERSE_SUBTRACT};ft[og]=n.MIN,ft[ag]=n.MAX;let Tt={[lg]:n.ZERO,[cg]:n.ONE,[hg]:n.SRC_COLOR,[ad]:n.SRC_ALPHA,[gg]:n.SRC_ALPHA_SATURATE,[pg]:n.DST_COLOR,[fg]:n.DST_ALPHA,[ug]:n.ONE_MINUS_SRC_COLOR,[ld]:n.ONE_MINUS_SRC_ALPHA,[mg]:n.ONE_MINUS_DST_COLOR,[dg]:n.ONE_MINUS_DST_ALPHA,[xg]:n.CONSTANT_COLOR,[_g]:n.ONE_MINUS_CONSTANT_COLOR,[vg]:n.CONSTANT_ALPHA,[yg]:n.ONE_MINUS_CONSTANT_ALPHA};function q(C,X,it,_t,vt,Rt,jt,yt,fe,Vt){if(C===Ts){d===!0&&(Ct(n.BLEND),d=!1);return}if(d===!1&&(mt(n.BLEND),d=!0),C!==ig){if(C!==x||Vt!==A){if((M!==Cr||w!==Cr)&&(n.blendEquation(n.FUNC_ADD),M=Cr,w=Cr),Vt)switch(C){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFunc(n.ONE,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ae("WebGLState: Invalid blending: ",C);break}else switch(C){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rd:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",C);break}E=null,y=null,v=null,f=null,S.set(0,0,0),P=0,x=C,A=Vt}return}vt=vt||X,Rt=Rt||it,jt=jt||_t,(X!==M||vt!==w)&&(n.blendEquationSeparate(ft[X],ft[vt]),M=X,w=vt),(it!==E||_t!==y||Rt!==v||jt!==f)&&(n.blendFuncSeparate(Tt[it],Tt[_t],Tt[Rt],Tt[jt]),E=it,y=_t,v=Rt,f=jt),(yt.equals(S)===!1||fe!==P)&&(n.blendColor(yt.r,yt.g,yt.b,fe),S.copy(yt),P=fe),x=C,A=!1}function at(C,X){C.side===Ue?Ct(n.CULL_FACE):mt(n.CULL_FACE);let it=C.side===bn;X&&(it=!it),tt(it),C.blending===sr&&C.transparent===!1?q(Ts):q(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let _t=C.stencilWrite;a.setTest(_t),_t&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),At(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function dt(C){C!==tg?(mt(n.CULL_FACE),C!==B&&(C===sd?n.cullFace(n.BACK):C===eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),B=C}function ht(C){C!==U&&(z&&n.lineWidth(C),U=C)}function At(C,X,it){C?(mt(n.POLYGON_OFFSET_FILL),(O!==X||$!==it)&&(O=X,$=it,o.getReversed()&&(X=-X,it=-it),n.polygonOffset(X,it))):Ct(n.POLYGON_OFFSET_FILL)}function It(C){C?mt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function zt(C){C===void 0&&(C=n.TEXTURE0+et-1),Y!==C&&(n.activeTexture(C),Y=C)}function k(C,X,it){it===void 0&&(Y===null?it=n.TEXTURE0+et-1:it=Y);let _t=F[it];_t===void 0&&(_t={type:void 0,texture:void 0},F[it]=_t),(_t.type!==C||_t.texture!==X)&&(Y!==it&&(n.activeTexture(it),Y=it),n.bindTexture(C,X||St[C]),_t.type=C,_t.texture=X)}function Ht(){let C=F[Y];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(C){ae("WebGLState:",C)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(C){ae("WebGLState:",C)}}function Et(){try{n.texSubImage2D(...arguments)}catch(C){ae("WebGLState:",C)}}function xe(){try{n.texSubImage3D(...arguments)}catch(C){ae("WebGLState:",C)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ae("WebGLState:",C)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ae("WebGLState:",C)}}function D(){try{n.texStorage2D(...arguments)}catch(C){ae("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){ae("WebGLState:",C)}}function nt(){try{n.texImage2D(...arguments)}catch(C){ae("WebGLState:",C)}}function Mt(){try{n.texImage3D(...arguments)}catch(C){ae("WebGLState:",C)}}function xt(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function Pt(C,X){u[C]!==X&&(n.pixelStorei(C,X),u[C]=X)}function Lt(C){K.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function I(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function N(C,X){let it=c.get(X);it===void 0&&(it=new WeakMap,c.set(X,it));let _t=it.get(C);_t===void 0&&(_t=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,_t,_t),it.set(C,_t))}function G(C,X,it){let vt=c.get(X).get(C);l[vt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,it),l[vt]=it)}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,F={},p={},l={},m=new WeakMap,g=[],_=null,d=!1,x=null,M=null,E=null,y=null,w=null,v=null,f=null,S=new bt(0,0,0),P=0,A=!1,L=null,B=null,U=null,O=null,$=null,K.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ct,bindFramebuffer:Jt,getBoundFramebuffer:kt,drawBuffers:Qt,useProgram:se,setBlending:q,setMaterial:at,setFlipSided:tt,setCullFace:dt,setLineWidth:ht,setPolygonOffset:At,setScissorTest:It,activeTexture:zt,bindTexture:k,unbindTexture:Ht,compressedTexImage2D:Gt,compressedTexImage3D:te,texImage2D:nt,texImage3D:Mt,pixelStorei:Pt,getParameter:xt,updateUBOMapping:N,uniformBlockBinding:G,texStorage2D:D,texStorage3D:T,texSubImage2D:Et,texSubImage3D:xe,compressedTexSubImage2D:qt,compressedTexSubImage3D:ee,scissor:Lt,viewport:I,reset:j}}function Bb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return d?new OffscreenCanvas(D,T):Aa("canvas")}function M(D,T,nt){let Mt=1,xt=ee(D);if((xt.width>nt||xt.height>nt)&&(Mt=nt/Math.max(xt.width,xt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pt=Math.floor(Mt*xt.width),Lt=Math.floor(Mt*xt.height);p===void 0&&(p=x(Pt,Lt));let I=T?x(Pt,Lt):p;return I.width=Pt,I.height=Lt,I.getContext("2d").drawImage(D,0,0,Pt,Lt),oe("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Pt+"x"+Lt+")."),I}else return"data"in D&&oe("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),D;return D}function E(D){return D.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,T,nt,Mt,xt,Pt=!1){if(D!==null){if(n[D]!==void 0)return n[D];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Lt;Mt&&(Lt=t.get("EXT_texture_norm16"),Lt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=T;if(T===n.RED&&(nt===n.FLOAT&&(I=n.R32F),nt===n.HALF_FLOAT&&(I=n.R16F),nt===n.UNSIGNED_BYTE&&(I=n.R8),nt===n.UNSIGNED_SHORT&&Lt&&(I=Lt.R16_EXT),nt===n.SHORT&&Lt&&(I=Lt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(I=n.R8UI),nt===n.UNSIGNED_SHORT&&(I=n.R16UI),nt===n.UNSIGNED_INT&&(I=n.R32UI),nt===n.BYTE&&(I=n.R8I),nt===n.SHORT&&(I=n.R16I),nt===n.INT&&(I=n.R32I)),T===n.RG&&(nt===n.FLOAT&&(I=n.RG32F),nt===n.HALF_FLOAT&&(I=n.RG16F),nt===n.UNSIGNED_BYTE&&(I=n.RG8),nt===n.UNSIGNED_SHORT&&Lt&&(I=Lt.RG16_EXT),nt===n.SHORT&&Lt&&(I=Lt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(I=n.RG8UI),nt===n.UNSIGNED_SHORT&&(I=n.RG16UI),nt===n.UNSIGNED_INT&&(I=n.RG32UI),nt===n.BYTE&&(I=n.RG8I),nt===n.SHORT&&(I=n.RG16I),nt===n.INT&&(I=n.RG32I)),T===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(I=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(I=n.RGB16UI),nt===n.UNSIGNED_INT&&(I=n.RGB32UI),nt===n.BYTE&&(I=n.RGB8I),nt===n.SHORT&&(I=n.RGB16I),nt===n.INT&&(I=n.RGB32I)),T===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),nt===n.UNSIGNED_INT&&(I=n.RGBA32UI),nt===n.BYTE&&(I=n.RGBA8I),nt===n.SHORT&&(I=n.RGBA16I),nt===n.INT&&(I=n.RGBA32I)),T===n.RGB&&(nt===n.UNSIGNED_SHORT&&Lt&&(I=Lt.RGB16_EXT),nt===n.SHORT&&Lt&&(I=Lt.RGB16_SNORM_EXT),nt===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),nt===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),T===n.RGBA){let N=Pt?Ta:Me.getTransfer(xt);nt===n.FLOAT&&(I=n.RGBA32F),nt===n.HALF_FLOAT&&(I=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(I=N===Ne?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT&&Lt&&(I=Lt.RGBA16_EXT),nt===n.SHORT&&Lt&&(I=Lt.RGBA16_SNORM_EXT),nt===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return(I===n.R16F||I===n.R32F||I===n.RG16F||I===n.RG32F||I===n.RGBA16F||I===n.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function f(D,T){let nt;return D?T===null||T===Wi||T===Lr?nt=n.DEPTH24_STENCIL8:T===ei?nt=n.DEPTH32F_STENCIL8:T===Oo&&(nt=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===Lr?nt=n.DEPTH_COMPONENT24:T===ei?nt=n.DEPTH_COMPONENT32F:T===Oo&&(nt=n.DEPTH_COMPONENT16),nt}function S(D,T){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){let T=new WeakRef(D);i.get(D).__ref=T,g.add(T),_.register(D,T,T)}function A(D){let T=i.get(D).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function L(D){U(D.target)}function B(D){O(D.target)}function U(D){D.removeEventListener("dispose",L),A(D),et(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function O(D){D.removeEventListener("dispose",B),A(D),V(D)}function $(){for(let D of g){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):U(T))}g.clear(),u.clear()}function et(D){let T=i.get(D);if(T.__webglInit===void 0)return;let nt=D.source,Mt=m.get(nt);if(Mt){let xt=Mt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&z(D),Object.keys(Mt).length===0&&m.delete(nt)}i.remove(D)}function z(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let nt=D.source,Mt=m.get(nt);delete Mt[T.__cacheKey],o.memory.textures--}function V(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=D.depthTexture;if(nt&&nt.renderTarget===D&&U(nt),D.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Pt=0;Pt<T.__webglFramebuffer[xt].length;Pt++)n.deleteFramebuffer(T.__webglFramebuffer[xt][Pt]);else n.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[xt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Mt=D.textures;for(let xt=0,Pt=Mt.length;xt<Pt;xt++){let Lt=i.get(Mt[xt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(Mt[xt])}i.remove(D)}let W=0;function Y(){W=0}function F(){return W}function Q(D){W=D}function lt(){let D=W;return D>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function K(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function gt(D,T){let nt=i.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&nt.__version!==D.version){let Mt=D.image;if(Mt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{q(nt,D,T);return}}else D.isExternalTexture&&(nt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+T)}function ut(D,T){let nt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){q(nt,D,T);return}else D.isExternalTexture&&(nt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+T)}function St(D,T){let nt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){q(nt,D,T);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+T)}function mt(D,T){let nt=i.get(D);if(D.version>0&&nt.__version!==D.version){at(nt,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+T)}let Ct={[Ys]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},Jt={[nn]:n.NEAREST,[bh]:n.NEAREST_MIPMAP_NEAREST,[hd]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[bg]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},kt={[Ag]:n.NEVER,[vd]:n.ALWAYS,[Rg]:n.LESS,[xd]:n.LEQUAL,[Cg]:n.EQUAL,[_d]:n.GEQUAL,[Ig]:n.GREATER,[Pg]:n.NOTEQUAL};function Qt(D,T){let nt=T.magFilter,Mt=T.minFilter;if(T.type===ei&&T.format!==ts&&T.format!==as&&t.has("OES_texture_float_linear")===!1&&((nt!==nn||Mt!==nn&&Mt!==bh)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=nn,Mt=Mt!==nn&&Mt!==Kn&&T.mipmaps.length>0?bh:nn),n.texParameteri(D,n.TEXTURE_WRAP_S,Ct[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ct[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ct[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Jt[nt]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Jt[Mt]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==hd&&T.minFilter!==Pr||T.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function se(D,T){let nt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",L),P(T));let Mt=T.source,xt=m.get(Mt);xt===void 0&&(xt={},m.set(Mt,xt));let Pt=K(T);if(Pt!==D.__cacheKey){xt[Pt]===void 0&&(xt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),xt[Pt].usedTimes++;let Lt=xt[D.__cacheKey];Lt!==void 0&&(xt[D.__cacheKey].usedTimes--,Lt.usedTimes===0&&z(T)),D.__cacheKey=Pt,D.__webglTexture=xt[Pt].texture}return nt}function ft(D,T,nt){return Math.floor(Math.floor(D/nt)/T)}function Tt(D,T,nt,Mt){let Pt=D.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,nt,Mt,T.data);else{Pt.sort((j,C)=>j.start-C.start);let Lt=0;for(let j=1;j<Pt.length;j++){let C=Pt[Lt],X=Pt[j],it=C.start+C.count,_t=ft(X.start,T.width,4),vt=ft(C.start,T.width,4);X.start<=it+1&&_t===vt&&ft(X.start+X.count-1,T.width,4)===_t?C.count=Math.max(C.count,X.start+X.count-C.start):(++Lt,Pt[Lt]=X)}Pt.length=Lt+1;let I=e.getParameter(n.UNPACK_ROW_LENGTH),N=e.getParameter(n.UNPACK_SKIP_PIXELS),G=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let j=0,C=Pt.length;j<C;j++){let X=Pt[j],it=Math.floor(X.start/4),_t=Math.ceil(X.count/4),vt=it%T.width,Rt=Math.floor(it/T.width),jt=_t,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Rt,jt,yt,nt,Mt,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,I),e.pixelStorei(n.UNPACK_SKIP_PIXELS,N),e.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function q(D,T,nt){let Mt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Mt=n.TEXTURE_3D);let xt=se(D,T),Pt=T.source;e.bindTexture(Mt,D.__webglTexture,n.TEXTURE0+nt);let Lt=i.get(Pt);if(Pt.version!==Lt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let yt=Me.getPrimaries(Me.workingColorSpace),fe=T.colorSpace===Rs?null:Me.getPrimaries(T.colorSpace),Vt=T.colorSpace===Rs||yt===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let N=M(T.image,!1,s.maxTextureSize);N=qt(T,N);let G=r.convert(T.format,T.colorSpace),j=r.convert(T.type),C=v(T.internalFormat,G,j,T.normalized,T.colorSpace,T.isVideoTexture);Qt(Mt,T);let X,it=T.mipmaps,_t=T.isVideoTexture!==!0,vt=Lt.__version===void 0||xt===!0,Rt=Pt.dataReady,jt=S(T,N);if(T.isDepthTexture)C=f(T.format===as,T.type),vt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,C,N.width,N.height):e.texImage2D(n.TEXTURE_2D,0,C,N.width,N.height,0,G,j,null));else if(T.isDataTexture)if(it.length>0){_t&&vt&&e.texStorage2D(n.TEXTURE_2D,jt,C,it[0].width,it[0].height);for(let yt=0,fe=it.length;yt<fe;yt++)X=it[yt],_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,X.width,X.height,G,j,X.data):e.texImage2D(n.TEXTURE_2D,yt,C,X.width,X.height,0,G,j,X.data);T.generateMipmaps=!1}else _t?(vt&&e.texStorage2D(n.TEXTURE_2D,jt,C,N.width,N.height),Rt&&Tt(T,N,G,j)):e.texImage2D(n.TEXTURE_2D,0,C,N.width,N.height,0,G,j,N.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,C,it[0].width,it[0].height,N.depth);for(let yt=0,fe=it.length;yt<fe;yt++)if(X=it[yt],T.format!==Xi)if(G!==null)if(_t){if(Rt)if(T.layerUpdates.size>0){let Vt=Cd(X.width,X.height,T.format,T.type);for(let Dt of T.layerUpdates){let ce=X.data.subarray(Dt*Vt/X.data.BYTES_PER_ELEMENT,(Dt+1)*Vt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Dt,X.width,X.height,1,G,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,X.width,X.height,N.depth,G,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,C,X.width,X.height,N.depth,0,X.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,X.width,X.height,N.depth,G,j,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,C,X.width,X.height,N.depth,0,G,j,X.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&vt&&e.texStorage2D(n.TEXTURE_2D,jt,C,it[0].width,it[0].height);for(let yt=0,fe=it.length;yt<fe;yt++)X=it[yt],T.format!==Xi?G!==null?_t?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,X.width,X.height,G,X.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,C,X.width,X.height,0,X.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,X.width,X.height,G,j,X.data):e.texImage2D(n.TEXTURE_2D,yt,C,X.width,X.height,0,G,j,X.data)}else if(T.isDataArrayTexture)if(_t){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,C,N.width,N.height,N.depth),Rt)if(T.layerUpdates.size>0){let yt=Cd(N.width,N.height,T.format,T.type);for(let fe of T.layerUpdates){let Vt=N.data.subarray(fe*yt/N.data.BYTES_PER_ELEMENT,(fe+1)*yt/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,N.width,N.height,1,G,j,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,G,j,N.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,N.width,N.height,N.depth,0,G,j,N.data);else if(T.isData3DTexture)_t?(vt&&e.texStorage3D(n.TEXTURE_3D,jt,C,N.width,N.height,N.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,G,j,N.data)):e.texImage3D(n.TEXTURE_3D,0,C,N.width,N.height,N.depth,0,G,j,N.data);else if(T.isFramebufferTexture){if(vt)if(_t)e.texStorage2D(n.TEXTURE_2D,jt,C,N.width,N.height);else{let yt=N.width,fe=N.height;for(let Vt=0;Vt<jt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,C,yt,fe,0,G,j,null),yt>>=1,fe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let yt=n.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==yt){yt.appendChild(N),u.add(T),yt.onpaint=ce=>{let $t=ce.changedElements;for(let ne of u)$t.includes(ne.image)&&(ne.needsUpdate=!0)},yt.requestPaint();return}let fe;try{fe=yt.getElementImageDefaultSize(N)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;yt.requestPaint();return}let Vt=Math.ceil(fe.width),Dt=Math.ceil(fe.height);if(Vt===0||Dt===0)return;(vt||D.__width!==Vt||D.__height!==Dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Dt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Vt,D.__height=Dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,N,{width:Vt,height:Dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(_t&&vt){let yt=ee(it[0]);e.texStorage2D(n.TEXTURE_2D,jt,C,yt.width,yt.height)}for(let yt=0,fe=it.length;yt<fe;yt++)X=it[yt],_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,G,j,X):e.texImage2D(n.TEXTURE_2D,yt,C,G,j,X);T.generateMipmaps=!1}else if(_t){if(vt){let yt=ee(N);e.texStorage2D(n.TEXTURE_2D,jt,C,yt.width,yt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G,j,N)}else e.texImage2D(n.TEXTURE_2D,0,C,G,j,N);E(T)&&T.mipmapsAutoUpdate===!0&&y(Mt),Lt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,nt){if(T.image.length!==6)return;let Mt=se(D,T),xt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+nt);let Pt=i.get(xt);if(xt.version!==Pt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+nt);let Lt=Me.getPrimaries(Me.workingColorSpace),I=T.colorSpace===Rs?null:Me.getPrimaries(T.colorSpace),N=T.colorSpace===Rs||Lt===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let G=T.isCompressedTexture||T.image[0].isCompressedTexture,j=T.image[0]&&T.image[0].isDataTexture,C=[];for(let Dt=0;Dt<6;Dt++)!G&&!j?C[Dt]=M(T.image[Dt],!0,s.maxCubemapSize):C[Dt]=j?T.image[Dt].image:T.image[Dt],C[Dt]=qt(T,C[Dt]);let X=C[0],it=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),vt=v(T.internalFormat,it,_t,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,jt=Pt.__version===void 0||Mt===!0,yt=xt.dataReady,fe=S(T,X);Qt(n.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(vt=f(T.format===as,T.type),jt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,X.width,X.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,vt,X.width,X.height,0,it,_t,null)}else if(G){Rt&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,vt,X.width,X.height);for(let Dt=0;Dt<6;Dt++){Vt=C[Dt].mipmaps;for(let ce=0;ce<Vt.length;ce++){let $t=Vt[ce];T.format!==Xi?it!==null?Rt?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,$t.width,$t.height,it,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,vt,$t.width,$t.height,0,$t.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,$t.width,$t.height,it,_t,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,vt,$t.width,$t.height,0,it,_t,$t.data)}}}else{if(Vt=T.mipmaps,Rt&&jt){Vt.length>0&&fe++;let Dt=ee(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,vt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(j){Rt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,C[Dt].width,C[Dt].height,it,_t,C[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,vt,C[Dt].width,C[Dt].height,0,it,_t,C[Dt].data);for(let ce=0;ce<Vt.length;ce++){let ne=Vt[ce].image[Dt].image;Rt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,ne.width,ne.height,it,_t,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,vt,ne.width,ne.height,0,it,_t,ne.data)}}else{Rt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,it,_t,C[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,vt,it,_t,C[Dt]);for(let ce=0;ce<Vt.length;ce++){let $t=Vt[ce];Rt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,it,_t,$t.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,vt,it,_t,$t.image[Dt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Pt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function tt(D,T,nt,Mt,xt,Pt){let Lt=r.convert(nt.format,nt.colorSpace),I=r.convert(nt.type),N=v(nt.internalFormat,Lt,I,nt.normalized,nt.colorSpace),G=i.get(T),j=i.get(nt);if(j.__renderTarget=T,!G.__hasExternalTextures){let C=Math.max(1,T.width>>Pt),X=Math.max(1,T.height>>Pt);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Pt,N,C,X,T.depth,0,Lt,I,null):e.texImage2D(xt,Pt,N,C,X,0,Lt,I,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Et(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,xt,j.__webglTexture,0,te(T)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,xt,j.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(D,T,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let Mt=T.depthTexture,xt=Mt&&Mt.isDepthTexture?Mt.type:null,Pt=f(T.stencilBuffer,xt),Lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(T),Pt,T.width,T.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(T),Pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,D)}else{let Mt=T.textures;for(let xt=0;xt<Mt.length;xt++){let Pt=Mt[xt],Lt=r.convert(Pt.format,Pt.colorSpace),I=r.convert(Pt.type),N=v(Pt.internalFormat,Lt,I,Pt.normalized,Pt.colorSpace);Et(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(T),N,T.width,T.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(T),N,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,N,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(D,T,nt){let Mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(T.depthTexture);xt.__renderTarget=T;let Pt=Mt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),Mt?mt(T.depthTexture,0):gt(T.depthTexture,0);let Lt=xt.__webglTexture,I=te(T),N=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+nt:n.TEXTURE_2D,G=T.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)Et(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,N,Lt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,G,N,Lt,0);else if(T.depthTexture.format===as)Et(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,N,Lt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,G,N,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(D){let T=i.get(D),nt=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let Mt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Mt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Mt.removeEventListener("dispose",xt)};Mt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=Mt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let Mt=0;Mt<6;Mt++)ht(T.__webglFramebuffer[Mt],D,Mt);else D.texture.mipmaps.length>0?ht(T.__webglFramebuffer[0],D,0):ht(T.__webglFramebuffer,D,0);else if(nt){T.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Mt]),T.__webglDepthbuffer[Mt]===void 0)T.__webglDepthbuffer[Mt]=n.createRenderbuffer(),dt(T.__webglDepthbuffer[Mt],D,!1);else{let xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),dt(T.__webglDepthbuffer,D,!1);else{let xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(D,T,nt){let Mt=i.get(D);T!==void 0&&tt(Mt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&At(D)}function zt(D){let T=D.texture,nt=i.get(D),Mt=i.get(T);D.addEventListener("dispose",B),P(D);let xt=D.textures,Pt=D.isWebGLCubeRenderTarget===!0,Lt=xt.length>1;if(Lt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=T.version,o.memory.textures++),Pt){nt.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps.length>0){nt.__webglFramebuffer[I]=[];for(let N=0;N<T.mipmaps.length;N++)nt.__webglFramebuffer[I][N]=n.createFramebuffer()}else nt.__webglFramebuffer[I]=n.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)nt.__webglFramebuffer[I]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let I=0,N=xt.length;I<N;I++){let G=i.get(xt[I]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Et(D)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let I=0;I<xt.length;I++){let N=xt[I];nt.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[I]);let G=r.convert(N.format,N.colorSpace),j=r.convert(N.type),C=v(N.internalFormat,G,j,N.normalized,N.colorSpace,D.isXRRenderTarget===!0),X=te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,nt.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(nt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps.length>0)for(let N=0;N<T.mipmaps.length;N++)tt(nt.__webglFramebuffer[I][N],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,N);else tt(nt.__webglFramebuffer[I],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);E(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let I=0,N=xt.length;I<N;I++){let G=xt[I],j=i.get(G),C=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(C=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,j.__webglTexture),Qt(C,G),tt(nt.__webglFramebuffer,D,G,n.COLOR_ATTACHMENT0+I,C,0),E(G)&&y(C)}e.unbindTexture()}else{let I=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(I=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Mt.__webglTexture),Qt(I,T),T.mipmaps.length>0)for(let N=0;N<T.mipmaps.length;N++)tt(nt.__webglFramebuffer[N],D,T,n.COLOR_ATTACHMENT0,I,N);else tt(nt.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,I,0);E(T)?y(I):T.mipmaps.length>0&&n.texParameteri(I,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&At(D)}function k(D){let T=D.textures;for(let nt=0,Mt=T.length;nt<Mt;nt++){let xt=T[nt];if(E(xt)&&xt.mipmapsAutoUpdate===!0){let Pt=w(D),Lt=i.get(xt).__webglTexture;e.bindTexture(Pt,Lt),y(Pt),e.unbindTexture()}}}let Ht=[];function Gt(D){if(D.samples>0){if(Et(D)===!1){let T=D.textures,nt=D.width,Mt=D.height,xt=n.COLOR_BUFFER_BIT,Pt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(D),I=T.length>1;if(I)for(let G=0;G<T.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let G=0;G<T.length;G++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[G]);let j=i.get(T[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,nt,Mt,0,0,nt,Mt,xt,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+G),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ht.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let G=0;G<T.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[G]);let j=i.get(T[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function Et(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function qt(D,T){let nt=D.colorSpace,Mt=D.format,xt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||nt!==wa&&nt!==Rs&&(Me.getTransfer(nt)===Ne?(Mt!==Xi||xt!==ui)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",nt)),T}function ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=Y,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=gt,this.setTexture2DArray=ut,this.setTexture3D=St,this.setTextureCube=mt,this.rebindTextures=It,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Et,this.dispose=$}function zb(n,t){function e(i,s=Rs){let r,o=Me.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ud)return n.BYTE;if(i===fd)return n.SHORT;if(i===Oo)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===En)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===gd)return n.RGB;if(i===Xi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Ah)return n.RED;if(i===Rh)return n.RED_INTEGER;if(i===or)return n.RG;if(i===Ch)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===cl||i===hl||i===ul||i===fl)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ph||i===Lh||i===Dh||i===Nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Fh||i===Oh||i===Bh||i===zh||i===dl||i===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Fh)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bh)return r.COMPRESSED_R11_EAC;if(i===zh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===dl)return r.COMPRESSED_RG11_EAC;if(i===kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===$h||i===Yh||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===tu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===nu||i===iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eu)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===pl||i===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cn({vertexShader:kb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,g=null,_=typeof XRWebGLBinding<"u",d=new zd,x={},M=e.getContextAttributes(),E=null,y=null,w=[],v=[],f=new pt,S=null,P=null,A=new Jn;A.viewport=new Ge;let L=new Jn;L.viewport=new Ge;let B=[A,L],U=new Sh,O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=w[K];return gt===void 0&&(gt=new bo,w[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=w[K];return gt===void 0&&(gt=new bo,w[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=w[K];return gt===void 0&&(gt=new bo,w[K]=gt),gt.getHandSpace()};function et(K){let gt=v.indexOf(K.inputSource);if(gt===-1)return;let ut=w[gt];ut!==void 0&&(ut.update(K.inputSource,K.frame,c||o),ut.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let K=0;K<w.length;K++){let gt=v[K];gt!==null&&(v[K]=null,w[K].disconnect(gt))}O=null,$=null,d.reset();for(let K in x)delete x[K];if(t.setRenderTarget(E),m=null,p=null,u=null,s=null,y=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,St=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=M.stencil?as:ts,St=M.stencil?Lr:Wi);let Ct={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ct),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new hn(p.textureWidth,p.textureHeight,{format:Xi,type:ui,depthTexture:new Es(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new hn(m.framebufferWidth,m.framebufferHeight,{format:Xi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(K){for(let gt=0;gt<K.removed.length;gt++){let ut=K.removed[gt],St=v.indexOf(ut);St>=0&&(v[St]=null,w[St].disconnect(ut))}for(let gt=0;gt<K.added.length;gt++){let ut=K.added[gt],St=v.indexOf(ut);if(St===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=v.length){v.push(ut),St=Ct;break}else if(v[Ct]===null){v[Ct]=ut,St=Ct;break}if(St===-1)break}let mt=w[St];mt&&mt.connect(ut)}}function W(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,ut=K.far;d.texture!==null&&(d.depthNear>0&&(gt=d.depthNear),d.depthFar>0&&(ut=d.depthFar)),U.near=L.near=A.near=gt,U.far=L.far=A.far=ut,(O!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,$=U.far),U.layers.mask=K.layers.mask|6,A.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let St=K.parent,mt=U.cameras;W(U,St);for(let Ct=0;Ct<mt.length;Ct++)W(mt[Ct],St);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,U,St)};function Y(K,gt,ut){ut===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(ut.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(K){return x[K]};let F=null;function Q(K,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let ut=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let St=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,St=!0);for(let kt=0;kt<ut.length;kt++){let Qt=ut[kt],se=null;if(m!==null)se=m.getViewport(Qt);else{let Tt=u.getViewSubImage(p,Qt);se=Tt.viewport,kt===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let ft=B[kt];ft===void 0&&(ft=new Jn,ft.layers.enable(kt),ft.viewport=new Ge,B[kt]=ft),ft.matrix.fromArray(Qt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Qt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(se.x,se.y,se.width,se.height),kt===0&&(U.matrix.copy(ft.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),St===!0&&U.cameras.push(ft)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let kt=u.getDepthInformation(ut[0]);kt&&kt.isValid&&kt.texture&&d.init(kt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<ut.length;kt++){let Qt=ut[kt].camera;if(Qt){let se=x[Qt];se||(se=new Ua,x[Qt]=se);let ft=u.getCameraImage(Qt);se.sourceTexture=ft}}}}for(let ut=0;ut<w.length;ut++){let St=v[ut],mt=w[ut];St!==null&&mt!==void 0&&mt.update(St,gt,c||o)}F&&F(K,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let lt=new u0;lt.setAnimationLoop(Q),this.setAnimationLoop=function(K){F=K},this.dispose=function(){}}},Gb=new Le,M0=new de;M0.set(-1,0,0,0,1,0,0,0,1);function Vb(n,t){function e(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function i(d,x){x.color.getRGB(d.fogColor.value,Td(n)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,M,E,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(d,x):x.isMeshLambertMaterial?(r(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(d,x),u(d,x)):x.isMeshPhongMaterial?(r(d,x),h(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(d,x),p(d,x),x.isMeshPhysicalMaterial&&m(d,x,y)):x.isMeshMatcapMaterial?(r(d,x),g(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),_(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(o(d,x),x.isLineDashedMaterial&&a(d,x)):x.isPointsMaterial?l(d,x,M,E):x.isSpriteMaterial?c(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,e(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===bn&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,e(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===bn&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,e(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,e(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let M=t.get(x),E=M.envMap,y=M.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(M0),d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap&&(d.lightMap.value=x.lightMap,d.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,d.lightMapTransform)),x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,d.aoMapTransform))}function o(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform))}function a(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,M,E){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*M,d.scale.value=E*.5,x.map&&(d.map.value=x.map,e(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function c(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function u(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function p(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,d.roughnessMapTransform)),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function m(d,x,M){d.ior.value=x.ior,x.diffuseRoughness>0&&(d.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bn&&d.clearcoatNormalScale.value.negate())),x.dispersion>0&&(d.dispersion.value=x.dispersion),x.retroreflectivity>0&&(d.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,x){x.matcap&&(d.matcap.value=x.matcap)}function _(d,x){let M=t.get(x).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wb(n,t,e,i){let s={},r={};function o(M,E){let y=E.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,E){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",d));let w=E.program;i.updateUBOMapping(M,w);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let E=n.createBuffer(),y=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let v=0,f=y.length;v<f;v++){let S=y[v];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],v,P,w);else h(S,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,E,y,w){if(p(M,E,y,w)===!0){let v=M.__offset,f=M.value;if(Array.isArray(f)){let S=0;for(let P=0;P<f.length;P++){let A=f[P],L=_(A,!0);u(A,M.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function u(M,E,y){typeof M=="number"||typeof M=="boolean"?E[y]=M:M.isMatrix3?(E[y]=M.elements[0],E[y+1]=M.elements[1],E[y+2]=M.elements[2],E[y+3]=0,E[y+4]=M.elements[3],E[y+5]=M.elements[4],E[y+6]=M.elements[5],E[y+7]=0,E[y+8]=M.elements[6],E[y+9]=M.elements[7],E[y+10]=M.elements[8],E[y+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-y),y):M.toArray(E,y)}function p(M,E,y,w){let v=M.value,f=E+"_"+y;if(Array.isArray(v)){w[f]===void 0&&(w[f]=[]);let S=w[f],P=!1;for(let A=0;A<v.length;A++)m(v[A],S,A)===!0&&(P=!0);return P}return m(v,w,f)}function m(M,E,y){if(E[y]===void 0)return typeof M=="number"||typeof M=="boolean"?E[y]=M:ArrayBuffer.isView(M)?E[y]=M.slice():E[y]=M.clone(),!0;{let w=E[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let E=M.uniforms,y=0,w=16;for(let f=0,S=E.length;f<S;f++){let P=Array.isArray(E[f])?E[f]:[E[f]];for(let A=0,L=P.length;A<L;A++){let B=P[A],U=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(E[f])||Array.isArray(B.value),$=y;for(let z=0,V=U.length;z<V;z++){let W=U[z],Y=_(W,O),F=y%w,Q=F%Y.boundary,lt=F+Q;y+=Q,lt!==0&&w-lt<Y.storage&&(y+=w-lt),z===0&&($=y),y+=Y.storage}let et=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new et((y-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let v=y%w;return v>0&&(y+=w-v),M.__size=y,M.__cache={},this}function _(M,E){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(M){let E=M.target;E.removeEventListener("dispose",d),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var Xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function qb(){return ls===null&&(ls=new La(Xb,16,16,or,En),ls.name="DFG_LUT",ls.minFilter=Kn,ls.magFilter=Kn,ls.wrapS=ji,ls.wrapT=ji,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var du=class{constructor(t={}){let{canvas:e=Lg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=ui}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=m,d=new Set([Ih,Ch,Rh]),x=new Set([ui,Wi,Oo,Lr,wh,Th]),M=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,f=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,B=null,U=null,O=null,$=null;this._outputColorSpace=Sn;let et=0,z=0,V=null,W=-1,Y=null,F=new Ge,Q=new Ge,lt=null,K=new bt(0),gt=0,ut=e.width,St=e.height,mt=1,Ct=null,Jt=null,kt=new Ge(0,0,ut,St),Qt=new Ge(0,0,ut,St),se=!1,ft=new Zs,Tt=new th,q=!1,at=!1,tt=new Le,dt=new H,ht=new Ge,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function zt(){return V===null?mt:1}let k=i;function Ht(R,J){return e.getContext(R,J)}let Gt,te,Et,xe,qt,ee,D,T,nt,Mt,xt,Pt,Lt,I,N,G,j,C,X,it,_t,vt,Rt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),k===null){let J="webgl2";if(k=Ht(J,R),k===null)throw Ht(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ae("WebGLRenderer: "+R.message),R}function jt(){Gt=new iS(k),Gt.init(),_t=new zb(k,Gt),te=new q1(k,Gt,t,_t),Et=new Ob(k,Gt),te.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),U=k.createFramebuffer(),O=k.createFramebuffer(),$=k.createFramebuffer(),xe=new oS(k),qt=new bb,ee=new Bb(k,Gt,Et,qt,te,_t,xe),D=new nS(A),T=new ry(k),vt=new W1(k,T),nt=new sS(k,T,xe,vt),Mt=new lS(k,nt,T,vt,xe),C=new aS(k,te,ee),N=new $1(qt),xt=new Sb(A,D,Gt,te,vt,N),Pt=new Vb(A,qt),Lt=new wb,I=new Pb(Gt),j=new V1(A,D,Et,Mt,g,l),G=new Fb(A,Mt,te),Rt=new Wb(k,xe,te,Et),X=new X1(k,Gt,xe),it=new rS(k,Gt,xe),xe.programs=xt.programs,A.capabilities=te,A.extensions=Gt,A.properties=qt,A.renderLists=Lt,A.shadowMap=G,A.state=Et,A.info=xe}_!==ui&&(P=new hS(_,e.width,e.height,a,s,r));let yt=new kd(A,k);this.xr=yt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R===void 0||R===mt||(mt=R,this.setSize(ut,St,!1))},this.getSize=function(R){return R.set(ut,St)},this.setSize=function(R,J,ct=!0){if(yt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=R,St=J,e.width=Math.floor(R*mt),e.height=Math.floor(J*mt),ct===!0&&(e.style.width=R+"px",e.style.height=J+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(ut*mt,St*mt).floor()},this.setDrawingBufferSize=function(R,J,ct){ut=R,St=J,mt=ct,e.width=Math.floor(R*ct),e.height=Math.floor(J*ct),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,J)},this.setEffects=function(R){if(_===ui){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let J=0;J<R.length;J++)if(R[J].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,J,ct,st){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,J,ct,st),Et.viewport(F.copy(kt).multiplyScalar(zt()).round())},this.getScissor=function(R){return R.copy(Qt)},this.setScissor=function(R,J,ct,st){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,J,ct,st),Et.scissor(Q.copy(Qt).multiplyScalar(zt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){Et.setScissorTest(se=R)},this.setOpaqueSort=function(R){Ct=R},this.setTransparentSort=function(R){Jt=R},this.getClearColor=function(R){return R.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,ct=!0){let st=0;if(R){let ot=!1;if(V!==null){let Nt=V.texture.format;ot=d.has(Nt)}if(ot){let Nt=V.texture.type,Yt=x.has(Nt),Ut=j.getClearColor(),Bt=j.getClearAlpha(),ie=Ut.r,ue=Ut.g,we=Ut.b;Yt?(M[0]=ie,M[1]=ue,M[2]=we,M[3]=Bt,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=ie,E[1]=ue,E[2]=we,E[3]=Bt,k.clearBufferiv(k.COLOR,0,E))}else st|=k.COLOR_BUFFER_BIT}J&&(st|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&k.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),P!==null&&P.dispose(),j.dispose(),Lt.dispose(),I.dispose(),ee.dispose(),qt.dispose(),D.dispose(),Mt.dispose(),nt.dispose(),vt.dispose(),Rt.dispose(),xt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",on),yt.removeEventListener("sessionend",vn),Bn.stop()};function fe(R){R.preventDefault(),Ra("WebGLRenderer: Context Lost."),L=!0}function Vt(){Ra("WebGLRenderer: Context Restored."),L=!1;let R=xe.autoReset,J=G.enabled,ct=G.autoUpdate,st=G.needsUpdate,ot=G.type;jt(),xe.autoReset=R,G.enabled=J,G.autoUpdate=ct,G.needsUpdate=st,G.type=ot}function Dt(R){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let J=R.target;J.removeEventListener("dispose",ce),$t(J)}function $t(R){ne(R),qt.remove(R)}function ne(R){let J=qt.get(R).programs;J!==void 0&&(J.forEach(function(ct){xt.releaseProgram(ct)}),(R.isShaderMaterial||R.isNodeMaterial)&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,ct,st,ot,Nt){J===null&&(J=At);let Yt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ut=T_(R,J,ct,st,ot);Et.setMaterial(st,Yt);let Bt=ct.index,ie=1;if(st.wireframe===!0){if(Bt=nt.getWireframeAttribute(ct),Bt===void 0)return;ie=2}let ue=ct.drawRange,we=ct.attributes.position,Kt=ue.start*ie,ye=(ue.start+ue.count)*ie;Nt!==null&&(Kt=Math.max(Kt,Nt.start*ie),ye=Math.min(ye,(Nt.start+Nt.count)*ie)),Bt!==null?(Kt=Math.max(Kt,0),ye=Math.min(ye,Bt.count)):we!=null&&(Kt=Math.max(Kt,0),ye=Math.min(ye,we.count));let an=ye-Kt;if(an<0||an===1/0)return;vt.setup(ot,st,Ut,ct,Bt);let $e,He=X;if(Bt!==null&&($e=T.get(Bt),He=it,He.setIndex($e)),ot.isMesh)st.wireframe===!0?(Et.setLineWidth(st.wireframeLinewidth*zt()),He.setMode(k.LINES)):He.setMode(k.TRIANGLES);else if(ot.isLine){let zn=st.linewidth;zn===void 0&&(zn=1),Et.setLineWidth(zn*zt()),ot.isLineSegments?He.setMode(k.LINES):ot.isLineLoop?He.setMode(k.LINE_LOOP):He.setMode(k.LINE_STRIP)}else ot.isPoints?He.setMode(k.POINTS):ot.isSprite&&He.setMode(k.TRIANGLES);if(ot.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))He.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let zn=ot._multiDrawStarts,Zt=ot._multiDrawCounts,Yn=ot._multiDrawCount,Oe=Bt?T.get(Bt).bytesPerElement:1,pr=qt.get(st).currentProgram.getUniforms();for(let kn=0;kn<Yn;kn++)pr.setValue(k,"_gl_DrawID",kn),He.render(zn[kn]/Oe,Zt[kn])}else if(ot.isInstancedMesh)He.renderInstances(Kt,an,ot.count);else if(ct.isInstancedBufferGeometry){let zn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Zt=Math.min(ct.instanceCount,zn);He.renderInstances(Kt,an,Zt)}else He.render(Kt,an)};function qe(R,J,ct,st){B!==null&&R.isNodeMaterial&&B.setObject(st,R),q===!0&&N.setState(R,ct,!1),R.transparent===!0&&R.side===Ue&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,la(R,J,st),R.side=ir,R.needsUpdate=!0,la(R,J,st),R.side=Ue):la(R,J,st)}this.compile=function(R,J,ct=null){ct===null&&(ct=R),B!==null&&B.renderStart(R,J,ct),v=I.get(ct),v.init(J),S.push(v),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),R!==ct&&R.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),v.setupLights(),B!==null&&B.updateLights(v.state.lightsArray),at=this.localClippingEnabled,q=N.init(this.clippingPlanes,at),q===!0&&N.setGlobalState(this.clippingPlanes,J),B!==null&&G.render(v.state.shadowsArray,ct,J);let st=new Set;return R.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Nt=ot.material;if(Nt)if(Array.isArray(Nt))for(let Yt=0;Yt<Nt.length;Yt++){let Ut=Nt[Yt];qe(Ut,ct,J,ot),st.add(Ut)}else qe(Nt,ct,J,ot),st.add(Nt)}),v=S.pop(),B!==null&&B.renderEnd(),st},this.compileAsync=function(R,J,ct=null){let st=this.compile(R,J,ct);return new Promise(ot=>{function Nt(){if(st.forEach(function(Yt){let Bt=qt.get(Yt).currentProgram;(Bt===void 0||Bt.isReady())&&st.delete(Yt)}),st.size===0){ot(R);return}setTimeout(Nt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ke=null;function pn(R){ke&&ke(R)}function on(){Bn.stop()}function vn(){Bn.start()}let Bn=new u0;Bn.setAnimationLoop(pn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(R){ke=R,yt.setAnimationLoop(R),R===null?Bn.stop():Bn.start()},yt.addEventListener("sessionstart",on),yt.addEventListener("sessionend",vn),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(R,J);let ct=yt.enabled===!0&&yt.isPresenting===!0,st=P!==null&&(V===null||ct)&&P.begin(A,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(J),J=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,J,V),v=I.get(R,S.length),v.init(J),v.state.textureUnits=ee.getTextureUnits(),S.push(v),tt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Tt.setFromArrayCamera(J):ft.setFromProjectionMatrix(tt,Ci,J.reversedDepth),at=this.localClippingEnabled,q=N.init(this.clippingPlanes,at),w=Lt.get(R,f.length),w.init(),f.push(w),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Yt=A.xr.getDepthSensingMesh();Yt!==null&&yn(Yt,J,-1/0,A.sortObjects)}yn(R,J,0,A.sortObjects),w.finish(),B!==null&&B.updateLights(v.state.lightsArray),A.sortObjects===!0&&w.sort(Ct,Jt),It=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,It&&j.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),q===!0&&N.beginShadows();let ot=v.state.shadowsArray;if(G.render(ot,R,J),q===!0&&N.endShadows(),(st&&P.hasRenderPass())===!1){let Yt=w.opaque,Ut=w.transmissive;if(v.setupLights(),J.isArrayCamera){let Bt=J.cameras;if(Ut.length>0)for(let ie=0,ue=Bt.length;ie<ue;ie++){let we=Bt[ie];Jr(Yt,Ut,R,we)}It&&j.render(R);for(let ie=0,ue=Bt.length;ie<ue;ie++){let we=Bt[ie];Yi(w,R,we,we.viewport)}}else Ut.length>0&&Jr(Yt,Ut,R,J),It&&j.render(R),Yi(w,R,J)}V!==null&&z===0&&(ee.updateMultisampleRenderTarget(V),ee.updateRenderTargetMipmap(V)),st&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,J),vt.resetDefaultState(),W=-1,Y=null,S.pop(),S.length>0?(v=S[S.length-1],ee.setTextureUnits(v.state.textureUnits),q===!0&&N.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,B!==null&&B.renderEnd()};function yn(R,J,ct,st){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let Yt=J.isArrayCamera?Tt:ft;if(!R.frustumCulled||R.intersectsFrustum(Yt)){st&&ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);let Ut=Mt.update(R),Bt=R.material;Bt.visible&&w.push(R,Ut,Bt,ct,ht.z,null,J)}}else if(R.isMesh||R.isLine||R.isPoints){let Yt=J.isArrayCamera?Tt:ft;if(!R.frustumCulled||R.intersectsFrustum(Yt)){let Ut=Mt.update(R),Bt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ht.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ht.copy(Ut.boundingSphere.center)),ht.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(Bt)){let ie=Ut.groups;for(let ue=0,we=ie.length;ue<we;ue++){let Kt=ie[ue],ye=Bt[Kt.materialIndex];ye&&ye.visible&&w.push(R,Ut,ye,ct,ht.z,Kt,J)}}else Bt.visible&&w.push(R,Ut,Bt,ct,ht.z,null,J)}}}let Nt=R.children;for(let Yt=0,Ut=Nt.length;Yt<Ut;Yt++)yn(Nt[Yt],J,ct,st)}function Yi(R,J,ct,st){let{opaque:ot,transmissive:Nt,transparent:Yt}=R;v.setupLightsView(ct),q===!0&&N.setGlobalState(A.clippingPlanes,ct),st&&Et.viewport(F.copy(st)),ot.length>0&&Kr(ot,J,ct),Nt.length>0&&Kr(Nt,J,ct),Yt.length>0&&Kr(Yt,J,ct),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Jr(R,J,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[st.id]===void 0){let Kt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[st.id]=new hn(1,1,{generateMipmaps:!0,type:Kt?En:ui,minFilter:Pr,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Nt=v.state.transmissionRenderTarget[st.id],Yt=st.viewport||F;Nt.setSize(Yt.z*A.transmissionResolutionScale,Yt.w*A.transmissionResolutionScale);let Ut=A.getRenderTarget(),Bt=A.getActiveCubeFace(),ie=A.getActiveMipmapLevel();A.setRenderTarget(Nt),A.getClearColor(K),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),It&&j.render(ct);let ue=A.toneMapping;A.toneMapping=os;let we=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),q===!0&&N.setGlobalState(A.clippingPlanes,st),Kr(R,ct,st),ee.updateMultisampleRenderTarget(Nt),ee.updateRenderTargetMipmap(Nt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ye=0,an=J.length;ye<an;ye++){let $e=J[ye],{object:He,geometry:zn,material:Zt,group:Yn}=$e;if(Zt.side===Ue&&He.layers.test(st.layers)){let Oe=Zt.side;Zt.side=bn,Zt.needsUpdate=!0,sm(He,ct,st,zn,Zt,Yn),Zt.side=Oe,Zt.needsUpdate=!0,Kt=!0}}Kt===!0&&(ee.updateMultisampleRenderTarget(Nt),ee.updateRenderTargetMipmap(Nt))}A.setRenderTarget(Ut,Bt,ie),A.setClearColor(K,gt),we!==void 0&&(st.viewport=we),A.toneMapping=ue}function Kr(R,J,ct){let st=J.isScene===!0?J.overrideMaterial:null;for(let ot=0,Nt=R.length;ot<Nt;ot++){let Yt=R[ot],{object:Ut,geometry:Bt,group:ie}=Yt,ue=Yt.material;ue.allowOverride===!0&&st!==null&&(ue=st),Ut.layers.test(ct.layers)&&sm(Ut,J,ct,Bt,ue,ie)}}function sm(R,J,ct,st,ot,Nt){B!==null&&ot.isNodeMaterial&&B.setObject(R,ot),R.onBeforeRender(A,J,ct,st,ot,Nt),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ot.onBeforeRender(A,J,ct,st,R,Nt),ot.transparent===!0&&ot.side===Ue&&ot.forceSinglePass===!1?(ot.side=bn,ot.needsUpdate=!0,A.renderBufferDirect(ct,J,st,ot,R,Nt),ot.side=ir,ot.needsUpdate=!0,A.renderBufferDirect(ct,J,st,ot,R,Nt),ot.side=Ue):A.renderBufferDirect(ct,J,st,ot,R,Nt),R.onAfterRender(A,J,ct,st,ot,Nt)}function rm(R){let J=0;for(let ct of R)ct.texture!==null&&J++;return J}function la(R,J,ct){J.isScene!==!0&&(J=At);let st=qt.get(R),ot=v.state.lights,Nt=v.state.shadowsArray,Yt=ot.state.version,Ut=xt.getParameters(R,ot.state,Nt,J,ct,v.state.lightProbeGridArray),Bt=xt.getProgramCacheKey(Ut),ie=st.programs;st.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?J.environment:null,st.fog=J.fog;let ue=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;st.envMap=D.get(R.envMap||st.environment,ue),st.envMapRotation=st.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",ce),ie=new Map,st.programs=ie,st.programVariants=new Map);let we=ie.get(Bt);if(we!==void 0){if(st.currentProgram===we&&st.lightsStateVersion===Yt)return am(R,Ut),we}else Ut.uniforms=xt.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ct,Ut),R.onBeforeCompile(Ut,A),we=xt.acquireProgram(Ut,Bt),ie.set(Bt,we),st.uniforms=Ut.uniforms;let Kt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=N.uniform),am(R,Ut),st.needsLights=R_(R),st.lightsStateVersion=Yt,st.needsLights&&(Kt.ambientLightColor.value=ot.state.ambient,Kt.sunLights.value=ot.state.sun,Kt.sunLightShadows.value=ot.state.sunShadow,Kt.directionalLights.value=ot.state.directional,Kt.directionalLightShadows.value=ot.state.directionalShadow,Kt.spotLights.value=ot.state.spot,Kt.spotLightShadows.value=ot.state.spotShadow,Kt.rectAreaLights.value=ot.state.rectArea,Kt.ltc_1.value=ot.state.rectAreaLTC1,Kt.ltc_2.value=ot.state.rectAreaLTC2,Kt.pointLights.value=ot.state.point,Kt.pointLightShadows.value=ot.state.pointShadow,Kt.hemisphereLights.value=ot.state.hemi,Kt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Kt.sunShadowCascade.value=ot.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ot.state.spotLightMatrix,Kt.spotLightMap.value=ot.state.spotLightMap,Kt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=rm(v.state.lightProbeGridArray),st.currentProgram=we,st.uniformsList=null,we}function w_(R,J,ct,st,ot){let Nt=qt.get(R),Yt=Nt.currentProgram.id+","+st+","+ot,Ut=Nt.programVariants.get(Yt);return Ut===void 0?(Ut=la(R,J,ct),Nt.programVariants.set(Yt,Ut)):(Nt.currentProgram=Ut,Nt.uniformsList=null,Nt.outputColorSpace=st,Nt.toneMapping=ot),Ut}function om(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=zo.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function am(R,J){let ct=qt.get(R);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function T_(R,J,ct,st,ot){J.isScene!==!0&&(J=At),ee.resetTextureUnits();let Nt=J.fog,Yt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?J.environment:null,Ut=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Me.workingColorSpace,Bt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ie=D.get(st.envMap||Yt,Bt),ue=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,we=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Kt=!!ct.morphAttributes.position,ye=!!ct.morphAttributes.normal,an=!!ct.morphAttributes.color,$e=os;st.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($e=A.toneMapping);let He=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,zn=He!==void 0?He.length:0,Zt=qt.get(st),Yn=v.state.lights;if(q===!0&&(at===!0||R!==Y)){let je=R===Y&&st.id===W;N.setState(st,R,je)}let Oe=!1,pr=!1;st.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Yn.state.version||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==ie||st.fog===!0&&Zt.fog!==Nt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==N.numPlanes||Zt.numIntersection!==N.numIntersection)||Zt.vertexAlphas!==ue||Zt.vertexTangents!==we||Zt.morphTargets!==Kt||Zt.morphNormals!==ye||Zt.morphColors!==an||Zt.morphTargetsCount!==zn||Zt.numLightProbeGrids!==rm(v.state.lightProbeGridArray)?Oe=!0:(Zt.outputColorSpace!==Ut||Zt.toneMapping!==$e)&&(pr=!0):(Oe=!0,Zt.__version=st.version);let kn=Zt.currentProgram;(Oe===!0||pr===!0)&&(kn=pr===!0?w_(st,J,ot,Ut,$e):la(st,J,ot),B&&st.isNodeMaterial&&B.onUpdateProgram(st,kn,Zt));let sc=!1,Vs=!1,mr=!1,Pe=kn.getUniforms(),Rn=Zt.uniforms;if(Et.useProgram(kn.program)&&(sc=!0,Vs=!0,mr=!0),st.id!==W&&(W=st.id,Vs=!0),sc||Y!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pe.setValue(k,"projectionMatrix",R.projectionMatrix),Pe.setValue(k,"viewMatrix",R.matrixWorldInverse);let Mn=Pe.map.cameraPosition;Mn!==void 0&&Mn.setValue(k,dt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&Pe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Pe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Vs=!0,mr=!0)}if(Zt.needsLights&&(Yn.state.sunShadowMap.length>0&&Pe.setValue(k,"sunShadowMap",Yn.state.sunShadowMap,ee),Yn.state.directionalShadowMap.length>0&&Pe.setValue(k,"directionalShadowMap",Yn.state.directionalShadowMap,ee),Yn.state.spotShadowMap.length>0&&Pe.setValue(k,"spotShadowMap",Yn.state.spotShadowMap,ee),Yn.state.pointShadowMap.length>0&&Pe.setValue(k,"pointShadowMap",Yn.state.pointShadowMap,ee)),ot.isSkinnedMesh){Pe.setOptional(k,ot,"bindMatrix"),Pe.setOptional(k,ot,"bindMatrixInverse");let je=ot.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Pe.setValue(k,"boneTexture",je.boneTexture,ee))}ot.isBatchedMesh&&(Pe.setOptional(k,ot,"batchingTexture"),Pe.setValue(k,"batchingTexture",ot._matricesTexture,ee),Pe.setOptional(k,ot,"batchingIdTexture"),Pe.setValue(k,"batchingIdTexture",ot._indirectTexture,ee),Pe.setOptional(k,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Pe.setValue(k,"batchingColorTexture",ot._colorsTexture,ee));let Oi=ct.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&C.update(ot,ct,kn),(Vs||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,Pe.setValue(k,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&J.environment!==null&&(Rn.envMapIntensity.value=J.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=qb()),Vs){if(Pe.setValue(k,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&A_(Rn,mr),Nt&&st.fog===!0&&Pt.refreshFogUniforms(Rn,Nt),Pt.refreshMaterialUniforms(Rn,st,mt,St,v.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let je=y,Mn=0;for(let Zi of v.state.lightProbeGridArray)Zi.texture!==null&&(je.textures[Mn]=Zi.texture,je.min[Mn]=Zi.boundingBox.min,je.max[Mn]=Zi.boundingBox.max,je.resolution[Mn]=Zi.resolution,je.intensity[Mn]=Zi.intensity,Mn++);for(let Zi in je)je[Zi].length=Mn;Rn.probesSH.value=je.textures,Rn.probesMin.value=je.min,Rn.probesMax.value=je.max,Rn.probesResolution.value=je.resolution,Rn.probesIntensity.value=je.intensity}zo.upload(k,om(Zt),Rn,ee)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(zo.upload(k,om(Zt),Rn,ee),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Pe.setValue(k,"center",ot.center),Pe.setValue(k,"modelViewMatrix",ot.modelViewMatrix),Pe.setValue(k,"normalMatrix",ot.normalMatrix),Pe.setValue(k,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let je=st.uniformsGroups;for(let Mn=0,Zi=je.length;Mn<Zi;Mn++){let cm=je[Mn];Rt.update(cm,kn),Rt.bind(cm,kn)}}return kn}function A_(R,J){R.ambientLightColor.needsUpdate=J,R.sunLights.needsUpdate=J,R.sunLightShadows.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function R_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,J,ct){let st=qt.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),qt.get(R.texture).__webglTexture=J,qt.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){let ct=qt.get(R);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,ct=0){V=R,et=J,z=ct;let st=null,ot=!1,Nt=!1;if(R){let Ut=qt.get(R);if(Ut.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,Ut.__webglFramebuffer),F.copy(R.viewport),Q.copy(R.scissor),lt=R.scissorTest,Et.viewport(F),Et.scissor(Q),Et.setScissorTest(lt),W=-1;return}else if(Ut.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(Ut.__hasExternalTextures)ee.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ue=R.depthTexture;if(Ut.__boundDepthTexture!==ue){if(ue!==null&&qt.has(ue)&&(R.width!==ue.image.width||R.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Nt=!0);let ie=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[J])?st=ie[J][ct]:st=ie[J],ot=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?st=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?st=ie[ct]:st=ie,F.copy(R.viewport),Q.copy(R.scissor),lt=R.scissorTest}else F.copy(kt).multiplyScalar(mt).round(),Q.copy(Qt).multiplyScalar(mt).round(),lt=se;if(ct!==0&&(st=U),Et.bindFramebuffer(k.FRAMEBUFFER,st)&&Et.drawBuffers(R,st),Et.viewport(F),Et.scissor(Q),Et.setScissorTest(lt),ot){let Ut=qt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut.__webglTexture,ct)}else if(Nt){let Ut=J;for(let Bt=0;Bt<R.textures.length;Bt++){let ie=qt.get(R.textures[Bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Bt,ie.__webglTexture,ct,Ut)}}else if(R!==null&&ct!==0){let Ut=qt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ct)}W=-1};function lm(R){let J=qt.get(R);return(J.__readFormat!==R.format||J.__readType!==R.type)&&(J.__readFormat=R.format,J.__readType=R.type,J.__formatReadable=te.textureFormatReadable(R.format),J.__typeReadable=te.textureTypeReadable(R.type)),J}this.readRenderTargetPixels=function(R,J,ct,st,ot,Nt,Yt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Bt=Bt[Yt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let ie=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);try{let ue=R.textures[Ut],we=ue.format,Kt=ue.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let ye=lm(ue);if(ye.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-st&&ct>=0&&ct<=R.height-ot&&k.readPixels(J,ct,st,ot,_t.convert(we),_t.convert(Kt),Nt)}finally{Et.bindFramebuffer(k.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(R,J,ct,st,ot,Nt,Yt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Bt=Bt[Yt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(J>=0&&J<=R.width-st&&ct>=0&&ct<=R.height-ot){let ie=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);let ue=R.textures[Ut],we=ue.format,Kt=ue.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let ye=lm(ue);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,an),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(J,ct,st,ot,_t.convert(we),_t.convert(Kt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(k.READ_FRAMEBUFFER,ie);let $e=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ng(k,$e,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,an),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(an),k.deleteSync($e),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,ct=0){let st=Math.pow(2,-ct),ot=Math.floor(R.image.width*st),Nt=Math.floor(R.image.height*st),Yt=J!==null?J.x:0,Ut=J!==null?J.y:0;ee.setTexture2D(R,0),Et.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ct,0,0,Yt,Ut,ot,Nt),Et.unbindTexture()},this.copyTextureToTexture=function(R,J,ct=null,st=null,ot=0,Nt=0){let Yt,Ut,Bt,ie,ue,we,Kt,ye,an,$e=R.isCompressedTexture?R.mipmaps[Nt]:R.image;if(ct!==null)Yt=ct.max.x-ct.min.x,Ut=ct.max.y-ct.min.y,Bt=ct.isBox3?ct.max.z-ct.min.z:1,ie=ct.min.x,ue=ct.min.y,we=ct.isBox3?ct.min.z:0;else{let Pe=Math.pow(2,-ot);Yt=Math.floor(R.width*Pe),Ut=Math.floor(R.height*Pe),R.isDataArrayTexture?Bt=$e.depth:R.isData3DTexture?Bt=Math.floor($e.depth*Pe):Bt=1,ie=0,ue=0,we=0}st!==null?(Kt=st.x,ye=st.y,an=st.z):(Kt=0,ye=0,an=0);let He=_t.convert(J.format),zn=_t.convert(J.type),Zt;J.isData3DTexture?(ee.setTexture3D(J,0),Zt=k.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ee.setTexture2DArray(J,0),Zt=k.TEXTURE_2D_ARRAY):(ee.setTexture2D(J,0),Zt=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,J.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,J.unpackAlignment);let Yn=Et.getParameter(k.UNPACK_ROW_LENGTH),Oe=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),pr=Et.getParameter(k.UNPACK_SKIP_PIXELS),kn=Et.getParameter(k.UNPACK_SKIP_ROWS),sc=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,$e.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$e.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,ie),Et.pixelStorei(k.UNPACK_SKIP_ROWS,ue),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,we);let Vs=R.isDataArrayTexture||R.isData3DTexture,mr=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){let Pe=qt.get(R),Rn=qt.get(J),Oi=qt.get(Pe.__renderTarget),je=qt.get(Rn.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Oi.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Mn=0;Mn<Bt;Mn++)Vs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,ot,we+Mn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(J).__webglTexture,Nt,an+Mn)),k.blitFramebuffer(ie,ue,ie+Yt,ue+Ut,Kt,ye,Kt+Yt,ye+Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ot!==0||R.isRenderTargetTexture||qt.has(R)){let Pe=qt.get(R),Rn=qt.get(J);Et.bindFramebuffer(k.READ_FRAMEBUFFER,O),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let Oi=0;Oi<Bt;Oi++)Vs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.__webglTexture,ot,we+Oi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,ot),mr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,Nt,an+Oi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,Nt),ot!==0?k.blitFramebuffer(ie,ue,ie+Yt,ue+Ut,Kt,ye,Kt+Yt,ye+Ut,k.COLOR_BUFFER_BIT,k.NEAREST):mr?k.copyTexSubImage3D(Zt,Nt,Kt,ye,an+Oi,ie,ue,Yt,Ut):k.copyTexSubImage2D(Zt,Nt,Kt,ye,ie,ue,Yt,Ut);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else mr?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Zt,Nt,Kt,ye,an,Yt,Ut,Bt,He,zn,$e.data):J.isCompressedArrayTexture?k.compressedTexSubImage3D(Zt,Nt,Kt,ye,an,$e.width,$e.height,Bt,He,$e.data):k.texSubImage3D(Zt,Nt,Kt,ye,an,Yt,Ut,Bt,He,zn,$e):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Kt,ye,Yt,Ut,He,zn,$e.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Kt,ye,$e.width,$e.height,He,$e.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Kt,ye,Yt,Ut,He,zn,$e);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Yn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Oe),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,pr),Et.pixelStorei(k.UNPACK_SKIP_ROWS,kn),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,sc),Nt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&k.generateMipmap(Zt),Et.unbindTexture()},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){et=0,z=0,V=null,Et.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ni={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var Z=n=>document.querySelector(n),Ft=(n,t,e)=>Math.max(t,Math.min(e,n)),Ze=(n,t,e)=>n+(t-n)*e,tn=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),wt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Hd=new Map;function gu(n,t){let e=n+JSON.stringify(t||{});return Hd.has(e)||Hd.set(e,new hi({color:n,flatShading:!0,...t})),Hd.get(e)}function gn(n,t,e,i,s=0,r=0,o=0,a){let l=new re(new un(n,t,e),gu(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function hs(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new ss(r);return l.colorSpace=Sn,new re(new yi(t,e),new Te({map:l}))}function xn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function On(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Gd=null;function Ps(){if(Gd)return Gd;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Gd=new ss(n)}function Vo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0,m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let m=n[p].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=S0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][p]);let g=S0(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function S0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ei:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ye(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,m=h.count;p<m;p++)for(let g=0;g<e;g++){let _=h.getComponent(p,g);a.setComponent(p+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $b=new Float64Array(1),l2=new Int32Array($b.buffer);var Ve={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}}},xu={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},ni=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"]],Yb={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248}},Zb={desert:"sand",highlands:"snow",volcano:"ash"};function Nr(n){let t=Zb[n]||"rain",e=Ve[n],i=Yb[t],s=e.dim?.6:1,r=(o,a)=>new bt(o).lerp(new bt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new bt(o).lerp(new bt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new bt(e.ground).lerp(new bt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:!1,starsWere:e.stars}}function vl(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=ni[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=xn(On(n))(),r=Object.keys(Ve).slice(0,i?3:void 0),o=r[Math.floor(s*r.length)],a=xn(On(n+"name")),[l,c]=Ve[o].names,h=g=>g[Math.floor(a()*g.length)],u=`${h(l)} ${h(c)}`,p=Object.keys(xu),m=i?"classic":p[Math.floor(a()*p.length)];return{name:u,place:o,layout:m,old:i,mirror:!1,storm:!i&&a()<.2,base:n}}function Se(n){return Vo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new bt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new Ye(h,3)),a}))}var _e=(n,t,e,i=7)=>new Qn(n,t,e,i),_n=(n,t,e=8)=>new Qs(n,t,e),le=(n,t,e)=>new un(n,t,e),Si=(n,t=0)=>new rs(n,t),Vd=(n,t)=>{let e=new li(n,10,5);return e.scale(1,t/n*2,1),e},Jb=(n,t,e,i)=>{let s=new Qs(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},Kb=(n,t,e)=>{let i=new ai([new pt(-n/2,0),new pt(n/2,0),new pt(0,t)]),s=new ws(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},jb=()=>{let n=new ai([new pt(-2.1,0),new pt(.2,0),new pt(.2,5.6)]),t=new ws(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},us=new Te({vertexColors:!0}),Ls=n=>{let t=Se(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},_u={woods:()=>[Se([[_e(.3,.45,2),7030572,0,1],[_n(2.7,3.6),2256956,0,3.3],[_n(2.1,3.2),2918471,0,4.9],[_n(1.4,2.6),4629589,0,6.4]]),Se([[_e(.28,.4,2.6),7030572,0,1.3],[new rs(2.1,0),6989882,0,3.9],[new rs(1.5,0),9223234,1.1,4.8],[new rs(1.3,0),5216828,-1.2,3.4]]),Se([[new oi(1.5),9147012,0,.6]])],desert:()=>[Se([[_e(.55,.65,5,8),4160850,0,2.5],[new li(.55,8,4),4160850,0,5],[_e(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[_e(.36,.36,1.8),4951388,1.6,3.2],[new li(.36,7,4),4951388,1.6,4.1],[_e(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[_e(.33,.33,1.3),4951388,-1.35,3.8]]),Se([[_e(1.9,2.4,3.2,7),11558975,0,1.6],[_e(1.4,1.75,2.2,7),12875082,.2,4.2],[_e(1.1,1.3,.7,7),9324084,.2,5.6]]),Se([[new oi(1.6),11888703,0,.5],[new oi(.8),13206614,1.7,.2]])],highlands:()=>[Se([[_e(.25,.35,1.4),5917252,0,.7],[_n(2.2,4.2,7),3036240,0,3],[_n(1.6,3.2,7),3893344,0,4.9],[_n(.95,2,7),15922943,0,6.2]]),Se([[_n(2.6,4.6,5),7831708,0,2.3],[_n(1.15,2,5),16054271,0,3.75]]),Se([[new oi(1.7),9410476,0,.6],[new oi(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([_e(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([Jb(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[Se([...n,...t,[Si(.26),7031340,e(6)-.3,7.45,.2],[Si(.26),7031340,e(6)+.15,7.4,-.25]]),Se([[Si(1.3,1),5085768,0,.7],[Si(1,1),7189070,1.1,.5],[Si(.3),16740241,.3,1.9,.5],[Si(.26),16765788,1.3,1.4,.3],[Si(.26),16740241,-.6,1.5,-.6]]),Se([[new oi(1.4),13218956,0,.4],[new oi(.8),14469538,1.4,.1]])]},city:()=>[Se([[le(1.8,.8,1.8),5857656,0,.4],[_e(.16,.2,2.4,6),5522236,0,1.9],[Si(1.35,1),4164188,0,3.8],[Si(.9,1),5217644,.8,4.5]]),Se([[_e(.12,.16,6,6),3817560,0,3],[le(.5,3.2,1.5),1448492,0,5.2]]),Se([[le(3.2,1.1,1.3),5660280,0,.5],[le(3.4,.2,1.5),8094882,0,1.1]]),Ls([[le(.6,2.7,.12),16727972,0,5.2,.55],[le(.6,2.7,.12),3135743,0,5.2,-.55],[le(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[Se([[_e(.26,.42,2.8,6),5980216,0,1.4],[Si(1.9,1),15967936,0,3.9],[Si(1.4,1),16368597,1.4,4.3,.4],[Si(1.35,1),15239854,-1.4,3.6,-.3],[Si(1.1,1),16504803,.1,5.2,-.5]]),Se([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[_e(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[_n(.55,1.5,4),9420894,t*1.2,i,e],[_n(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),Se([[le(1,.3,1),10133664,0,.15],[_e(.2,.26,1.1,6),9080976,0,.8],[le(.8,.16,.8),10133664,0,1.4],[le(.14,.5,.14),9080976,.27,1.7,.27],[le(.14,.5,.14),9080976,-.27,1.7,.27],[le(.14,.5,.14),9080976,.27,1.7,-.27],[le(.14,.5,.14),9080976,-.27,1.7,-.27],[_n(.85,.5,4),8225924,0,2.2]]),null,Ls([[le(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[Se([[_e(.16,.4,4.6,6),2826790,0,2.3],[_e(.07,.14,2,5),3484206,.75,3.5,0,-.9],[_e(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[_e(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),Se([[_e(.85,.95,4.6,6),4866896,0,2.3],[_e(.75,.85,3.3,6),3946050,1.35,1.6,.4],[_e(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[_e(.65,.75,1.6,6),4537930,.4,.8,1.4]]),Se([[new oi(1.5),3813432,0,.5],[new oi(.75),4865092,1.6,.2]]),null,Ls([[Vd(2.5,.14),16734740,.3,.02],[Vd(1.5,.2),16752688,.5,.03]])]},vu={woods:()=>({solid:Se([[_e(2.1,3.3,13,8),15327954,0,6.5],[_e(2.5,2.5,.5,8),8016440,0,12.8],[_n(2.6,3,8),10829871,0,14.6],[le(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[le(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[le(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:Se([[_e(3.4,5,10,8),11031866,0,5],[_e(2.2,3,6,8),12875082,0,13],[new oi(4.2),11558975,.4,19],[_e(4.6,6,8,9),12083778,11,4,-3],[_e(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:Se([[le(9,4,7),8015412,0,2],[le(9.2,.5,7.2),6109734,0,4.1],[Kb(10.4,3.6,8.6),15922943,0,4.3],[le(1.1,3.4,1.1),7171964,2.8,7,-1],[le(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Ls([[le(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[le(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:Se([[_e(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[_e(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[_e(2.3,2.3,.4,12),3095116,0,18.4],[_n(1.7,1.7,12),13184820,0,21.4]]),glow:Ls([[_e(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:Se([[new ti(13,.35,6,40),8423592,0,17],[le(1,19,1),5857656,-4,8.6,1.6,-.42],[le(1,19,1),5857656,4,8.6,1.6,.42],[le(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[le(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Ls([[new ti(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[le(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:Se([[le(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[le(t,2.4,t),n%2?15852752:15325376,0,e],[_n(t*1.06,1.3,4),4020840,0,e+1.75],[le(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[_e(.1,.16,3,5),14066748,0,18]]),glow:Ls([0,1,2,3].map(n=>[le(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:Se([[_n(4.6,22,6),3090224,0,10.5],[_n(3.4,14,6),3879484,5.6,6.6,1.5],[_n(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Ls([[Vd(7.4,.3),16734740,.6,.1,.6],[le(.34,7,.3),16742946,.7,5,3.05,.12],[le(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36})},b0=()=>Se([[le(1.6,.7,4.6),16250094,0,.3],[le(1.7,.2,4.7),3108804,0,.62],[_e(.07,.09,6.4,5),9071176,0,3.8,.3],[jb(),16777215,0,1]]);function E0(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=xn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new ss(n);r.wrapS=r.wrapT=Ys,r.colorSpace=Sn;let o=Object.assign(new hi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new un(l,c+24,h),p=u.attributes.uv,m=u.attributes.normal;for(let _=0;_<p.count;_++)p.setXY(_,m.getY(_)?.01:p.getX(_)*l/16,m.getY(_)?.01:p.getY(_)*(c+24)/32);u.translate(0,c/2-12,0);let g=_=>Ls([[le(l+.5,.35,.3),_,0,c-.6,h/2+.1],[le(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[le(.3,.35,h+.5),_,l/2+.1,c-.6],[le(.3,.35,h+.5),_,-l/2-.1,c-.6],[le(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var he=8,Pn=2,Wo=H,Wd=200,In=(n,t)=>n.bank*Ft(t,-he-1,he+1),w0=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function Qb(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=xn(7),s=o=>(o+he)/(he*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new ss(t);return r.wrapS=r.wrapT=Ys,r.colorSpace=Sn,r}var Ds=Qb(),Ur=new ci({color:14673132,metalness:.8,roughness:.38,side:Ue}),fi=new hi({vertexColors:!0,flatShading:!0}),T0=new Te({color:new bt(16767392).multiplyScalar(2.4)});function Xd(n,t){let e=new Ae,i=_=>Object.assign(_,{userData:{own:!0}}),s=new li(760,32,40),r=[],o=new bt,[a,l,c]=n.sky.map(_=>new bt(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let d=h.getY(_);d<110?o.lerpColors(c,l,Ft(d/110,0,1)):o.lerpColors(l,a,Ft((d-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Wt(r,3)),e.add(new re(s,i(new Te({vertexColors:!0,side:bn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new Wo(190,115,600),p=new Vi(i(new Li({map:Ps(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:Vn,depthWrite:!1})));p.position.copy(u),p.scale.set(420,300,1),e.add(p);let m=new re(new js(30,32),i(new Te({color:new bt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));m.position.copy(u),m.lookAt(0,0,0),n.storm||e.add(m);for(let _=0;_<12;_++){let d=_/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,E=new Vi(i(new Li({map:Ps(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(d)*x,M,Math.cos(d)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let _=[];for(let M=0;M<260;M++){let E=t()*Math.PI*2,y=.25+t()*1.2,w=740;_.push(Math.sin(E)*Math.cos(y)*w,Math.sin(y)*w,Math.cos(E)*Math.cos(y)*w)}let d=new pe;d.setAttribute("position",new Wt(_,3));let x=new Ks(d,i(new bs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.peak){let{x:_,r:d,h:x,color:M,top:E,glow:y}=n.peak,w=.72,v=A=>new bt(A).lerp(c,y?.14:.32),f=(A,L,B,U,O,$=1)=>{let et=new re(new Qn(L,A,U-B,18,1,!0),i(new Te({color:y&&$>1?new bt(O).multiplyScalar($):v(O),fog:!1})));et.position.set(_,(B+U)/2-45,590),e.add(et)},S=y?26:8,P=A=>d+(S-d)*(1-(1-A)**1.7);for(let A=0;A<6;A++)f(P(A/6),P((A+1)/6),x*A/6,x*(A+1)/6,!y&&(A+1)/6>w?E:M);if(y){f(S-1,S-5,x-1,x+3,E,2.4);let A=new Vi(i(new Li({map:Ps(),color:E,fog:!1,transparent:!0,opacity:.55,blending:Vn,depthWrite:!1})));A.position.set(_,x-30,560),A.scale.set(230,170,1),e.add(A)}}function g(_,d,x,M){let E=[],y=[],w=[],v=[],S=(U,O,$,et)=>{E.push(Math.sin(U)*$,O,Math.cos(U)*$),y.push(et.r,et.g,et.b)};for(let U=0;U<84;U++){let O=U/84*Math.PI*2,$=O+Math.PI*2/84*(.7+t()*.3),et=d*(.3+t()**2*.7)-25;S(O,-70,_,M),S($,-70,_,M),S($,et,_,x),S(O,-70,_,M),S($,et,_,x),S(O,et,_,x);for(let z=0;z<9;z++){let V=O+($-O)*(.12+t()*.76),W=-20+t()*(et+14);if(W>et-5)continue;w.push(Math.sin(V)*(_-3),W,Math.cos(V)*(_-3));let Y=new bt(t()<.7?16765066:t()<.5?8378623:16748496);v.push(Y.r,Y.g,Y.b)}}let P=new pe;P.setAttribute("position",new Wt(E,3)),P.setAttribute("color",new Wt(y,3));let A=new re(P,i(new Te({vertexColors:!0,fog:!1,side:Ue})));A.frustumCulled=!1,e.add(A);let L=new pe;L.setAttribute("position",new Wt(w,3)),L.setAttribute("color",new Wt(v,3));let B=new Ks(L,i(new bs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));B.frustumCulled=!1,e.add(B)}return n.hills.forEach((_,d)=>{let x=660-d*55,M=96,E=[],y=[],w=new bt(_).lerp(c,[.5,.28,.08][d]),v=n.patchName==="ice"?new bt(16180978).lerp(c,[.35,.2,.05][d]):null,f=(n.tall||[150,100,55])[d],S=[];if(n.skyline)return g(x,f,w,w.clone().lerp(c,.3));for(let L=0;L<M;L++)S.push((L%2?.35+t()*.3:.65+t()*.35)*f*(.75+.25*Math.sin(L*.37+d*2)));for(let L=0;L<M;L++){let B=L/M*Math.PI*2,U=(L+1)/M*Math.PI*2,O=S[L],$=S[(L+1)%M],et=(F,Q)=>[Math.sin(F)*x,Q,Math.cos(F)*x],z=(F,Q)=>F.forEach((lt,K)=>{E.push(...lt),y.push(Q[K].r,Q[K].g,Q[K].b)}),V=w.clone().lerp(c,.35);z([et(B,-70),et(U,-70),et(U,$-25)],[V,V,w]),z([et(B,-70),et(U,$-25),et(B,O-25)],[V,w,w]);let W=S[(L+M-1)%M],Y=U-B;if(v&&O>f*.62&&O>=W&&O>=$){let F=(Q,lt)=>[Math.sin(Q)*(x-2),lt,Math.cos(Q)*(x-2)];z([F(B,O-25),F(B-Y*.55,O+(W-O)*.55-25),F(B+Y*.55,O+($-O)*.55-25)],[v,v,v])}}let P=new pe;P.setAttribute("position",new Wt(E,3)),P.setAttribute("color",new Wt(y,3));let A=new re(P,i(new Te({vertexColors:!0,fog:!1,side:Ue})));A.frustumCulled=!1,e.add(A)}),e}function tE(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new H;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let p=0;p<c;p++)h.set([l.r,l.g,l.b],p*3);a.setAttribute("color",new Ye(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new re(Vo(a),fi);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function qd(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Ds&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function A0(n,t){let e=[new Wo(0,0,-60),new Wo(0,0,0),new Wo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ft(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ft(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var R0=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},C0=391;function I0(n){let{base:t,layout:e,mirror:i}=vl(n),s=xn(On(t));for(let r=0;r<C0;r++)s();return R0(A0(s,xu[e]),i)}function P0(n,t,e){qd(n,e);let i=new Ae,s=new Ae;i.add(s),n.add(i);let r=new Map,o=(I,N=i)=>{let G=(N===s?"x":"w")+Math.floor(I/Wd);if(!r.has(G)){let j=new Ae;j.userData.z=(Math.floor(I/Wd)+.5)*Wd,N.add(j),r.set(G,j)}return r.get(G)},{name:a,place:l,layout:c,old:h,mirror:u,storm:p,base:m}=vl(t),g=p?Nr(l):Ve[l],_=xu[c],d=xn(On(m)),x=xn(On(m+"scenery")),M=xn(On(m+"features"));for(let I=0;I<C0;I++)d();let E=Xd(g,x);n.add(E),n.fog=new Mr(g.fog,g.haze||.0023);let y=R0(A0(d,_),u),w=new Po(y,!1,"centripetal"),v=Math.floor(w.getLength()/Pn),f=[];for(let I=0;I<=v;I++){let N=I/v,G=w.getPointAt(N),j=w.getTangentAt(N).setY(0).normalize();f.push({pos:G,t:j,r:new Wo(j.z,0,-j.x),patch:!1,lift:0,curve:0,bank:0})}for(let I=3;I<v-3;I++)f[I].curve=tn(Math.atan2(f[I-3].t.x,f[I-3].t.z),Math.atan2(f[I+3].t.x,f[I+3].t.z))/(6*Pn);let S=24,P=v-40,A=P-S,L=I=>Math.floor(S+A*I);for(let I=0;I<6;I++){let N=L(.08+I*.15+d()*.05);for(let G=N;G<N+30;G++)f[G]&&(f[G].patch=!0)}for(let I=0;I<_.ramps;I++){let N=L(.14+I*.9/_.ramps+d()*.03);for(let G=0;G<8;G++)f[N+G].lift=2.6*(G+1)/8}f.forEach(I=>I.y=I.pos.y+I.lift);let B=[1,2,3,4].map(I=>L(I/5)+10),U=[];for(let I=0;I<60&&!h&&U.length<_.tunnels;I++){let N=L(.07+M()*.8),G=N+34+Math.floor(M()*26);if(!(G>P-40||B.some(j=>j>N-10&&j<G+10)||U.some(j=>N<j.b+70&&G>j.a-70))&&!f.slice(N-14,G+20).some(j=>j.lift||Math.abs(j.curve)>.02)){U.push({a:N,b:G});for(let j=N;j<=G;j++)f[j].tunnel=!0}}let O=(I,N=0)=>U.some(G=>I>G.a-N&&I<G.b+N),$=[];if(g.river)for(let I=0;I<4;I++){let N=L(.03+I*.24+M()*.05);$.push({from:N,to:Math.min(v-4,N+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let et=(I,N,G)=>G>12&&G<24&&$.some(j=>j.side===N&&I>j.from-3&&I<j.to+3),z=(I,N)=>I.map((G,j)=>{let C=0,X=0;for(let it=Math.max(0,j-N);it<=Math.min(v,j+N);it++)C+=I[it],X++;return C/X}),V=z(f.map(I=>I.curve),8).map((I,N)=>f.slice(Math.max(0,N-6),N+12).some(G=>G.lift)||N<S+10?0:Ft(-I*6.5,-.12,.12));z(V,5).forEach((I,N)=>f[N].bank=I);let W=(I,N,G,j,C,X,it,_t=!0,vt=0,Rt=v)=>{let jt=[],yt=[],fe=[],Vt=new bt,Dt=it===Ds;for(let ne=vt;ne<Rt;ne++){let qe=f[ne],ke=f[ne+1],pn=(yn,Yi,Jr)=>[yn.pos.x+yn.r.x*Yi,(X&&!(ke.lift<qe.lift)?yn.y:yn.pos.y)+In(yn,Yi)+Jr,yn.pos.z+yn.r.z*Yi],on=[pn(qe,I,G),pn(qe,N,j),pn(ke,N,j),pn(qe,I,G),pn(ke,N,j),pn(ke,I,G)];Vt.set(C(ne));for(let yn of on)jt.push(...yn),yt.push(Vt.r,Vt.g,Vt.b);let vn=ne*Pn/(he*2),Bn=(ne+1)*Pn/(he*2);fe.push(0,vn,1,vn,1,Bn,0,vn,1,Bn,0,Bn)}let ce=new pe;ce.setAttribute("position",new Wt(jt,3)),ce.setAttribute("color",new Wt(yt,3)),ce.setAttribute("uv",new Wt(fe,2)),ce.computeVertexNormals();let $t=new re(ce,it?.isMaterial?it:Object.assign(new hi({vertexColors:!0,side:Ue,map:Dt?Ds:null}),{userData:{own:!Dt}}));Dt&&($t.material.userData.own=!0),$t.receiveShadow=_t,$t.frustumCulled=!1,i.add($t)},Y=g.storm==="rain"?Object.assign(new ci({vertexColors:!0,side:Ue,map:Ds,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,F=I=>Y?new bt(I).multiplyScalar(.62):I;W(he,-he,0,0,I=>F(f[I].lift?4033535:f[I].patch?g.patch:g.road),!0,Y||Ds),W(.16,-.16,.03,.03,I=>I%6<3&&!f[I].patch&&!f[I].lift?16774872:f[I].patch?g.patch:g.road,!0);for(let I of[-1,1]){let N=(j,C,X,it,_t,vt=!0)=>I>0?W(C,j,it,X,_t,vt):W(-j,-C,X,it,_t,vt);N(he-.5,he-.2,.035,.035,j=>f[j].patch?g.patch:15922423);let G=j=>j%2?16250094:14689836;N(he-.05,he+.2,.02,.18,G),N(he+.2,he+.62,.18,.18,G),N(he+.62,he+.82,.18,0,G),N(he+.82,he+1.3,-.02,-.02,()=>3948359),N(he+1.3,26,-.05,-3,()=>g.ground,!1),N(26,80,-3,-28,()=>g.ground,!1),N(80,130,-28,-52,()=>g.ground,!1);for(let[j,C]of[[.42,.62],[.74,.94]])W(I*(he+.98),I*(he+.98),j,C,()=>16777215,!0,Ur,!1)}let Q=g.sea&&Object.assign(new Tr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),lt=new re(new yi(6e3,6e3),Q||gu(g.ground));lt.rotation.x=-Math.PI/2,lt.position.set(0,g.sea?g.sea.y:-58,1200),lt.userData.keep=!0,i.add(lt);let K=I=>Object.assign(new Te({color:new bt(g.river.color).multiplyScalar(g.river.glow*I),side:Ue}),{userData:{own:!0}});for(let{from:I,to:N,side:G}of $){let j=C=>-.05-(C-he-1.3)/16.7*2.95;W(G*14.5,G*21.5,j(14.5)+.06,j(21.5)+.06,()=>16777215,!1,K(.55),!1,I,N),W(G*16,G*20,j(16)+.1,j(20)+.1,()=>16777215,!1,K(1),!1,I,N)}for(let{a:I,b:N}of U){for(let $t of[-1,1])W($t*(he+.8),$t*10.6,.01,.01,()=>4870504,!1,null,!0,I,N);let G=12,j=[],C=[],X=new bt,it=($t,ne,qe,ke,pn,on=0)=>{let vn=f[$t],Bn=ne/G*Math.PI,yn=Math.cos(Bn)*(qe+on),Yi=vn.pos.y+pn+Math.sin(Bn)*(ke+on);return[vn.pos.x+vn.r.x*yn,Yi,vn.pos.z+vn.r.z*yn]},_t=($t,ne,qe,ke,pn)=>{j.push(...$t,...ne,...qe,...$t,...qe,...ke),X.set(pn);for(let on=0;on<6;on++)C.push(X.r,X.g,X.b)},vt=Array.from({length:N-I+3},()=>Array.from({length:G+1},()=>M()*2.6)),Rt=new bt(g.ground).multiplyScalar(g.dim?1.25:.82),jt=Rt.clone().multiplyScalar(.86);for(let $t=I;$t<N;$t+=2)for(let ne=0;ne<G;ne++){let qe=Math.min(N,$t+2),ke=$t-I,pn=qe-I;_t(it($t,ne,10.4,9.5,-1.2),it($t,ne+1,10.4,9.5,-1.2),it(qe,ne+1,10.4,9.5,-1.2),it(qe,ne,10.4,9.5,-1.2),ke/2%6<1?9147832:5857919),_t(it($t,ne,16,14.5,-4,vt[ke][ne]),it($t,ne+1,16,14.5,-4,vt[ke][ne+1]),it(qe,ne+1,16,14.5,-4,vt[pn][ne+1]),it(qe,ne,16,14.5,-4,vt[pn][ne]),(ke/2+ne)%2?Rt:jt)}for(let $t of[I,N])for(let ne=0;ne<G;ne++)_t(it($t,ne,10.4,9.5,-1.2),it($t,ne+1,10.4,9.5,-1.2),it($t,ne+1,16,14.5,-4,vt[$t-I][ne+1]),it($t,ne,16,14.5,-4,vt[$t-I][ne]),4870248);let yt=new pe;yt.setAttribute("position",new Wt(j,3)),yt.setAttribute("color",new Wt(C,3)),yt.computeVertexNormals();let fe=new re(yt,Object.assign(new hi({vertexColors:!0,side:Ue}),{userData:{own:!0}}));fe.castShadow=!0,i.add(fe);let Vt=[],Dt=($t,ne,qe,ke,pn)=>{let on=(Jr,Kr)=>it(Jr,Kr,pn,pn-.9,-1.2),vn=on($t,ne),Bn=on($t,ke),yn=on(qe,ke),Yi=on(qe,ne);Vt.push(...vn,...Bn,...yn,...vn,...yn,...Yi)};for(let $t=I;$t<N;$t+=2)for(let[ne,qe]of[[2.6,2.7],[G-2.7,G-2.6]])Dt($t,ne,Math.min(N,$t+2),qe,10.25);for(let $t of[I,N]){let ne=f[$t],qe=$t===I?-.08:.08;for(let ke=0;ke<G;ke++){let pn=vn=>(vn[0]+=ne.t.x*qe,vn[2]+=ne.t.z*qe,vn),on=[it($t,ke,10.4,9.5,-1.2),it($t,ke+1,10.4,9.5,-1.2),it($t,ke+1,10.8,9.9,-1.2),it($t,ke,10.8,9.9,-1.2)].map(pn);Vt.push(...on[0],...on[1],...on[2],...on[0],...on[2],...on[3])}}let ce=new pe;ce.setAttribute("position",new Wt(Vt,3)),i.add(new re(ce,Object.assign(new Te({color:new bt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ue}),{userData:{own:!0}})))}let gt=new sn,ut=(I,N,G,{parent:j=i,shadow:C=!1}={})=>{let X=new Map;for(let it of G){let _t=o(it.v.z,j);X.has(_t)||X.set(_t,[]),X.get(_t).push(it)}for(let[it,_t]of X){let vt=new Ss(I,N,_t.length);_t.forEach((Rt,jt)=>{gt.position.copy(Rt.v),gt.rotation.set(0,Rt.rot||0,0),gt.scale.setScalar(Rt.sc||1),gt.updateMatrix(),vt.setMatrixAt(jt,gt.matrix)}),vt.castShadow=C,vt.computeBoundingSphere(),it.add(vt)}},St=(I,N,G)=>I.pos.y+In(I,G*Math.min(N,he+1))-(N<26?.05+(N-he-1.3)/16.7*2.95:N<80?3+(N-26)/54*25:28+(N-80)/50*24),mt=(I,N=he+5)=>f.every((G,j)=>j%4||(G.pos.x-I.x)**2+(G.pos.z-I.z)**2>(G.tunnel?Math.max(N,21):N)**2),Ct=I=>!g.sea||I.y>g.sea.y+1.5,Jt=[];for(let I=0;I<v;I+=3)for(let N of[-1,1]){if(d()<.25)continue;let G=13+d()*40,j=f[I],C=j.pos.clone().addScaledVector(j.r,N*G);if(!mt(C))continue;C.y=St(j,G,N);let X={v:C,sc:.7+d()*.8,rot:d()*7};Ct(C)&&!et(I,N,G)&&Jt.push(X)}let[kt,Qt,se,ft,Tt]=_u[l](),q=Jt.filter((I,N)=>N%5);ut(kt,fi,q.filter((I,N)=>N%3),{shadow:!0}),ut(Qt,fi,q.filter((I,N)=>!(N%3)),{shadow:!0}),ut(se,fi,Jt.filter((I,N)=>!(N%5))),ft&&ut(ft,us,q.filter((I,N)=>!(N%3))),Tt&&ut(Tt,us,Jt.filter((I,N)=>!(N%5)));let at=[];for(let I=0;I<v;I+=2)for(let N of[-1,1]){let G=34+x()*60,j=f[I],C=j.pos.clone().addScaledVector(j.r,N*G).addScaledVector(j.t,x()*4);if(!mt(C))continue;C.y=St(j,G,N);let X={v:C,sc:.9+x()*1.1,rot:x()*7};Ct(C)&&!g.towers&&at.push(X)}if(ut(kt,fi,at.filter((I,N)=>N%3),{parent:s}),ut(Qt,fi,at.filter((I,N)=>!(N%3)),{parent:s}),ft&&ut(ft,us,at.filter((I,N)=>!(N%3)),{parent:s}),g.towers){let I=[[],[],[]],N=j=>Math.min(...f.map((C,X)=>X%3?1/0:Math.hypot(C.pos.x-j.x,C.pos.z-j.z))),G=[];for(let j=4;j<v;j+=9)for(let C of[-1,1])for(let X of[25,48,72]){let it=f[j],_t=X+M()*9,vt=it.pos.clone().addScaledVector(it.r,C*_t);if(M()<.12||N(vt)<21||G.some(jt=>(jt.x-vt.x)**2+(jt.z-vt.z)**2<400))continue;vt.y=St(it,_t,C),G.push(vt);let Rt=X===25?M()<.75?0:1:Math.floor(M()*3);I[Rt].push({v:vt,rot:Math.atan2(it.t.x,it.t.z),tone:Math.floor(M()*3),far:X>60})}E0().forEach(({geo:j,material:C,frames:X},it)=>{ut(j,C,I[it].filter(_t=>!_t.far)),ut(j,C,I[it].filter(_t=>_t.far),{parent:s}),X.forEach((_t,vt)=>ut(_t,us,I[it].filter(Rt=>Rt.tone===vt)))})}let tt=vu[l](),dt=[];for(let I=0;I<24&&dt.length<3;I++){let N=L(.06+I%3*.3+M()*.24),G=M()<.5?1:-1,j=f[N],C=tt.off+M()*6,X=j.pos.clone().addScaledVector(j.r,G*C);X.y=St(j,C,G)-.6,!(!mt(X,tt.off-12)||!Ct(X)||dt.some(it=>it.v.distanceTo(X)<250))&&dt.push({v:X,rot:Math.atan2(-j.r.x*G,-j.r.z*G)})}if(ut(tt.solid,fi,dt,{shadow:!0}),tt.glow&&ut(tt.glow,us,dt),g.sea){let I=[];for(let N=10;N<v;N+=26)for(let G of[-1,1]){let j=f[N],C=j.pos.clone().addScaledVector(j.r,G*(105+M()*90));C.y=g.sea.y;let X={v:C,rot:M()*7,sc:1.2+M()*1.4};mt(C,95)&&I.push(X)}ut(b0(),fi,I)}let ht=[];for(let I=0;I<v;I+=2)for(let N of[-1,1]){let G=he+2.4+x()*5,j=f[I],C=j.pos.clone().addScaledVector(j.r,N*G).addScaledVector(j.t,x()*4);C.y=St(j,G,N);let X={v:C,sc:.22+x()*.3,rot:x()*7};!O(I,3)&&!et(I,N,G)&&ht.push(X)}ut(Se([[_n(.9,1.6,5),g.tuft[0],0,.7],[_n(.7,1.1,5),g.tuft[1],.7,.5]]),fi,ht,{parent:s});let At=[],It=[],zt=[];for(let I=8;I<v-4;I+=15){if(O(I,2))continue;let N=f[I],G=I/15%2<1?1:-1,j=Math.atan2(N.t.x,N.t.z)+(G>0?0:Math.PI),C=N.pos.clone().addScaledVector(N.r,G*(he+2.1));C.y=N.y-N.lift+In(N,G*(he+1))-.1,At.push([I,G,3]),It.push({v:C,rot:j}),zt.push({v:C.clone().addScaledVector(N.r,-G*1.7).add(new Wo(0,6.35,0)),rot:j})}ut(Se([[_e(.1,.16,6.5,6),4870236,0,3.25],[le(1.9,.1,.1),4870236,-.9,6.5],[le(.66,.12,.36),2895928,-1.7,6.46]]),fi,It),ut(le(.5,.07,.26),T0,zt);let k=[];for(let I=0;I<=v;I+=2)for(let N of[-1,1]){let G=f[I],j=G.pos.clone().addScaledVector(G.r,N*(he+1.04));j.y=(I&&f[I-1].lift>G.lift?G.pos.y:G.y)+In(G,N*(he+1))+.42,k.push({v:j,rot:Math.atan2(G.t.x,G.t.z)})}ut(le(.12,1.06,.16),gu(5660009),k);let Ht=(I,N,G,j=7.6)=>{let C=f[I],X=new Ae,it=he+1.7;At.push([I,1,3],[I,-1,3]);for(let vt of[-it,it])gn(.55,j+3,.55,5857648,vt,(j-3)/2,0,X),gn(1.2,.5,1.2,2764600,vt,.1,0,X);for(let vt of[j-.2,j+2.1])gn(it*2+.55,.22,.3,5857648,0,vt,.12,X);for(let vt=-it+1.2;vt<it-1;vt+=2.4){let Rt=gn(.12,2.6,.12,7634317,vt,j+.95,.2,X);Rt.rotation.z=Math.round(vt/2.4)%2?.75:-.75}let _t=hs(N,he*2-1,2.1,"#11141d","#ffffff");_t.position.set(0,j+.95,-.14),_t.rotation.y=Math.PI,X.add(_t),gn(he*2-.7,.22,.12,G,0,j+2,-.14,X),gn(he*2-.7,.22,.12,G,0,j-.1,-.14,X);for(let vt of[-6,-2,2,6]){let Rt=new re(new un(.5,.14,.2),T0);Rt.position.set(vt,j-.38,-.1),X.add(Rt)}X.position.set(C.pos.x,C.y,C.pos.z),X.lookAt(X.position.clone().add(C.t)),i.add(X)};for(let I=150,N=0;I<v-60;I+=190,N++){if(f[I].lift||O(I,8)||B.some(C=>Math.abs(C-I)<30))continue;let[G,j]=w0[N%w0.length];Ht(I,G,j)}let Gt=[],te=[S+6,S+20,P-20,P-6];for(let I of te)for(let N of[-1,1]){let G=f[I],j=new Ae;At.push([I,N,8]);for(let X=0;X<5;X++)gn(1.7,1+X*.8,14,X%2?10134453:8555680,N*X*1.7,(1+X*.8)/2,0,j);for(let X of[-7,0,7])gn(.22,9,.22,5857648,N*8.2,4.5,X,j);let C=gn(7.6,.24,15,I<S+14?4033535:15025467,N*5,9,0,j);C.rotation.z=N*.12,j.position.copy(G.pos).addScaledVector(G.r,N*(he+3.6)),j.position.y-=1,j.rotation.y=Math.atan2(G.t.x,G.t.z),i.add(j);for(let X=0;X<3;X++)for(let it=-6;it<=6;it+=1.5){let _t=G.pos.clone().addScaledVector(G.r,N*(he+3.6+X*2)).addScaledVector(G.t,it+d()*.5);_t.y=G.pos.y+1+X,Gt.push({v:_t,sc:1,rot:d()*7,row:X})}}let Et=[15025467,4033535,15906852,15922423].map(I=>Se([[le(.36,.48,.24),I,0,.24],[new rs(.15,0),13209446,0,.64]])),xe=[];for(let I of te)for(let N of[-1,1])for(let G=0;G<5;G++)for(let j=-6.6;j<=6.6;j+=.8){if(x()<.25)continue;let C=f[I],X=C.pos.clone().addScaledVector(C.r,N*(he+3.6+G*1.7)).addScaledVector(C.t,j);X.y=C.pos.y+G*.8,xe.push({v:X,rot:Math.atan2(C.t.x,C.t.z),shirt:Math.floor(x()*4)})}Et.forEach((I,N)=>ut(I,fi,xe.filter(G=>G.shirt===N),{parent:N<2?i:s}));let qt=[],ee=[];for(let I=30;I<v-30;I+=4){let N=f[I];if(Math.abs(N.curve)<.014||O(I,4))continue;let G=N.curve>0?-1:1,j=N.pos.clone().addScaledVector(N.r,G*(he+2.4));j.y=N.y+In(N,G*(he+1))-.2,qt.push({v:j}),At.push([I,G,3]),I%12<4&&ee.push({i:I,outside:G})}let D=()=>{let I=new ti(.55,.24,5,9);return I.rotateX(Math.PI/2),I};ut(Se([[D(),1513759,0,.25],[D(),15264752,0,.72],[D(),1513759,0,1.19]]),fi,qt,{shadow:!0});for(let{i:I,outside:N}of ee){let G=f[I],j=hs(G.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");j.position.copy(G.pos).addScaledVector(G.r,N*(he+3.3)),j.position.y+=2.2+In(G,N*(he+1)),j.rotation.y=Math.atan2(G.t.x,G.t.z)+Math.PI,i.add(j)}let T=[Ni.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let I=55,N=0;I<P-10;I+=85,N++){if(O(I,6))continue;let G=f[I],j=N%2?1:-1,C=new Ae;gn(.3,4,.3,2764600,-4,2,0,C),gn(.3,4,.3,2764600,4,2,0,C);let X=hs(T[N%T.length],10,2.8);X.position.set(0,5.2,-.02),X.rotation.y=Math.PI,C.add(X),gn(10.2,3,.1,2764600,0,5.2,.07,C),C.position.copy(G.pos).addScaledVector(G.r,j*(he+7)),C.position.y-=1.2,C.lookAt(C.position.clone().add(G.t)),i.add(C),At.push([I,j,5])}Ht(S,Ni.gameName.toUpperCase(),"#3d8bff"),B.forEach((I,N)=>Ht(I,"CHECKPOINT "+(N+1),"#ff7a1a")),Ht(P,"FINISH","#3d8bff");let nt=(I,N,G,j)=>{let C=f[N];I.position.copy(C.pos).addScaledVector(C.r,G),I.position.y=Math.max(C.y,f[N+2].y)+In(C,G)+j,I.rotation.order="YXZ",I.rotation.set(0,Math.atan2(C.t.x,C.t.z),Math.atan(C.bank)),i.add(I)},Mt=new ai([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(I=>new pt(...I))),xt=[],Pt=Object.assign(new Te({color:new bt(3528447).multiplyScalar(2.4),side:Ue}),{userData:{own:!0}});for(let I=0;I<9;I++){let N=L(.05+I*.105+d()*.03),G=f[N];if(G.lift||f[N+6].lift)continue;let j=Ft(G.curve*260,-4,4),C=new Ae;for(let X=0;X<3;X++){let it=new re(new wr(Mt),Pt);it.rotation.x=Math.PI/2,it.position.z=X*2-2,C.add(it)}nt(C,N,j,.12),C.userData.moving=!0,xt.push({i:N,x:C.position.x,z:C.position.z})}let Lt=[];for(let I=0;I<10;I++){let N=L(.1+I*.088+d()*.02),G=f[N];if(f.slice(N-25,N+8).some(X=>X.lift||X.tunnel)||B.some(X=>Math.abs(X-N)<8))continue;let j=(G.curve>0?-1:G.curve<0||d()<.5?1:-1)*(2.5+d()*3),C=new Ae;for(let X of[.65,1.3])for(let it=0;it<6;it++)gn(.4,.42,.2,it%2?16250094:14689836,-1+it*.4,X,0,C);for(let X of[-1,1])gn(.14,1.55,.14,2764600,X,.78,.14,C),gn(.3,.1,.8,2764600,X,.05,.14,C),gn(.22,.22,.22,16757279,X,1.66,.14,C);C.position.copy(G.pos).addScaledVector(G.r,j),C.position.y=G.y+In(G,j),C.rotation.y=Math.atan2(G.t.x,G.t.z),C.userData.moving=!0,i.add(C),Lt.push({i:N,x:C.position.x,z:C.position.z,y:C.position.y,off:j,mesh:C})}return tE(i,o),{id:t,name:a,layout:c,S:f,n:v,start:S,finish:P,cps:B,pads:xt,hazards:Lt,tunnels:U,biome:g,biomeName:l,mirror:u,wet:Y,beside:At,world:i,sky:E,extra:s,slices:[...r.values()]}}var yu=[0,45,85,125,165,205],L0=Math.PI*.75,eE=Math.PI*2.25;function $d(n){let t=1;for(;t<yu.length&&n>=yu[t];)t++;let e=yu[t-1],i=yu[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function D0(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=$d(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,p=s/2,m=Math.min(i,s)/2-9,g=d=>L0+(eE-L0)*d;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,p,m+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let d=0;d<30;d++){let x=d/30,M=x<r;t.beginPath(),t.arc(u,p,m,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(u+Math.cos(_)*m*.68,p+Math.sin(_)*m*.68),t.lineTo(u+Math.cos(_)*(m+5),p+Math.sin(_)*(m+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Yd=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,yl=["","Bronze","Silver","Gold"],nE=["","\u{1F949}","\u{1F948}","\u{1F947}"],Mu=3528447,iE=11889663,sE=16761375,Zd={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Yd},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Ml=(n,t)=>t==null||!t?0:n.medals.filter(e=>Zd[n.kind].low?t<=e:t>=e).length;function N0(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,Q)=>[Math.sin(F)*Q,Math.cos(F)*Q],h=(F,Q,lt,K)=>Array.from({length:K},(gt,ut)=>c(Q+(lt-Q)*(ut+1)/K,F)),u=(F,Q,lt,K)=>Array.from({length:K},(gt,ut)=>c(s[F],Q+(lt-Q)*(ut+1)/K));function p(F,Q,lt){let K=[],gt=F;for(let ut=0;ut<lt;ut++){gt+=.2;let St=c(gt,Q);for(let mt=0;mt<40;mt++){let[Ct,Jt]=c(gt+t.random()*.06,Q+(ut%2?1:-1)*(12+t.random()*34));if(r(Ct,Jt,9)){St=[Ct,Jt];break}}K.push(St)}return K}let m=t.trials({arc:h,spoke:u,wild:p,ring:e,S:s,TURN:l}).map((F,Q)=>({id:`trial${Q}`,kind:"trial",...F}));for(let F of m){let[Q,lt]=F.route[0],[K,gt]=F.from,ut=Math.atan2(Q-K,lt-gt),St=[K,gt];t:for(let mt=0;mt<60;mt+=4)for(let Ct of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let Jt=K-Math.sin(ut)*mt+Math.cos(ut)*Ct,kt=gt-Math.cos(ut)*mt-Math.sin(ut)*Ct;if(r(Jt,kt,5)){St=[Jt,kt];break t}}[F.px,F.pz]=St,F.h=Math.atan2(Q-F.px,lt-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,Q,lt=e],K)=>{let[gt,ut]=c(F-34/lt,lt);m.push({id:`drift${K}`,kind:"drift",name:t.zoneNames[K],medals:t.driftMedals,from:F,to:Q,r:lt,x:gt,z:ut,h:F-34/lt+Math.PI/2});for(let St of[-i+.5,i-.5])o(Array.from({length:21},(mt,Ct)=>c(F+(Q-F)*Ct/20,lt+St)),.4,.07,iE);for(let St of[F,Q])d("DRIFT ZONE",...c(St,lt),St+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,Q)=>{let[lt,K]=c(F.a,40);m.push({id:`trap${Q}`,kind:"trap",name:t.trapNames[Q],medals:[190,225,245],x:lt,z:K,h:F.a})});{let F=t.ramp;m.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let g=F=>Object.assign(F,{userData:{own:!0}}),_=(F,Q=1)=>g(new Te({color:new bt(F).multiplyScalar(1.6),transparent:Q<1,opacity:Q,depthWrite:Q>=1,side:Ue}));function d(F,Q,lt,K,gt,ut,St,mt){let Ct=new Ae,Jt=t.steel,kt=gt/2-.3;for(let se of[-kt,kt]){let ft=new re(new un(mt?.5:.16,ut,mt?.5:.16),Jt);ft.position.set(se,ut/2,0),Ct.add(ft)}let Qt=hs(F,gt,mt?2:1.1,"#11141d",St);Qt.position.y=ut,Qt.material.side=Ue,Ct.add(Qt),Ct.position.set(Q,0,lt),Ct.rotation.y=K+Math.PI,n.add(Ct)}let x=new qa(3.1,4,36),M=new Qn(.5,.5,26,8,1,!0),E=_(Mu),y=_(Mu,.2);for(let F of m)if(F.kind==="trial"){let Q=new re(x,E),lt=new re(M,y);Q.rotation.x=-Math.PI/2,Q.position.set(F.px,.08,F.pz),lt.position.set(F.px,13,F.pz),n.add(Q,lt),d("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let w=new ti(i-.6,.26,8,40),v=new Qn(.6,.6,60,8,1,!0),f=[1,.3].map((F,Q)=>{let lt=new Ae,K=_(Mu,F);return lt.add(new re(w,K)),Q||lt.add(new re(v,y)),lt.children[0].position.y=1.6,lt.visible=!1,lt.userData.skin=K,n.add(lt),lt});function S(){f.forEach((F,Q)=>{let lt=L&&L.route[B+Q];if(F.visible=!!lt,!lt)return;let K=L.route[B+Q-1]||[L.px,L.pz];F.position.set(lt[0],0,lt[1]),F.rotation.y=Math.atan2(lt[0]-K[0],lt[1]-K[1]),F.userData.skin.color.set(B+Q===L.route.length-1?sE:Mu).multiplyScalar(1.6)})}let P=()=>{let F=wt.get("events"+a);return F&&typeof F=="object"?F:{}},A=F=>F.kind==="trap"?wt.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?wt.get("jump"+a):P()[F.id],L=null,B=0,U=0,O=null,$=0,et=null,z={};function V(){let F=wt.get("eventWins")||{},Q=Object.fromEntries(m.map(lt=>[t.id+"/"+lt.id,Ml(lt,z[lt.id])]).filter(([lt,K])=>K>(F[lt]||0)));Object.keys(Q).length&&wt.set("eventWins",{...F,...Q})}z=Object.fromEntries(m.map(F=>[F.id,A(F)])),V();function W(F,Q){let lt=z[F.id],K=Zd[F.kind],gt=!lt||(K.low?Q<lt:Q>lt),ut=Ml(F,Q),St=Ml(F,lt);gt&&((F.kind==="trial"||F.kind==="drift")&&wt.set("events"+a,{...P(),[F.id]:+Q.toFixed(2)}),z[F.id]=Q,V());let mt=ut<3?`${yl[ut+1]} is ${K.show(F.medals[ut])}`:"";return{text:`${nE[ut]} ${K.show(Q)}${gt&&lt?"  NEW BEST":""}`.trim(),more:`${F.name}. ${ut?`${yl[ut]} medal. `:""}${mt}`,secs:2.4,tone:ut?1040:520,medal:ut,fresh:ut>St}}let Y=()=>{L=null,O=null,S()};return{events:m,stop:Y,get target(){return L?{x:L.route[B][0],z:L.route[B][1],name:B===L.route.length-1?"Finish":`Gate ${B+1}`}:null},get line(){if(L){let F=[...L.medals].reverse().find(Q=>U<=Q);return`\u23F1\uFE0F ${Yd(U)}   Gate ${B+1} of ${L.route.length}${F?`   ${yl[L.medals.indexOf(F)+1]} ${Yd(F)}`:""}`}if(O){let F=O.medals.find(Q=>$<Q);return`\u{1F300} ${Math.round($)} points${F?`   ${yl[O.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>m.map(F=>{let Q=z[F.id],lt=Ml(F,Q),K=Zd[F.kind];return{...F,icon:K.icon,word:K.word,medal:lt,best:Q?K.show(Q):"",want:lt<3?`${yl[lt+1]}: ${K.show(F.medals[lt])}`:"Gold won"}}),won:()=>m.filter(F=>Ml(F,z[F.id])).length,record(F,Q){let lt=m.find(gt=>gt.id===F);return W(lt,Q)},update(F,Q){let lt=m.find(mt=>mt.kind==="trial"&&Math.hypot(F.x-mt.px,F.z-mt.pz)<4.2)||null,K=lt&&lt!==et;if(et=lt,K)return L=lt,B=0,U=0,O=null,S(),{text:lt.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(L){U+=Q;let[mt,Ct]=L.route[B];if(Math.hypot(F.x-mt,F.z-Ct)<i+1){if(B++,B<L.route.length)return S(),{tone:700+B*20};let Jt=L,kt=U;return Y(),W(Jt,kt)}return U>L.medals[0]*1.6+8?(Y(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let gt=Math.hypot(F.x,F.z),ut=(Math.atan2(F.x,F.z)+l*2)%l,St=m.find(mt=>mt.kind==="drift"&&Math.abs(gt-mt.r)<i+6&&((ut-mt.from)%l+l)%l<mt.to-mt.from)||null;if(St&&!O)return O=St,$=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(O&&St===O)F.drifting&&!F.air&&($+=Math.abs(Math.sin(Ft(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*Q*10);else if(O){let mt=O,Ct=$;if(O=null,Ct>20)return W(mt,Ct)}return null}}}var fs=520,bi=300,ar=7,Sl=160,lr=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),bl={roam:{names:["woods","desert","highlands"],sky:()=>Ve.desert,seed:"free-roam",save:"",rings:[bi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Ve.coast,peak:Ve.volcano.peak}),seed:"isles",save:"-isles",rings:[bi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Ve.coast.sea.color}},Su=16761375,bu=Math.PI*2/3,rE={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*bu+.38,n*bu+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*bu+.38,n*bu+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},oE=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),El=(n,t)=>Math.floor(oE(n,t)/(Math.PI*2/3))%3;function aE(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of lr){let a=Ft(t*Math.sin(o)+e*Math.cos(o),0,bi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var lE=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=lr[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Ln={len:16,width:10,high:3,soft:2.5};function cE(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Ln.len+Ln.soft||a>Ln.width/2+Ln.soft)continue;let l=o<=Ln.len?o/Ln.len:1-(o-Ln.len)/Ln.soft;return Ln.high*l*Ft((Ln.width/2+Ln.soft-a)/Ln.soft,0,1)}return 0}function U0(n,t,e="roam",i=()=>{}){qd(n,t);let s=bl[e]||bl.roam,r=s.names,o=lE(s),a=s.save,l=(q,at)=>aE(s.rings,q,at),c=(q,at)=>cE(o,q,at),h=lr[s.lake.region]+s.lake.turn,u={x:Math.sin(h)*s.lake.far,z:Math.cos(h)*s.lake.far,r:s.lake.r},p=new Ae,m=new Ae;p.add(m),n.add(p);let g=xn(On(s.seed)),_=s.sky(),d=Xd(_,xn(5));n.add(d),n.fog=new Mr(_.fog,.0023);let x=q=>Object.assign(q,{userData:{own:!0}}),M=(q,at,tt=!1)=>{let dt=new re(q,at);return dt.receiveShadow=tt,p.add(dt),dt},E=(q,at,tt,dt)=>{let ht=new pe;return ht.setAttribute("position",new Wt(q,3)),ht.setAttribute("color",new Wt(at,3)),tt&&ht.setAttribute("uv",new Wt(tt,2)),ht.computeVertexNormals(),M(ht,x(new hi({vertexColors:!0,side:Ue,map:dt||null})),!0)};{let q=[],at=[],tt=r.map(k=>new bt(Ve[k].ground)),dt=new bt,ht=180,At=[0,40,90,150,220,290,360,440,530,s.sea?560:720],It=k=>{let Ht=(k/(Math.PI*2/3)%3+3)%3,Gt=Math.floor(Ht),te=Ht-Gt;return dt.copy(tt[Gt]),te<.06?dt.lerp(tt[(Gt+2)%3],.5-te/.12):te>.94&&dt.lerp(tt[(Gt+1)%3],.5-(1-te)/.12),[dt.r,dt.g,dt.b]},zt=(k,Ht)=>[Math.sin(k)*Ht,-.02,Math.cos(k)*Ht];for(let k=0;k<ht;k++){let Ht=k/ht*Math.PI*2,Gt=(k+1)/ht*Math.PI*2;for(let te=0;te<At.length-1;te++)for(let[Et,xe]of[[Ht,At[te]],[Gt,At[te+1]],[Gt,At[te]],[Ht,At[te]],[Ht,At[te+1]],[Gt,At[te+1]]])q.push(...zt(Et,xe)),at.push(...It(Et))}if(E(q,at),s.sea){let k=M(new js(3e3,40),x(new Tr({color:s.sea,specular:16771520,shininess:38})));k.rotation.x=-Math.PI/2,k.position.y=-1.2}}let y=(q,at,tt,dt,ht)=>{let At=[],It=[],zt=[],k=new bt(dt),Ht=0;for(let Gt=0;Gt<q.length-1;Gt++){let[te,Et]=q[Gt],[xe,qt]=q[Gt+1],ee=Math.hypot(xe-te,qt-Et),D=(qt-Et)/ee*at,T=-(xe-te)/ee*at;for(let[nt,Mt,xt,Pt]of[[te+D,Et+T,0,Ht],[te-D,Et-T,1,Ht],[xe-D,qt-T,1,Ht+ee],[te+D,Et+T,0,Ht],[xe-D,qt-T,1,Ht+ee],[xe+D,qt+T,0,Ht+ee]])At.push(nt,tt,Mt),It.push(k.r,k.g,k.b),zt.push(xt,Pt/16);Ht+=ee}E(At,It,zt,ht)},w=s.rings.map(q=>Array.from({length:145},(at,tt)=>[Math.sin(tt/144*Math.PI*2)*q,Math.cos(tt/144*Math.PI*2)*q])),v=[...w,...lr.map(q=>[[0,0],[Math.sin(q)*bi,Math.cos(q)*bi]])];v.forEach((q,at)=>{if(y(q,ar,.02+at*.002,5858432,Ds),at>=w.length)for(let tt=14;tt<bi-14;tt+=9){let[dt,ht]=q[1],At=tt/bi,It=(tt+4)/bi;y([[dt*At,ht*At],[dt*It,ht*It]],.16,.05,16774872)}});for(let q of w)y(q,.16,.05,16774872);let f=M(new js(u.r,48),x(new ci({color:s.lake.color||Ve[s.lake.place].patch,roughness:.15,metalness:.4})),!0);f.rotation.x=-Math.PI/2,f.position.set(u.x,.04,u.z);let S=new Map,P=new Map,A=new sn,L=(q,at,tt)=>Math.floor(q/tt)+","+Math.floor(at/tt),B=(q,at,tt)=>{let dt=(tt===m?"x":"w")+L(q,at,Sl);if(!S.has(dt)){let ht=new Ae;ht.userData={x:(Math.floor(q/Sl)+.5)*Sl,z:(Math.floor(at/Sl)+.5)*Sl},tt.add(ht),S.set(dt,ht)}return S.get(dt)},U=(q,at,{parent:tt=p,shadow:dt=!1,material:ht=fi}={})=>{let At=new Map;for(let It of at){let zt=B(It.x,It.z,tt);At.has(zt)||At.set(zt,[]),At.get(zt).push(It)}for(let[It,zt]of At){let k=new Ss(q,ht,zt.length);zt.forEach((Ht,Gt)=>{A.position.set(Ht.x,0,Ht.z),A.rotation.set(0,Ht.rot||0,0),A.scale.setScalar(Ht.sc||1),A.updateMatrix(),k.setMatrixAt(Gt,A.matrix)}),k.castShadow=dt,k.computeBoundingSphere(),It.add(k)}},O=r.map(()=>[[],[],[],[]]),$=r.map(q=>Ve[q].thick),et=(q,at)=>o.some(tt=>Math.hypot(q-tt.x-Math.sin(tt.dir)*24,at-tt.z-Math.cos(tt.dir)*24)<52);for(let q=-fs;q<fs;q+=21)for(let at=-fs;at<fs;at+=21){let tt=q+g()*17,dt=at+g()*17,ht=Math.hypot(tt,dt),At=g(),It=.7+g()*.7,zt=g()*7;if(ht>fs-8||ht<36||l(tt,dt).d<ar+7||Math.hypot(tt-u.x,dt-u.z)<u.r+5||et(tt,dt)||At<.3)continue;let k=El(tt,dt),Ht=At<.55?3:At<.72?0:At<.88?1:2;if(O[k][Ht].push({x:tt,z:dt,sc:It,rot:zt}),Ht===3)continue;let Gt=L(tt,dt,20);P.has(Gt)||P.set(Gt,[]),P.get(Gt).push({x:tt,z:dt,r:$[k][Ht]*It})}r.forEach((q,at)=>{let[tt,dt,ht,At,It]=_u[q](),zt=O[at][3].filter(Ht=>Math.hypot(Ht.x,Ht.z)<bi),k=O[at][3].filter(Ht=>Math.hypot(Ht.x,Ht.z)>=bi);for(let Ht of zt){let Gt=L(Ht.x,Ht.z,20);P.has(Gt)||P.set(Gt,[]),P.get(Gt).push({x:Ht.x,z:Ht.z,r:$[at][0]*Ht.sc})}U(tt,[...O[at][0],...zt],{shadow:!0}),U(tt,k,{parent:m}),U(dt,O[at][1],{shadow:!0}),U(ht,O[at][2]),At&&U(At,O[at][1],{material:us}),It&&U(It,O[at][2],{material:us})});let z=Array.from({length:360},(q,at)=>({x:Math.sin(at/360*Math.PI*2)*(fs+2),z:Math.cos(at/360*Math.PI*2)*(fs+2),rot:at/360*Math.PI*2}));U(Se([[le(.4,1.4,.4),14689836,0,.7],[le(9,.2,.1),16250094,0,1]]),z);for(let q of o){let at=Ln.width+Ln.soft*2,tt=Ln.len+Ln.soft,dt=new yi(at,tt,Math.round(at/1.25),Math.round(tt/1.25)).toNonIndexed(),ht=dt.attributes.position,At=[];for(let It=0;It<ht.count;It++){let zt=ht.getX(It),k=ht.getY(It)+tt/2,Ht=q.x+Math.sin(q.dir)*k+Math.cos(q.dir)*zt,Gt=q.z+Math.cos(q.dir)*k-Math.sin(q.dir)*zt;ht.setXYZ(It,Ht,c(Ht,Gt)+.06,Gt);let te=new bt(Math.abs(zt)>Ln.width/2||k>Ln.len?16742938:4033535);At.push(te.r,te.g,te.b)}dt.setAttribute("color",new Wt(At,3)),dt.computeVertexNormals(),M(dt,x(new hi({vertexColors:!0,side:Ue})),!0)}let V=lr.map((q,at)=>{let tt=new Ae,dt=185;for(let At of[-ar-1.2,ar+1.2]){let It=new re(new un(.6,8,.6),Ur);It.position.set(At,4,0),tt.add(It)}let ht=hs("SPEED TRAP",ar*2+3,2.2,"#11141d","#ffd21f");return ht.position.y=8,ht.material.side=Ue,tt.add(ht),tt.position.set(Math.sin(q)*dt,0,Math.cos(q)*dt),tt.rotation.y=q+Math.PI,p.add(tt),{k:at,a:q,far:dt}}),W=new Set((wt.get("wheels"+a)||[]).filter(q=>Number.isInteger(q))),Y=[];for(let[q,at]of lr.entries()){Y.push([Math.sin(at)*80,Math.cos(at)*80,1.3],[Math.sin(at)*265,Math.cos(at)*265,1.3]);let tt=at+Math.PI/3;Y.push([Math.sin(tt)*bi,Math.cos(tt)*bi,1.3]);let dt=o[q*s.ramps.length];Y.push([dt.x+Math.sin(dt.dir)*30,dt.z+Math.cos(dt.dir)*30,3.6])}for(Y.push([u.x,u.z,1.3]);Y.length<24;){let q=g()*Math.PI*2,at=90+g()*(fs-140),tt=Math.sin(q)*at,dt=Math.cos(q)*at;l(tt,dt).d>25&&!et(tt,dt)&&!(P.get(L(tt,dt,20))||[]).some(ht=>Math.hypot(ht.x-tt,ht.z-dt)<ht.r+4)&&Y.push([tt,dt,1.3])}r.forEach((q,at)=>{let tt=vu[q]();for(let dt=0;dt<200;dt++){let ht=lr[at]+(g()-.5)*1.7,At=70+g()*190,It=Math.sin(ht)*At,zt=Math.cos(ht)*At,k=l(It,zt),Ht=k.d>24&&!et(It,zt)&&Math.hypot(It-u.x,zt-u.z)>u.r+14&&!Y.some(([Et,xe])=>Math.hypot(Et-It,xe-zt)<18);for(let Et=-1;Et<=1&&Ht;Et++)for(let xe=-1;xe<=1;xe++)(P.get(L(It+Et*20,zt+xe*20,20))||[]).some(qt=>Math.hypot(qt.x-It,qt.z-zt)<9+qt.r)&&(Ht=!1);if(!Ht&&dt<199)continue;let Gt=[{x:It,z:zt,rot:Math.atan2(k.x-It,k.z-zt)}];U(tt.solid,Gt,{shadow:!0}),tt.glow&&U(tt.glow,Gt,{material:us});let te=L(It,zt,20);P.has(te)||P.set(te,[]),P.get(te).push({x:It,z:zt,r:5});break}});let F=new Qn(.35,.35,30,8,1,!0),Q=Se([[new ti(.8,.22,8,20),Su],[new li(.22,8,6),Su],...[0,1,2,3,4].map(q=>{let at=q/5*Math.PI*2,tt=le(.14,.75,.14);return tt.rotateZ(at),[tt,Su,-Math.sin(at)*.38,Math.cos(at)*.38]})]),lt=x(new Te({color:new bt(1.8,1.8,1.8),vertexColors:!0})),K=x(new Te({color:Su,transparent:!0,opacity:.22,depthWrite:!1,blending:Vn,side:Ue})),gt=Y.map(([q,at,tt],dt)=>{let ht=new Ae,At=new re(Q.clone(),lt),It=new re(F,K);return At.position.y=tt,It.position.y=tt+17,ht.add(At,It),ht.position.set(q,0,at),ht.visible=!W.has(dt),p.add(ht),{n:dt,x:q,y:tt,z:at,group:ht,spinner:At}});Q.dispose();let ut=(q,at,tt)=>{if(Math.hypot(q,at)>fs-12||et(q,at))return!1;for(let dt=-1;dt<=1;dt++)for(let ht=-1;ht<=1;ht++)if((P.get(L(q+dt*20,at+ht*20,20))||[]).some(At=>Math.hypot(At.x-q,At.z-at)<At.r+tt))return!1;return!0},St=N0(p,{...rE[bl[e]?e:"roam"],id:bl[e]?e:"roam",ring:bi,half:ar,spokes:lr,free:ut,pave:y,steel:Ur,save:a,random:xn(On(s.seed+" events")),traps:V,ramp:o[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),mt={pos:new H,t:new H(0,0,1),r:new H(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Ct={..._},Jt=new bt,kt=0,Qt=null,se=null,ft=0,Tt=null;return{id:bl[e]?e:"roam",roam:!0,S:[mt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Ct,biomeName:r[0],placeAt:q=>r[El(q.x,q.z)],world:p,sky:d,extra:m,wheels:gt,found:W,roads:v,lake:u,edge:fs,heightAt:c,events:St,count:()=>`${W.size}/${gt.length} wheels, ${St.won()}/${St.events.length} events`,surface(q){kt=El(q.x,q.z);let at=Math.hypot(q.x-u.x,q.z-u.z)<u.r,tt=Ve[r[kt]];mt.patch=at||l(q.x,q.z).d>ar+.5&&Math.hypot(q.x,q.z)>18,Ct.grip=at?s.lake.grip:tt.patchName==="ice"?4.2:tt.grip,Ct.patchName=at?s.lake.word:tt.patchName==="ice"?"snow":tt.patchName,Ct.dust=tt.dust},near(q,at){let tt=[],dt=Math.floor(q/20),ht=Math.floor(at/20);for(let At=-1;At<=1;At++)for(let It=-1;It<=1;It++){let zt=P.get(`${dt+At},${ht+It}`);zt&&tt.push(...zt)}return tt},nearestRoad:(q,at)=>l(q,at),update(q,at){let tt=St.update(q,at);for(let ht of gt)!W.has(ht.n)&&Math.hypot(ht.x-q.x,ht.z-q.z)<3.2&&Math.abs(q.y+1-ht.y)<3&&(W.add(ht.n),wt.set("wheels"+a,[...W]),ht.group.visible=!1,tt={text:W.size===gt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${W.size}/${gt.length}`,secs:2,tone:880});let dt=Math.round(Math.hypot(q.vx,q.vz)*3.6);for(let ht of V){let At=q.x*Math.sin(ht.a)+q.z*Math.cos(ht.a),It=Math.abs(q.x*Math.cos(ht.a)-q.z*Math.sin(ht.a));if(Qt&&It<ar+1&&(Qt[ht.k]-ht.far)*(At-ht.far)<0&&dt>40){let zt=wt.get("trap"+a+ht.k)||0;dt>zt&&wt.set("trap"+a+ht.k,dt),tt=St.record("trap"+ht.k,dt)}}if(Qt=V.map(ht=>q.x*Math.sin(ht.a)+q.z*Math.cos(ht.a)),q.air&&!se&&(se={x:q.x,z:q.z,t:0}),se&&q.air&&(se.t+=at),se&&!q.air){let ht=Math.round(Math.hypot(q.x-se.x,q.z-se.z));if(se.t>.45&&ht>=5){let At=wt.get("jump"+a)||0;ht>At&&wt.set("jump"+a,ht),tt=St.record("jump",ht)}se=null}return tt},moved(){Qt=null,se=null,St.stop()},frame(q,at){ft+=at;let tt=Ve[r[El(q.x,q.z)]].air;tt!==Tt&&(Tt=tt,i(tt));for(let dt of gt)dt.spinner.rotation.y=ft*2+dt.n;for(let dt of S.values())dt.visible=Math.hypot(dt.userData.x-q.x,dt.userData.z-q.z)<430;n.fog.color.lerp(Jt.set(Ve[r[El(q.x,q.z)]].fog),Math.min(1,at*1.5))}}}var hE="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",F0=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>hE[n%32]).join(""),Jd=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Kd="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",R2=new RegExp(`^(?:roam|roam-isles|${Kd})$`);var Fr=40,uE=.045;function O0(n,t,e){let i=new Map,s=new H;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let p=new Float32Array(Fr*12),m=new Float32Array(Fr*16),g=[];for(let M=0;M<Fr-1;M++)for(let E of[0,2]){let y=M*4+E;g.push(y,y+1,y+5,y,y+5,y+4)}let _=new pe;_.setIndex(g),_.setAttribute("position",new Ye(p,3)),_.setAttribute("color",new Ye(m,4));let d=new re(_,new Te({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));d.frustumCulled=!1,n.add(d);let x={tag:c,dot:h,text:u,ribbon:d,geo:_,pos:p,col:m,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=uE,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Fr-1&&l.trail.shift());let p=[...l.trail,c],m=new bt(c.colour);for(let g=0;g<Fr;g++){let _=p[Math.max(0,g-(Fr-p.length))],d=Ft((g-(Fr-p.length))/p.length,0,1),x=2.2,M=_.x-Math.sin(_.h)*x,E=_.z-Math.cos(_.h)*x,y=.3+d*.55,w=Math.cos(_.h)*y,v=-Math.sin(_.h)*y;l.pos.set([M-w,_.y+.75,E-v,M+w,_.y+.75,E+v,M,_.y+.45,E,M,_.y+1.15,E],g*12);for(let f=0;f<4;f++)l.col.set([m.r,m.g,m.b,d*.8],(g*4+f)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let p of i.keys())l.some(m=>m.id===p)||o(p);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let p of l){let m=i.get(p.id)||r(p.id);a(m,p,h),s.set(p.x,p.y+2.7,p.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),d=s.x/(_*u*t.aspect),x=g?-1:s.y/(_*u),M=g?"\u25BC ":d<-.92?"\u25C0 ":d>.92?"\u25B6 ":"";d=Ft(d,-.86,.86),x=Ft(x,-.62,.7),m.tag.style.transform=`translate(-50%,-100%) translate(${((d+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let E=Math.hypot(p.x-c.x,p.z-c.z),y=`${M}${p.name} ${E<100?Math.round(E):Math.round(E/10)*10} m`;y!==m.said&&(m.said=y,m.text.textContent=y),m.dot.style.background=p.colour,m.tag.style.opacity=E<9&&!M?.35:1}}}}var B0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",z0=280,Ns={go:.15,side:.25,turn:.06,high:.3};function jd(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(z0,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],m=h%1,g=Ze(u[0],p[0],m),_=Ze(u[1],p[1],m),d=Ze(u[2],p[2],m),x=u[3]+tn(u[3],p[3])*m,M=1/0,E=o;for(let L=Math.max(0,o-10);L<=Math.min(i.length-1,o+45);L++){let B=(i[L].pos.x-g)**2+(i[L].pos.z-d)**2;B<M&&(M=B,E=L)}o=E;let y=i[o],w=g-y.pos.x,v=d-y.pos.z,f=w*y.r.x+v*y.r.z,S=Ft(Math.round(((o-s)*Pn+w*y.t.x+v*y.t.z-a)/Ns.go),0,255);a+=S*Ns.go;let P=_-y.pos.y-In(y,f)-(w*y.t.x+v*y.t.z)*fE(i,o),A=S*65536+Ft(Math.round(f/Ns.side)+32,0,63)*1024+Ft(Math.round(tn(Math.atan2(y.t.x,y.t.z),x)/Ns.turn)+16,0,31)*32+Ft(Math.round(P/Ns.high),0,31);for(let L of[262144,4096,64,1])l+=B0[Math.floor(A/L)%64]}return l}var fE=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/Pn:0;function Qd(n,t,e){if(n.length%4||n.length<40||n.length>z0*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+B0.indexOf(u),0);o+=Math.floor(c/65536)*Ns.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ns.side,turn:(Math.floor(c/32)%32-16)*Ns.turn,high:c%32*Ns.high})}let a=(l,c,h)=>{let[u,p,m,g]=[c-1,c,c+1,c+2].map(_=>r[Ft(_,0,r.length-1)][l]);return p+.5*h*(m-u+h*(2*u-5*p+4*m-g+h*(3*(p-m)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),p=h-u,m=Ft(s+a("gone",u,p)/Pn,0,i.length-1.001),g=Math.floor(m),_=m-g,d=i[g],x=i[g+1],M=Ft(a("side",u,p),-8,8),E=Math.atan2(d.t.x,d.t.z),y=w=>Ze(d.pos[w]+d.r[w]*M,x.pos[w]+x.r[w]*M,_);return[y("x"),Ze(d.pos.y,x.pos.y,_)+In(d,M)+Math.max(0,Ze(r[u].high,r[u+1].high,p)),y("z"),E+tn(E,Math.atan2(x.t.x,x.t.z))*_+Ze(r[u].turn,r[u+1].turn,p)]})}var dE=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},Au=n=>Object.assign(new $a(n),{onBeforeCompile:dE}),pE=(n,t)=>new Te({color:new bt(n).multiplyScalar(t)}),k0=Au({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Eu=Au({color:14278374,metalness:1,roughness:.18}),mE=new ci({color:1316379,metalness:.2,roughness:.6}),gE=new ci({color:1052948,roughness:.85}),xE=pE(16773583,2.3),_E=new ci({color:14100014,roughness:.4});function wu(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=lu.clamp((t-r)/(a-r),0,1),p=a-r,m=(l-s)/Math.max(.001,a-i)*p,g=(h-o)/Math.max(.001,c-r)*p,_=u*u,d=_*u;return(2*d-3*_+1)*o+(d-2*_+u)*m+(-2*d+3*_)*l+(d-_)*g}}var Re=-2.16,rn=2.3,V0={Comet:{width:[[Re,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[rn,.8]],shoulder:[[Re,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[rn,.47]],deck:[[Re,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[rn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Re,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[rn,.96]],shoulder:[[Re,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[rn,.72]],deck:[[Re,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[rn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Re,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[rn,.6]],shoulder:[[Re,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[rn,.4]],deck:[[Re,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[rn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Re,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[rn,1]],shoulder:[[Re,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[rn,.8]],deck:[[Re,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[rn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Re,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[rn,.72]],shoulder:[[Re,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[rn,.52]],deck:[[Re,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[rn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},vE=n=>({width:wu(n.width),shoulder:wu(n.shoulder),deck:wu(n.deck)}),Or=.46,Tu=[[1.36,.99],[-1.32,1.05]];function yE(n){let t=.32;for(let[e]of Tu){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Or+Math.sqrt(s*s-i*i)))}return t}function ME({width:n,shoulder:t,deck:e},i){let s=n(i),r=yE(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Xo(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,p)=>{for(let m=e;m<=i;m++)r.push(n[p][m][0]*c,n[p][m][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let p=0;p<a-1;p++){let m=h+u*a+p,g=m+1,_=m+a,d=_+1;c>0?o.push(m,g,_,g,d,_):o.push(m,_,g,g,_,d)}}let l=new pe;return l.setAttribute("position",new Wt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function H0(n,t,e){let i=new ai([...n.map(([r,o])=>new pt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new pt(-r,o))]),s=new wr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function G0(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Le().compose(new H(i,s,r),new Pi().setFromEuler(new xi(o,a,l)),new H(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Vo(e)]))}}}var ve=(n,t,e)=>new un(n,t,e),Us=(n,t,e=16,i=n)=>new Qn(n,i,t,e),SE={};function bE(n){let t=V0[n],e=vE(t),{width:i,deck:s}=e,r=G0(),o=[];for(let v=0;v<=72;v++)o.push(Re+(rn-Re)*v/72);let a=o.map(v=>ME(e,v));r.add("trim",Xo(a,o,0,3)),r.add("paint",Xo(a,o,3,9)),r.add("paint",H0(a[0],Re,!1)),r.add("paint",H0(a.at(-1),rn,!0));let l=wu(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let f=l(v),S=s(v)-.02,P=Math.max(0,f-S),A=Math.min(1,P/.5);return[[.86-.06*A,S],[.84-.26*A,S+P*.9],[(.84-.26*A)*.86,S+P*.975],[0,S+P]]});r.add("glass",Xo(h,c,0,1)),r.add("paint",Xo(h,c,1,2));let u=t.front-.72;r.add("paint",Xo(h,c,2,3,v=>v>t.glassTail&&v<u)),r.add("glass",Xo(h,c,2,3,v=>v<=t.glassTail||v>=u));for(let v of[-1,1]){let f=Math.max(t.glassTail+.1,-.62),S=s(f);r.add("paint",ve(.05,l(f)-S,.11),v*.71,(l(f)+S)/2-.02,f,0,0,v*.42);for(let P of[-.62,.62])r.add("trim",ve(.012,.42,.018),v*(i(P)+.003),.66,P,0,0,v*-.04);r.add("chrome",ve(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let p=i(2.2),m=s(rn)-.43;if(r.add("trim",ve(p*1.85,.05,.24),0,.29,2.2),r.add("trim",ve(p*1.1,.1+m*.7,.05),0,.38+m*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",ve(p*1.8,.2,.04),0,s(rn)-.13,2.3);for(let v of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",Us(.115,.05,18),v,s(rn)-.13,2.32,Math.PI/2),r.add("head",Us(.09,.05,18),v,s(rn)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",ve(.74,.014,.03),0,s(rn)+v,2.325)}else if(n==="Wisp")r.add("head",ve(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",ve(.56,.04,.24),v*p/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",ve(.46,.045,.085),v*p/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",ve(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let P=0;P<3;P++)r.add("trim",ve(.05,.035,.5),v*(i(-.9)-.06+P*.012),.56+P*.085,-.9,.12);let f=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",ve(.2,.035,.05),v*(S-.14),f-.03,t.front-.28),r.add("paint",ve(.14,.085,.1),v*S,f,t.front-.28,0,v*.2)}let g=i(Re),_=s(Re)-.16;if(r.add("trim",ve(g*1.8,.26,.05),0,_-.02,Re-.015),n==="Badger")for(let v of[-1,1])for(let f of[0,.15])r.add("brake",Us(.075,.05,16),v*(g-.2),_-.08+f,Re-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let f=0;f<3;f++)r.add("brake",ve(.15,.16,.04),v*(g-.2-f*.2),_,Re-.045);else{if(r.add("brake",ve(g*1.67,.085,.04),0,_+.02,Re-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",ve(.3,.05,.04),v,_-.08,Re-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",Us(.07,.05,16),v*.62,_-.1,Re-.04,Math.PI/2)}r.add("chrome",ve(.44,.12,.02),0,_-.085,Re-.05),r.add("trim",ve(.34,.05,.02),0,_-.085,Re-.055),r.add("trim",ve(1.7,.14,.3),0,.36,Re+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",ve(.035,.13,.36),v,.31,Re);for(let v of[-.55,.55])r.add("chrome",Us(.095,.2),v,.47,Re-.04,Math.PI/2),r.add("trim",Us(.068,.02),v,.47,Re-.145,Math.PI/2);for(let[v,f]of Tu)for(let S of[-1,1])r.add("trim",Us(.25,.04,20),S*(f+.08),Or,v,0,0,Math.PI/2),r.add("caliper",ve(.07,.14,.2),S*(f+.125),Or+.15,v);if(n==="Comet"){let v=new ai;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let f=new ws(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});f.translate(0,0,-1.04),f.rotateY(-Math.PI/2),r.add("paint",f,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",ve(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",ve(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",ve(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",ve(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ve(1,.05,.09),0,1.57,.02);for(let f of[-.36,-.12,.12,.36])r.add("trim",ve(.19,.14,.09),f,1.65,.02),r.add("head",ve(.14,.09,.02),f,1.65,.07);for(let f of[-1,1])r.add("trim",ve(.36,.32,.04),f*1.02,.3,-1.92);let v=new ti(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[f]of Tu)for(let S of[-1,1])r.add("trim",v,S*(i(f)-.01),Or-.02,f)}else if(n==="Thumper"){let v=(f,S,P)=>{for(let A of[-1,1])for(let L=0;L<16;L++){let B=f+(S-f)*L/16,U=f+(S-f)*(L+1)/16,O=P(B),$=P(U);r.add("trim",ve(.2,.012,Math.hypot(U-B,$-O)+.012),A*.2,(O+$)/2+.034,(B+U)/2,-Math.atan2($-O,U-B))}};v(t.front,rn-.06,s),v(t.glassTail,u,f=>l(f)-.03),r.add("paint",ve(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ve(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ve(2,.07,.26),0,s(Re)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ve(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",ve(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",ve(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else{let v=new ai;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let f=new ws(v,{depth:.05,bevelEnabled:!1});f.translate(0,0,-.025),f.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",f,S*.9,.96,-1.65),r.add("paint",Us(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let d=[[.27,-.2],[.4,-.22],[.455,-.17],[Or,-.08],[Or,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,f])=>new pt(v,f)),x=new Xa(d,24);x.rotateZ(Math.PI/2);let M=G0(),E=t.spokes,y=new ti(.29,.035,8,24);y.rotateY(Math.PI/2);for(let v of[-1,1]){M.add("rim",y,v*.19);for(let f=0;f<E*2;f++){let S=(Math.floor(f/2)/E+(f%2?.2:-.2)/E)*Math.PI*2;M.add("rim",ve(.035,.27,.15/E+.006),v*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}M.add("rim",Us(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let w=(v,f)=>{let S=new Qs(v,f,12,1,!0);return S.translate(0,f/2,0),S.rotateX(-Math.PI/2),S};return{lamp:_,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var W0=(n,t)=>new Te({color:new bt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Vn,depthWrite:!1,side:Ue}),EE=W0(16742942,1.8),wE=W0(4175103,2.6),TE=new Li({map:Ps(),color:16722462,transparent:!0,opacity:0,blending:Vn,depthWrite:!1});function X0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Au({color:t,metalness:.75,roughness:.24,envMap:Eu.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}function cr(n=15659509,t=!1,e="Comet"){let i=V0[e],s=SE[e]||=bE(e),r=new Ae,o=new Ae;r.add(o);let a=new Ae;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=Au({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new ci({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:mE,glass:k0,chrome:Eu,head:xE,brake:c,caliper:_E};for(let[_,d]of Object.entries(s.body)){let x=new re(d,h[_]);x.castShadow=_==="paint"||_==="trim",x.receiveShadow=_==="paint",a.add(x)}let u=[],p=[];for(let[_,d]of Tu)for(let x of[-1,1]){let M=new Ae,E=new Ae;M.position.set(x*d,Or*i.wheel,_),M.scale.setScalar(i.wheel),M.add(E);let y=new re(s.tyre,gE);y.castShadow=!0;let w=new re(s.rim,Eu);p.push(w),E.add(y,w),r.add(M),u.push({hub:M,spin:E,front:_>0})}let m=[];for(let _ of[-.55,.55]){let d=new Ae;d.position.set(_,.47,Re-.14),d.visible=!1,d.add(new re(s.flameOuter,EE),new re(s.flameInner,wE)),a.add(d),m.push(d)}let g=new Vi(TE.clone());if(g.position.set(0,s.lamp,Re-.12),g.scale.set(2.6,.7,1),g.visible=!1,a.add(g),t){let _=new Te({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(d=>{d.isMesh&&(d.material=_,d.castShadow=d.receiveShadow=!1)})}return r.userData={body:o,wheels:u,rims:p,flames:m,halo:g,skin:l,brake:c,shiny:[l,k0,Eu]},r}var ds={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},wl={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},tp={Bronze:1,Silver:2,Gold:3},Br=()=>{let n=wt.get("tour");return n&&typeof n=="object"?n:{}},q0=(n,t)=>{let e=tp[n]||0;e>(wt.get("rank")||0)&&wt.set("rank",e);let i=Br();t.startsWith("tour-")&&e>(i[t]||0)&&wt.set("tour",{...i,[t]:e})},ep=n=>Object.keys(tp).find(t=>tp[t]===n)||"",AE=()=>(wt.get("wheels")?.length||0)+(wt.get("wheels-isles")?.length||0),np=n=>{let t=ds[n].need;if(!t)return!0;let e=Object.values(Br());return AE()>=t.wheels||t.medal&&(wt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},$0=n=>{let t=ds[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var ip=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Y0(n){return ip.map(t=>{let e=cr(t.paint,!1,t.body);return n.add(e),{...t,car:e,times:[],i:0,x:0,z:0}})}function Z0(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*Pn));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*Pn));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+Pn/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s]}}function Ru(n,t,e,i=0){let{S:s}=t,r=(i-t.start)/(t.finish-t.start),o=Ft((.95-r)/.15,0,1);for(let a of n){if(e===0)a.clock=0,a.i=t.start;else{let l=(a.i-i)*Pn,c=Math.sign(l)*Ft((Math.abs(l)-30)/1500,0,.06);a.clock+=e*(1-c*o)*(a.form||1)}Cu(a,t)}}function Cu(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=Ft((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),l=Ft(n.lane*(1-Math.min(1,i/6)*.6)+r.curve*180,-5.5,5.5);n.x=r.pos.x+(o.pos.x-r.pos.x)*a+r.r.x*l,n.z=r.pos.z+(o.pos.z-r.pos.z)*a+r.r.z*l,n.car.position.set(n.x,r.y+(o.y-r.y)*a*(o.lift<r.lift?0:1)+In(r,l),n.z),n.car.rotation.z=Math.atan(r.bank),n.car.rotation.y=Math.atan2(r.t.x,r.t.z);for(let c of n.car.userData.wheels)c.spin.rotation.x=i*40}var ii=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"}],Tl={Relaxed:.93,Normal:1,Expert:1.05},J0=[10,7,5,3],zr="You",sp=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([zr,...ip.map(e=>e.name)].map(e=>[e,0])),last:[]}),Iu=n=>`tour-${ii[n.k].tracks[n.race]}${ii[n.k].how||""}`,qo=n=>n.race>=ii[n.k].tracks.length,RE={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function K0(n,t){let[e,i]=RE[t.medal],s=xn(On(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Tl[n.level]}function j0(n,t){t.forEach((e,i)=>{n.points[e]+=J0[i]}),n.last=t,n.race++,wt.set("cupNow",qo(n)?null:n)}var rp=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:J0[n.last.indexOf(t)]||0})),kr=()=>{let n=wt.get("cups");return n&&typeof n=="object"?n:{}};function Q0(n,t){let e=kr(),i=ii[n.k].name;t<(e[i]||9)&&wt.set("cups",{...e,[i]:t})}function Pu(){let n=wt.get("cupNow"),t=n&&ii[n.k]&&Tl[n.level]&&sp(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||qo(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var op={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function tx(n){let t=kr(),e=Pu();return ii.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?Nr(ni[u-1][1]):Ve[ni[u-1][1]]).emoji} ${ni[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${op[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var ex=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],CE=[14723374,12174550,12154431];function nx(n){let t=null,e=0,i=new H;function s(){t=new Ae,ex.slice(0,3).forEach(({x:r,h:o},a)=>{gn(3.7,o,5.6,1778227,r,o/2,0,t),gn(3.8,.12,5.7,CE[a],r,o-.04,0,t);let l=hs(String(a+1),2.4,Math.min(1.2,o*.8),"#1b2233");l.position.set(r,o/2,2.83),t.add(l)}),n.add(t)}return{show(r,o){t||s();let a=r.S[r.start],l=Math.atan2(a.t.x,a.t.z)+Math.PI;t.position.set(a.pos.x-a.t.x*14,a.y,a.pos.z-a.t.z*14),t.rotation.y=l,t.visible=!0,i.copy(t.position),e=0;let c=null;return o.forEach(({me:h,car:u},p)=>{let{x:m,h:g,z:_=0}=ex[p],d=new H(m,g+.02,_).applyAxisAngle(new H(0,1,0),l).add(t.position);h?c={x:d.x,y:d.y,z:d.z,h:l}:(u.position.copy(d),u.rotation.set(0,l,0),u.visible=!0)}),c},hide(){t&&(t.visible=!1)},film(r,o){e+=o*.28;let a=t.rotation.y+Math.sin(e)*.75,l=r.aspect<1?22:13.5;r.position.set(i.x+Math.sin(a)*l,i.y+4.3,i.z+Math.cos(a)*l),r.lookAt(i.x,i.y+(r.aspect<1?.2:1.1),i.z)}}}var Al=20,Lu=["TV","Chase","Low","Above","Free"],ix=["roadside","low","roadside","above","front","roadside","chase","circle"],ox=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock)],sx=10,rx=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function ax(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,p=0,m=0,g=new H,_=new H;function d(y,w,v){let f=Math.max(0,w),S=1/0;for(let P=f;P<=Math.min(t.n,v);P++){let A=t.S[P].pos,L=(A.x-y[0])**2+(A.z-y[2])**2;L<S&&(S=L,f=P)}return f}let x=(y,w=y.i)=>{let v=t.S[w];return(y.x-v.pos.x)*v.r.x+(y.z-v.pos.z)*v.r.z};function M(y){let w=n.position,v=d([w.x,0,w.z],y.i-10,y.i+10),f=t.S[v],S=x(w,v),P=S-Ft(S,-he-.3,he+.3);w.x-=f.r.x*P,w.z-=f.r.z*P,w.y=Math.max(w.y,f.y+In(f,S)+.5)}function E(y,w,v){h-=v;let f=c==="roadside"&&y.i>m&&Math.hypot(g.x-y.x,g.z-y.z)>46;if(h>0&&!f)return c;let S=P=>t.S.slice(y.i,y.i+P).some(A=>A.tunnel);if(c=ix[l++%ix.length],h=4.2+l*7%5*.4,u=y.h,c==="roadside"){let P=y.i+Math.round(Ft(w*1.5,24,88)/Pn),A=l%4<2?1:-1,L=0,B=0;for(let U=0;U<24&&!B;U++){let O=P+(U>>1)*2,$=U%2?-A:A;!t.beside.some(([et,z,V])=>z===$&&Math.abs(et-O)<=V)&&!t.S.slice(Math.max(0,O-30),O+4).some(et=>et.lift)&&(L=O,B=$)}if(!B||L>t.n-3||S(L-y.i+14))c="low";else{let U=t.S[L],O=B*(he+2.6);g.set(U.pos.x+U.r.x*O,U.pos.y+In(U,O)+1.8+l%3*.9,U.pos.z+U.r.z*O),m=L,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Al)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Ft(y,0,this.length),a=0,h=0;let w=Math.floor(r*Al);o=i?i[w][0]:d(e[w],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,w){let v=Math.min(e.length-2,Math.floor(r*Al)),f=Ft(r*Al-v,0,1),S=V=>e[Ft(V,0,e.length-1)],[P,A,L,B]=[v-1,v,v+1,v+2].map(S),U=Math.hypot(L[0]-A[0],L[2]-A[2])>12;y.x=U?A[0]:rx(P[0],A[0],L[0],B[0],f),y.z=U?A[2]:rx(P[2],A[2],L[2],B[2],f),y.y=U?A[1]:Ze(A[1],L[1],f),y.h=A[3]+tn(A[3],L[3])*f;let O=r>=this.length||U?0:Al;if(y.vx=(L[0]-A[0])*O,y.vz=(L[2]-A[2])*O,!i)return y.i=o=d(A,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let $=i[v],et=i[v+1]||$,z=V=>Ze($[V],et[V],f);return y.i=$[0],y.drifting=!!$[1],y.boost=$[2],y.air=!!$[3],y.steer=z(4),y.charge=$[5],y.lead=z(6),w.roll=z(7),w.pitch=z(8),w.y=z(9),y.drifting&&(y.h-=y.steer*.2),$.slice(sx).map((V,W)=>z(sx+W))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,w){let v=Math.hypot(y.vx,y.vz),f=n.aspect<1?1.35:1;u+=tn(u,y.h)*(1-Math.exp(-7*w)),p+=w*.3;let S=(L,B,U)=>n.position.set(y.x+Math.sin(L)*B*f,y.y+U,y.z+Math.cos(L)*B*f),P=50;_.set(y.x,y.y+.8,y.z);let A=this.shot==="TV"?E(y,v,w):this.shot.toLowerCase();if(A==="roadside")n.position.copy(g),P=Ft(Math.atan(5.5*f/Math.max(4,g.distanceTo(_)))*115,12,62);else if(A==="chase")S(u+Math.PI,7.4,2.7),_.y+=.5,P=62;else if(A==="low")S(u+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,P=66;else if(A==="front")S(u+.35,6.4,1.3),P=56;else if(A==="above")S(u+Math.PI*.85,19,15),P=44;else if(A==="circle")S(p,9.5,2.6),P=52;else{let{yaw:L,up:B,far:U}=this.free,O=Math.cos(B)*U;n.position.set(y.x+Math.sin(L)*O,y.y+.7+Math.sin(B)*U,y.z+Math.cos(L)*O)}["chase","low","front","circle"].includes(A)&&M(y),n.lookAt(_),n.fov=P,n.updateProjectionMatrix()}}}async function lx(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(m=>s.toBlob(m,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(m){if(m.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var si=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),hx=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Xn=()=>hx(new Date),IE=()=>{let n=new Date;return n.setDate(n.getDate()-1),hx(n)};function ap(){let n=wt.get("streak");return n&&(n.day===Xn()||n.day===IE())?n.n|0:0}function ux(){let n=wt.get("streak");if(n?.day===Xn())return n.n|0;let t=ap()+1;return wt.set("streak",{day:Xn(),n:t}),t}function fx(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function dx(n){let t=new RegExp(`^#race=(${Kd}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function lp(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function px(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var $o={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},cx=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function mx({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",m=[`\u{1F525} ${cx(l,"drift boost")}`,c?`\u{1F4A5} ${cx(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${$o[r||""]} ${si(s)}, ${o} place`,a.map(g=>$o[g]).join(""),m.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var _x=n=>{let t=wt.get(n);return t&&typeof t=="object"?t:{}},Yo=_x("stats"),Nu=_x("goals"),Rl=!1;function Uu(){let n=Xn();return Nu.day!==n&&(Nu={day:n,n:{},done:[]}),Nu}function fn(n,t=1){let e=Uu();Yo[n]=(Yo[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Rl=!0}function Cl(n,t){let e=Uu();t>(Yo[n]||0)&&(Yo[n]=t,Rl=!0),t>(e.n[n]||0)&&(e.n[n]=t,Rl=!0)}function Zo(){Rl&&(Rl=!1,wt.set("stats",Yo),wt.set("goals",Nu))}var Je=n=>Yo[n]||0,hr=n=>n===1?"":"s",gx=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${hr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${hr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${hr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${hr(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${hr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${hr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${hr(n)} in free roam events`,[1,2]],...Object.entries(Ve).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${hr(e)} in ${t.label}`,[1,2]])];function Fu(){let n=Uu(),t=xn(On("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=gx[Math.floor(t()*gx.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function cp(){let n=Fu().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Uu().done.push(t.i),fn("stars");return n.length&&Zo(),n}var Hr=()=>Math.floor(Je("stars")),PE=()=>(wt.get("wheels")?.length||0)+(wt.get("wheels-isles")?.length||0),Du=(n,t=1)=>Object.entries(Br()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,xx=()=>Object.values(kr()).filter(n=>n===1).length,LE=[["\u{1F3C1}","First Finish","Finish a race",()=>Je("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Je("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Je("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Je("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Je("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Je("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Je("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Je("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>Je("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Je("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>Je("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${ni.length} tracks`,()=>Du(""),ni.length],["\u{1F947}","Golden",`Win gold on all ${ni.length} tracks`,()=>Du("",3),ni.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Du("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Du("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",xx,1],["\u{1F451}","Clean Sweep",`Win all ${ii.length} cups`,xx,ii.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",PE,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(wt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Je("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Je("stars"),30]],Ou=()=>LE.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function hp(){let n=wt.get("badges")||[],t=Ou().filter(e=>e.won&&!n.includes(e.name));return t.length&&wt.set("badges",[...n,...t.map(e=>e.name)]),t}function vx(){wt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of wt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=wt.get(e);i?.path&&wt.set(e,{time:i.time,splits:i.splits})}}var DE={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Il=[56,20,56],up=700,yx=[44,22,44],NE=120,fp=30,dp=1400;function Mx(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(W,Y)=>{let F=Math.random()*Math.PI*2,Q=4+Math.random()*7;i.set([Math.cos(F)*Q,Math.sin(F)*Q*.65,Y],W*3)};for(let W=0;W<70;W++)r(W,-5-Math.random()*40);let o=new pe;o.setAttribute("position",new Ye(s,3));let a=new Js({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new br(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:NE},()=>{let W=new Vi(new Li({map:Ps(),transparent:!0,depthWrite:!1}));return W.visible=!1,n.add(W),{m:W,life:0,max:1,v:new H,grow:0,alpha:1}}),h=new yi(.38,1);h.rotateX(-Math.PI/2);let u=new Ss(h,new Te({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),dp);u.frustumCulled=!1,u.count=0,n.add(u);let p=[null,null],m=new sn,g=new H,_=new Float32Array(fp*6),d=new pe;d.setAttribute("position",new Ye(_,3));let x=new br(d,new Js({color:new bt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Vn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:fp},()=>({p:new H,v:new H,life:0})),E=0,y=0,w=0,v=420,f=Float32Array.from({length:v*4},()=>Math.random()),S=new Float32Array(v*3),P=new pe;P.setAttribute("position",new Ye(S,3));let A=new bs({map:Ps(),transparent:!0,depthWrite:!1,opacity:.85}),L=new Ks(P,A);L.frustumCulled=!1,L.visible=!1,n.add(L);let B=null,U=0,O=new Float32Array(up*6),$=new pe;$.setAttribute("position",new Ye(O,3));let et=new br($,new Js({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));et.frustumCulled=!1,et.visible=!1,n.add(et);let z=!1,V=(W,Y)=>(W%Y+Y)%Y;return{air(W){if(z=W==="rain",B=DE[W]||null,!B)return;let[Y,F,,,Q,lt]=B;A.color.set(Y).multiplyScalar(lt?2:1),A.size=F*2,A.blending=lt?Vn:sr,A.needsUpdate=!0,P.setDrawRange(0,Q)},drift(W,Y,F,Q){if(et.visible=z&&F,U+=W,et.visible){let mt=Q?up*.4:up,Ct=[Y.x,Y.y+3,Y.z];$.setDrawRange(0,mt*2);for(let Jt=0;Jt<mt;Jt++){let kt=f[Jt*2%f.length],Qt=f[(Jt*2+1)%f.length],se=f[Jt*3%f.length],ft=25+kt*8,Tt=[kt*97+U*4,Qt*61-U*ft,se*83+U*1.5];for(let q=0;q<3;q++)Tt[q]=Ct[q]+V(Tt[q]-Ct[q],yx[q])-yx[q]/2;O.set([Tt[0],Tt[1],Tt[2],Tt[0]-.13,Tt[1]+.85,Tt[2]-.05],Jt*6)}$.attributes.position.needsUpdate=!0}if(L.visible=!!B&&F,!L.visible)return;let[,,lt,K,gt,,ut=0]=B,St=[Y.x,Y.y+2,Y.z];for(let mt=0;mt<gt;mt++){let Ct=f[mt*4],Jt=f[mt*4+1],kt=f[mt*4+2],Qt=.7+f[mt*4+3]*.6,se=[Ct*Il[0]+U*ut*Qt+Math.sin(U*Qt+Ct*40)*K,Jt*Il[1]-U*lt*Qt,kt*Il[2]+Math.cos(U*Qt*.8+kt*40)*K];for(let ft=0;ft<3;ft++)S[mt*3+ft]=St[ft]+V(se[ft]-St[ft],Il[ft])-Il[ft]/2}P.attributes.position.needsUpdate=!0},puff(W,Y,F,Q,lt=0,K=1,gt=0,ut=.7,St=2,mt=.6,Ct=.65){let Jt=c[E++%c.length];Jt.m.position.set(W,Y,F),Jt.m.scale.setScalar(mt),Jt.m.material.color.set(Q),Jt.m.visible=!0,Jt.v.set(lt,K,gt),Jt.life=Jt.max=ut,Jt.grow=St,Jt.alpha=Ct},mark(W,Y,F,Q){g.set(Y,F+.06,Q);let lt=p[W];if(!lt||lt.distanceTo(g)>6){p[W]=g.clone();return}let K=lt.distanceTo(g);K<.7||(m.position.copy(lt).lerp(g,.5),m.lookAt(g),m.scale.set(1,1,K*1.05),m.updateMatrix(),u.setMatrixAt(y++%dp,m.matrix),u.count=Math.min(y,dp),u.instanceMatrix.needsUpdate=!0,lt.copy(g))},lift(){p[0]=p[1]=null},spark(W,Y,F,Q,lt){let K=M[w++%fp];K.p.set(W,Y,F),K.v.set(Q+(Math.random()-.5)*9,2+Math.random()*5,lt+(Math.random()-.5)*9),K.life=.25+Math.random()*.3},clear(){c.forEach(W=>{W.life=0,W.m.visible=!1}),M.forEach(W=>W.life=0),y=u.count=0,this.lift()},streak(W,Y,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let Q=0;Q<70;Q++){i[Q*3+2]+=Y*W*1.4,i[Q*3+2]>-3&&r(Q,-35-Math.random()*10);let lt=i[Q*3],K=i[Q*3+1],gt=i[Q*3+2];s.set([lt,K,gt,lt,K,gt-Y*.06],Q*6)}o.attributes.position.needsUpdate=!0}},update(W){for(let Y of c)Y.life<=0||(Y.life-=W,Y.m.position.addScaledVector(Y.v,W),Y.m.scale.addScalar(Y.grow*W),Y.m.material.opacity=Math.max(0,Y.life/Y.max)*Y.alpha,Y.m.visible=Y.life>0);M.forEach((Y,F)=>{Y.life>0&&(Y.life-=W,Y.v.y-=22*W,Y.p.addScaledVector(Y.v,W));let Q=Y.life>0?.025:0;_.set([Y.p.x,Y.p.y,Y.p.z,Y.p.x-Y.v.x*Q,Y.p.y-Y.v.y*Q,Y.p.z-Y.v.z*Q],F*6)}),d.attributes.position.needsUpdate=!0}}}function Sx(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(m,g,_,d)=>{t.save(),t.translate(m,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+d.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(m,g,_){let d=E=>i/2-(E-m.x)*h,x=E=>s/2-(E-m.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(d(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[E,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=E,t.strokeStyle=y;for(let w of c.roads)t.beginPath(),w.forEach(([v,f],S)=>S?t.lineTo(d(v),x(f)):t.moveTo(d(v),x(f))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(d(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let E of c.events.events){let y=d(E.px??E.x),w=x(E.pz??E.z);if(t.lineWidth=2.4,E.kind==="trial"&&y>-5&&y<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,w,5,0,Math.PI*2),t.stroke()),E.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let v=0;v<=8;v++){let f=E.from+(E.to-E.from)*v/8;t.lineTo(d(Math.sin(f)*E.r),x(Math.cos(f)*E.r))}t.stroke()}}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ft(d(M.x),7,i-7),Ft(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let E of c.wheels)if(!c.found.has(E.n)){let y=Ft(d(E.x),5,i-5),w=Ft(x(E.z),5,s-5),v=y===d(E.x)&&w===x(E.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,w,v?3.6:2,0,Math.PI*2),t.fill()}for(let E of _)t.fillStyle="#"+E.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ft(d(E.x),7,i-7),Ft(x(E.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,m.h,g)}return{load(m){if(c=m.roam?m:null,c)return;let g=m.S.slice(m.start,m.finish).map(S=>S.pos),_=g.map(S=>S.x),d=g.map(S=>S.z),x=Math.min(..._),M=Math.max(..._),E=Math.min(...d),y=Math.max(...d),w=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,y-E));a=S=>i/2-(S.x-(x+M)/2)*w,l=S=>s/2-(S.z-(E+y)/2)*w;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[S,P]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=S,v.strokeStyle=P,v.beginPath(),g.forEach((A,L)=>L?v.lineTo(a(A),l(A)):v.moveTo(a(A),l(A))),v.stroke();let f=g.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(f)-5,l(f)-3,10,6)},draw(m,g,_){if(c)return p(m,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let d of g)t.beginPath(),t.arc(a(d),l(d),4.5,0,Math.PI*2),t.fillStyle="#"+d.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(m),l(m),m.h,_)}}}var We,Ui,Fl,Ll,Dl,Nl,pp,mp,gp,Ul,xp,_p,vp,yp,Mp,di={muted:!!wt.get("muted"),volume:Ft(wt.get("volume")??.7,0,1)};function Bu(n){Object.assign(di,n),wt.set("muted",di.muted),wt.set("volume",di.volume),Ui&&(Ui.gain.value=di.muted?0:di.volume*1.4)}var qn=(n,t,...e)=>{let i=n==="gain"?We.createGain():We.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Pl=()=>{let n=We.createBufferSource();return n.buffer=Fl,n.loop=!0,n.start(),n};function Sp(){if(We)return void(We.state==="suspended"&&We.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;We=new n,Ui=qn("gain",{}),Ui.connect(We.destination),Bu({}),Nl=qn("lowpass",{frequency:600}),pp=qn("gain",{gain:0}),Nl.connect(pp).connect(Ui),Ll=We.createOscillator(),Ll.type="sawtooth",Ll.connect(Nl),Ll.start(),Dl=We.createOscillator(),Dl.type="square";let t=qn("gain",{gain:.35});Dl.connect(t).connect(Nl),Dl.start(),Fl=We.createBuffer(1,We.sampleRate,We.sampleRate);let e=Fl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;mp=qn("bandpass",{frequency:1250,Q:14}),gp=qn("bandpass",{frequency:2100,Q:18}),Ul=qn("gain",{gain:0}),Pl().connect(mp).connect(Ul),Pl().connect(gp).connect(Ul),Ul.connect(Ui),xp=qn("gain",{gain:0}),Pl().connect(qn("highpass",{frequency:2600})).connect(xp).connect(Ui),vp=qn("bandpass",{frequency:500,Q:.7}),_p=qn("gain",{gain:0}),Pl().connect(vp).connect(_p).connect(Ui),Mp=qn("bandpass",{frequency:2400,Q:.4}),yp=qn("gain",{gain:0}),Pl().connect(Mp).connect(yp).connect(Ui)}var bx=()=>({ac:We,master:Ui,noise:Fl,silent:di.muted||!di.volume});function An(n,t=.15,e=.08){if(!We||di.muted)return;let i=We.createOscillator(),s=qn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,We.currentTime),s.gain.exponentialRampToValueAtTime(.001,We.currentTime+t),i.connect(s).connect(Ui),i.start(),i.stop(We.currentTime+t)}function Ex(){if(!We||di.muted)return;let n=We.currentTime,t=We.createBufferSource(),e=qn("bandpass",{Q:1.3}),i=qn("gain",{gain:0});t.buffer=Fl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ui),t.start(n),t.stop(n+.95)}function wx(n,t){We&&(Mp.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,We.currentTime,.1),yp.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,We.currentTime,.15))}function zu(n,t=0,e=0,i=!1,s=!1){if(!We)return;let r=We.currentTime,o=(h,u,p=.04)=>h.setTargetAtTime(u,r,p),{gear:a,rpm:l}=$d(t*3.6),c=42+l*118+a*6+(i?22:0);o(Ll.frequency,c),o(Dl.frequency,c*.5),o(Nl.frequency,380+l*900),o(pp.gain,n?.04+l*.02:0),o(mp.frequency,1150+e*250+Math.random()*120),o(gp.frequency,2e3+Math.random()*220),o(Ul.gain,n?e*.5:0,.05),o(xp.gain,n&&s?.07:0,.02),o(vp.frequency,400+t*10),o(_p.gain,n?i?.09:t*6e-4:0,.08)}var ku=[0,2,3,5,7,8,10],Tx=[0,2,4,5,7,9,11],UE=[0,2,3,5,7,9,10],Hu={woods:{bpm:124,key:45,scale:ku,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:UE,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:ku,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Tx,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:ku,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Tx,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:ku,chords:[0,5,6,4],warm:.85,swing:0}},FE=n=>440*2**((n-69)/12);function wp(n,t,e){let i=(d,x)=>{let M=n.createGain();return M.gain.value=d,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(d,x,M,E,y,w,v,f=0,S=0,P=.006)=>{let A=n.createOscillator(),L=n.createBiquadFilter(),B=i(0);if(A.type=d,A.frequency.value=x,A.detune.value=S,L.type="lowpass",L.Q.value=1.2,L.frequency.automationRate="k-rate",L.frequency.setValueAtTime(w,M),L.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),M+E),B.gain.setValueAtTime(1e-4,M),B.gain.linearRampToValueAtTime(y,M+P),B.gain.setValueAtTime(y,M+Math.max(P,E*.55)),B.gain.exponentialRampToValueAtTime(1e-4,M+E),A.connect(L).connect(B).connect(v),f){let U=i(f,a);B.connect(U)}A.start(M),A.stop(M+E+.02)},u=(d,x,M,E,y)=>{let w=n.createBufferSource(),v=n.createBiquadFilter(),f=i(0);w.buffer=e,v.type=E,v.frequency.value=y,f.gain.setValueAtTime(M,d),f.gain.exponentialRampToValueAtTime(1e-4,d+x),w.connect(v).connect(f).connect(o),w.start(d,d*7.3%.5),w.stop(d+x+.02)},p=(d,x)=>{let M=n.createOscillator(),E=i(0);M.frequency.setValueAtTime(150,d),M.frequency.exponentialRampToValueAtTime(46,d+.11),E.gain.setValueAtTime(x,d),E.gain.exponentialRampToValueAtTime(1e-4,d+.24),M.connect(E).connect(o),M.start(d),M.stop(d+.26),r.gain.setValueAtTime(.5,d),r.gain.linearRampToValueAtTime(1,d+.2)},m=null,g="";function _(d){let x=xn(On("tune "+d)),M=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(v,f)=>x()>(f%4===0?.85:f%2===0?.5:.14)?null:(w=Ft(w+Math.floor(x()*5)-2,0,9),w))},[E,y]=[M(),M()];m=[E,E,y,E],g=d,m.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(d,x,M,E,y){E!==g&&_(E);let w=Hu[M]||Hu.woods,v=60/w.bpm,f=d%16,S=Math.floor(d/16),P=w.chords[S%4];a.delayTime.setValueAtTime(v*.75,x),f%2&&(x+=w.swing*v/4);let A=(U,O=0)=>FE(w.key+12*O+w.scale[(U%7+7)%7]+12*Math.floor(U/7)),L=[0,2,4,5,7,9,11];if(f===0)for(let U of[0,2,4])for(let O of[-7,7])h("sawtooth",A(P+U,1),x,v*3.95,.022,620*w.warm+y*700,r,0,O,.12);(y>.1||f%2===0)&&h("square",A(P+[0,2,4,7][m.picks[f]],2),x,v*.3,y>.1?.024:.016,(900+y*1500)*w.warm,r,.5),y>.1&&(f%2===0&&h("sawtooth",A(P,f%8===6?1:0),x,v*.42,.1,340+y*260,r),u(x,f%4===2?.09:.03,f%4===2?.05:.022,"highpass",8200)),y>.3&&(f%4===0&&p(x,.42),f%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&f>12&&u(x,.08,.04+(f-12)*.02,"bandpass",1500));let B=m[S%4][f];if(y>.6&&B!==null&&S%8<4+(y>.85?4:0)){let U=A(P+L[B%7]%7+(B>6?7:0),2);h("triangle",U,x,v*.85,.06,2600,s,.45),h("sawtooth",U,x,v*.7,.014,1900*w.warm,s,.3,6)}},beat:d=>60/(Hu[d]||Hu.woods).bpm/4}}var Gr={volume:Ft(wt.get("music")??.5,0,1)},Gu=null,Vu=null,Jo=null,bp=0,Ko=0,Ep={place:"woods",seed:"",heat:0,muffled:!1};function Tp(n){Gr.volume=Ft(n,0,1),wt.set("music",Gr.volume),Vu&&(Vu.gain.value=Gr.volume*1.1)}function Ax(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=bx();if(s){if(Gu||(Jo=s.createBiquadFilter(),Jo.type="lowpass",Jo.frequency.value=12e3,Vu=s.createGain(),Jo.connect(Vu).connect(r),Gu=wp(s,Jo,o),Tp(Gr.volume)),Ep.muffled!==i&&Jo.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Ep.place!==n&&(bp=Math.ceil(bp/16)*16),Ep={place:n,seed:t,heat:e,muffled:i},a||!Gr.volume||document.hidden||s.state!=="running"){Ko=0;return}for(Ko<s.currentTime&&(Ko=s.currentTime+.05);Ko<s.currentTime+.2;)Gu.step(bp++,Ko,n,t,e),Ko+=Gu.beat(n)}}function Rx(n){let t=wt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:"Press \u2191 or W just before GO",drift:l?"Tap Space or \u2193 while you steer to drift":"Tap Space while you steer to drift",release:"Let go to boost",nitro:"Press Shift to use nitro"},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,Z("#tip").textContent=o?i[o]:"",Z("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,wt.set("learned2",t))},hide:()=>r("")}}function Cx(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OE=new Ar(-1,1,1,-1,0,1),Ap=class extends pe{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},BE=new Ap,ur=class{constructor(t){this._mesh=new re(BE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,OE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Wu=class extends Ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Cn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Is.clone(t.uniforms),this.material=new Cn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ur(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ol=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Xu=class extends Ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var qu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new pt);this._width=i.width,this._height=i.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wu(jo),this.copyPass.material.blending=Ts,this.timer=new Qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ol!==void 0&&(o instanceof Ol?i=!0:o instanceof Xu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $u=class extends Ei{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ix={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qo=class n extends Ei{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:En,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new hn(r,o,{type:En,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new hn(r,o,{type:En,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Ix;this.highPassUniforms=Is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(jo.uniforms),this.blendMaterial=new Cn({uniforms:this.copyUniforms,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,premultipliedAlpha:!0,blending:Vn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Te,this._fsQuad=new ur(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Cn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qo.BlurDirectionX=new pt(1,0);Qo.BlurDirectionY=new pt(0,1);var Bl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yu=class extends Ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=Is.clone(Bl.uniforms),this.material=new Do({name:Bl.name,uniforms:this.uniforms,vertexShader:Bl.vertexShader,fragmentShader:Bl.fragmentShader}),this._fsQuad=new ur(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===el?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===il?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zu={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Vr=["shadows","glow","shake","particles"];function Px(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Lx({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=d=>({level:d,...Zu[d],shake:s}),o=wt.get("gfx"),a=o&&Zu[o.level]&&Vr.every(d=>typeof o[d]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Vr.map(d=>[d,o[d]]))}:r(Px()),h=null,u=null,p=null;function m(){u=new qu(n,new hn(1,1,{type:En,samples:4}));let d=new Qo(new pt(256,256),.55,.4,1.75),x=d.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new $u(t,e)),u.addPass(d),u.addPass(new Yu)}function g(){let d=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(d),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&m(),u&&(u.setPixelRatio(d),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",g),g();let _=()=>{l=!0,wt.set("gfx",Object.fromEntries(["level",...Vr].map(d=>[d,c[d]])))};return{settings:c,watch(d){h=d,d(c)},get chosen(){return l},get match(){return Vr.every(d=>d==="shake"||c[d]===Zu[c.level][d])?c.level:""},pick(d){Object.assign(c,Zu[d],{level:d}),_(),g()},toggle(d,x){c[d]=x,_(),g()},automatic(){l=!1,wt.set("gfx",null),Object.assign(c,r(Px())),g()},slow(){let d={high:"medium",medium:"low"}[c.level];l||!d||(Object.assign(c,r(d)),g())},reflections(d){let x=new Sr,[M,E,y]=d.sky.map(O=>new bt(O)),w=new bt(d.ground),v=new bt,f=new li(20,32,24),S=f.attributes.position,P=[];for(let O=0;O<S.count;O++){let $=S.getY(O)/20;$<0?v.copy(w).multiplyScalar(.45):$<.25?v.lerpColors(y,E,$*4):v.lerpColors(E,M,Math.min(1,($-.25)*2)),P.push(v.r,v.g,v.b)}f.setAttribute("color",new Wt(P,3)),x.add(new re(f,new Te({vertexColors:!0,side:bn})));let A=(O,$)=>new Te({color:new bt(O).multiplyScalar($)}),L=new re(new li(2.6,12,8),A(d.sun,6));L.position.set(8,6,16),x.add(L);for(let O of[-12,12]){let $=new re(new un(.5,1.6,22),A(16777215,2));$.position.set(O,9,0),x.add($)}let B=new ko(n),U=B.fromScene(x,.02);return B.dispose(),x.traverse(O=>{O.geometry?.dispose(),O.material?.dispose()}),p?.dispose(),p=U,p.texture},render(){c.glow?u.render():n.render(t,e)}}}var ze={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Rp={roll:[95,11],pitch:[120,13],heave:[190,13]},Gs;try{Gs=new du({canvas:Z("#game"),antialias:!0})}catch(n){throw Z("#nogl").hidden=!1,n}Gs.shadowMap.enabled=!0;Gs.shadowMap.type=Rr;Gs.toneMapping=Ir;Gs.toneMappingExposure=1;Ds.anisotropy=Gs.capabilities.getMaxAnisotropy();var Fn=new Sr,Ee=new Jn(62,1,.5,1600),Up=new Za(14478591,5591103,2.3);Fn.add(Up);Fn.add(new ja(16765600,.35));var qi=new Ka(16763024,3.3);Object.assign(qi.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});qi.shadow.bias=-4e-4;qi.shadow.normalBias=.03;qi.shadow.radius=1.5;Fn.add(qi,qi.target);var dn=Lx({renderer:Gs,scene:Fn,camera:Ee,sun:qi}),Dn=matchMedia("(prefers-reduced-motion: reduce)").matches,Xx=Sx(Z("#map")),kE=D0(Z("#tach")),$i=ds[wt.get("car")]&&np(wt.get("car"))?wt.get("car"):"Comet",Nn=cr(16777215,!1,$i),qx=cr(16777215,!0);Fn.add(Nn,qx);var Ie=Y0(Fn),Ke=Mx(Fn,Ee),Fi={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168},Fp={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4"},Op=n=>ii.find(t=>t.prize===n),$x=n=>!Op(n)||kr()[Op(n).name]===1,ks=Fi[wt.get("paint")]&&$x(wt.get("paint"))?wt.get("paint"):"White";Nn.userData.skin.color.set(Fi[ks]);var Xe={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Bp=1/3,Ai=matchMedia("(pointer: coarse)").matches,$r=Rx(Ai),HE=n=>{Ai&&!Dn&&navigator.vibrate?.(n)},Hs=wt.get("auto")??Ai,sf=wt.get("help")??!0,fr=wt.get("brakeDrift")??!0,Ti=dx(location.hash),rt=null,Xt="menu",ql={boosts:0,crashes:0},b,Yr,Wl,wi,De=0,Be=0,Wr=0,rf=0,zp=0,ms=0,ta=null,of=new H,Un={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ea=0,kl=0,Hl=0,Qu=0,Cp=0,Dx=0,Os=0,Gl=0,Vl=0,Nx=0,Yx=!1,be=null,$l=null,na=new Map,GE=O0(Fn,Ee,Z("#tags")),tf=()=>be?[]:Ie,Yl=()=>be?[...be.peers.values()].filter(n=>n.p&&n.k===rt.id):[],kp=0,pi=(n,t=1.4)=>{Z("#msg").textContent=n,zp=t},jl=n=>"best4."+n;wt.drop(n=>/^best[23]?\./.test(n));var VE=[-1.05,1.05];function Wp(n){if(rt?.id===n)return;rt=n.startsWith("roam")?U0(Fn,rt,n,e=>Ke.air(e)):P0(Fn,n,rt),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall"}[rt.biome.storm]||rt.biome.air),rt.roam||Z0(Ie,rt);for(let e of Ie)e.car.visible=!rt.roam&&!be;document.body.classList.toggle("roam",!!rt.roam),Xx.load(rt),qi.color.set(rt.biome.light),Up.color.set(rt.biome.fill[0]),Up.groundColor.set(rt.biome.fill[1]),qi.intensity=3.3*(rt.biome.dim||1);let t=$l=dn.reflections(rt.biome);for(let e of na.values())Kp(e,t);for(let e of[Nn,...Ie.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Ur.envMap=t,Ur.needsUpdate=!0,rt.wet&&(rt.wet.envMap=t,rt.wet.envMapIntensity=.8),Zx(dn.settings)}function Zx({detail:n}){rt&&(rt.extra.visible=n);for(let t of[Nn,...Ie.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}dn.watch(Zx);function Ql(n){let t=rt.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Un)Un[e]=0;of.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),Os=b.h,Gl=0,ea=b.y,kl=Hl=Qu=0}var Ce=null,uf=nx(Fn),ri=null;function WE(){let n=Ti?.id===rt.id?Ti.ghost:null,t=Object.keys(ds)[n?.car],e=Object.keys(Fi)[n?.paint];ri&&(Fn.remove(ri.car),ri=null);let i=t&&e&&Qd(n.run,Ti.time,rt);i&&(ri={path:i,colour:e,car:cr(Fi[e],!0,t)},Fn.add(ri.car))}function $n(n){Sp(),Wp(n),Ce&&n!==Iu(Ce)&&(Ce=null);for(let t of Ie)t.form=Ce?K0(Ce,t):1;uf.hide(),WE(),pf(),wi=rt.roam?null:wt.get(jl(n)),ql={boosts:0,crashes:0},Z("#split").textContent="",Yr=[],qp=[],$p=[],Wl=[],De=0,Be=rt.roam?0:3,Wr=0,rf=rt.start,ta=null,ms=0,Ql(rt.roam?0:rt.start-3),Ke.clear(),rt.roam||Ru(Ie,rt,0),ec(),dr=0;for(let t of Ie)t.car.visible=!rt.roam&&!be;for(let t of Ie)t.ahead=!1;Xt="race",cn(null),Z("#where").textContent=rt.roam?"":(Ce?`Race ${Ce.race+1} of ${ii[Ce.k].tracks.length}: `:"")+rt.name+df(rt),rt.roam?(rt.moved(),pi("Find the gold wheels",2.2)):pi("3",1),An(440)}function Jx(n,t,e){let{nitro:i}=b;Ql(0),Object.assign(b,{x:n,z:t,h:e,nitro:i}),Os=e,of.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),rt.moved(),Ke.clear()}function ff(){let{nitro:n,x:t,z:e}=b;if(rt.roam){let i=rt.nearestRoad(t,e);Jx(i.x,i.z,i.h)}else Ql(rf);b.nitro=n,An(220),pi(rt.roam?"Back on the road":"Back to checkpoint")}var zs=(n,t)=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&pi(t,.9),Ux[t]&&fn(Ux[t]),Ex()},Ux={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function tc(){if(!(Xt!=="race"||Be>0)){if(b.nitro<Bp-.001){pi("DRIFT TO FILL NITRO",.7),An(150,.08);return}b.nitro=Math.max(0,b.nitro-Bp),$r.learn("nitro"),zs(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function Ju(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<ze.longDrift)&&($r.learn("drift"),ql.boosts++,t>2.4?zs(1.7,"MEGA BOOST"):t>1.7?zs(1.2,"SUPER BOOST"):zs(.8,"BOOST"))}function ec(){for(let n of rt.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(rt.S[n.i].t.x,rt.S[n.i].t.z),0)}var dr=0,Kx=()=>1+(be?Yl().filter(n=>n.p[6]>b.i).length:Ie.filter(n=>n.i>b.i).length),ra=n=>n+(["th","st","nd","rd"][n]||"th");function XE(){if(be)return"";let n=Ie.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Ie].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[b.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Ip(n,t,e,[i,s],r){Un[t]+=((e-Un[n])*i-Un[t]*(Dn?2*Math.sqrt(i):s))*r,Un[n]+=Un[t]*r}function jx(n,t,e){if(b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=30*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(dn.settings.particles)for(let i=0;i<10;i++)Ke.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);An(90,.2),ms=.35,Un.yV-=Math.min(3.4,-b.vy*.22),Un.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(tn(b.h,e))<.25&&b.airTime>.45&&zs(.6,"CLEAN LANDING")}b.air=!1,b.airTime=0,b.vy=Ft((t-b.y)/n,-20,15),b.y=t}function Qx(n){Ip("roll","rollV",Ft(b.latG/42,-1,1)*.085,Rp.roll,n),Ip("pitch","pitchV",-Ft(b.longG/36,-1,1)*.065,Rp.pitch,n),Ip("y","yV",b.air?.06:-Math.min(.05,Math.abs(b.longG)*.0012),Rp.heave,n)}function qE(n,t){let e=(r,o,a)=>{b.x+=r*a,b.z+=o*a;let l=b.vx*r+b.vz*o;if(l>=0)return;let c=Math.hypot(b.vx,b.vz);b.vx-=r*l,b.vz-=o*l;let h=Math.hypot(b.vx,b.vz),u=c*(1-Ft((-l-4)/80,0,.35));h>1&&h<u&&(b.vx*=u/h,b.vz*=u/h),(t||c>8)&&(b.h+=Math.sign(tn(b.h,Math.atan2(h>1?b.vx:o,h>1?b.vz:-r)))*3*n),-l>9&&b.scrape<=0&&(An(110,.12),ms=Math.min(.5,-l/40),b.scrape=.25)};for(let r of rt.near(b.x,b.z)){let o=b.x-r.x,a=b.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;l<c&&l>.01&&b.y<2.5&&e(o/l,a/l,c-l)}let i=Math.hypot(b.x,b.z);i>rt.edge&&e(-b.x/i,-b.z/i,i-rt.edge),jx(n,rt.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),Qx(n);let s=rt.update(b,n);s&&(s.text&&pi(s.text,s.secs),s.more&&n_(s.more),An(s.tone,.2),s.medal&&fn("events"),s.fresh&&(s.medal===3&&(dr=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>An(r,.18),120+o*110)))),b.wrong=0}function t_(n){if(Be>0){let V=Xe.gas||Hs&&Ai&&Xe.drift;V&&ta===null&&(ta=Be),V||(ta=null);let W=Math.ceil(Be);Be-=n,Math.ceil(Be)<W&&(pi(Be>0?String(Math.ceil(Be)):"GO",.8),An(Be>0?440:880,.25),Be<=0&&ta!==null&&ta<.7&&(zs(1.1,"PERFECT START"),$r.learn("start")));return}De+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5);let t=Xe.gas||Hs&&!Xe.brake;rt.roam&&rt.surface(b);let{S:e,biome:i,roam:s}=rt,r=e[b.i],o=Math.sin(b.h),a=Math.cos(b.h),l=b.vx*o+b.vz*a,c=b.vx*a-b.vz*o,h=Math.hypot(b.vx,b.vz),u=Math.atan2(b.vx,b.vz),p=b.boost>0,m=b.draft>.3,g=ds[$i],_=ze.top+g.top+(p?ze.boostExtra:0)+(m?6:0),d=Ft((Xe.left?1:0)-(Xe.right?1:0)+(Xe.axis||0),-1,1),x=Math.abs(d)>.2?Math.sign(d):0;if(b.steer+=(d-b.steer)*Math.min(1,n*10),b.air)b.yaw=b.steer*.7,b.lead=0,b.h+=b.yaw*n;else{if(!b.drifting&&(Xe.drift||Xe.brake&&fr||b.tap>0)&&x!==0&&l>ze.driftFrom&&(b.drifting=!0,b.latch=x,b.kick=.16,b.loose=0,b.charge=0),b.drifting&&(Xe.drift&&x!==0&&(b.latch=x),b.loose=x===b.latch||Xe.drift?0:b.loose+n,l<14?Ju(!1):b.loose>(x===-b.latch?.12:.25)&&Ju(!0)),b.drifting&&Math.abs(b.steer)>.3){let ut=n*(.6+.4*Math.abs(b.steer)),St=b.charge;b.charge+=ut,b.nitro=Math.min(1,b.nitro+ut*ze.fill),St<ze.longDrift&&b.charge>=ze.longDrift&&An(990,.09,.05)}let V=b.drifting;t&&(l<-.5?l+=ze.brake*n:l+=(ze.accel*g.accel*(1-Ft(l/_,0,1)**2.2)+1)*n),p&&l<_&&(l=Math.min(_,l+30*n)),m&&t&&(l+=7*n),Xe.brake&&(l-=(l>1?V?9:ze.brake:l>-12?14:0)*n),!t&&!Xe.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(rt.n,b.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[b.i].t.x*o+e[b.i].t.z*a));let W=r.patch?i.grip*g.loose:ze.grip*g.grip*(i.slick||1);V&&(W=Math.min(W,ze.driftGrip));let Y=c*(1-Math.exp(-W*n));if(c-=Y,V){let ut=Math.max(0,l)*Math.tan(ze.slip),St=Math.abs(c)-ut;St>0&&(c=Math.sign(c)*ut,Y+=Math.sign(Y)*St),l+=Math.abs(Y)*.55}let F=Ft(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let Q=b.steer*(V?ze.driftTurn:ze.turn)*F/(1+Math.max(0,l-24)*.013);if(b.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,V&&(s||(Q+=(e[Math.min(rt.n,b.i+6)].curve*Math.max(0,l)-Q)*ze.assist),Q-=Math.sign(b.lead)*Math.max(0,Math.abs(b.lead)-.3)*ze.steady),sf&&!s&&!V){let ut=e[Math.min(rt.n,b.i+5)].t,St=tn(Math.atan2(ut.x,ut.z),b.h);Math.sign(St)===Math.sign(Q)&&Math.abs(St)<1.5&&(Q*=Ft(1-(Math.abs(St)-.22)/.3,0,1))}let lt=Ze(ze.turnInSlow,ze.turnInFast,Ft(Math.abs(l)/ze.top,0,1));b.yaw+=(Q-b.yaw)*(1-Math.exp(-lt*n));let K=b.yaw;V&&b.kick>0&&(K+=b.latch*ze.kick,b.kick-=n);let gt=tn(Math.atan2(r.t.x,r.t.z),b.h);!s&&V&&Math.abs(gt)>1.05&&Math.sign(K)===Math.sign(gt)&&(K=b.yaw=0),b.h+=K*n}b.vx=o*l+a*c,b.vz=a*l-o*c,b.x+=b.vx*n,b.z+=b.vz*n;let M=Math.hypot(b.vx,b.vz),E=b.air||Be>0?0:Ft((M-h)/n,-45,45),y=b.air||h<3?0:Ft(M*tn(u,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(E-b.longG)*Math.min(1,n*14),b.latG+=(y-b.latG)*Math.min(1,n*14),s)return qE(n,t);let w=b.i,v=1/0;for(let V=Math.max(0,b.i-8);V<=Math.min(rt.n,b.i+12);V++){let W=(e[V].pos.x-b.x)**2+(e[V].pos.z-b.z)**2;W<v&&(v=W,w=V)}b.i=w;let f=e[w],S=Math.atan2(f.t.x,f.t.z),P=(b.x-f.pos.x)*f.r.x+(b.z-f.pos.z)*f.r.z,A=(b.x-f.pos.x)*f.t.x+(b.z-f.pos.z)*f.t.z,L=he-.55;if(b.rub=Math.max(0,b.rub-n*.8),Math.abs(P)>L){let V=Math.sign(P),W=P-V*L;b.x-=f.r.x*W,b.z-=f.r.z*W;let Y=b.vx*f.r.x+b.vz*f.r.z;if(Y*V>0){let F=Math.hypot(b.vx,b.vz),Q=Math.abs(Y),lt=b.vx*f.t.x+b.vz*f.t.z,K=Math.sign(lt)||(Math.cos(tn(b.h,S))<0?-1:1);lt=K*Math.max(Math.abs(lt),F*(1-Ft((Q-4)/80,0,ze.railHit))),b.rub=Math.min(1,b.rub+n*2.6),lt-=K*Math.max(0,Math.abs(lt)-ze.railSpeed)*b.rub**1.5*ze.railDrag*n,b.vx=f.t.x*lt,b.vz=f.t.z*lt;let gt=S+(K<0&&F>12?Math.PI:0),ut=tn(b.h,gt),St=V*(Math.sin(b.h)*f.r.x+Math.cos(b.h)*f.r.z)>.05;Q>7&&St?b.h+=ut*.7:(St||F<8)&&(t||F>8)&&(b.h+=Math.sign(ut)*Math.min(Math.abs(ut),2.8*n)),Q>9&&b.scrape<=0&&(An(110,.12),ms=Math.min(.5,Q/40)),Q>22&&b.drifting&&Ju(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,dn.settings.particles&&Math.random()<n*90&&Ke.spark(b.x+f.r.x*V*.9,b.y+.5,b.z+f.r.z*V*.9,b.vx*.5,b.vz*.5)),P=V*L}if(w===0&&A<0){b.x-=f.t.x*A,b.z-=f.t.z*A,b.vx=b.vz=0;let V=tn(b.h,S);t&&(b.h+=Math.sign(V)*Math.min(Math.abs(V),2.8*n))}let B=e[Ft(w+(A>=0?1:-1),0,rt.n)],U=Ft(Math.abs(A)/Pn,0,1),O=(Math.abs(B.lift-f.lift)>1?f.y:f.y+(B.y-f.y)*U)+In({bank:f.bank+(B.bank-f.bank)*U},P);jx(n,O,S),Qx(n);for(let V of rt.pads)!b.air&&Math.hypot(V.x-b.x,V.z-b.z)<3&&b.boost<.9&&zs(1.1,"BOOST PAD");for(let V of rt.hazards){let W=Math.hypot(V.x-b.x,V.z-b.z),Y=b.y-V.y<1.6;if(!V.hit&&Y&&W<2.3)V.hit=!0,V.fly={x:b.vx*.7,y:9,z:b.vz*.7},$p.push({at:De,hz:V,fly:{...V.fly}}),b.vx*=.55,b.vz*=.55,b.hurt=1,b.boost=0,Ju(!1),ms=.6,ql.crashes++,pi("CRASH!"),An(70,.35,.14),HE(60);else if(!V.hit&&!V.passed&&b.i>V.i&&(V.passed=!0,Y&&W<4.2&&Math.hypot(b.vx,b.vz)>30&&(zs(.45,"NEAR MISS"),dn.settings.particles)))for(let F=0;F<9;F++)Ke.spark((b.x+V.x)/2,b.y+.5+Math.random(),(b.z+V.z)/2,b.vx*.7,b.vz*.7)}Ru(Ie,rt,n,b.i);for(let V of tf())V.i>b.i+2?V.ahead=!0:V.ahead&&b.i>V.i+2&&(V.ahead=!1,fn("passed"),pi(`Passed ${V.name}!`,.9),An(600,.12));let $=!1;for(let V of tf()){let W=(V.x-b.x)*o+(V.z-b.z)*a,Y=Math.abs((V.x-b.x)*a-(V.z-b.z)*o);W>3&&W<18&&Y<2.2&&l>30&&($=!0)}let et=b.draft;b.draft=$?b.draft+n:Math.max(0,b.draft-n*2),et<=.3&&b.draft>.3&&pi("SLIPSTREAM",.8),b.draft>1.6&&(zs(.9,"SLINGSHOT"),b.draft=0);for(let V of tf()){let W=b.x-V.x,Y=b.z-V.z,F=Math.hypot(W,Y);if(F<2.5&&F>.01&&Math.abs(b.y-V.car.position.y)<2){let Q=(2.5-F)*.5;b.x+=W/F*Q,b.z+=Y/F*Q,ms=Math.max(ms,.12)}}if(Wr<rt.cps.length&&w>=rt.cps[Wr]){rf=rt.cps[Wr];let V=wi?.splits?.[Wr];Wl.push(De),Wr++,pi(`Checkpoint ${Wr} \xB7 ${ra(Kx())}`);let W=De-(V||Ie[0].times[rf]),Y=W<0;if(Z("#split").textContent=`${Y?"\u2212":"+"}${Math.abs(W).toFixed(2)}`,!V){let F=document.createElement("span");F.textContent=" to gold",Z("#split").append(F)}Z("#split").className=Y?"gain":"loss",kp=3,An(Y?780:560)}b.wrong=Math.abs(tn(b.h,S))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&pi("WRONG WAY  (R to reset)",.3);let z=Math.floor(De*20);for(;Yr.length<=z;)Yr.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+Jp().toFixed(3)]),qp.push(ox(b,Un,Ie));w>=rt.finish&&$E()}var df=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),Xp="",af="";function $E(){Xt="done",i_=1.5;let n=!wi||De<wi.time,t=1+(be?Yl().filter(u=>u.time&&u.timeOn===rt.id&&u.time<De).length:Ie.filter(u=>u.i>=rt.finish).length);n&&wt.set(jl(rt.id),{time:De,splits:Wl,path:Yr});let e=Ie.find(u=>De<=u.finishTime)?.medal;q0(e,rt.id),fn("races"),fn("in-"+rt.biomeName),t===1&&fn("wins"),e&&fn("medals"),e==="Gold"&&fn("golds"),ql.crashes||fn("clean"),rt.biome.storm&&fn("storm"),rt.mirror&&fn("mirror"),rt.id===Xn()&&(fn("daily"),wt.get("streak")?.day!==Xn()&&fn("days"));let i=[...Ie].reverse().find(u=>u.finishTime<De);dr=1.6,Z("#resTitle").textContent=e&&!Ce?`${e} medal, ${ra(t)} place`:`${ra(t)} place`,Z("#resTime").textContent=si(De);let s=wi&&Math.abs(De-wi.time)<.005;Z("#resNote").textContent=s?`Exactly your best (${si(wi.time)})`:n?wi?`New best, ${(wi.time-De).toFixed(2)} s faster`:"First finish on this track":`+${(De-wi.time).toFixed(2)} s off your best (${si(wi.time)})`,Z("#resGoal").textContent=i?`Only ${(De-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",Z("#resMedals").replaceChildren(...Ie.map(u=>l_(u,De<=u.finishTime,`${u.medal}
${si(u.finishTime)}`)));let r=px(Wl,De,Ie,[...rt.cps,rt.finish]);Z("#resPace").textContent=r.map(u=>$o[u]).join(" "),Z("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),Z("#resWhere").textContent=`${Ve[rt.biomeName].emoji} ${rt.name}${df(rt)}`,Ce&&j0(Ce,[{name:zr,at:De},...Ie.map(u=>({name:u.name,at:De+(u.finishTime-u.clock)/u.form}))].sort((u,p)=>u.at-p.at).map(u=>u.name)),KE(),YE();let o=fx(Wl,De,wi);Z("#resSplits").replaceChildren(...o.map((u,p)=>{let m=document.createElement("li"),g=Math.abs(u)<.005;return m.className=g?"":u<0?"gain":"loss",m.textContent=`Part ${p+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,m})),Z("#resSplits").hidden=!o.length;let a=rt.id===Xn()?ux():0;Z("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Ti?.id===rt.id?De-Ti.time:null;Z("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=lp(rt.id,De);Xp=mx({game:Ni.gameName,id:rt.id,name:rt.name,emoji:rt.biome.emoji,time:De,medal:e,place:ra(t),pace:r,...ql,days:a,link:c});let h=(u,p)=>Object.keys(u).indexOf(p).toString(36);af=rt.id&&lp(rt.id,De,`${h(ds,$i)}${h(Fi,ks)}${jd(Yr,De,rt)}`),Z("#shareGhost").textContent="Send my ghost",Z("#shareGhost").hidden=!af,Z("#share").textContent="Share result",be&&be.done(rt.id,+De.toFixed(2)),h_(),cn("results"),[523,659,784].forEach((u,p)=>setTimeout(()=>An(u,.2),p*130))}var Pp=0,Ku=0,Fx=0;function e_(n){if(Xt!=="race"||Be>0)return;let t=Math.hypot(b.vx,b.vz),e=t*n/1e3;if(fn("km",e),fn("secs",n),rt.roam&&fn("roamKm",e),Cl("top",t*3.6),b.drifting&&!b.air?(Pp+=n,fn("drift",n),Cl("longDrift",Pp)):b.drifting||(Pp=0),b.air?(Ku+=n,Ku>.25&&fn("air",n),Cl("longAir",Ku)):Ku=0,(Fx-=n)<0){Fx=1;for(let i of cp())n_(`\u2B50 Goal done: ${i.text}`,!0)}}var Hp=0,n_=(n,t=!1)=>{Z("#toast").textContent=n,Hp=4,t&&An(1040,.18,.05)};function YE(){let n=[...cp().map(t=>`\u2B50 Goal done: ${t.text}`),...hp().map(t=>`${t.icon} New badge: ${t.name}`)];Z("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),Z("#resNews").hidden=!n.length,Zo()}var ln="",qp=[],$p=[],Xr=null,i_=0,Fe=ax(Ee);Dn&&(Fe.shot="Chase");var s_=0;function r_(n,t={path:Yr,tape:qp,hits:$p,time:De}){if(n!=="photo"&&!Xr){if(t.path.length<40)return;s_=t.time,Xr={car:{...b},clocks:Ie.map(e=>e.clock)},Fe.load({track:rt,...t}),Ke.clear(),ec(),dr=0}ln=n}function pf(){Xr&&(Object.assign(b,Xr.car),Ie.forEach((n,t)=>{n.clock=Xr.clocks[t],rt.roam||Cu(n,rt)}),Ke.clear()),ln="",Xr=null,Fe.paused=!1}function ZE(n){Fe.play(n)&&(Ke.clear(),ec());let t=Fe.pose(b,Un);Ie.forEach((e,i)=>{e.clock=t?t[i]:Fe.time,Cu(e,rt)});for(let{hz:e,fly:i}of Fe.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});ln==="watch"&&document.activeElement!==Z("#filmAt")&&(Z("#filmAt").value=Fe.time),Z("#filmTime").textContent=si(Fe.time)}function Yp(n,t){r_(n,t),ln===n&&(Z("#film").dataset.how=n,Z("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",Z("#filmAt").max=Fe.length,Z("#filmNote").textContent="Drag the picture to look around",nc(),cn("film"))}function Zp(){if(ln==="photo")return ln="",cn("pause");if(Xt==="menu")return ic(),v_(),cn("records");Dn||be?pf():ln="back",cn("results")}function nc(){Z("#filmPlay").textContent=Fe.paused?"Play":"Pause",Z("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Fe.speed]}`,Z("#filmShot").textContent=`Camera: ${Fe.shot}`}var JE=()=>{ln==="watch"&&Fe.shot!=="Free"&&(Fe.shot="Free",Fe.free.yaw=Math.atan2(Ee.position.x-b.x,Ee.position.z-b.z),nc())},ef=(n,t,e=1)=>{JE();let i=Fe.free;i.yaw+=n,i.up=Ft(i.up+t,.02,1.45),i.far=Ft(i.far*e,3.6,40)};function KE(){Z("#resCup").hidden=!Ce,Z("#again").textContent=Ce?qo(Ce)?"To the podium":"Next race":"Race again",Ce&&(Z("#resCupName").textContent=`${ii[Ce.k].name}, ${qo(Ce)?"final points":`after race ${Ce.race} of ${ii[Ce.k].tracks.length}`}`,Z("#resCupList").replaceChildren(...rp(Ce).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===zr&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function o_(n){let t=Pu();if(be){Z("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Ce=t?.k===n?t:sp(n,Z("#cupLevel").value),$n(Iu(Ce))}function jE(){let n=rp(Ce),t=1+n.findIndex(o=>o.name===zr),{name:e,prize:i}=ii[Ce.k],s=kr()[e]===1;pf(),Q0(Ce,t),wt.set("cupLevel",Ce.level),Xt="podium";let r=uf.show(rt,n.map(o=>o.name===zr?{me:!0}:{car:Ie.find(a=>a.name===o.name).car}));Object.assign(b,{x:r.x,y:r.y,z:r.z,h:r.h,i:rt.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Vl=0;for(let o in Un)Un[o]=0;Ke.clear(),dr=t<4?6:0,Z("#podTitle").textContent=`${op[t]||"\u{1F3C1}"} ${ra(t)} in the ${e}`,Z("#podText").textContent=t===1?s?`You won it again, on ${Ce.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,Z("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===zr&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),Z("#podAgain").onclick=(o=>()=>o_(o))(Ce.k),Ce=null,p_(),cn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>An(o,.3),a*170))}function a_(){Z("#cupList").replaceChildren(...tx(o_)),Z("#cupLevel").value=Tl[wt.get("cupLevel")]?wt.get("cupLevel"):"Normal",Z("#cupNote").textContent=Pu()?"You can carry on with the cup you started. Starting another one replaces it.":""}function l_(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Jp=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function Kp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=dn.settings.detail?1:0}function QE(n,t){let e=new Set;for(let a of ln&&ln!=="photo"?[]:Yl()){let l=na.get(a.id);l&&l.userData.paint!==a.paint&&(l.userData.skin.color.set(Fi[a.paint]),l.userData.paint=a.paint),l&&l.userData.kind!==a.car&&(Fn.remove(l),l=null),l||(l=cr(Fi[a.paint],!1,a.car),l.userData.kind=a.car,l.userData.paint=a.paint,Fn.add(l),na.set(a.id,l),$l&&Kp(l,$l),l.position.set(a.p[0],a.p[1],a.p[2]));let[c,h,u,p,m,g]=a.p,_=Math.min(.4,(t-a.seen)/1e3),d=c+m*_,x=u+g*_,M=Math.hypot(d-l.position.x,x-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ze(l.position.x,d,M),Ze(l.position.y,h,M),Ze(l.position.z,x,M)),l.rotation.y+=tn(l.rotation.y,p)*M;for(let E of l.userData.wheels)E.spin.rotation.x+=Math.hypot(m,g)*n/.52;e.add(a.id)}let i=Xt==="race"||Xt==="paused"||Xt==="done",s=ri?.car.visible?[{id:"ghost",name:"Their ghost",colour:Fp[ri.colour],x:ri.car.position.x,y:ri.car.position.y,z:ri.car.position.z,h:ri.car.rotation.y}]:[],r=rt.roam&&Xt==="race"&&rt.events.target,o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];GE.update(i&&(!ln||ln==="photo")?Yl().map(a=>{let l=na.get(a.id);return{id:a.id,name:`${a.paint} ${a.car}`,colour:Fp[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],b,n);for(let[a,l]of na)l.visible=e.has(a)&&Xt!=="menu",(be&&!be.peers.has(a)||!be)&&(Fn.remove(l),na.delete(a))}function c_(){let n=document.createElement("li");n.textContent=`You: ${ks} ${$i}`,Z("#mpList").replaceChildren(n,...be?[...be.peers.values()].map(t=>{let e=document.createElement("li");return e.textContent=`Friend: ${t.paint} ${t.car}`,e}):[])}function h_(){let n=be&&!rt.roam?[...be.peers.values()].filter(t=>t.time&&t.timeOn===rt.id):[];Z("#resFriends").hidden=!n.length,Z("#resFriends").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=`${t.paint} ${t.car}: ${si(t.time)}`,e}))}var tw=(n=Xr?.car||b)=>({k:Xt==="menu"||!n?"":rt.id,p:n?[n.x,n.y,n.z,Jp(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function ps(n){let t=!!(Ni.multiplayer.url&&Ni.multiplayer.key),e=wt.get("mpAge");Z("#mpWho").hidden=!t,Z("#mpAge").hidden=!t||e!==null,Z("#mpOut").hidden=!t||!!be||e!==!0,Z("#mpIn").hidden=!be,Z("#mpRoom").textContent=be?be.code:"",n!==void 0?Z("#mpNote").textContent=n:t?e===!1&&(Z("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):Z("#mpNote").textContent="Playing with friends isn't switched on yet.",c_()}var Ox=null,Gp=0,ew=()=>Ox||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Ox=null,e.remove(),t()},document.head.append(e)});async function u_(n){if(wt.get("mpAge")!==!0)return;f_(),ps("Joining\u2026");let t=++Gp,e;try{e=await ew()}catch{return ps("Can't load the friends part of the game. Check your connection and try again.")}t!==Gp||be||(be=e.joinRoom(Ni.multiplayer,n,{paint:ks,car:$i},{paint:Object.keys(Fi),car:Object.keys(ds)},tw,{players(){c_()},go(i){Xt==="race"&&rt.id===i&&!rt.roam||$n(i)},done(){Xt==="done"&&h_()},status(i){i==="full"?(be=null,ps(`That room is full (${4} players).`)):ps(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection and try again.")}}),ps("Joining\u2026"))}function f_(){Gp++;let n=be;be=null,n?.leave(),ps("")}function Bx(n,t){let e=Math.max(0,De-hf)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Xt==="race"||Xt==="paused")&&Be<=0&&!!r,n.visible&&(n.position.set(Ze(s[0],r[0],o),Ze(s[1],r[1],o),Ze(s[2],r[2],o)),n.rotation.y=s[3]+tn(s[3],r[3])*o)}function lf(n,t){let e=Math.hypot(b.vx,b.vz),i=Xt==="race"||!!ln,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=Nn.userData;Nn.position.set(b.x,b.y,b.z),Nn.rotation.y=Jp();let l=Dn?.5:1;a.body.rotation.z=Ft(Un.roll,-.12,.12)*l,a.body.rotation.x=Ft(Un.pitch+(b.air?-.06:0),-.11,.11)*l,a.body.position.y=Ft(Un.y,-.22,.1)*l;for(let z of rt.hazards)z.fly&&z.hit&&Xt!=="paused"&&(z.mesh.position.x+=z.fly.x*n,z.mesh.position.y+=z.fly.y*n,z.mesh.position.z+=z.fly.z*n,z.fly.y-=24*n,z.mesh.rotation.x+=9*n,z.mesh.position.y<-60&&(z.fly=null));let c=Xe.brake&&Xt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Vl=Ze(Vl,b.air?0:Math.atan(rt.S[b.i].bank),Math.min(1,n*10)),Nn.rotation.z=Vl;for(let z of a.flames)z.visible=s,s&&z.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Dn?1:.75+Math.random()*.6);let{particles:h,shake:u}=dn.settings,p=!!rt.biome.storm,m=!rt.roam&&!!rt.S[b.i].tunnel;for(let z of a.wheels)z.spin.rotation.x+=e*n/.52,z.front&&(z.hub.rotation.y=Ft(b.steer*.42-(b.drifting?b.lead*.9:0),-.5,.5));if(i&&!b.air&&Be<=0){let z=!b.drifting&&Math.abs(b.steer)>.8&&e>32;if(VE.forEach((V,W)=>{let Y=b.x-r*1.32+o*V,F=b.z-o*1.32-r*V,Q=b.y+Math.sin(Vl)*V;b.drifting&&Ke.mark(W,Y,Q,F),h&&(b.drifting?(Math.random()<n*40&&Ke.puff(Y,Q+.35,F,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=ze.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=ze.longDrift&&Math.random()<n*14&&Ke.spark(Y,Q+.1,F,b.vx*.55,b.vz*.55)):p&&e>16&&!rt.S[b.i].tunnel?Math.random()<n*e*.5&&Ke.puff(Y,Q+.25,F,rt.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):rt.S[b.i].patch&&e>10?Math.random()<n*25&&Ke.puff(Y,Q+.3,F,rt.biome.dust,-b.vx*.08,1,-b.vz*.08):z&&Math.random()<n*40&&Ke.puff(Y,Q+.25,F,14672874,b.vx*.6,.7,b.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(Xe.gas||Hs)&&!Xe.brake)for(let V of[-.55,.55])Math.random()<n*10&&Ke.puff(b.x-r*2.45+o*V,b.y+.47,b.z-o*2.45-r*V,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&Ke.lift(),Ke.streak(n,e,Dn||Xt!=="race"?0:Math.max(Ft((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),dr>0&&!Dn&&h){dr-=n;for(let z=0;z<3;z++)Ke.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Ee.position,!m&&!Dn&&(h||!!rt.biome.storm),!h);let g=Xt==="race"||ln==="watch"&&!Fe.paused;if(wx(g||Xt==="menu"?rt.biome.storm:"",m),p&&h&&i&&Be<=0){for(let z of tf())if(Math.abs(z.i-b.i)<45&&Math.random()<n*14){let V=rt.S[z.i].t;Ke.puff(z.x-V.x*1.6,z.car.position.y+.4,z.z-V.z*1.6,rt.biome.dust,V.x*14,1.8,V.z*14,.55,3.4,.5,.3)}}Bx(qx,wi?.path),ri&&Bx(ri.car,ri.path);let _=Ee.aspect<1?1.3:1,d=qr==="Far"?1.6:1,x=(8.4+(s&&!Dn?1.2:0))*_*d,M=b.drifting?b.h+tn(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(Dn||Xt!=="race")Os=M,Gl=0;else for(let z=n;z>0;z-=.01){let V=Math.min(.01,z);Gl+=(tn(Os,M)*200-Gl*24)*V,Os+=Gl*V}let E=new H(b.x-Math.sin(Os)*x,b.y+3.35*_*d,b.z-Math.cos(Os)*x);of.lerp(E,1-Math.exp(-11*n)),Ee.position.copy(of);let y=b.vx*o-b.vz*r,w=!Dn&&Xt==="race";for(let z=n;z>0;z-=.01){let V=Math.min(.01,z);Qu+=(((w?Ft(-y*.09,-1.7,1.7):0)-Hl)*55-Qu*11)*V,Hl+=Qu*V,kl+=((b.y+(w?Un.y*2.2:0)-ea)*110-kl*15)*V,ea+=kl*V}w||(ea=b.y,kl=0),Ee.position.x+=Math.cos(Os)*Hl,Ee.position.z-=Math.sin(Os)*Hl,Ee.position.y=ea+3.35*_*d,ms=Math.max(0,ms-n*1.6);let v=u?ms+(s?.06:0)+Ft((e-42)/12,0,1)*.055:0;if(Ee.position.x+=(Math.random()-.5)*v,Ee.position.y+=(Math.random()-.5)*v,Ee.lookAt(b.x+r*6,Ze(b.y,ea,.5)+1.5,b.z+o*6),qr==="Bonnet"&&Xt!=="menu"){let z=Math.sin(M),V=Math.cos(M);Ee.position.set(b.x+z*.8,b.y+1.62,b.z+V*.8),Ee.position.x+=(Math.random()-.5)*v*.4,Ee.position.y+=(Math.random()-.5)*v*.4,Ee.lookAt(b.x+z*14,b.y+1.1,b.z+V*14)}if(Xt==="podium")uf.film(Ee,n);else if(jp){ia+=Dn?0:n*.35;let z=Ee.aspect<1?9.5:7.4;Ee.position.set(b.x+Math.sin(b.h+ia)*z,b.y+2.3,b.z+Math.cos(b.h+ia)*z),Ee.lookAt(b.x,b.y+.75,b.z)}else if(Xt==="menu"){ia+=Dn?0:n*.13;let z=b.h+Math.sin(ia)*.55-.35,V=Ee.aspect<1?17:13;Ee.position.set(b.x+r*3+Math.sin(z)*V,b.y+2.6,b.z+o*3+Math.cos(z)*V),Ee.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}g_(ln!=="watch"&&["podium","menu","done"].includes(Xt)),Cp=Ze(Cp,Dn||Xt!=="race"?0:Ft(Un.roll,-.1,.1)*.45,Math.min(1,n*6)),Ee.rotateZ(-Cp);let f=Dn?64:62+Ft(e/ze.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);Ee.fov=Ze(Ee.fov,f,Math.min(1,n*(s&&b.punch>.5?10:5))),Ee.updateProjectionMatrix(),ln&&Fe.film(b,n),QE(n,performance.now()),rt.sky.position.set(Ee.position.x,0,Ee.position.z),rt.roam&&rt.frame(b,Xt==="paused"?0:n);for(let z of rt.slices)z.visible=z.userData.z-b.z>-350&&z.userData.z-b.z<750;qi.position.set(b.x-38,b.y+44,b.z-28),qi.target.position.set(b.x,b.y,b.z),Z("#time").textContent=si(De);let S=rt.roam?rt.events.line:"";Z("#event").textContent!==S&&(Z("#event").textContent=S),kp>0&&(kp-=n)<=0&&(Z("#split").textContent="");let P=Z("#lights"),A=Xt==="race"&&!rt.roam&&De<.8?Be>0?String(3-Math.ceil(Be)+1):"go":"";P.dataset.n!==A&&(P.dataset.n=A),P.classList.toggle("now",Be>0&&Be<.7);let L=Math.round(e*3.6);Z("#speed").textContent=L,Z("#gear").textContent=kE.draw(L,s,n),Z("#place").textContent=rt.roam?rt.count():ra(Kx()),(Dx-=n)<=0&&(Dx=.2,Z("#gap").textContent=Xt==="race"&&Be<=0&&!rt.roam?XE():""),Z("#progress").style.width=Ft((b.i-rt.start)/(rt.finish-rt.start),0,1)*100+"%";let B=b.nitro>=Bp-.001&&Xt==="race"&&Be<=0;Z("#charge").style.width=b.nitro*100+"%",Z("#meter").classList.toggle("ready",B),Z("#tNitro").classList.toggle("ready",B);let U=B?Ai?"NITRO READY":Yx?"NITRO \xB7 PRESS RB":"NITRO \xB7 PRESS SHIFT":"NITRO";Z("#meterName").textContent!==U&&(Z("#meterName").textContent=U),Z("#rush").classList.toggle("on",s&&!Dn);let O=0,$=Ft(Math.round(e*1.8/Pn),25,70);for(let z=b.i+8;z<Math.min(rt.n,b.i+$);z++)if(Math.abs(rt.S[z].curve)>.016){O=Math.sign(rt.S[z].curve);break}(Xt!=="race"||Be>0)&&(O=0),O!==Nx&&(Nx=O,Z("#turn").textContent=O?O>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",O&&An(O>0?700:760,.07,.045)),Xt==="race"?$r.update({counting:Be>0,bend:O,speed:e,drifting:b.drifting,ready:b.charge>=ze.longDrift,nitro:B}):$r.hide(),Xx.draw(b,be?Yl().map(z=>({x:z.p[0],z:z.p[2],paint:parseInt(Fp[z.paint].slice(1),16)})):rt.roam?[]:Ie,Fi[ks]);let et=b.drifting&&!b.air?Ft(.35+Math.abs(tn(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):0;zu(g,e,et,s,Xt==="race"&&b.scrape>0),d_()}var zl=0;function d_(){let n=rt.roam?.3:Ft((b.i-rt.start)/(rt.finish-rt.start),0,1),t=Xt==="podium"?.9:Xt==="paused"?zl:Xt!=="race"?0:Be>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;zl+=(t-zl)*(t>zl?.05:.01),Ax(rt.roam?rt.placeAt(b):rt.biomeName,rt.id,zl,Xt==="paused")}function cn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&Z(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==jp&&sw(n==="garage"),n==="title"&&rt&&nw()}function nw(){let n=wt.get(jl(rt.id)),t=Ti?.id===rt.id,e=n&&Ie.find(r=>n.time<=r.finishTime)?.medal,i=Ve[rt.biomeName];Z("#trackName").textContent=`${i.emoji} ${rt.id===Xn()?"Today: ":""}${rt.name}, ${i.label}${df(rt)}`,Z("#bestLine").textContent=n?`Your best on this track: ${si(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",Z("#titleMedals").replaceChildren(...Ie.map(r=>l_(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${si(r.finishTime)}`)));let s=ap();Z("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",Z("#challenge").hidden=!t,t&&(Z("#challenge").textContent=`You've been challenged: beat ${si(Ti.time)} on this track.${Ti.ghost?" Their ghost will race you.":""}`),Z("#daily").textContent=t?"Race the challenge":"Race today's track",Z("#toToday").hidden=!t||rt.id===Xn()}function ic(){pf(),Zo(),Xt="menu",Ce=null,uf.hide(),Wp(Ti?.id||Xn()),Ql(rt.start-3),De=0,Ke.clear(),Ru(Ie,rt,0),ec(),dr=0,cn("title")}var mf=()=>{if(Xt==="race"){Zo(),Xt="paused";for(let n in Xe)Xe[n]=!1;cn("pause")}},gf=()=>{Xt==="paused"&&(Xt="race",cn(null))};document.title=`${Ni.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Ni.gameName);var p_=()=>Z("#paints").replaceChildren(...Object.entries(Fi).map(([n,t])=>{let e=document.createElement("button"),i=$x(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===ks),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Nn.userData.skin.color.set(t),Z("#paintNote").textContent=i?"":`Win the ${Op(n).name} to unlock ${n} paint.`,!!i){ks=n,wt.set("paint",n),be?.change({paint:n});for(let s of Z("#paints").children)s.ariaPressed=String(s===e)}},e}));p_();var Zl=wl[wt.get("rims")]&&Hr()>=wl[wt.get("rims")][1]?wt.get("rims"):"Chrome",xf=n=>{(n!=="Chrome"||Nn.userData.rimSkin)&&X0(Nn,wl[n][0])},iw=()=>Z("#rims").replaceChildren(...Object.entries(wl).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Hr()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Zl),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(xf(n),Z("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Hr()}. Daily goals earn them.`,!!s){Zl=n,wt.set("rims",n);for(let r of Z("#rims").children)r.ariaPressed=String(r===i)}},i}));xf(Zl);function m_(){Z("#cars").replaceChildren(...Object.entries(ds).map(([n,t])=>{let e=document.createElement("button"),i=np(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===$i),e.onclick=()=>{if(!i){Qp(n),zx(n),Z("#carNote").textContent=$0(n);return}rw(n),m_(),Z("#cars [aria-pressed=true]").focus()},e})),zx($i)}function zx(n){let t=ds[n];Z("#carNote").textContent=t.about,Z("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var jp=!1,ia=0;function sw(n){jp=n,ia=.6;for(let t of Ie)t.car.visible=!n&&!rt?.roam&&!be;n?(m_(),iw(),Z("#paintNote").textContent=Z("#rimNote").textContent=""):(Qp($i),Nn.userData.skin.color.set(Fi[ks]),xf(Zl))}function g_(n){if(!n){Ee.view?.enabled&&Ee.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=Z(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return g_(!1);t>e?Ee.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ee.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function rw(n){Qp(n),n!==$i&&($i=n,wt.set("car",n),be?.change({car:n}))}var kx=$i;function Qp(n){if(n===kx)return;kx=n;let t=Nn;Nn=cr(Fi[ks],!1,n),Nn.position.copy(t.position),Nn.rotation.copy(t.rotation),xf(Zl),Fn.remove(t),Fn.add(Nn),$l&&Kp(Nn,$l),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var nf=["Chase","Far","Bonnet"],qr=nf.includes(wt.get("view"))?wt.get("view"):"Chase",x_=()=>{Z("#view").textContent=`Camera: ${qr}`};function __(){qr=nf[(nf.indexOf(qr)+1)%nf.length],wt.set("view",qr),x_(),Xt==="race"&&pi(`${qr} camera`,.8)}Z("#view").onclick=__;x_();Z("#daily").onclick=()=>$n(Ti?.id||Xn());Z("#roam").onclick=()=>$n("roam");Z("#isles").onclick=()=>$n("roam-isles");Z("#tourOpen").onclick=()=>{tm(),cn("tour")};Z("#podDone").onclick=()=>{ic(),a_(),cn("cups")};Z("#garageOpen").onclick=()=>cn("garage");Z("#cupsOpen").onclick=()=>{a_(),cn("cups")};Z("#cupLevel").append(...Object.keys(Tl).map(n=>new Option(n,n)));Z("#cupLevel").onchange=n=>wt.set("cupLevel",n.target.value);Z("#recordsOpen").onclick=()=>{v_(),cn("records")};function v_(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};Z("#starCount").textContent=`You have ${Hr()} star${Hr()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,Z("#goalList").replaceChildren(...Fu().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;Z("#totals").replaceChildren(...[["Races",Je("races")],["First places",Je("wins")],["Distance",`${Je("km").toFixed(Je("km")<10?1:0)} km`],["Time driving",e(Je("secs"))],["Top speed",`${Math.floor(Je("top"))} km/h`],["Longest drift",`${Je("longDrift").toFixed(1)} s`],["Longest jump",`${Je("longAir").toFixed(1)} s`],["Near misses",Je("near")],["Rivals passed",Je("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Ou();Z("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,Z("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=wt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Br(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];Z("#bestNone").hidden=!!o.length,Z("#bestRuns").replaceChildren(...o.map(a=>{let l=wt.get(jl(a)),c=vl(a),h=n("li",""),u=`${c.name}${df({mirror:c.mirror,biome:c.storm?Nr(c.place):{}})}`;h.append(n("span",`${Ve[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?$o[ep(r[a])]+" ":""}${si(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${u}`,p.onclick=()=>$n(a),h.append(p),l.path){let m=n("button","Watch");m.ariaLabel=`Watch ${u}`,m.onclick=()=>{Wp(a),Ql(rt.start),Yp("watch",{path:l.path,time:l.time})},h.append(m)}return h}))}var cf=!1,Jl=!1,Hx=()=>(cf?"m":"")+(Jl?"s":"");Z("#tourMirror").onclick=()=>{cf=!cf,tm()};Z("#tourStorm").onclick=()=>{Jl=!Jl,tm()};function tm(){let n=Br(),t=Object.fromEntries(ni.map((e,i)=>`tour-${i+1}${Hx()}`).filter(e=>n[e]).map(e=>[e,n[e]]));Z("#tourMirror").ariaPressed=String(cf),Z("#tourStorm").ariaPressed=String(Jl),Z("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${ni.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,Z("#tourList").replaceChildren(...ni.map(([e,i],s)=>{let r=`tour-${s+1}${Hx()}`,o=document.createElement("button"),a=wt.get(jl(r)),l=ep(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",ow(c,r),h.textContent=`${(Jl?Nr(i):Ve[i]).emoji} ${e}`,u.textContent=a?`${l?$o[l]+" ":""}${si(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${Ve[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{be?.go(r),$n(r)},o}))}function ow(n,t){let e=I0(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,u-h),m=_=>o/2-(_.x-(l+c)/2)*p,g=_=>o/2-(_.z-(h+u)/2)*p;i.lineJoin=i.lineCap="round";for(let[_,d]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=d,i.beginPath(),i.moveTo(m(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(m(e[x]),g(e[x]),(m(e[x])+m(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(m(e.at(-1))-5,g(e.at(-1))-5,10,10)}Z("#mpOpen").onclick=()=>{cn("mp"),ps(""),ps()};Z("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));Z("#ageGo").onclick=()=>{let n=+Z("#ageMonth").value,t=+Z("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){Z("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);wt.set("mpAge",i>=13),Z("#ageYear").value="",Z("#ageMonth").value="",Z("#mpNote").textContent="",ps(),Z("#mp h2").focus()};Z("#mpCreate").onclick=()=>u_(F0());var y_=()=>{let n=Jd(Z("#mpCode").value);n?u_(n):Z("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};Z("#mpJoin").onclick=y_;Z("#mpCode").onkeydown=n=>{n.key==="Enter"&&y_()};Z("#mpLeave").onclick=f_;Z("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${be.code}`:be.code;try{await navigator.clipboard.writeText(t),Z("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{Z("#mpNote").textContent=t}};Z("#mpTrack").append(new Option("Today's track",""),...ni.map(([n,t],e)=>new Option(`${Ve[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>Z("#mpTrack").value?Z("#mpTrack").value+(Z("#mpMirror").checked?"m":"")+(Z("#mpStorm").checked?"s":""):Xn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])Z(n).onclick=()=>{let e=t();be?.go(e),$n(e)};addEventListener("pagehide",()=>{Zo(),be?.leave()});Z("#toToday").onclick=()=>{Ti=null,ic()};Z("#random").onclick=()=>$n("practice-"+Math.random().toString(36).slice(2,7));var em=()=>Ce?qo(Ce)?jE():$n(Iu(Ce)):$n(rt.id);Z("#again").onclick=em;Z("#restart").onclick=()=>$n(rt.id);Z("#resume").onclick=gf;async function M_(n,t){if(Ai&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{Z("#resNote").textContent=t}}Z("#watch").onclick=()=>{Fe.paused=!1,Yp("watch")};Z("#events").onclick=()=>{aw(),cn("eventList")};Z("#eventsBack").onclick=()=>cn("pause");function aw(){Z("#eventRows").replaceChildren(...rt.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{Jx(n.x,n.z,n.h),gf(),pi(n.name,1.6)},t.append(e,i,r),t}))}Z("#photo").onclick=()=>{Fe.shot="Free",Fe.free.yaw=b.h+2.6,Yp("photo")};Z("#filmBack").onclick=Zp;Z("#filmPlay").onclick=()=>{Fe.paused=!Fe.paused,nc()};Z("#filmSpeed").onclick=()=>{Fe.speed={1:.5,.5:.25,.25:1}[Fe.speed],nc()};Z("#filmShot").onclick=()=>{Fe.shot=Lu[(Lu.indexOf(Fe.shot)+1)%Lu.length],nc()};Z("#filmAt").oninput=n=>{Fe.seek(+n.target.value),Ke.clear(),ec()};Z("#filmSnap").onclick=async()=>{dn.render();let n=[Ni.gameName,rt.name+(rt.mirror?" (mirrored)":""),ln==="watch"&&si(s_)].filter(Boolean).join(", ");Z("#filmNote").textContent=await lx(Gs.domElement,n,`boot-sprint-${rt.id}.png`,Ai)};{let n=new Map,t=Z("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?ef(-r*.008,o*.006):n.size===2&&ef(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>ef(0,0,Math.exp(Ft(i.deltaY,-120,120)*.002)),{passive:!0})}Z("#share").onclick=n=>M_(n.currentTarget,Xp);Z("#shareGhost").onclick=n=>M_(n.currentTarget,af);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?ic():cn(n.dataset.go));Z("#mute").textContent=di.muted?"Sound off":"Sound on";Z("#mute").onclick=n=>{Bu({muted:!di.muted}),n.currentTarget.textContent=di.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Gx=document.querySelectorAll("input.vol");for(let n of Gx)n.value=Math.round(di.volume*100),n.oninput=()=>{Bu({volume:n.value/100});for(let t of Gx)t.value=n.value},n.onchange=()=>An(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Gr.volume*100),n.oninput=()=>{Tp(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Sp,{capture:!0});Z("#auto").checked=Hs;Z("#steerHelp").checked=sf;Z("#brakeDrift").checked=fr;Z("#auto").onchange=n=>{nm(n.target.checked),wt.set("auto",Hs)};Z("#steerHelp").onchange=n=>{sf=n.target.checked,wt.set("help",sf)};Z("#brakeDrift").onchange=n=>{fr=n.target.checked,wt.set("brakeDrift",fr),$r.words(Ai,Hs,fr)};function nm(n){Hs=n,Z("#auto").checked=n,document.body.classList.toggle("auto",n),$r.words(Ai,Hs,fr)}nm(Hs);Z("#pauseBtn").onclick=n=>{n.currentTarget.blur(),mf()};function _f(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===dn.match);for(let n of Vr)Z("#gfx-"+n).checked=dn.settings[n];Z("#gfxAuto").hidden=!dn.chosen,Z("#gfxNote").textContent=dn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${dn.settings.level[0].toUpperCase()+dn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var lw=()=>{_f(),cn("gfx")},im=()=>cn(Xt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=lw;Z("#gfxBack").onclick=im;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{dn.pick(n.dataset.preset),_f()};for(let n of Vr)Z("#gfx-"+n).onchange=t=>{dn.toggle(n,t.target.checked),_f()};Z("#gfxAuto").onclick=()=>{dn.automatic(),_f(),Z("#gfxBack").focus()};var sa={KeyW:"gas",ArrowUp:"gas",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift"};addEventListener("keydown",n=>{if(Z("#film").classList.contains("on")){let t={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Zp():t&&n.target!==Z("#filmAt")?(n.preventDefault(),ef(...t)):n.code==="Space"&&ln==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),Z("#filmPlay").click());return}if(n.code==="Escape")return Z("#gfx").classList.contains("on")?im():void(Xt==="paused"?gf():mf());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Xt==="done")return em();if(Xt==="menu"&&Z("#title").classList.contains("on"))return $n(Ti?.id||Xn())}if(!(Xt!=="race"&&Xt!=="done")){if(n.code==="KeyF"&&!(Ce&&Xt==="done"))return $n(rt.id);if(Xt==="race"){if(n.code==="KeyC")return __();if(n.code==="KeyR"&&Be<=0)return ff();if(n.code==="ShiftLeft"||n.code==="ShiftRight"){n.preventDefault(),n.repeat||tc();return}sa[n.code]&&(Xe[sa[n.code]]=!0,n.preventDefault(),Ai&&S_(!1),!n.repeat&&(sa[n.code]==="drift"||sa[n.code]==="brake"&&fr)&&(b.tap=.2))}}});addEventListener("keyup",n=>{sa[n.code]&&(Xe[sa[n.code]]=!1)});addEventListener("blur",mf);addEventListener("contextmenu",n=>{Xt==="race"&&n.preventDefault()});function S_(n){n===Ai&&document.body.classList.contains("touch")===n||(Ai=n,document.body.classList.toggle("touch",n),nm(wt.get("auto")??n))}Ai&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&S_(!0)},{capture:!0});var cw=Cx(Xe,n=>{if(Z("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Zp();return}n==="pause"?Z("#gfx").classList.contains("on")?im():Xt==="paused"?gf():mf():n==="reset"&&Xt==="race"&&Be<=0?ff():n==="nitro"?tc():n==="ok"&&(Xt==="done"||Xt==="menu"&&Z("#title").classList.contains("on"))&&(Xt==="done"?em():$n(Ti?.id||Xn()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Xe[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&fr)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Zr=Z("#steer"),Vp=Zr.querySelectorAll("b"),Kl=null,b_=n=>{let t=Zr.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Xe.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Vp[0].classList.toggle("on",Xe.axis>0),Vp[1].classList.toggle("on",Xe.axis<0)},hw=n=>{if(n.pointerId===Kl){Kl=null,Xe.axis=0;for(let t of Vp)t.classList.remove("on")}};Zr.addEventListener("pointerdown",n=>{n.preventDefault(),Kl=n.pointerId,Zr.setPointerCapture?.(Kl),b_(n)});Zr.addEventListener("pointermove",n=>{n.pointerId===Kl&&b_(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Zr.addEventListener(n,hw);Zr.addEventListener("contextmenu",n=>n.preventDefault());Z("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),tc()});Z("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());Z("#tNitro").onclick=n=>{n.detail===0&&tc()};Z("#tReset").onclick=()=>{Xt==="race"&&Be<=0&&ff()};var ju=0,Lp=0;function uw(n){Xt==="race"&&(ju++,Lp+=n,!(ju<120)&&(Lp/ju>1/35&&dn.slow(),ju=Lp=0))}var oa=!!wt.get("fps"),Dp=0,Np=performance.now();Z("#fps").hidden=!oa;Z("#gfx-fps").checked=oa;Z("#gfx-fps").onchange=n=>{oa=n.target.checked,wt.set("fps",oa),Z("#fps").hidden=!oa};function fw(n){Dp++,!(n-Np<500)&&(oa&&(Z("#fps").textContent=`${Math.round(Dp*1e3/(n-Np))} fps`),Dp=0,Np=n)}var aa=1/120,Vx=performance.now(),Xl=0,hf=0,Fs=null,Bs=Ie.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function dw(){Fs={P:b,x:b.x,y:b.y,z:b.z,h:b.h},Ie.forEach((n,t)=>Bs[t].from.copy(Bs[t].to)),t_(aa),e_(aa),Ie.forEach((n,t)=>{Bs[t].to.copy(n.car.position),Bs[t].from.distanceToSquared(Bs[t].to)>16&&Bs[t].from.copy(Bs[t].to)})}function pw(n,t){if(Xt!=="race"||Fs?.P!==b||Math.hypot(b.x-Fs.x,b.z-Fs.z)>4)return hf=0,lf(n,t);let e=Xl/aa,{x:i,y:s,z:r,h:o}=b;hf=aa-Xl,b.x=Ze(Fs.x,i,e),b.y=Ze(Fs.y,s,e),b.z=Ze(Fs.z,r,e),b.h=Fs.h+tn(Fs.h,o)*e,rt.roam||Ie.forEach((a,l)=>a.car.position.lerpVectors(Bs[l].from,Bs[l].to,e)),lf(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function E_(n){let t=Math.min(.1,(n-Vx)/1e3);for(Vx=n,Xl+=t,Yx=cw(),uw(t),fw(n);Xl>=aa;)Xt==="race"&&dw(),Xl-=aa;Xt==="done"&&!ln&&!be&&!Dn&&(i_-=t)<0&&r_("back"),ln==="photo"?(lf(0,n),zu(!1,0)):ln?(ZE(t),lf(Fe.paused?0:t*Fe.speed,n)):Xt!=="paused"?pw(t,n):(zu(!1,0),d_()),zp>0&&(zp-=t)<=0&&(Z("#msg").textContent=""),Hp>0&&(Hp-=t)<=0&&(Z("#toast").textContent=""),dn.render(),requestAnimationFrame(E_)}vx();hp();ic();var Wx=location.hash.startsWith("#room=")&&Jd(location.hash);Wx&&(Z("#mpCode").value=Wx,cn("mp"),ps(Ni.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(E_);location.hash==="#test"&&(window.__bs={keys:Xe,step:n=>{t_(n),e_(n)},start:$n,rivals:Ie,nitro:tc,get P(){return b},get track(){return rt},get state(){return Xt},get clock(){return De},gfx:dn,skip:()=>{Be=0},respawn:ff,get share(){return Xp},get ghostLink(){return af},get guest(){return ri},get rec(){return Yr},packGhost:jd,unpackGhost:Qd,makeBand:wp,get cup(){return Ce},add:fn,most:Cl,goals:Fu,badges:Ou,total:Je,stars:Hr,reel:Fe,get film(){return ln},get late(){return hf},camera:Ee,renderer:Gs});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
