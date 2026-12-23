const Ji={ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vh=0,wl=1,xh=2,ws=1,Mh=2,Ss=3,Ei=0,Xt=1,Tn=2,Qi=0,Ts=1,Tl=2,Al=3,Rl=4,Sh=5,$i=100,yh=101,bh=102,Eh=103,wh=104,Th=200,Ah=201,Rh=202,Ch=203,Kc=204,Jc=205,Ph=206,Lh=207,Dh=208,Ih=209,Nh=210,Uh=211,Oh=212,Fh=213,zh=214,Va=0,Wa=1,Xa=2,Os=3,qa=4,Ya=5,Za=6,$a=7,Yr=0,Bh=1,kh=2,Yn=0,Qc=1,jc=2,eu=3,Ho=4,tu=5,nu=6,iu=7,su=300,ns=301,Fs=302,ta=303,na=304,Br=1e3,Wn=1001,kr=1002,Lt=1003,Gh=1004,tr=1005,Qt=1006,ia=1007,ai=1008,an=1009,ru=1010,au=1011,zs=1012,Vo=1013,In=1014,_n=1015,Nn=1016,Wo=1017,Xo=1018,is=1020,ou=35902,lu=35899,cu=1021,uu=1022,Cn=1023,li=1026,oi=1027,qo=1028,Yo=1029,wi=1030,Zo=1031,$o=1033,Dr=33776,Ir=33777,Nr=33778,Ur=33779,Ka=35840,Ja=35841,Qa=35842,ja=35843,eo=36196,to=37492,no=37496,io=37488,so=37489,Gr=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,uo=37812,ho=37813,fo=37814,po=37815,mo=37816,go=37817,_o=37818,vo=37819,xo=37820,Mo=37821,So=36492,yo=36494,bo=36495,Eo=36283,wo=36284,Hr=36285,To=36286,Hh=3200,Bs=0,Vh=1,An="",$t="srgb",Vr="srgb-linear",Wr="linear",ht="srgb",sa=7680,Wh=519,Xh=512,qh=513,Yh=514,hu=515,Zh=516,$h=517,du=518,fu=519,Kh=35044,Cl="300 es",vn=2e3,ks=2001;function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qh(){const n=Xr("canvas");return n.style.display="block",n}const Pl={};function Ll(...n){const e="THREE."+n.shift();console.log(e,...n)}function pu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=pu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=pu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){const e=n.join(" ");e in Pl||(Pl[e]=!0,We(...n))}function jh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ed={[Va]:Va,[Xa]:Za,[qa]:qa,[Os]:Ya,[Wa]:Wa,[Za]:Xa,[$a]:$a,[Ya]:Os};class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dl=1234567;const As=Math.PI/180,ss=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Ko(n,e){return(n%e+e)%e}function td(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nd(n,e,t){return n!==e?(t-n)/(e-n):0}function Rs(n,e,t){return(1-t)*n+t*e}function id(n,e,t,i){return Rs(n,e,1-Math.exp(-t*i))}function sd(n,e=1){return e-Math.abs(Ko(n,e*2)-e)}function rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ad(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function od(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ld(n,e){return n+Math.random()*(e-n)}function cd(n){return n*(.5-Math.random())}function ud(n){n!==void 0&&(Dl=n);let e=Dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(n){return n*As}function dd(n){return n*ss}function fd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function md(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*h,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(n,e){if(e.constructor===Float32Array)return n;const t=Jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _u(n,e){if(e.constructor===Float32Array)return n;const t=Jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const yi={DEG2RAD:As,RAD2DEG:ss,generateUUID:Ai,clamp:Je,euclideanModulo:Ko,mapLinear:td,inverseLerp:nd,lerp:Rs,damp:id,pingpong:sd,smoothstep:rd,smootherstep:ad,randInt:od,randFloat:ld,randFloatSpread:cd,seededRandom:ud,degToRad:hd,radToDeg:dd,isPowerOfTwo:fd,ceilPowerOfTwo:pd,floorPowerOfTwo:mu,setQuaternionFromProperEuler:md,normalize:_u,denormalize:gu},ul=class ul{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ul.prototype.isVector2=!0;let me=ul;class on{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],g=r[a+2],b=r[a+3];if(f!==b||l!==d||c!==h||u!==g){let m=l*d+c*h+u*g+f*b;m<0&&(d=-d,h=-h,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),C=Math.sin(v);p=Math.sin(p*v)/C,o=Math.sin(o*v)/C,l=l*p+d*o,c=c*p+h*o,u=u*p+g*o,f=f*p+b*o}else{l=l*p+d*o,c=c*p+h*o,u=u*p+g*o,f=f*p+b*o;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-o*h,e[t+2]=c*g+u*h+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hl=class hl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ra.copy(this).projectOnVector(e),this.sub(ra)}reflect(e){return this.sub(ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hl.prototype.isVector3=!0;let V=hl;const ra=new V,Il=new on,dl=class dl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],b=s[0],m=s[3],p=s[6],v=s[1],C=s[4],x=s[7],I=s[2],y=s[5],_=s[8];return r[0]=a*b+o*v+l*I,r[3]=a*m+o*C+l*y,r[6]=a*p+o*x+l*_,r[1]=c*b+u*v+f*I,r[4]=c*m+u*C+f*y,r[7]=c*p+u*x+f*_,r[2]=d*b+h*v+g*I,r[5]=d*m+h*C+g*y,r[8]=d*p+h*x+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=h*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dl.prototype.isMatrix3=!0;let qe=dl;const aa=new qe,Nl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){const n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}const it=gd();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pi;class _d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pi===void 0&&(Pi=Xr("canvas")),Pi.width=e.width,Pi.height=e.height;const s=Pi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vd=0;class Qo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_d.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let xd=0;const la=new V;class Dt extends di{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,i=Wn,s=Wn,r=Qt,a=ai,o=Cn,l=an,c=Dt.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ai(),this.name="",this.source=new Qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=su;Dt.DEFAULT_ANISOTROPY=1;const fl=class fl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,x=(h+1)/2,I=(p+1)/2,y=(u+d)/4,_=(f+b)/4,M=(g+m)/4;return C>x&&C>I?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=y/i,r=_/i):x>I?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=y/s,r=M/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=_/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-b)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fl.prototype.isVector4=!0;let vt=fl;class Md extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Md{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vu extends Dt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sd extends Dt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qr=class qr{constructor(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m)}set(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*u,h=a*f,g=o*u,b=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,g=c*u,b=c*f;t[0]=d+b*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,g=c*u,b=c*f;t[0]=d-b*o,t[4]=-a*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,h=a*f,g=o*u,b=o*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+b,t[1]=l*f,t[5]=b*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-d*f,t[8]=g*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-b*f}else if(e.order==="XZY"){const d=a*l,h=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+b,t[5]=a*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,bd)}lookAt(e,t,i){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Jn.crossVectors(i,jt),Jn.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Jn.crossVectors(i,jt)),Jn.normalize(),nr.crossVectors(jt,Jn),s[0]=Jn.x,s[4]=nr.x,s[8]=jt.x,s[1]=Jn.y,s[5]=nr.y,s[9]=jt.y,s[2]=Jn.z,s[6]=nr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],b=i[6],m=i[10],p=i[14],v=i[3],C=i[7],x=i[11],I=i[15],y=s[0],_=s[4],M=s[8],L=s[12],w=s[1],N=s[5],D=s[9],A=s[13],P=s[2],T=s[6],O=s[10],S=s[14],k=s[3],z=s[7],J=s[11],B=s[15];return r[0]=a*y+o*w+l*P+c*k,r[4]=a*_+o*N+l*T+c*z,r[8]=a*M+o*D+l*O+c*J,r[12]=a*L+o*A+l*S+c*B,r[1]=u*y+f*w+d*P+h*k,r[5]=u*_+f*N+d*T+h*z,r[9]=u*M+f*D+d*O+h*J,r[13]=u*L+f*A+d*S+h*B,r[2]=g*y+b*w+m*P+p*k,r[6]=g*_+b*N+m*T+p*z,r[10]=g*M+b*D+m*O+p*J,r[14]=g*L+b*A+m*S+p*B,r[3]=v*y+C*w+x*P+I*k,r[7]=v*_+C*N+x*T+I*z,r[11]=v*M+C*D+x*O+I*J,r[15]=v*L+C*A+x*S+I*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],b=e[7],m=e[11],p=e[15],v=l*h-c*d,C=o*h-c*f,x=o*d-l*f,I=a*h-c*u,y=a*d-l*u,_=a*f-o*u;return t*(b*v-m*C+p*x)-i*(g*v-m*I+p*y)+s*(g*C-b*I+p*_)-r*(g*x-b*y+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=t*o-i*a,C=t*l-s*a,x=t*c-r*a,I=i*l-s*o,y=i*c-r*o,_=s*c-r*l,M=u*b-f*g,L=u*m-d*g,w=u*p-h*g,N=f*m-d*b,D=f*p-h*b,A=d*p-h*m,P=v*A-C*D+x*N+I*w-y*L+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/P;return e[0]=(o*A-l*D+c*N)*T,e[1]=(s*D-i*A-r*N)*T,e[2]=(b*_-m*y+p*I)*T,e[3]=(d*y-f*_-h*I)*T,e[4]=(l*w-a*A-c*L)*T,e[5]=(t*A-s*w+r*L)*T,e[6]=(m*x-g*_-p*C)*T,e[7]=(u*_-d*x+h*C)*T,e[8]=(a*D-o*w+c*M)*T,e[9]=(i*w-t*D-r*M)*T,e[10]=(g*y-b*x+p*v)*T,e[11]=(f*x-u*y-h*v)*T,e[12]=(o*L-a*N-l*M)*T,e[13]=(t*N-i*L+s*M)*T,e[14]=(b*C-g*I-m*v)*T,e[15]=(u*I-f*C+d*v)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,g=r*f,b=a*u,m=a*f,p=o*f,v=l*c,C=l*u,x=l*f,I=i.x,y=i.y,_=i.z;return s[0]=(1-(b+p))*I,s[1]=(h+x)*I,s[2]=(g-C)*I,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(d+p))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(g+C)*_,s[9]=(m-v)*_,s[10]=(1-(d+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);const c=1/a,u=1/o,f=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=f,fn.elements[9]*=f,fn.elements[10]*=f,t.setFromRotationMatrix(fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=vn,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===vn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ks)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vn,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===vn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===ks)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qr.prototype.isMatrix4=!0;let ct=qr;const Li=new V,fn=new ct,yd=new V(0,0,0),bd=new V(1,1,1),Jn=new V,nr=new V,jt=new V,Ol=new ct,Fl=new on;class xn{constructor(e=0,t=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ed=0;const zl=new V,Di=new on,Fn=new ct,ir=new V,hs=new V,wd=new V,Td=new on,Bl=new V(1,0,0),kl=new V(0,1,0),Gl=new V(0,0,1),Hl={type:"added"},Ad={type:"removed"},Ii={type:"childadded",child:null},ca={type:"childremoved",child:null};class It extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new V,t=new xn,i=new on,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ir.copy(e):ir.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(hs,ir,this.up):Fn.lookAt(ir,hs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Fn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new V(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rd={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},sr={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Ko(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ha(a,r,e+1/3),this.g=ha(a,r,e),this.b=ha(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=xu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return it.workingToColorSpace(zt.copy(this),e),Math.round(Je(zt.r*255,0,255))*65536+Math.round(Je(zt.g*255,0,255))*256+Math.round(Je(zt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=$t){it.workingToColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(sr);const i=Rs(Qn.h,sr.h,t),s=Rs(Qn.s,sr.s,t),r=Rs(Qn.l,sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ze;Ze.NAMES=xu;class Mu extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new V,zn=new V,da=new V,Bn=new V,Ni=new V,Ui=new V,Vl=new V,fa=new V,pa=new V,ma=new V,ga=new vt,_a=new vt,va=new vt;class gn{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),zn.subVectors(i,t),da.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(zn),l=pn.dot(da),c=zn.dot(zn),u=zn.dot(da),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),va.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ga,r.x),a.addScaledVector(_a,r.y),a.addScaledVector(va,r.z),a}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),zn.subVectors(e,t),pn.cross(zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,i),Ui.subVectors(r,i),fa.subVectors(e,i);const l=Ni.dot(fa),c=Ui.dot(fa);if(l<=0&&c<=0)return t.copy(i);pa.subVectors(e,s);const u=Ni.dot(pa),f=Ui.dot(pa);if(u>=0&&f<=u)return t.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ni,a);ma.subVectors(e,r);const h=Ni.dot(ma),g=Ui.dot(ma);if(g>=0&&h<=g)return t.copy(r);const b=h*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ui,o);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Vl.subVectors(r,s),o=(f-u)/(f-u+(h-g)),t.copy(s).addScaledVector(Vl,o);const p=1/(m+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rr.copy(i.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),ar.subVectors(this.max,ds),Oi.subVectors(e.a,ds),Fi.subVectors(e.b,ds),zi.subVectors(e.c,ds),jn.subVectors(Fi,Oi),ei.subVectors(zi,Fi),_i.subVectors(Oi,zi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-_i.z,_i.y,jn.z,0,-jn.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!xa(t,Oi,Fi,zi,ar)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,Oi,Fi,zi,ar))?!1:(or.crossVectors(jn,ei),t=[or.x,or.y,or.z],xa(t,Oi,Fi,zi,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,rr=new fi,Oi=new V,Fi=new V,zi=new V,jn=new V,ei=new V,_i=new V,ds=new V,ar=new V,or=new V,vi=new V;function xa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const St=new V,lr=new me;let Cd=0;class un extends di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?Jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}}class Su extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yu extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Pd=new fi,fs=new V,Ma=new V;class $s{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Ma)),this.expandByPoint(fs.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ld=0;const ln=new ct,Sa=new It,Bi=new V,en=new fi,ps=new fi,Rt=new V;class Nt extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?yu:Su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return Sa.lookAt(e),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(en.min,ps.min),en.expandByPoint(Rt),Rt.addVectors(en.max,ps.max),en.expandByPoint(Rt)):(en.expandByPoint(ps.min),en.expandByPoint(ps.max))}en.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Rt.add(Bi)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new V,l[L]=new V;const u=new V,f=new V,d=new V,h=new me,g=new me,b=new me,m=new V,p=new V;function v(L,w,N){c[L]=c[w]=c[N]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,N),h.fromBufferAttribute(r,L),g.fromBufferAttribute(r,w),b.fromBufferAttribute(r,N),f.sub(u),d.sub(u),g.sub(h),b.sub(h);const D=1/(g.x*b.y-b.x*g.y);isFinite(D)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(D),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(D),o[L].add(m),o[w].add(m),o[N].add(m),l[L].add(p),l[w].add(p),l[N].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,w=C.length;L<w;++L){const N=C[L],D=N.start,A=N.count;for(let P=D,T=D+A;P<T;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new V,I=new V,y=new V,_=new V;function M(L){y.fromBufferAttribute(s,L),_.copy(y);const w=o[L];x.copy(w),x.sub(y.multiplyScalar(y.dot(w))).normalize(),I.crossVectors(_,w);const D=I.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,w=i.count;L<w;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let h=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?h=l[b]*o.data.stride+o.offset:h=l[b]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new un(d,u,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ya=new V,Dd=new V,Id=new qe;class En{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ya.subVectors(i,t).cross(Dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(ya),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Id.getNormalMatrix(e),s=this.coplanarPoint(ya).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nd=0;class Ri extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Ts,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Jc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new En().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gn=new V,ba=new V,cr=new V,ur=new V;class el{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ba.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(ba);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ur.dot(this.direction),l=-ur.dot(cr),c=ur.lengthSq(),u=Math.abs(1-a*a);let f,d,h,g;if(u>0)if(f=a*l-o,d=a*o-l,g=r*u,f>=0)if(d>=-g)if(d<=g){const b=1/u;f*=b,d*=b,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ba).addScaledVector(cr,d),h}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,C=i.z-a.z,x=Math.abs(l),I=Math.abs(c),y=Math.abs(u);let _,M,L,w,N,D,A,P,T,O,S,k;if(x>=I&&x>=y?(L=l,D=f,T=g,k=p,l>=0?(_=c,M=u,w=d,N=h,A=b,P=m,O=v,S=C):(_=u,M=c,w=h,N=d,A=m,P=b,O=C,S=v)):I>=y?(L=c,D=d,T=b,k=v,c>=0?(_=u,M=l,w=h,N=f,A=m,P=g,O=C,S=p):(_=l,M=u,w=f,N=h,A=g,P=m,O=p,S=C)):(L=u,D=h,T=m,k=C,u>=0?(_=l,M=c,w=f,N=d,A=g,P=b,O=p,S=v):(_=c,M=l,w=d,N=f,A=b,P=g,O=v,S=p)),L===0)return null;const z=_/L,J=M/L,B=1/L,$=w-z*D,j=N-J*D,Z=A-z*T,de=P-J*T,Se=O-z*k,be=S-J*k,ce=Se*de-be*Z,Ee=$*be-j*Se,ue=Z*j-de*$;if(s){if(ce<0||Ee<0||ue<0)return null}else if((ce<0||Ee<0||ue<0)&&(ce>0||Ee>0||ue>0))return null;const H=ce+Ee+ue;if(H===0)return null;const Q=B*(ce*D+Ee*T+ue*k);return(H>0?Q<0:Q>0)?null:this.at(Q/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ud extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wl=new ct,xi=new el,hr=new $s,Xl=new V,dr=new V,fr=new V,pr=new V,Ea=new V,mr=new V,ql=new V,gr=new V;class nt extends It{constructor(e=new Nt,t=new Ud){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(Ea.fromBufferAttribute(f,e),a?mr.addScaledVector(Ea,u):mr.addScaledVector(Ea.sub(t),u))}t.add(mr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(hr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(hr,Xl)===null||xi.origin.distanceToSquared(Xl)>(e.far-e.near)**2))&&(Wl.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Wl),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,h.start),C=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=v,I=C;x<I;x+=3){const y=o.getX(x),_=o.getX(x+1),M=o.getX(x+2);s=_r(this,p,e,i,c,u,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const v=o.getX(m),C=o.getX(m+1),x=o.getX(m+2);s=_r(this,a,e,i,c,u,f,v,C,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,h.start),C=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=v,I=C;x<I;x+=3){const y=x,_=x+1,M=x+2;s=_r(this,p,e,i,c,u,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(l.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const v=m,C=m+1,x=m+2;s=_r(this,a,e,i,c,u,f,v,C,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Od(n,e,t,i,s,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;gr.copy(o),gr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:n}}function _r(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,dr),n.getVertexPosition(l,fr),n.getVertexPosition(c,pr);const u=Od(n,e,t,i,dr,fr,pr,ql);if(u){const f=new V;gn.getBarycoord(ql,dr,fr,pr,f),s&&(u.uv=gn.getInterpolatedAttribute(s,o,l,c,f,new me)),r&&(u.uv1=gn.getInterpolatedAttribute(r,o,l,c,f,new me)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,l,c,f,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new V,materialIndex:0};gn.getNormal(dr,fr,pr,d.normal),u.face=d,u.barycoord=f}return u}class bu extends Dt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,u=Lt,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ki=new ct,Yl=new ct,vr=[],Zl=new fi,Fd=new ct,ms=new nt,gs=new $s;class Eu extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),Zl.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(Zl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),gs.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),Yl.multiplyMatrices(i,ki),ms.matrixWorld=Yl,ms.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){const l=vr[a];l.instanceId=r,l.object=this,t.push(l)}vr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bu(new Float32Array(s*this.count),s,this.count,qo,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mi=new $s,zd=new me(.5,.5),xr=new V;class Gs{constructor(e=new En,t=new En,i=new En,s=new En,r=new En,a=new En){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],C=r[13],x=r[14],I=r[15];if(s[0].setComponents(c-a,h-u,p-g,I-v).normalize(),s[1].setComponents(c+a,h+u,p+g,I+v).normalize(),s[2].setComponents(c+o,h+f,p+b,I+C).normalize(),s[3].setComponents(c-o,h-f,p-b,I-C).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,h-d,p-m,I-x).normalize();else if(s[4].setComponents(c-l,h-d,p-m,I-x).normalize(),t===vn)s[5].setComponents(c+l,h+d,p+m,I+x).normalize();else if(t===ks)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=zd.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xr.x=s.normal.x>0?e.max.x:e.min.x,xr.y=s.normal.y>0?e.max.y:e.min.y,xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $l=new ct;class tl{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];$l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gs),i[s].setFromProjectionMatrix($l,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new tl().copy(this)}}class wu extends Dt{constructor(e=[],t=ns,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bd extends Dt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends Dt{constructor(e,t,i=In,s,r,a,o=Lt,l=Lt,c,u=li,f=1){if(u!==li&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Tu extends rs{constructor(e,t=In,i=ns,s,r,a=Lt,o=Lt,l,c=li){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Au extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function g(b,m,p,v,C,x,I,y,_,M,L){const w=x/_,N=I/M,D=x/2,A=I/2,P=y/2,T=_+1,O=M+1;let S=0,k=0;const z=new V;for(let J=0;J<O;J++){const B=J*N-A;for(let $=0;$<T;$++){const j=$*w-D;z[b]=j*v,z[m]=B*C,z[p]=P,c.push(z.x,z.y,z.z),z[b]=0,z[m]=0,z[p]=y>0?1:-1,u.push(z.x,z.y,z.z),f.push($/_),f.push(1-J/M),S+=1}}for(let J=0;J<M;J++)for(let B=0;B<_;B++){const $=d+B+T*J,j=d+B+T*(J+1),Z=d+(B+1)+T*(J+1),de=d+(B+1)+T*J;l.push($,j,de),l.push(j,Z,de),k+=6}o.addGroup(h,k,L),h+=k,d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ci extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],h=[];let g=0;const b=[],m=i/2;let p=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(h,2));function v(){const x=new V,I=new V;let y=0;const _=(t-e)/i;for(let M=0;M<=r;M++){const L=[],w=M/r,N=w*(t-e)+e;for(let D=0;D<=s;D++){const A=D/s,P=A*l+o,T=Math.sin(P),O=Math.cos(P);I.x=N*T,I.y=-w*i+m,I.z=N*O,f.push(I.x,I.y,I.z),x.set(T,_,O).normalize(),d.push(x.x,x.y,x.z),h.push(A,1-w),L.push(g++)}b.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){const w=b[L][M],N=b[L+1][M],D=b[L+1][M+1],A=b[L][M+1];(e>0||L!==0)&&(u.push(w,N,A),y+=3),(t>0||L!==r-1)&&(u.push(N,D,A),y+=3)}c.addGroup(p,y,0),p+=y}function C(x){const I=g,y=new me,_=new V;let M=0;const L=x===!0?e:t,w=x===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*w,0),d.push(0,w,0),h.push(.5,.5),g++;const N=g;for(let D=0;D<=s;D++){const P=D/s*l+o,T=Math.cos(P),O=Math.sin(P);_.x=L*O,_.y=m*w,_.z=L*T,f.push(_.x,_.y,_.z),d.push(0,w,0),y.x=T*.5+.5,y.y=O*.5*w+.5,h.push(y.x,y.y),g++}for(let D=0;D<s;D++){const A=I+D,P=N+D;x===!0?u.push(P,P+1,A):u.push(P+1,P,A),M+=3}c.addGroup(p,M,x===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zr extends ci{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Zr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nl extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const C=new V,x=new V,I=new V;for(let y=0;y<t.length;y+=3)h(t[y+0],C),h(t[y+1],x),h(t[y+2],I),l(C,x,I,v)}function l(v,C,x,I){const y=I+1,_=[];for(let M=0;M<=y;M++){_[M]=[];const L=v.clone().lerp(x,M/y),w=C.clone().lerp(x,M/y),N=y-M;for(let D=0;D<=N;D++)D===0&&M===y?_[M][D]=L:_[M][D]=L.clone().lerp(w,D/N)}for(let M=0;M<y;M++)for(let L=0;L<2*(y-M)-1;L++){const w=Math.floor(L/2);L%2===0?(d(_[M][w+1]),d(_[M+1][w]),d(_[M][w])):(d(_[M][w+1]),d(_[M+1][w+1]),d(_[M+1][w]))}}function c(v){const C=new V;for(let x=0;x<r.length;x+=3)C.x=r[x+0],C.y=r[x+1],C.z=r[x+2],C.normalize().multiplyScalar(v),r[x+0]=C.x,r[x+1]=C.y,r[x+2]=C.z}function u(){const v=new V;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];const x=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;a.push(x,1-I)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){const C=a[v+0],x=a[v+2],I=a[v+4],y=Math.max(C,x,I),_=Math.min(C,x,I);y>.9&&_<.1&&(C<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,C){const x=v*3;C.x=e[x+0],C.y=e[x+1],C.z=e[x+2]}function g(){const v=new V,C=new V,x=new V,I=new V,y=new me,_=new me,M=new me;for(let L=0,w=0;L<r.length;L+=9,w+=6){v.set(r[L+0],r[L+1],r[L+2]),C.set(r[L+3],r[L+4],r[L+5]),x.set(r[L+6],r[L+7],r[L+8]),y.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),M.set(a[w+4],a[w+5]),I.copy(v).add(C).add(x).divideScalar(3);const N=m(I);b(y,w+0,v,N),b(_,w+2,C,N),b(M,w+4,x,N)}}function b(v,C,x,I){I<0&&v.x===1&&(a[C]=v.x-1),x.x===0&&x.z===0&&(a[C]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.vertices,e.indices,e.radius,e.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],d=i[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new V,s=[],r=[],a=[],o=new V,l=new ct;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Je(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class il extends Un{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class kd extends il{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Kl=new V,Jl=new V,wa=new sl,Ta=new sl,Aa=new sl;class Gd extends Un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Jl.subVectors(s[0],s[1]).add(s[0]),c=Jl);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Kl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),h),b=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),wa.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,b,m),Ta.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,b,m),Aa.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ta.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Aa.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(wa.calc(l),Ta.calc(l),Aa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ql(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Hd(n,e){const t=1-n;return t*t*e}function Vd(n,e){return 2*(1-n)*n*e}function Wd(n,e){return n*n*e}function Cs(n,e,t,i){return Hd(n,e)+Vd(n,t)+Wd(n,i)}function Xd(n,e){const t=1-n;return t*t*t*e}function qd(n,e){const t=1-n;return 3*t*t*n*e}function Yd(n,e){return 3*(1-n)*n*n*e}function Zd(n,e){return n*n*n*e}function Ps(n,e,t,i,s){return Xd(n,e)+qd(n,t)+Yd(n,i)+Zd(n,s)}class Ru extends Un{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $d extends Un{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y),Ps(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cu extends Un{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kd extends Un{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends Un{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends Un{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y),Cs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ql(o,l.x,c.x,u.x,f.x),Ql(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var Ro=Object.freeze({__proto__:null,ArcCurve:kd,CatmullRomCurve3:Gd,CubicBezierCurve:Ru,CubicBezierCurve3:$d,EllipseCurve:il,LineCurve:Cu,LineCurve3:Kd,QuadraticBezierCurve:Pu,QuadraticBezierCurve3:Jd,SplineCurve:Lu});class Qd extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Ro[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class jl extends Qd{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Cu(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Pu(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Ru(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Lu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new il(e,t,i,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hs extends jl{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new jl().fromJSON(s))}return this}}function jd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Du(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=rf(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let d=t;d<s;d+=t){const h=n[d],g=n[d+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Vs(r,a,t,o,l,c,0),a}function Du(n,e,t,i,s){let r;if(s===gf(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ec(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ec(a/i|0,n[a],n[a+1],r);return r&&as(r,r.next)&&(Xs(r),r=r.next),r}function Ti(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(as(t,t.next)||xt(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&uf(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?tf(n,i,s,r):ef(n)){e.push(l.i,n.i,c.i),Xs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=nf(Ti(n),e),Vs(n,e,t,i,s,r,2)):a===2&&sf(n,e,t,i,s,r):Vs(Ti(n),e,t,i,s,r,1);break}}}function ef(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&ys(s,o,r,l,a,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tf(n,e,t,i){const s=n.prev,r=n,a=n.next;if(xt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,h=Math.min(o,l,c),g=Math.min(u,f,d),b=Math.max(o,l,c),m=Math.max(u,f,d),p=Co(h,g,e,t,i),v=Co(b,m,e,t,i);let C=n.prevZ,x=n.nextZ;for(;C&&C.z>=p&&x&&x.z<=v;){if(C.x>=h&&C.x<=b&&C.y>=g&&C.y<=m&&C!==s&&C!==a&&ys(o,u,l,f,c,d,C.x,C.y)&&xt(C.prev,C,C.next)>=0||(C=C.prevZ,x.x>=h&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ys(o,u,l,f,c,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;C&&C.z>=p;){if(C.x>=h&&C.x<=b&&C.y>=g&&C.y<=m&&C!==s&&C!==a&&ys(o,u,l,f,c,d,C.x,C.y)&&xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;x&&x.z<=v;){if(x.x>=h&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ys(o,u,l,f,c,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function nf(n,e){let t=n;do{const i=t.prev,s=t.next.next;!as(i,s)&&Nu(i,t,t.next,s)&&Ws(i,s)&&Ws(s,i)&&(e.push(i.i,t.i,s.i),Xs(t),Xs(t.next),t=n=s),t=t.next}while(t!==n);return Ti(t)}function sf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ff(a,o)){let l=Uu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Vs(a,e,t,i,s,r,0),Vs(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function rf(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Du(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(df(c))}s.sort(af);for(let r=0;r<s.length;r++)t=of(s[r],t);return t}function af(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function of(n,e){const t=lf(n,e);if(!t)return e;const i=Uu(t,n);return Ti(i,i.next),Ti(t,t.next)}function lf(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(as(n,t))return t;do{if(as(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Iu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const f=Math.abs(s-t.y)/(i-t.x);Ws(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&cf(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function cf(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function uf(n,e,t,i){let s=n;do s.z===0&&(s.z=Co(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hf(s)}function hf(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Co(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function df(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Iu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ys(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Iu(n,e,t,i,s,r,a,o)}function ff(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!pf(n,e)&&(Ws(n,e)&&Ws(e,n)&&mf(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||as(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function as(n,e){return n.x===e.x&&n.y===e.y}function Nu(n,e,t,i){const s=Sr(xt(n,e,t)),r=Sr(xt(n,e,i)),a=Sr(xt(t,i,n)),o=Sr(xt(t,i,e));return!!(s!==r&&a!==o||s===0&&Mr(n,t,e)||r===0&&Mr(n,i,e)||a===0&&Mr(t,n,i)||o===0&&Mr(t,e,i))}function Mr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sr(n){return n>0?1:n<0?-1:0}function pf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ws(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function mf(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uu(n,e){const t=Po(n.i,n.x,n.y),i=Po(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ec(n,e,t,i){const s=Po(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Po(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gf(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class _f{static triangulate(e,t,i=2){return jd(e,t,i)}}class Xn{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Xn.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];tc(e),nc(i,e);let a=e.length;t.forEach(tc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,nc(i,t[l]);const o=_f.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function tc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class os extends Nt{constructor(e=new Hs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vf;let C,x=!1,I,y,_,M;if(p){C=p.getSpacedPoints(u),x=!0,d=!1;const W=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(u,W),y=new V,_=new V,M=new V}d||(m=0,h=0,g=0,b=0);const L=o.extractPoints(c);let w=L.shape;const N=L.holes;if(!Xn.isClockWise(w)){w=w.reverse();for(let W=0,re=N.length;W<re;W++){const le=N[W];Xn.isClockWise(le)&&(N[W]=le.reverse())}}function A(W){const le=10000000000000001e-36;let he=W[0];for(let ge=1;ge<=W.length;ge++){const Ie=ge%W.length,ye=W[Ie],Be=ye.x-he.x,He=ye.y-he.y,je=Be*Be+He*He,X=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(he.x),Math.abs(he.y)),ft=le*X*X;if(je<=ft){W.splice(Ie,1),ge--;continue}he=ye}}A(w),N.forEach(A);const P=N.length,T=w;for(let W=0;W<P;W++){const re=N[W];w=w.concat(re)}function O(W,re,le){return re||rt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(re,le)}const S=w.length;function k(W,re,le){let he,ge,Ie;const ye=W.x-re.x,Be=W.y-re.y,He=le.x-W.x,je=le.y-W.y,X=ye*ye+Be*Be,ft=ye*je-Be*He;if(Math.abs(ft)>Number.EPSILON){const Ke=Math.sqrt(X),at=Math.sqrt(He*He+je*je),Te=re.x-Be/Ke,mt=re.y+ye/Ke,Ge=le.x-je/at,Ve=le.y+He/at,U=((Ge-Te)*je-(Ve-mt)*He)/(ye*je-Be*He);he=Te+ye*U-W.x,ge=mt+Be*U-W.y;const E=he*he+ge*ge;if(E<=2)return new me(he,ge);Ie=Math.sqrt(E/2)}else{let Ke=!1;ye>Number.EPSILON?He>Number.EPSILON&&(Ke=!0):ye<-Number.EPSILON?He<-Number.EPSILON&&(Ke=!0):Math.sign(Be)===Math.sign(je)&&(Ke=!0),Ke?(he=-Be,ge=ye,Ie=Math.sqrt(X)):(he=ye,ge=Be,Ie=Math.sqrt(X/2))}return new me(he/Ie,ge/Ie)}const z=[];for(let W=0,re=T.length,le=re-1,he=W+1;W<re;W++,le++,he++)le===re&&(le=0),he===re&&(he=0),z[W]=k(T[W],T[le],T[he]);const J=[];let B,$=z.concat();for(let W=0,re=P;W<re;W++){const le=N[W];B=[];for(let he=0,ge=le.length,Ie=ge-1,ye=he+1;he<ge;he++,Ie++,ye++)Ie===ge&&(Ie=0),ye===ge&&(ye=0),B[he]=k(le[he],le[Ie],le[ye]);J.push(B),$=$.concat(B)}let j;if(m===0)j=Xn.triangulateShape(T,N);else{const W=[],re=[];for(let le=0;le<m;le++){const he=le/m,ge=h*Math.cos(he*Math.PI/2),Ie=g*Math.sin(he*Math.PI/2)+b;for(let ye=0,Be=T.length;ye<Be;ye++){const He=O(T[ye],z[ye],Ie);Ee(He.x,He.y,-ge),he===0&&W.push(He)}for(let ye=0,Be=P;ye<Be;ye++){const He=N[ye];B=J[ye];const je=[];for(let X=0,ft=He.length;X<ft;X++){const Ke=O(He[X],B[X],Ie);Ee(Ke.x,Ke.y,-ge),he===0&&je.push(Ke)}he===0&&re.push(je)}}j=Xn.triangulateShape(W,re)}const Z=j.length,de=g+b;for(let W=0;W<S;W++){const re=d?O(w[W],$[W],de):w[W];x?(_.copy(I.normals[0]).multiplyScalar(re.x),y.copy(I.binormals[0]).multiplyScalar(re.y),M.copy(C[0]).add(_).add(y),Ee(M.x,M.y,M.z)):Ee(re.x,re.y,0)}for(let W=1;W<=u;W++)for(let re=0;re<S;re++){const le=d?O(w[re],$[re],de):w[re];x?(_.copy(I.normals[W]).multiplyScalar(le.x),y.copy(I.binormals[W]).multiplyScalar(le.y),M.copy(C[W]).add(_).add(y),Ee(M.x,M.y,M.z)):Ee(le.x,le.y,f/u*W)}for(let W=m-1;W>=0;W--){const re=W/m,le=h*Math.cos(re*Math.PI/2),he=g*Math.sin(re*Math.PI/2)+b;for(let ge=0,Ie=T.length;ge<Ie;ge++){const ye=O(T[ge],z[ge],he);Ee(ye.x,ye.y,f+le)}for(let ge=0,Ie=N.length;ge<Ie;ge++){const ye=N[ge];B=J[ge];for(let Be=0,He=ye.length;Be<He;Be++){const je=O(ye[Be],B[Be],he);x?Ee(je.x,je.y+C[u-1].y,C[u-1].x+le):Ee(je.x,je.y,f+le)}}}Se(),be();function Se(){const W=s.length/3;if(d){let re=0,le=S*re;for(let he=0;he<Z;he++){const ge=j[he];ue(ge[2]+le,ge[1]+le,ge[0]+le)}re=u+m*2,le=S*re;for(let he=0;he<Z;he++){const ge=j[he];ue(ge[0]+le,ge[1]+le,ge[2]+le)}}else{for(let re=0;re<Z;re++){const le=j[re];ue(le[2],le[1],le[0])}for(let re=0;re<Z;re++){const le=j[re];ue(le[0]+S*u,le[1]+S*u,le[2]+S*u)}}i.addGroup(W,s.length/3-W,0)}function be(){const W=s.length/3;let re=0;ce(T,re),re+=T.length;for(let le=0,he=N.length;le<he;le++){const ge=N[le];ce(ge,re),re+=ge.length}i.addGroup(W,s.length/3-W,1)}function ce(W,re){let le=W.length;for(;--le>=0;){const he=le;let ge=le-1;ge<0&&(ge=W.length-1);for(let Ie=0,ye=u+m*2;Ie<ye;Ie++){const Be=S*Ie,He=S*(Ie+1),je=re+he+Be,X=re+ge+Be,ft=re+ge+He,Ke=re+he+He;H(je,X,ft,Ke)}}}function Ee(W,re,le){l.push(W),l.push(re),l.push(le)}function ue(W,re,le){Q(W),Q(re),Q(le);const he=s.length/3,ge=v.generateTopUV(i,s,he-3,he-2,he-1);K(ge[0]),K(ge[1]),K(ge[2])}function H(W,re,le,he){Q(W),Q(re),Q(he),Q(re),Q(le),Q(he);const ge=s.length/3,Ie=v.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);K(Ie[0]),K(Ie[1]),K(Ie[3]),K(Ie[1]),K(Ie[2]),K(Ie[3])}function Q(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function K(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return xf(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ro[s.type]().fromJSON(s)),new os(i,e.options)}}const vf={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],h=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-f),new me(d,1-g),new me(b,1-p)]:[new me(o,1-l),new me(u,1-f),new me(h,1-g),new me(m,1-p)]}};function xf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $r extends nl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $r(e.radius,e.detail)}}class Kr extends Nt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,f=new V,d=new me,h=new V,g=new V,b=new V;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,b.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=b.x,h.y+=b.y,h.z+=b.z,h.normalize(),l.push(h.x,h.y,h.z),b.copy(g)}for(let v=0;v<=t;v++){const C=i+v*u*s,x=Math.sin(C),I=Math.cos(C);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*x,f.y=e[y].y,f.z=e[y].x*I,a.push(f.x,f.y,f.z),d.x=v/t,d.y=y/(e.length-1),o.push(d.x,d.y);const _=l[3*y+0]*x,M=l[3*y+1],L=l[3*y+0]*I;c.push(_,M,L)}}for(let v=0;v<t;v++)for(let C=0;C<e.length-1;C++){const x=C+v*e.length,I=x,y=x+e.length,_=x+e.length+1,M=x+1;r.push(I,y,M),r.push(_,M,y)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ks extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,h=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const v=p*d-a;for(let C=0;C<c;C++){const x=C*f-r;g.push(x,-v,0),b.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const C=v+c*p,x=v+c*(p+1),I=v+1+c*(p+1),y=v+1+c*p;h.push(C,x,y),h.push(x,I,y)}this.setIndex(h),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.widthSegments,e.heightSegments)}}class rl extends Nt{constructor(e=new Hs([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(u){const f=s.length/3,d=u.extractPoints(t);let h=d.shape;const g=d.holes;Xn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Xn.isClockWise(v)===!0&&(g[m]=v.reverse())}const b=Xn.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];h=h.concat(v)}for(let m=0,p=h.length;m<p;m++){const v=h[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=b.length;m<p;m++){const v=b[m],C=v[0]+f,x=v[1]+f,I=v[2]+f;i.push(C,x,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Mf(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new rl(i,e.curveSegments)}}function Mf(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class al extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new V,d=new V,h=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){const v=[],C=p/i,x=a+C*o,I=e*Math.cos(x),y=Math.sqrt(e*e-I*I);let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const L=M/t,w=s+L*r;f.x=-y*Math.cos(w),f.y=I,f.z=y*Math.sin(w),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(L+_,1-C),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const C=u[p][v+1],x=u[p][v],I=u[p+1][v],y=u[p+1][v+1];(p!==0||a>0)&&h.push(C,x,y),(p!==i-1||l<Math.PI)&&h.push(x,I,y)}this.setIndex(h),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(ic(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ic(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const s in i)e[s]=i[s]}return e}function ic(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ou(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const yf={clone:ls,merge:Vt};var bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wf extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bi extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bs,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lo extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Tf extends Ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bs,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fu extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bs,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Af extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rf extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zu extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ra=new ct,sc=new V,rc=new V;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(sc),rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ra,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yr=new V,br=new on,Mn=new V;class ku extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yr,br,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(yr,br,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,br,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ti=new V,ac=new me,oc=new me;class Kt extends ku{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,ac,oc),t.subVectors(oc,ac)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(As*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cf extends Bu{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Pf extends zu{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Lf extends Bu{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}}class Df extends zu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class If extends ku{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gi=-90,Hi=1;class Do extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new Kt(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const a=new Kt(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new Kt(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const l=new Kt(Gi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Gi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Nf extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const lc=new ct;class Gu{constructor(e,t,i=0,s=1/0){this.ray=new el(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lc),this}intersectObject(e,t=!0,i=[]){return Io(e,this,i,t),i.sort(cc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Io(e[s],this,i,t);return i.sort(cc),i}}function cc(n,e){return n.distance-e.distance}function Io(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Io(r[a],e,t,!0)}}class Ls{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Uf extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function uc(n,e,t,i){const s=Of(i);switch(t){case cu:return n*e;case qo:return n*e/s.components*s.byteLength;case Yo:return n*e/s.components*s.byteLength;case wi:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case uu:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case $o:return n*e*4/s.components*s.byteLength;case Dr:case Ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ja:case ja:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(n,8)*Math.max(e,8)/2;case eo:case to:case io:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case no:case Gr:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case So:case yo:case bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eo:case wo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hr:case To:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Of(n){switch(n){case an:case ru:return{byteLength:1,components:1};case zs:case au:case Nn:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case In:case Vo:case _n:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ff(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],b=f[h];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const b=f[h];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Cp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Up=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Op=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,u0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:zf,alphahash_pars_fragment:Bf,alphamap_fragment:kf,alphamap_pars_fragment:Gf,alphatest_fragment:Hf,alphatest_pars_fragment:Vf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:up,emissivemap_fragment:hp,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:_p,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Cp,envmap_vertex:xp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:yp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Np,lights_physical_pars_fragment:Up,lights_fragment_begin:Op,lights_fragment_maps:Fp,lights_fragment_end:zp,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Vp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Kp,morphcolor_vertex:Jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:jp,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:um,opaque_fragment:hm,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:Mm,shadowmap_vertex:Sm,shadowmask_pars_fragment:ym,skinbase_vertex:bm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Om,background_vert:Fm,background_frag:zm,backgroundCube_vert:Bm,backgroundCube_frag:km,cube_vert:Gm,cube_frag:Hm,depth_vert:Vm,depth_frag:Wm,distance_vert:Xm,distance_frag:qm,equirect_vert:Ym,equirect_frag:Zm,linedashed_vert:$m,linedashed_frag:Km,meshbasic_vert:Jm,meshbasic_frag:Qm,meshlambert_vert:jm,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:u0,points_vert:h0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},wn={basic:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Vt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Vt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Vt([Le.points,Le.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Vt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Vt([Le.common,Le.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Vt([Le.sprite,Le.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Vt([Le.common,Le.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Vt([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};wn.physical={uniforms:Vt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Er={r:0,b:0,g:0},_0=new ct,Vu=new qe;Vu.set(-1,0,0,0,1,0,0,0,1);function v0(n,e,t,i,s,r){const a=new Ze(0);let o=s===!0?0:1,l,c,u=null,f=0,d=null;function h(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){const x=v.backgroundBlurriness>0;C=e.get(C,x)}return C}function g(v){let C=!1;const x=h(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),C=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,C){const x=h(C);x&&x.isCubeTexture?(c===void 0&&(c=new nt(new hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ls(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=it.getTransfer(x.colorSpace)!==ht,(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nt(new Ks(2,2),new ui({name:"BackgroundMaterial",uniforms:ls(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,C){v.getRGB(Er,Ou(n)),t.buffers.color.setClear(Er.r,Er.g,Er.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:b,dispose:p}}function x0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(N,D,A,P,T){let O=!1;const S=f(N,P,A,D);r!==S&&(r=S,c(r.object)),O=h(N,P,A,T),O&&g(N,P,A,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(N,D,A,P),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,D,A,P){const T=P.wireframe===!0;let O=i[D.id];O===void 0&&(O={},i[D.id]=O);const S=N.isInstancedMesh===!0?N.id:0;let k=O[S];k===void 0&&(k={},O[S]=k);let z=k[A.id];z===void 0&&(z={},k[A.id]=z);let J=z[T];return J===void 0&&(J=d(l()),z[T]=J),J}function d(N){const D=[],A=[],P=[];for(let T=0;T<t;T++)D[T]=0,A[T]=0,P[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:A,attributeDivisors:P,object:N,attributes:{},index:null}}function h(N,D,A,P){const T=r.attributes,O=D.attributes;let S=0;const k=A.getAttributes();for(const z in k)if(k[z].location>=0){const B=T[z];let $=O[z];if($===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;S++}return r.attributesNum!==S||r.index!==P}function g(N,D,A,P){const T={},O=D.attributes;let S=0;const k=A.getAttributes();for(const z in k)if(k[z].location>=0){let B=O[z];B===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(B=N.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),T[z]=$,S++}r.attributes=T,r.attributesNum=S,r.index=P}function b(){const N=r.newAttributes;for(let D=0,A=N.length;D<A;D++)N[D]=0}function m(N){p(N,0)}function p(N,D){const A=r.newAttributes,P=r.enabledAttributes,T=r.attributeDivisors;A[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),T[N]!==D&&(n.vertexAttribDivisor(N,D),T[N]=D)}function v(){const N=r.newAttributes,D=r.enabledAttributes;for(let A=0,P=D.length;A<P;A++)D[A]!==N[A]&&(n.disableVertexAttribArray(A),D[A]=0)}function C(N,D,A,P,T,O,S){S===!0?n.vertexAttribIPointer(N,D,A,T,O):n.vertexAttribPointer(N,D,A,P,T,O)}function x(N,D,A,P){b();const T=P.attributes,O=A.getAttributes(),S=D.defaultAttributeValues;for(const k in O){const z=O[k];if(z.location>=0){let J=T[k];if(J===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){const B=J.normalized,$=J.itemSize,j=e.get(J);if(j===void 0)continue;const Z=j.buffer,de=j.type,Se=j.bytesPerElement,be=de===n.INT||de===n.UNSIGNED_INT||J.gpuType===Vo;if(J.isInterleavedBufferAttribute){const ce=J.data,Ee=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ue=J.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)p(z.location+H,ce.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let H=0;H<z.locationSize;H++)C(z.location+H,$/z.locationSize,de,B,Ee*Se,(ue+$/z.locationSize*H)*Se,be)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)p(z.location+ce,J.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ce=0;ce<z.locationSize;ce++)C(z.location+ce,$/z.locationSize,de,B,$*Se,$/z.locationSize*ce*Se,be)}}else if(S!==void 0){const B=S[k];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(z.location,B);break;case 3:n.vertexAttrib3fv(z.location,B);break;case 4:n.vertexAttrib4fv(z.location,B);break;default:n.vertexAttrib1fv(z.location,B)}}}}v()}function I(){L();for(const N in i){const D=i[N];for(const A in D){const P=D[A];for(const T in P){const O=P[T];for(const S in O)u(O[S].object),delete O[S];delete P[T]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;const D=i[N.id];for(const A in D){const P=D[A];for(const T in P){const O=P[T];for(const S in O)u(O[S].object),delete O[S];delete P[T]}}delete i[N.id]}function _(N){for(const D in i){const A=i[D];for(const P in A){const T=A[P];if(T[N.id]===void 0)continue;const O=T[N.id];for(const S in O)u(O[S].object),delete O[S];delete T[N.id]}}}function M(N){for(const D in i){const A=i[D],P=N.isInstancedMesh===!0?N.id:0,T=A[P];if(T!==void 0){for(const O in T){const S=T[O];for(const k in S)u(S[k].object),delete S[k];delete T[O]}delete A[P],Object.keys(A).length===0&&delete i[D]}}}function L(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function M0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Cn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==_n&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:x,maxSamples:I,samples:y}}function y0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new En,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const v=r?0:i,C=v*4;let x=p.clippingState||null;l.value=x,x=u(g,d,C,h);for(let I=0;I!==C;++I)x[I]=t[I];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){const b=f!==null?f.length:0;let m=null;if(b!==0){if(m=l.value,g!==!0||m===null){const p=h+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,x=h;C!==b;++C,x+=4)a.copy(f[C]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class ol extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Qi});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Qt),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const hc=256,b0=3,E0=20,Wu=256,Xu=16,w0=3,T0=new V,A0=new Ze;class qs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Do(1,10,null),this._boxMesh=new nt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=T0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(A0));const m=new Do(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hc,mu(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===Fs?this._setSize(e.image.length===0?hc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=dc(e,!1,!1),i=Math.log2(e)-b0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ns||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R0(),this._integrationMaterial=C0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xu);for(let a=0;a<=i;a++){const o=qs.lodToRoughness(a,i);if(a>i-w0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function dc(n,e,t){return new ol(n,{minFilter:ai,generateMipmaps:e,type:Nn,colorSpace:Vr,depthBuffer:t})}function Js(n,e,t){return new ui({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Xt,blending:Qi,depthTest:!1,depthWrite:!1})}function R0(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function C0(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function P0(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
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
	`)}function fc(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pc(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===ta||h===na)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const b=new ol(g.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,g=h===ta||h===na,b=h===ns||h===Fs;if(g||b){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new qs(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return g&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new qs(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===ta?d.mapping=ns:h===na&&(d.mapping=Fs),d}function l(d){let h=0;const g=6;for(let b=0;b<g;b++)d[b]!==void 0&&h++;return h===g}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function D0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function I0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){const b=g.attributes;for(const m in b)e.update(b[m],n.ARRAY_BUFFER)}function f(g){const b=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const v=b!==null?b.array.length:m.array.length/3-1,C=m.count>=65535?yu:Su,x=new C(Math.ceil(v/3)*6,1),I=x.array;if(b!==null){const _=b.array;p=b.version;for(let M=0,L=0;M<v;M+=3){const w=_[M+0],N=_[M+1],D=_[M+2];I[L++]=w,I[L++]=N,I[L++]=N,I[L++]=D,I[L++]=D,I[L++]=w}}else{p=m.version;for(let _=0,M=0;_<v;_+=3){const L=_+0,w=_+1,N=_+2;I[M++]=L,I[M++]=w,I[M++]=w,I[M++]=N,I[M++]=N,I[M++]=L}}x.version=p;const y=r.get(g);y&&e.remove(y),r.set(g,x)}function d(g){const b=r.get(g);if(b){const m=g.index;m!==null&&b.version<m.version&&f(g)}else f(g);return r.get(g)}function h(){for(const g in s){const b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function N0(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let b=0;for(let m=0;m<h;m++)b+=d[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function O0(n,e,t){const i=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let C=0;h===!0&&(C=1),g===!0&&(C=2),b===!0&&(C=3);let x=o.attributes.position.count*C,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const y=new Float32Array(x*I*4*f),_=new vu(y,x,I,f);_.type=_n,_.needsUpdate=!0;const M=C*4;for(let w=0;w<f;w++){const N=m[w],D=p[w],A=v[w],P=x*I*4*w;for(let T=0;T<N.count;T++){const O=T*M;h===!0&&(s.fromBufferAttribute(N,T),y[P+O+0]=s.x,y[P+O+1]=s.y,y[P+O+2]=s.z,y[P+O+3]=0),g===!0&&(s.fromBufferAttribute(D,T),y[P+O+4]=s.x,y[P+O+5]=s.y,y[P+O+6]=s.z,y[P+O+7]=0),b===!0&&(s.fromBufferAttribute(A,T),y[P+O+8]=s.x,y[P+O+9]=s.y,y[P+O+10]=s.z,y[P+O+11]=A.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new me(x,I)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];const g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function F0(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const z0={[Qc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function B0(n,e,t,i,s,r){const a=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Nt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));const f=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,f),h=new If(-1,1,1,-1,0,1);let g=null,b=null,m=!1,p,v=null,C=[],x=!1;this.setSize=function(I,y){a.setSize(I,y),o!==null&&o.setSize(I,y),l!==null&&l.setSize(I,y);for(let _=0;_<C.length;_++){const M=C[_];M.setSize&&M.setSize(I,y)}},this.setEffects=function(I){C=I,x=C.length>0&&C[0].isRenderPass===!0;const y=a.width,_=a.height;C.length>0&&o===null&&(o=new Dn(y,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(y,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&C.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new rs(y,_),r===!0&&(c.format=oi,c.type=is)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<C.length;L++){const w=C[L];w.setSize&&w.setSize(y,_),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(I,y){if(m||I.toneMapping===Yn&&C.length===0)return!1;if(v=y,y!==null){const _=y.width,M=y.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return x===!1&&I.setRenderTarget(a),p=I.toneMapping,I.toneMapping=Yn,!0},this.hasRenderPass=function(){return x},this.end=function(I,y){I.toneMapping=p,m=!0;let _=a,M=o;for(let L=0;L<C.length;L++){const w=C[L];w.enabled!==!1&&(w.render(I,M,_,y),w.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==I.outputColorSpace||b!==I.toneMapping){g=I.outputColorSpace,b=I.toneMapping,f.defines={},it.getTransfer(g)===ht&&(f.defines.SRGB_TRANSFER="");const L=z0[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,I.setRenderTarget(v),I.render(d,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const qu=new Dt,Yu=new rs(1,1),Zu=new Tu(1),$u=new vu,Ku=new Sd,Ju=new wu,mc=[],gc=[],_c=new Float32Array(16),vc=new Float32Array(9),xc=new Float32Array(4);function cs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=mc[s];if(r===void 0&&(r=new Float32Array(s),mc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jr(n,e){let t=gc[e];t===void 0&&(t=new Int32Array(e),gc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function H0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function V0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function W0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;xc.set(i),n.uniformMatrix2fv(this.addr,!1,xc),wt(t,i)}}function X0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;vc.set(i),n.uniformMatrix3fv(this.addr,!1,vc),wt(t,i)}}function q0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;_c.set(i),n.uniformMatrix4fv(this.addr,!1,_c),wt(t,i)}}function Y0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function J0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function j0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function Qr(n){return n.version===0&&(n.compareFunction=fu,n.needsUpdate=!0),n}function tg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qr(Yu):r=qu,t.setTexture2D(e||r,s)}function ng(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ku,s)}function ig(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qr(Zu):r=Ju,t.setTextureCube(e||r,s)}function sg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$u,s)}function rg(n){switch(n){case 5126:return k0;case 35664:return G0;case 35665:return H0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return J0;case 36294:return Q0;case 36295:return j0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(n,e){n.uniform1fv(this.addr,e)}function og(n,e){const t=cs(e,this.size,2);n.uniform2fv(this.addr,t)}function lg(n,e){const t=cs(e,this.size,3);n.uniform3fv(this.addr,t)}function cg(n,e){const t=cs(e,this.size,4);n.uniform4fv(this.addr,t)}function ug(n,e){const t=cs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hg(n,e){const t=cs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dg(n,e){const t=cs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fg(n,e){n.uniform1iv(this.addr,e)}function pg(n,e){n.uniform2iv(this.addr,e)}function mg(n,e){n.uniform3iv(this.addr,e)}function gg(n,e){n.uniform4iv(this.addr,e)}function _g(n,e){n.uniform1uiv(this.addr,e)}function vg(n,e){n.uniform2uiv(this.addr,e)}function xg(n,e){n.uniform3uiv(this.addr,e)}function Mg(n,e){n.uniform4uiv(this.addr,e)}function Sg(n,e,t){const i=this.cache,s=e.length,r=Jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qr(Yu):a=qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yg(n,e,t){const i=this.cache,s=e.length,r=Jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ku,r[a])}function bg(n,e,t){const i=this.cache,s=e.length,r=Jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qr(Zu):a=Ju;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Eg(n,e,t){const i=this.cache,s=e.length,r=Jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$u,r[a])}function wg(n){switch(n){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return ug;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return xg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Eg}}class Tg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}}class Ag{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}}class Rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Mc(n,e){n.seq.push(e),n.map[e.id]=e}function Cg(n,e,t){const i=n.name,s=i.length;for(Ca.lastIndex=0;;){const r=Ca.exec(i),a=Ca.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mc(t,c===void 0?new Tg(o,n,e):new Ag(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Rg(o),Mc(t,f)),t=f}}}class Or{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Cg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Sc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Pg=37297;let Lg=0;function Dg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const yc=new qe;function Ig(n){it._getMatrix(yc,it.workingColorSpace,n);const e=`mat3( ${yc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dg(n.getShaderSource(e),o)}else return r}function Ng(n,e){const t=Ig(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ug={[Qc]:"Linear",[jc]:"Reinhard",[eu]:"Cineon",[Ho]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[tu]:"Custom"};function Og(n,e){const t=Ug[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new V;function Fg(){it.getLuminanceCoefficients(wr);const n=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Bg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function bs(n){return n!==""}function Ec(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(n){return n.replace(Gg,Hg)}function Hg(n,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return No(t)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tc(n){return n.replace(Vg,Wg)}function Wg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ac(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Xg={[ws]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function qg(n){return Xg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yg={[Fs]:"ENVMAP_MODE_REFRACTION"};function Zg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Yg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $g={[Yr]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function Kg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$g[n.combine]||"ENVMAP_BLENDING_NONE"}function Jg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zg(t),f=Kg(t),d=zg(t),h=Bg(r),g=s.createProgram();let b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(bs).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(bs).join(`
`),m.length>0&&(m+=`
`)):(b=[Ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),m=[Ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Ng("linearToOutputTexel",t.outputColorSpace),Fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),a=No(a),a=Ec(a,t),a=wc(a,t),o=No(o),o=Ec(o,t),o=wc(o,t),a=Tc(a),o=Tc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+b+a,C=p+m+o,x=Sc(s,s.VERTEX_SHADER,v),I=Sc(s,s.FRAGMENT_SHADER,C);s.attachShader(g,x),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(w){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(x)||"",A=s.getShaderInfoLog(I)||"",P=N.trim(),T=D.trim(),O=A.trim();let S=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(S=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,I);else{const z=bc(s,x,"vertex"),J=bc(s,I,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+z+`
`+J)}else P!==""?We("WebGLProgram: Program Info Log:",P):(T===""||O==="")&&(k=!1);k&&(w.diagnostics={runnable:S,programLog:P,vertexShader:{log:T,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(I),_=new Or(s,g),M=kg(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Pg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=I,this}let Qg=0;class jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new e_(e),t.set(e,i)),i}}class e_{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}}function t_(n){return n===wi||n===Gr||n===Hr}function n_(n,e,t,i,s,r){const a=new jo,o=new jg,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,L,w,N,D){const A=w.fog,P=N.geometry,T=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,S=e.get(_.envMap||T,O),k=d[_.type];let z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=J!==void 0?J.length:0;let $=0;P.morphAttributes.position!==void 0&&($=1),P.morphAttributes.normal!==void 0&&($=2),P.morphAttributes.color!==void 0&&($=3);let j,Z,de,Se;if(k){const Ae=wn[k];j=Ae.vertexShader,Z=Ae.fragmentShader}else{j=_.vertexShader,Z=_.fragmentShader;const Ae=o.getVertexShaderStage(_),ut=o.getFragmentShaderStage(_);o.update(_,Ae,ut),de=Ae.id,Se=ut.id}const be=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,H=!!_.map,Q=!!_.matcap,K=!!S,W=K&&S.isPMREMTexture===!0,re=!!_.aoMap,le=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,ge=!!_.normalMap,Ie=!!_.displacementMap,ye=!!_.emissiveMap,Be=!!_.metalnessMap,He=!!_.roughnessMap,je=_.anisotropy>0,X=_.clearcoat>0,ft=_.diffuseRoughness>0,Ke=_.dispersion>0,at=_.retroreflectivity>0,Te=_.iridescence>0,mt=_.sheen>0,Ge=_.transmission>0,Ve=je&&!!_.anisotropyMap,U=X&&!!_.clearcoatMap,E=X&&!!_.clearcoatNormalMap,te=X&&!!_.clearcoatRoughnessMap,xe=ft&&!!_.diffuseRoughnessMap,fe=Te&&!!_.iridescenceMap,we=Te&&!!_.iridescenceThicknessMap,Re=mt&&!!_.sheenColorMap,G=mt&&!!_.sheenRoughnessMap,Y=!!_.specularMap,oe=!!_.specularColorMap,F=!!_.specularIntensityMap,ie=Ge&&!!_.transmissionMap,ee=Ge&&!!_.thicknessMap,ve=!!_.gradientMap,pe=!!_.alphaMap,_e=_.alphaTest>0,Ne=!!_.alphaHash,Xe=!!_.extensions;let Me=Yn;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Me=n.toneMapping);const ke=W?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Ye={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:Z,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:H,matcap:Q,envMap:K,envMapMode:K&&S.mapping,envMapPMREM:W,envMapMaxLod:W?ke.length-1:null,envMapSize:W?ke[0].width:null,aoMap:re,lightMap:le,bumpMap:he,normalMap:ge,displacementMap:Ie,emissiveMap:ye,normalMapObjectSpace:ge&&_.normalMapType===Vh,normalMapTangentSpace:ge&&_.normalMapType===Bs,packedNormalMap:ge&&_.normalMapType===Bs&&t_(_.normalMap.format),metalnessMap:Be,roughnessMap:He,anisotropy:je,anisotropyMap:Ve,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:te,diffuseRoughness:ft,diffuseRoughnessMap:xe,dispersion:Ke,retroreflection:at,iridescence:Te,iridescenceMap:fe,iridescenceThicknessMap:we,sheen:mt,sheenColorMap:Re,sheenRoughnessMap:G,specularMap:Y,specularColorMap:oe,specularIntensityMap:F,transmission:Ge,transmissionMap:ie,thicknessMap:ee,gradientMap:ve,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:_e,alphaHash:Ne,combine:_.combine,mapUv:H&&h(_.map.channel),aoMapUv:re&&h(_.aoMap.channel),lightMapUv:le&&h(_.lightMap.channel),bumpMapUv:he&&h(_.bumpMap.channel),normalMapUv:ge&&h(_.normalMap.channel),displacementMapUv:Ie&&h(_.displacementMap.channel),emissiveMapUv:ye&&h(_.emissiveMap.channel),metalnessMapUv:Be&&h(_.metalnessMap.channel),roughnessMapUv:He&&h(_.roughnessMap.channel),anisotropyMapUv:Ve&&h(_.anisotropyMap.channel),clearcoatMapUv:U&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:G&&h(_.sheenRoughnessMap.channel),specularMapUv:Y&&h(_.specularMap.channel),specularColorMapUv:oe&&h(_.specularColorMap.channel),specularIntensityMapUv:F&&h(_.specularIntensityMap.channel),transmissionMapUv:ie&&h(_.transmissionMap.channel),thicknessMapUv:ee&&h(_.thicknessMap.channel),alphaMapUv:pe&&h(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||je),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(H||pe),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:H&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function b(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const M=d[_.type];let L;if(M){const w=wn[M];L=yf.clone(w.uniforms)}else L=_.uniforms;return L}function C(_,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new Jg(n,M,_,s),c.push(L),u.set(M,L)),L}function x(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function I(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:C,releaseProgram:x,releaseShaderCache:I,programs:c,dispose:y}}function i_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,b,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=g,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,h,g,b,m,p,v){v.reversedDepth===!0&&(m=-m);const C=o(d,h,g,b,m,p);g.transmission>0?i.push(C):g.transparent===!0?s.push(C):t.push(C)}function c(d,h,g,b,m,p){const v=o(d,h,g,b,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||s_),i.length>1&&i.sort(h||Rc),s.length>1&&s.sort(h||Rc)}function f(){for(let d=e,h=n.length;d<h;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function r_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Cc,n.set(i,[a])):s>=r.length?(a=new Cc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function a_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ze};break;case"SpotLight":t={position:new V,direction:new V,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function o_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let l_=0;function c_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function u_(n){const e=new a_,t=o_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const s=new V,r=new ct,a=new ct;function o(c){let u=0,f=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let h=0,g=0,b=0,m=0,p=0,v=0,C=0,x=0,I=0,y=0,_=0,M=0,L=0,w=0;c.sort(c_);for(let D=0,A=c.length;D<A;D++){const P=c[D],T=P.color,O=P.intensity,S=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===wi?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=T.r*O,f+=T.g*O,d+=T.b*O;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],O);w++}else if(P.isSunLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,B=t.get(P);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=B,i.sunShadowMap[g]=k;const $=J.getViewportCount();for(let j=0;j<$;j++)i.sunShadowMatrix[b+j]=J.getMatrix(j),i.sunShadowCascade[b+j]=J._cascadeData[j];b+=$,g++}i.sun[h]=z,h++}else if(P.isDirectionalLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,B=t.get(P);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=P.shadow.matrix,I++}i.directional[m]=z,m++}else if(P.isSpotLight){const z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(T).multiplyScalar(O),z.distance=S,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[v]=z;const J=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,J.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=J.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=k,_++}v++}else if(P.isRectAreaLight){const z=e.get(P);z.color.copy(T).multiplyScalar(O),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[C]=z,C++}else if(P.isPointLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const J=P.shadow,B=t.get(P);B.shadowIntensity=J.intensity,B.shadowBias=J.bias,B.shadowNormalBias=J.normalBias,B.shadowRadius=J.radius,B.shadowMapSize=J.mapSize,B.shadowCameraNear=J.camera.near,B.shadowCameraFar=J.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=P.shadow.matrix,y++}i.point[p]=z,p++}else if(P.isHemisphereLight){const z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(O),z.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[x]=z,x++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const N=i.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==C||N.hemiLength!==x||N.numSunShadows!==g||N.numDirectionalShadows!==I||N.numPointShadows!==y||N.numSpotShadows!==_||N.numSpotMaps!==M||N.numLightProbes!==w)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=C,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=w,N.sunLength=h,N.directionalLength=m,N.pointLength=p,N.spotLength=v,N.rectAreaLength=C,N.hemiLength=x,N.numSunShadows=g,N.numDirectionalShadows=I,N.numPointShadows=y,N.numSpotShadows=_,N.numSpotMaps=M,N.numLightProbes=w,i.version=l_++)}function l(c,u){let f=0,d=0,h=0,g=0,b=0,m=0;const p=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){const x=c[v];if(x.isSunLight){const I=i.sun[f];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(p),f++}else if(x.isDirectionalLight){const I=i.directional[d];I.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(x.isSpotLight){const I=i.spot[g];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(x.isRectAreaLight){const I=i.rectArea[b];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(x.width*.5,0,0),I.halfHeight.set(0,x.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){const I=i.point[h];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(p),h++}else if(x.isHemisphereLight){const I=i.hemi[m];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Pc(n){const e=new u_(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Pc(n),e.set(s,[o])):r>=a.length?(o=new Pc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],m_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Lc=new ct,_s=new V,Pa=new V;function g_(n,e,t){let i=new Gs;const s=new me,r=new me,a=new vt,o=new Af,l=new Rf,c={},u=t.maxTextureSize,f={[Ei]:Xt,[Xt]:Ei,[Tn]:Tn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let p=this.type;this.render=function(y,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Mh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);const L=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const A=p!==this.type;A&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(T=>T.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,T=y.length;P<T;P++){const O=y[P],S=O.shadow;if(S===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);const k=S.getFrameExtents();s.multiply(k),r.copy(S.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,S.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,S.mapSize.y=r.y));const z=n.state.buffers.depth.getReversed();if(S.camera._reversedDepth=z,S.map===null||A===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===Ss){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new Dn(s.x,s.y,{format:wi,type:Nn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),S.map.texture.name=O.name+".shadowMap",S.map.depthTexture=new rs(s.x,s.y,_n),S.map.depthTexture.name=O.name+".shadowMapDepth",S.map.depthTexture.format=li,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Lt,S.map.depthTexture.magFilter=Lt}else O.isPointLight?(S.map=new ol(s.x),S.map.depthTexture=new Tu(s.x,In)):(S.map=new Dn(s.x,s.y),S.map.depthTexture=new rs(s.x,s.y,In)),S.map.depthTexture.name=O.name+".shadowMap",S.map.depthTexture.format=li,this.type===ws?(S.map.depthTexture.compareFunction=z?du:hu,S.map.depthTexture.minFilter=Qt,S.map.depthTexture.magFilter=Qt):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Lt,S.map.depthTexture.magFilter=Lt);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==s.x||S.map.height!==s.y)&&S.map.setSize(s.x,s.y);const J=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();O.isPointLight!==!0&&S.updateMatrices(O,M);const B=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:M.layers;for(let $=0;$<J;$++){const j=S.getCamera($);if(O.isPointLight){const Z=S.camera,de=S.matrix,Se=O.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),_s.setFromMatrixPosition(O.matrixWorld),Z.position.copy(_s),Pa.copy(Z.position),Pa.add(p_[$]),Z.up.copy(m_[$]),Z.lookAt(Pa),Z.updateMatrixWorld(),de.makeTranslation(-_s.x,-_s.y,-_s.z),Lc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),S._frustum.setFromProjectionMatrix(Lc,Z.coordinateSystem,Z.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)n.setRenderTarget(S.map,$),n.clear();else{$===0&&(n.setRenderTarget(S.map),n.clear());const Z=S.getViewport($);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=S.getFrustum($),x(_,M,j,O,B,this.type)}S.isPointLightShadow!==!0&&this.type===Ss&&v(S,M),S.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,w,N)};function v(y,_){const M=e.update(b);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new Dn(s.x,s.y,{format:wi,type:Nn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,b,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,M,h,b,null)}function C(y,_,M,L){let w=null;const N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)w=N;else if(w=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=w.uuid,A=_.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let T=P[A];T===void 0&&(T=w.clone(),P[A]=T,_.addEventListener("dispose",I)),w=T}if(w.visible=_.visible,w.wireframe=_.wireframe,L===Ss?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=n.properties.get(w);D.light=M}return w}function x(y,_,M,L,w,N){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Ss)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const P=e.update(y),T=y.material;if(Array.isArray(T)){const O=P.groups;for(let S=0,k=O.length;S<k;S++){const z=O[S],J=T[z.materialIndex];if(J&&J.visible){const B=C(y,J,L,N);y.onBeforeShadow(n,y,_,M,P,B,z),n.renderBufferDirect(M,null,P,B,y,z),y.onAfterShadow(n,y,_,M,P,B,z)}}}else if(T.visible){const O=C(y,T,L,N);y.onBeforeShadow(n,y,_,M,P,O,null),n.renderBufferDirect(M,null,P,O,y,null),y.onAfterShadow(n,y,_,M,P,O,null)}}const A=y.children;for(let P=0,T=A.length;P<T;P++)x(A[P],_,M,L,w,N)}function I(y){y.target.removeEventListener("dispose",I);for(const M in c){const L=c[M],w=y.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function __(n,e){function t(){let F=!1;const ie=new vt;let ee=null;const ve=new vt(0,0,0,0);return{setMask:function(pe){ee!==pe&&!F&&(n.colorMask(pe,pe,pe,pe),ee=pe)},setLocked:function(pe){F=pe},setClear:function(pe,_e,Ne,Xe,Me){Me===!0&&(pe*=Xe,_e*=Xe,Ne*=Xe),ie.set(pe,_e,Ne,Xe),ve.equals(ie)===!1&&(n.clearColor(pe,_e,Ne,Xe),ve.copy(ie))},reset:function(){F=!1,ee=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,ee=null,ve=null,pe=null;return{setReversed:function(_e){if(ie!==_e){const Ne=e.get("EXT_clip_control");_e?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ie=_e;const Xe=pe;pe=null,this.setClear(Xe)}},getReversed:function(){return ie},setTest:function(_e){_e?ce(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(_e){ee!==_e&&!F&&(n.depthMask(_e),ee=_e)},setFunc:function(_e){if(ie&&(_e=ed[_e]),ve!==_e){switch(_e){case Va:n.depthFunc(n.NEVER);break;case Wa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=_e}},setLocked:function(_e){F=_e},setClear:function(_e){pe!==_e&&(pe=_e,ie&&(_e=1-_e),n.clearDepth(_e))},reset:function(){F=!1,ee=null,ve=null,pe=null,ie=!1}}}function s(){let F=!1,ie=null,ee=null,ve=null,pe=null,_e=null,Ne=null,Xe=null,Me=null;return{setTest:function(ke){F||(ke?ce(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(ke){ie!==ke&&!F&&(n.stencilMask(ke),ie=ke)},setFunc:function(ke,Ye,Ae){(ee!==ke||ve!==Ye||pe!==Ae)&&(n.stencilFunc(ke,Ye,Ae),ee=ke,ve=Ye,pe=Ae)},setOp:function(ke,Ye,Ae){(_e!==ke||Ne!==Ye||Xe!==Ae)&&(n.stencilOp(ke,Ye,Ae),_e=ke,Ne=Ye,Xe=Ae)},setLocked:function(ke){F=ke},setClear:function(ke){Me!==ke&&(n.clearStencil(ke),Me=ke)},reset:function(){F=!1,ie=null,ee=null,ve=null,pe=null,_e=null,Ne=null,Xe=null,Me=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,g=[],b=null,m=!1,p=null,v=null,C=null,x=null,I=null,y=null,_=null,M=new Ze(0,0,0),L=0,w=!1,N=null,D=null,A=null,P=null,T=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let S=!1,k=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),S=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),S=k>=2);let J=null,B={};const $=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),Z=new vt().fromArray($),de=new vt().fromArray(j);function Se(F,ie,ee,ve){const pe=new Uint8Array(4),_e=n.createTexture();n.bindTexture(F,_e),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ee;Ne++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ie+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return _e}const be={};be[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Os),he(!1),ge(wl),ce(n.CULL_FACE),re(Qi);function ce(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ee(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ue(F,ie){return d[F]!==ie?(n.bindFramebuffer(F,ie),d[F]=ie,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ie),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function H(F,ie){let ee=g,ve=!1;if(F){ee=h.get(ie),ee===void 0&&(ee=[],h.set(ie,ee));const pe=F.textures;if(ee.length!==pe.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ne=pe.length;_e<Ne;_e++)ee[_e]=n.COLOR_ATTACHMENT0+_e;ee.length=pe.length,ve=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ee)}function Q(F){return b!==F?(n.useProgram(F),b=F,!0):!1}const K={[$i]:n.FUNC_ADD,[yh]:n.FUNC_SUBTRACT,[bh]:n.FUNC_REVERSE_SUBTRACT};K[Eh]=n.MIN,K[wh]=n.MAX;const W={[Th]:n.ZERO,[Ah]:n.ONE,[Rh]:n.SRC_COLOR,[Kc]:n.SRC_ALPHA,[Nh]:n.SRC_ALPHA_SATURATE,[Dh]:n.DST_COLOR,[Ph]:n.DST_ALPHA,[Ch]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Ih]:n.ONE_MINUS_DST_COLOR,[Lh]:n.ONE_MINUS_DST_ALPHA,[Uh]:n.CONSTANT_COLOR,[Oh]:n.ONE_MINUS_CONSTANT_COLOR,[Fh]:n.CONSTANT_ALPHA,[zh]:n.ONE_MINUS_CONSTANT_ALPHA};function re(F,ie,ee,ve,pe,_e,Ne,Xe,Me,ke){if(F===Qi){m===!0&&(Ee(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),F!==Sh){if(F!==p||ke!==w){if((v!==$i||I!==$i)&&(n.blendEquation(n.FUNC_ADD),v=$i,I=$i),ke)switch(F){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFunc(n.ONE,n.ONE);break;case Al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Al:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",F);break}C=null,x=null,y=null,_=null,M.set(0,0,0),L=0,p=F,w=ke}return}pe=pe||ie,_e=_e||ee,Ne=Ne||ve,(ie!==v||pe!==I)&&(n.blendEquationSeparate(K[ie],K[pe]),v=ie,I=pe),(ee!==C||ve!==x||_e!==y||Ne!==_)&&(n.blendFuncSeparate(W[ee],W[ve],W[_e],W[Ne]),C=ee,x=ve,y=_e,_=Ne),(Xe.equals(M)===!1||Me!==L)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Me),M.copy(Xe),L=Me),p=F,w=!1}function le(F,ie){F.side===Tn?Ee(n.CULL_FACE):ce(n.CULL_FACE);let ee=F.side===Xt;ie&&(ee=!ee),he(ee),F.blending===Ts&&F.transparent===!1?re(Qi):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function ge(F){F!==vh?(ce(n.CULL_FACE),F!==D&&(F===wl?n.cullFace(n.BACK):F===xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),D=F}function Ie(F){F!==A&&(S&&n.lineWidth(F),A=F)}function ye(F,ie,ee){F?(ce(n.POLYGON_OFFSET_FILL),(P!==ie||T!==ee)&&(P=ie,T=ee,a.getReversed()&&(ie=-ie,ee=-ee),n.polygonOffset(ie,ee))):Ee(n.POLYGON_OFFSET_FILL)}function Be(F){F?ce(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function He(F){F===void 0&&(F=n.TEXTURE0+O-1),J!==F&&(n.activeTexture(F),J=F)}function je(F,ie,ee){ee===void 0&&(J===null?ee=n.TEXTURE0+O-1:ee=J);let ve=B[ee];ve===void 0&&(ve={type:void 0,texture:void 0},B[ee]=ve),(ve.type!==F||ve.texture!==ie)&&(J!==ee&&(n.activeTexture(ee),J=ee),n.bindTexture(F,ie||be[F]),ve.type=F,ve.texture=ie)}function X(){const F=B[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function at(){try{n.texSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Te(){try{n.texSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ve(){try{n.texStorage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function U(){try{n.texStorage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function te(){try{n.texImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function xe(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function fe(F,ie){f[F]!==ie&&(n.pixelStorei(F,ie),f[F]=ie)}function we(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function Re(F){de.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function G(F,ie){let ee=c.get(ie);ee===void 0&&(ee=new WeakMap,c.set(ie,ee));let ve=ee.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(ie,F.name),n.uniformBlockBinding(ie,ve,ve),ee.set(F,ve))}function Y(F,ie,ee){const pe=c.get(ie).get(F);l[pe]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,ee),l[pe]=ee)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,B={},d={},l={},h=new WeakMap,g=[],b=null,m=!1,p=null,v=null,C=null,x=null,I=null,y=null,_=null,M=new Ze(0,0,0),L=0,w=!1,N=null,D=null,A=null,P=null,T=null,Z.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ee,bindFramebuffer:ue,drawBuffers:H,useProgram:Q,setBlending:re,setMaterial:le,setFlipSided:he,setCullFace:ge,setLineWidth:Ie,setPolygonOffset:ye,setScissorTest:Be,activeTexture:He,bindTexture:je,unbindTexture:X,compressedTexImage2D:ft,compressedTexImage3D:Ke,texImage2D:E,texImage3D:te,pixelStorei:fe,getParameter:xe,updateUBOMapping:G,uniformBlockBinding:Y,texStorage2D:Ve,texStorage3D:U,texSubImage2D:at,texSubImage3D:Te,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ge,scissor:we,viewport:Re,reset:oe}}function v_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,f=new Set;let d;const h=new WeakMap,g=new Set,b=new FinalizationRegistry(U=>g.delete(U));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,E){return m?new OffscreenCanvas(U,E):Xr("canvas")}function v(U,E,te){let xe=1;const fe=Ve(U);if((fe.width>te||fe.height>te)&&(xe=te/Math.max(fe.width,fe.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const we=Math.floor(xe*fe.width),Re=Math.floor(xe*fe.height);d===void 0&&(d=p(we,Re));const G=E?p(we,Re):d;return G.width=we,G.height=Re,G.getContext("2d").drawImage(U,0,0,we,Re),We("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+we+"x"+Re+")."),G}else return"data"in U&&We("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function C(U){return U.generateMipmaps}function x(U){n.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,E,te,xe,fe,we=!1){if(U!==null){if(n[U]!==void 0)return n[U];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Re;xe&&(Re=e.get("EXT_texture_norm16"),Re||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=E;if(E===n.RED&&(te===n.FLOAT&&(G=n.R32F),te===n.HALF_FLOAT&&(G=n.R16F),te===n.UNSIGNED_BYTE&&(G=n.R8),te===n.UNSIGNED_SHORT&&Re&&(G=Re.R16_EXT),te===n.SHORT&&Re&&(G=Re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.R8UI),te===n.UNSIGNED_SHORT&&(G=n.R16UI),te===n.UNSIGNED_INT&&(G=n.R32UI),te===n.BYTE&&(G=n.R8I),te===n.SHORT&&(G=n.R16I),te===n.INT&&(G=n.R32I)),E===n.RG&&(te===n.FLOAT&&(G=n.RG32F),te===n.HALF_FLOAT&&(G=n.RG16F),te===n.UNSIGNED_BYTE&&(G=n.RG8),te===n.UNSIGNED_SHORT&&Re&&(G=Re.RG16_EXT),te===n.SHORT&&Re&&(G=Re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RG8UI),te===n.UNSIGNED_SHORT&&(G=n.RG16UI),te===n.UNSIGNED_INT&&(G=n.RG32UI),te===n.BYTE&&(G=n.RG8I),te===n.SHORT&&(G=n.RG16I),te===n.INT&&(G=n.RG32I)),E===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RGB8UI),te===n.UNSIGNED_SHORT&&(G=n.RGB16UI),te===n.UNSIGNED_INT&&(G=n.RGB32UI),te===n.BYTE&&(G=n.RGB8I),te===n.SHORT&&(G=n.RGB16I),te===n.INT&&(G=n.RGB32I)),E===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),te===n.UNSIGNED_INT&&(G=n.RGBA32UI),te===n.BYTE&&(G=n.RGBA8I),te===n.SHORT&&(G=n.RGBA16I),te===n.INT&&(G=n.RGBA32I)),E===n.RGB&&(te===n.UNSIGNED_SHORT&&Re&&(G=Re.RGB16_EXT),te===n.SHORT&&Re&&(G=Re.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),E===n.RGBA){const Y=we?Wr:it.getTransfer(fe);te===n.FLOAT&&(G=n.RGBA32F),te===n.HALF_FLOAT&&(G=n.RGBA16F),te===n.UNSIGNED_BYTE&&(G=Y===ht?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Re&&(G=Re.RGBA16_EXT),te===n.SHORT&&Re&&(G=Re.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function _(U,E){let te;return U?E===null||E===In||E===is?te=n.DEPTH24_STENCIL8:E===_n?te=n.DEPTH32F_STENCIL8:E===zs&&(te=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===In||E===is?te=n.DEPTH_COMPONENT24:E===_n?te=n.DEPTH_COMPONENT32F:E===zs&&(te=n.DEPTH_COMPONENT16),te}function M(U,E){return C(U)===!0||U.isFramebufferTexture&&U.minFilter!==Lt&&U.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function L(U){const E=new WeakRef(U);i.get(U).__ref=E,g.add(E),b.register(U,E,E)}function w(U){const E=i.get(U).__ref;E!==void 0&&(g.delete(E),b.unregister(E))}function N(U){A(U.target)}function D(U){P(U.target)}function A(U){U.removeEventListener("dispose",N),w(U),O(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function P(U){U.removeEventListener("dispose",D),w(U),k(U)}function T(){for(const U of g){const E=U.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):A(E))}g.clear(),f.clear()}function O(U){const E=i.get(U);if(E.__webglInit===void 0)return;const te=U.source,xe=h.get(te);if(xe){const fe=xe[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(U),Object.keys(xe).length===0&&h.delete(te)}i.remove(U)}function S(U){const E=i.get(U);n.deleteTexture(E.__webglTexture);const te=U.source,xe=h.get(te);delete xe[E.__cacheKey],a.memory.textures--}function k(U){const E=i.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();const te=U.depthTexture;if(te&&te.renderTarget===U&&A(te),U.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let we=0;we<E.__webglFramebuffer[fe].length;we++)n.deleteFramebuffer(E.__webglFramebuffer[fe][we]);else n.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[fe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const xe=U.textures;for(let fe=0,we=xe.length;fe<we;fe++){const Re=i.get(xe[fe]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(xe[fe])}i.remove(U)}let z=0;function J(){z=0}function B(){return z}function $(U){z=U}function j(){const U=z;return U>=s.maxTextures&&We("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function Z(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function de(U,E){const te=i.get(U);if(U.isVideoTexture&&mt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){const xe=U.image;if(xe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(te,U,E);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+E)}function Se(U,E){const te=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){le(te,U,E);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+E)}function be(U,E){const te=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){le(te,U,E);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+E)}function ce(U,E){const te=i.get(U);if(U.version>0&&te.__version!==U.version){he(te,U,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+E)}const Ee={[Br]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},ue={[Lt]:n.NEAREST,[Gh]:n.NEAREST_MIPMAP_NEAREST,[tr]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},H={[Xh]:n.NEVER,[fu]:n.ALWAYS,[qh]:n.LESS,[hu]:n.LEQUAL,[Yh]:n.EQUAL,[du]:n.GEQUAL,[Zh]:n.GREATER,[$h]:n.NOTEQUAL};function Q(U,E){if(E.type===_n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===ia||E.magFilter===tr||E.magFilter===ai||E.minFilter===Qt||E.minFilter===ia||E.minFilter===tr||E.minFilter===ai)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Ee[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Ee[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Ee[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,H[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Lt||E.minFilter!==tr&&E.minFilter!==ai||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(U,E){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",N),L(E));const xe=E.source;let fe=h.get(xe);fe===void 0&&(fe={},h.set(xe,fe));const we=Z(E);if(we!==U.__cacheKey){fe[we]===void 0&&(fe[we]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,te=!0),fe[we].usedTimes++;const Re=fe[U.__cacheKey];Re!==void 0&&(fe[U.__cacheKey].usedTimes--,Re.usedTimes===0&&S(E)),U.__cacheKey=we,U.__webglTexture=fe[we].texture}return te}function W(U,E,te){return Math.floor(Math.floor(U/te)/E)}function re(U,E,te,xe){const we=U.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,te,xe,E.data);else{we.sort((F,ie)=>F.start-ie.start);let Re=0;for(let F=1;F<we.length;F++){const ie=we[Re],ee=we[F],ve=ie.start+ie.count,pe=W(ee.start,E.width,4),_e=W(ie.start,E.width,4);ee.start<=ve+1&&pe===_e&&W(ee.start+ee.count-1,E.width,4)===pe?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++Re,we[Re]=ee)}we.length=Re+1;const G=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,ie=we.length;F<ie;F++){const ee=we[F],ve=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),_e=ve%E.width,Ne=Math.floor(ve/E.width),Xe=pe,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,_e,Ne,Xe,Me,te,xe,E.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,G),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function le(U,E,te){let xe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=n.TEXTURE_3D);const fe=K(U,E),we=E.source;t.bindTexture(xe,U.__webglTexture,n.TEXTURE0+te);const Re=i.get(we);if(we.version!==Re.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Me=it.getPrimaries(it.workingColorSpace),ke=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Ye=E.colorSpace===An||Me===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=v(E.image,!1,s.maxTextureSize);Y=Ge(E,Y);const oe=r.convert(E.format,E.colorSpace),F=r.convert(E.type);let ie=y(E.internalFormat,oe,F,E.normalized,E.colorSpace,E.isVideoTexture);Q(xe,E);let ee;const ve=E.mipmaps,pe=E.isVideoTexture!==!0,_e=Re.__version===void 0||fe===!0,Ne=we.dataReady,Xe=M(E,Y);if(E.isDepthTexture)ie=_(E.format===oi,E.type),_e&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ie,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,ie,Y.width,Y.height,0,oe,F,null));else if(E.isDataTexture)if(ve.length>0){pe&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,ie,ve[0].width,ve[0].height);for(let Me=0,ke=ve.length;Me<ke;Me++)ee=ve[Me],pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,oe,F,ee.data):t.texImage2D(n.TEXTURE_2D,Me,ie,ee.width,ee.height,0,oe,F,ee.data);E.generateMipmaps=!1}else pe?(_e&&t.texStorage2D(n.TEXTURE_2D,Xe,ie,Y.width,Y.height),Ne&&re(E,Y,oe,F)):t.texImage2D(n.TEXTURE_2D,0,ie,Y.width,Y.height,0,oe,F,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ie,ve[0].width,ve[0].height,Y.depth);for(let Me=0,ke=ve.length;Me<ke;Me++)if(ee=ve[Me],E.format!==Cn)if(oe!==null)if(pe){if(Ne)if(E.layerUpdates.size>0){const Ye=uc(ee.width,ee.height,E.format,E.type);for(const Ae of E.layerUpdates){const ut=ee.data.subarray(Ae*Ye/ee.data.BYTES_PER_ELEMENT,(Ae+1)*Ye/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Ae,ee.width,ee.height,1,oe,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ee.width,ee.height,Y.depth,oe,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,ie,ee.width,ee.height,Y.depth,0,ee.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ee.width,ee.height,Y.depth,oe,F,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,ie,ee.width,ee.height,Y.depth,0,oe,F,ee.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,ie,ve[0].width,ve[0].height);for(let Me=0,ke=ve.length;Me<ke;Me++)ee=ve[Me],E.format!==Cn?oe!==null?pe?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,oe,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,ie,ee.width,ee.height,0,ee.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,oe,F,ee.data):t.texImage2D(n.TEXTURE_2D,Me,ie,ee.width,ee.height,0,oe,F,ee.data)}else if(E.isDataArrayTexture)if(pe){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ie,Y.width,Y.height,Y.depth),Ne)if(E.layerUpdates.size>0){const Me=uc(Y.width,Y.height,E.format,E.type);for(const ke of E.layerUpdates){const Ye=Y.data.subarray(ke*Me/Y.data.BYTES_PER_ELEMENT,(ke+1)*Me/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,Y.width,Y.height,1,oe,F,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,F,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,Y.width,Y.height,Y.depth,0,oe,F,Y.data);else if(E.isData3DTexture)pe?(_e&&t.texStorage3D(n.TEXTURE_3D,Xe,ie,Y.width,Y.height,Y.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,F,Y.data)):t.texImage3D(n.TEXTURE_3D,0,ie,Y.width,Y.height,Y.depth,0,oe,F,Y.data);else if(E.isFramebufferTexture){if(_e)if(pe)t.texStorage2D(n.TEXTURE_2D,Xe,ie,Y.width,Y.height);else{let Me=Y.width,ke=Y.height;for(let Ye=0;Ye<Xe;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,ie,Me,ke,0,oe,F,null),Me>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const Me=n.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),Y.parentNode!==Me){Me.appendChild(Y),f.add(E),Me.onpaint=ke=>{const Ye=ke.changedElements;for(const Ae of f)Ye.includes(Ae.image)&&(Ae.needsUpdate=!0)},Me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const Ye=n.RGBA,Ae=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Ae,ut,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&_e){const Me=Ve(ve[0]);t.texStorage2D(n.TEXTURE_2D,Xe,ie,Me.width,Me.height)}for(let Me=0,ke=ve.length;Me<ke;Me++)ee=ve[Me],pe?Ne&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,oe,F,ee):t.texImage2D(n.TEXTURE_2D,Me,ie,oe,F,ee);E.generateMipmaps=!1}else if(pe){if(_e){const Me=Ve(Y);t.texStorage2D(n.TEXTURE_2D,Xe,ie,Me.width,Me.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,F,Y)}else t.texImage2D(n.TEXTURE_2D,0,ie,oe,F,Y);C(E)&&E.mipmapsAutoUpdate===!0&&x(xe),Re.__version=we.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function he(U,E,te){if(E.image.length!==6)return;const xe=K(U,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+te);const we=i.get(fe);if(fe.version!==we.__version||xe===!0){t.activeTexture(n.TEXTURE0+te);const Re=it.getPrimaries(it.workingColorSpace),G=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Y=E.colorSpace===An||Re===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let Ae=0;Ae<6;Ae++)!oe&&!F?ie[Ae]=v(E.image[Ae],!0,s.maxCubemapSize):ie[Ae]=F?E.image[Ae].image:E.image[Ae],ie[Ae]=Ge(E,ie[Ae]);const ee=ie[0],ve=r.convert(E.format,E.colorSpace),pe=r.convert(E.type);let _e=y(E.internalFormat,ve,pe,E.normalized,E.colorSpace);const Ne=E.isVideoTexture!==!0,Xe=we.__version===void 0||xe===!0,Me=fe.dataReady;let ke=M(E,ee);Q(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(_e=_(E.format===oi,E.type),Xe)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ee.width,ee.height,0,ve,pe,null)}else if(oe){Ne&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,_e,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){Ye=ie[Ae].mipmaps;for(let ut=0;ut<Ye.length;ut++){const Tt=Ye[ut];E.format!==Cn?ve!==null?Ne?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Tt.width,Tt.height,ve,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,_e,Tt.width,Tt.height,0,Tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Tt.width,Tt.height,ve,pe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,_e,Tt.width,Tt.height,0,ve,pe,Tt.data)}}}else{if(Ye=E.mipmaps,Ne&&Xe){Ye.length>0&&ke++;const Ae=Ve(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,_e,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(F){Ne?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie[Ae].width,ie[Ae].height,ve,pe,ie[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ie[Ae].width,ie[Ae].height,0,ve,pe,ie[Ae].data);for(let ut=0;ut<Ye.length;ut++){const $n=Ye[ut].image[Ae].image;Ne?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,$n.width,$n.height,ve,pe,$n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,_e,$n.width,$n.height,0,ve,pe,$n.data)}}else{Ne?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,pe,ie[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ve,pe,ie[Ae]);for(let ut=0;ut<Ye.length;ut++){const Tt=Ye[ut];Ne?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,ve,pe,Tt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,_e,ve,pe,Tt.image[Ae])}}}C(E)&&E.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),we.__version=fe.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ge(U,E,te,xe,fe,we){const Re=r.convert(te.format,te.colorSpace),G=r.convert(te.type),Y=y(te.internalFormat,Re,G,te.normalized,te.colorSpace),oe=i.get(E),F=i.get(te);if(F.__renderTarget=E,!oe.__hasExternalTextures){const ie=Math.max(1,E.width>>we),ee=Math.max(1,E.height>>we);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,we,Y,ie,ee,E.depth,0,Re,G,null):t.texImage2D(fe,we,Y,ie,ee,0,Re,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,fe,F.__webglTexture,0,at(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,fe,F.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(U,E,te){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer){const xe=E.depthTexture,fe=xe&&xe.isDepthTexture?xe.type:null,we=_(E.stencilBuffer,fe),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),we,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),we,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,U)}else{const xe=E.textures;for(let fe=0;fe<xe.length;fe++){const we=xe[fe],Re=r.convert(we.format,we.colorSpace),G=r.convert(we.type),Y=y(we.internalFormat,Re,G,we.normalized,we.colorSpace);Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),Y,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(U,E,te){const xe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(E.depthTexture);fe.__renderTarget=E;const we=xe?E.depthTexture.image[0]:E.depthTexture.image;(!fe.__webglTexture||we.width!==E.width||we.height!==E.height)&&(we.width=E.width,we.height=E.height,E.depthTexture.needsUpdate=!0),xe?ce(E.depthTexture,0):de(E.depthTexture,0);const Re=fe.__webglTexture,G=at(E),Y=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,oe=E.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else if(E.depthTexture.format===oi)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(U){const E=i.get(U),te=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const xe=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xe){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xe.removeEventListener("dispose",fe)};xe.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=xe}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(te)for(let xe=0;xe<6;xe++)ye(E.__webglFramebuffer[xe],U,xe);else U.texture.mipmaps.length>0?ye(E.__webglFramebuffer[0],U,0):ye(E.__webglFramebuffer,U,0);else if(te){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]===void 0)E.__webglDepthbuffer[xe]=n.createRenderbuffer(),Ie(E.__webglDepthbuffer[xe],U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,we)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ie(E.__webglDepthbuffer,U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(U,E,te){const xe=i.get(U);E!==void 0&&ge(xe.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&Be(U)}function je(U){const E=U.texture,te=i.get(U),xe=i.get(E);U.addEventListener("dispose",D),L(U);const fe=U.textures,we=U.isWebGLCubeRenderTarget===!0,Re=fe.length>1;if(Re||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=E.version,a.memory.textures++),we){te.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps.length>0){te.__webglFramebuffer[G]=[];for(let Y=0;Y<E.mipmaps.length;Y++)te.__webglFramebuffer[G][Y]=n.createFramebuffer()}else te.__webglFramebuffer[G]=n.createFramebuffer()}else{if(E.mipmaps.length>0){te.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)te.__webglFramebuffer[G]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Re)for(let G=0,Y=fe.length;G<Y;G++){const oe=i.get(fe[G]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Te(U)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let G=0;G<fe.length;G++){const Y=fe[G];te.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[G]);const oe=r.convert(Y.format,Y.colorSpace),F=r.convert(Y.type),ie=y(Y.internalFormat,oe,F,Y.normalized,Y.colorSpace,U.isXRRenderTarget===!0),ee=at(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,te.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),Q(n.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)ge(te.__webglFramebuffer[G][Y],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Y);else ge(te.__webglFramebuffer[G],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);C(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let G=0,Y=fe.length;G<Y;G++){const oe=fe[G],F=i.get(oe);let ie=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ie=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),Q(ie,oe),ge(te.__webglFramebuffer,U,oe,n.COLOR_ATTACHMENT0+G,ie,0),C(oe)&&x(ie)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(G=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,xe.__webglTexture),Q(G,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)ge(te.__webglFramebuffer[Y],U,E,n.COLOR_ATTACHMENT0,G,Y);else ge(te.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,G,0);C(E)?x(G):E.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Be(U)}function X(U){const E=U.textures;for(let te=0,xe=E.length;te<xe;te++){const fe=E[te];if(C(fe)&&fe.mipmapsAutoUpdate===!0){const we=I(U),Re=i.get(fe).__webglTexture;t.bindTexture(we,Re),x(we),t.unbindTexture()}}}const ft=[];function Ke(U){if(U.samples>0){if(Te(U)===!1){const E=U.textures,te=U.width,xe=U.height;let fe=n.COLOR_BUFFER_BIT;const we=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(U),G=E.length>1;if(G)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const F=i.get(E[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,te,xe,0,0,te,xe,fe,n.NEAREST),l===!0&&(ft.length=0,ft.push(n.COLOR_ATTACHMENT0+oe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ft.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const F=i.get(E[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const E=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function at(U){return Math.min(s.maxSamples,U.samples)}function Te(U){const E=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(U){const E=a.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function Ge(U,E){const te=U.colorSpace,xe=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==Vr&&te!==An&&(it.getTransfer(te)===ht?(xe!==Cn||fe!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",te)),E}function Ve(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=B,this.setTextureUnits=$,this.setTexture2D=de,this.setTexture2DArray=Se,this.setTexture3D=be,this.setTextureCube=ce,this.rebindTextures=He,this.setupRenderTarget=je,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Te,this.dispose=T}function x_(n,e){function t(i,s=An){let r;const a=it.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===Wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ru)return n.BYTE;if(i===au)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Vo)return n.INT;if(i===In)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===cu)return n.ALPHA;if(i===uu)return n.RGB;if(i===Cn)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===qo)return n.RED;if(i===Yo)return n.RED_INTEGER;if(i===wi)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===$o)return n.RGBA_INTEGER;if(i===Dr||i===Ir||i===Nr||i===Ur)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===Ja||i===Qa||i===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eo||i===to||i===no||i===io||i===so||i===Gr||i===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eo||i===to)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===no)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===io)return r.COMPRESSED_R11_EAC;if(i===so)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return r.COMPRESSED_RG11_EAC;if(i===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ao||i===oo||i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===_o||i===vo||i===xo||i===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===So||i===yo||i===bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===So)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eo||i===wo||i===Hr||i===To)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ks(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends di{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null;const b=typeof XRWebGLBinding<"u",m=new y_,p={},v=t.getContextAttributes();let C=null,x=null;const I=[],y=[],_=new me;let M=null,L=null;const w=new Kt;w.viewport=new vt;const N=new Kt;N.viewport=new vt;const D=[w,N],A=new Nf;let P=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=I[Z];return de===void 0&&(de=new ua,I[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=I[Z];return de===void 0&&(de=new ua,I[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=I[Z];return de===void 0&&(de=new ua,I[Z]=de),de.getHandSpace()};function O(Z){const de=y.indexOf(Z.inputSource);if(de===-1)return;const Se=I[de];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||a),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function S(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<I.length;Z++){const de=y[Z];de!==null&&(y[Z]=null,I[Z].disconnect(de))}P=null,T=null,m.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(C),h=null,d=null,f=null,s=null,x=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",S),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,be=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?oi:li,be=v.stencil?is:In);const Ee={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Dn(d.textureWidth,d.textureHeight,{format:Cn,type:an,depthTexture:new rs(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Dn(h.framebufferWidth,h.framebufferHeight,{format:Cn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let de=0;de<Z.removed.length;de++){const Se=Z.removed[de],be=y.indexOf(Se);be>=0&&(y[be]=null,I[be].disconnect(Se))}for(let de=0;de<Z.added.length;de++){const Se=Z.added[de];let be=y.indexOf(Se);if(be===-1){for(let Ee=0;Ee<I.length;Ee++)if(Ee>=y.length){y.push(Se),be=Ee;break}else if(y[Ee]===null){y[Ee]=Se,be=Ee;break}if(be===-1)break}const ce=I[be];ce&&ce.connect(Se)}}function z(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let de=Z.near,Se=Z.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),A.near=N.near=w.near=de,A.far=N.far=w.far=Se,(P!==A.near||T!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,T=A.far),A.layers.mask=Z.layers.mask|6,w.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;const be=Z.parent,ce=A.cameras;z(A,be);for(let Ee=0;Ee<ce.length;Ee++)z(ce[Ee],be);A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,A,be)};function J(Z,de,Se){Se===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ss*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(Z){return p[Z]};let B=null;function $(Z,de){if(u=de.getViewerPose(c||a),g=de,u!==null){const Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let be=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,be=!0);for(let H=0;H<Se.length;H++){const Q=Se[H];let K=null;if(h!==null)K=h.getViewport(Q);else{const re=f.getViewSubImage(d,Q);K=re.viewport,H===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let W=D[H];W===void 0&&(W=new Kt,W.layers.enable(H),W.viewport=new vt,D[H]=W),W.matrix.fromArray(Q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(K.x,K.y,K.width,K.height),H===0&&(A.matrix.copy(W.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),be===!0&&A.cameras.push(W)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const H=f.getDepthInformation(Se[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let H=0;H<Se.length;H++){const Q=Se[H].camera;if(Q){let K=p[Q];K||(K=new Au,p[Q]=K);const W=f.getCameraImage(Q);K.sourceTexture=W}}}}for(let Se=0;Se<I.length;Se++){const be=y[Se],ce=I[Se];be!==null&&ce!==void 0&&ce.update(be,de,c||a)}B&&B(Z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const j=new Hu;j.setAnimationLoop($),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}}const E_=new ct,Qu=new qe;Qu.set(-1,0,0,0,1,0,0,0,1);function w_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ou(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,C,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),C=v.envMap,x=v.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T_(n,e,t,i){let s={},r={};function a(v,C){const x=C.program;i.uniformBlockBinding(v,x,s[v.id])}function o(v,C){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));const I=C.program;i.updateUBOMapping(v,I);const y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){const C=n.createBuffer(),x=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,x,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(v){const C=s[v.id],x=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let y=0,_=x.length;y<_;y++){const M=x[y];if(Array.isArray(M))for(let L=0,w=M.length;L<w;L++)u(M[L],y,L,I);else u(M,y,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,C,x,I){if(d(v,C,x,I)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let L=0;L<_.length;L++){const w=_[L],N=b(w,!0);f(w,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function f(v,C,x){typeof v=="number"||typeof v=="boolean"?C[x]=v:v.isMatrix3?(C[x]=v.elements[0],C[x+1]=v.elements[1],C[x+2]=v.elements[2],C[x+3]=0,C[x+4]=v.elements[3],C[x+5]=v.elements[4],C[x+6]=v.elements[5],C[x+7]=0,C[x+8]=v.elements[6],C[x+9]=v.elements[7],C[x+10]=v.elements[8],C[x+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-x),x):v.toArray(C,x)}function d(v,C,x,I){const y=v.value,_=C+"_"+x;if(Array.isArray(y)){I[_]===void 0&&(I[_]=[]);const M=I[_];let L=!1;for(let w=0;w<y.length;w++)h(y[w],M,w)===!0&&(L=!0);return L}return h(y,I,_)}function h(v,C,x){if(C[x]===void 0)return typeof v=="number"||typeof v=="boolean"?C[x]=v:ArrayBuffer.isView(v)?C[x]=v.slice():C[x]=v.clone(),!0;{const I=C[x];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return C[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function g(v){const C=v.uniforms;let x=0;const I=16;for(let _=0,M=C.length;_<M;_++){const L=Array.isArray(C[_])?C[_]:[C[_]];for(let w=0,N=L.length;w<N;w++){const D=L[w],A=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(C[_])||Array.isArray(D.value);let T=x;for(let S=0,k=A.length;S<k;S++){const z=A[S],J=b(z,P),B=x%I,$=B%J.boundary,j=B+$;x+=$,j!==0&&I-j<J.storage&&(x+=I-j),S===0&&(T=x),x+=J.storage}const O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((x-T)/Float32Array.BYTES_PER_ELEMENT),D.__offset=T}}const y=x%I;return y>0&&(x+=I-y),v.__size=x,v.__cache={},this}function b(v,C){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){const C=v.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}const A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function R_(){return Sn===null&&(Sn=new bu(A_,16,16,wi,Nn),Sn.name="DFG_LUT",Sn.minFilter=Qt,Sn.magFilter=Qt,Sn.wrapS=Wn,Sn.wrapT=Wn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class C_{constructor(e={}){const{canvas:t=Qh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const b=h,m=new Set([$o,Zo,Yo]),p=new Set([an,In,zs,is,Wo,Xo]),v=new Uint32Array(4),C=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let I=null,y=null;const _=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let N=!1,D=null,A=null,P=null,T=null;this._outputColorSpace=$t;let O=0,S=0,k=null,z=-1,J=null;const B=new vt,$=new vt;let j=null;const Z=new Ze(0);let de=0,Se=t.width,be=t.height,ce=1,Ee=null,ue=null;const H=new vt(0,0,Se,be),Q=new vt(0,0,Se,be);let K=!1;const W=new Gs,re=new tl;let le=!1,he=!1;const ge=new ct,Ie=new V,ye=new vt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function je(){return k===null?ce:1}let X=i;function ft(R,q){return t.getContext(R,q)}let Ke,at,Te,mt,Ge,Ve,U,E,te,xe,fe,we,Re,G,Y,oe,F,ie,ee,ve,pe,_e,Ne;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),X===null){const q="webgl2";if(X=ft(q,R),X===null)throw ft(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),rt("WebGLRenderer: "+R.message),R}function Xe(){Ke=new D0(X),Ke.init(),pe=new x_(X,Ke),at=new S0(X,Ke,e,pe),Te=new __(X,Ke),at.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),A=X.createFramebuffer(),P=X.createFramebuffer(),T=X.createFramebuffer(),mt=new U0(X),Ge=new i_,Ve=new v_(X,Ke,Te,Ge,at,pe,mt),U=new L0(w),E=new Ff(X),_e=new x0(X,E),te=new I0(X,E,mt,_e),xe=new F0(X,te,E,_e,mt),ie=new O0(X,at,Ve),Y=new y0(Ge),fe=new n_(w,U,Ke,at,_e,Y),we=new w_(w,Ge),Re=new r_,G=new h_(Ke),F=new v0(w,U,Te,xe,g,l),oe=new g_(w,xe,at),Ne=new T_(X,mt,at,Te),ee=new M0(X,Ke,mt),ve=new N0(X,Ke,mt),mt.programs=fe.programs,w.capabilities=at,w.extensions=Ke,w.properties=Ge,w.renderLists=Re,w.shadowMap=oe,w.state=Te,w.info=mt}b!==an&&(L=new B0(b,t.width,t.height,o,s,r));const Me=new b_(w,X);this.xr=Me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=Ke.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ke.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(Se,be,!1))},this.getSize=function(R){return R.set(Se,be)},this.setSize=function(R,q,ae=!0){if(Me.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=R,be=q,t.width=Math.floor(R*ce),t.height=Math.floor(q*ce),ae===!0&&(t.style.width=R+"px",t.style.height=q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Se*ce,be*ce).floor()},this.setDrawingBufferSize=function(R,q,ae){Se=R,be=q,ce=ae,t.width=Math.floor(R*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(b===an){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,q,ae,ne){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,q,ae,ne),Te.viewport(B.copy(H).multiplyScalar(je()).round())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,q,ae,ne){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,q,ae,ne),Te.scissor($.copy(Q).multiplyScalar(je()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){Te.setScissorTest(K=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ae=!0){let ne=0;if(R){let se=!1;if(k!==null){const Pe=k.texture.format;se=m.has(Pe)}if(se){const Pe=k.texture.type,Ue=p.has(Pe),Ce=F.getClearColor(),De=F.getClearAlpha(),ze=Ce.r,$e=Ce.g,et=Ce.b;Ue?(v[0]=ze,v[1]=$e,v[2]=et,v[3]=De,X.clearBufferuiv(X.COLOR,0,v)):(C[0]=ze,C[1]=$e,C[2]=et,C[3]=De,X.clearBufferiv(X.COLOR,0,C))}else ne|=X.COLOR_BUFFER_BIT}q&&(ne|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&X.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F.dispose(),Re.dispose(),G.dispose(),Ve.dispose(),Ge.dispose(),U.dispose(),xe.dispose(),te.dispose(),_e.dispose(),Ne.dispose(),fe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ml),Me.removeEventListener("sessionend",gl),pi.stop()};function ke(R){R.preventDefault(),Ll("WebGLRenderer: Context Lost."),N=!0}function Ye(){Ll("WebGLRenderer: Context Restored."),N=!1;const R=mt.autoReset,q=oe.enabled,ae=oe.autoUpdate,ne=oe.needsUpdate,se=oe.type;Xe(),mt.autoReset=R,oe.enabled=q,oe.autoUpdate=ae,oe.needsUpdate=ne,oe.type=se}function Ae(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const q=R.target;q.removeEventListener("dispose",ut),Tt(q)}function Tt(R){$n(R),Ge.remove(R)}function $n(R){const q=Ge.get(R).programs;q!==void 0&&(q.forEach(function(ae){fe.releaseProgram(ae)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ae,ne,se,Pe){q===null&&(q=Be);const Ue=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ce=mh(R,q,ae,ne,se);Te.setMaterial(ne,Ue);let De=ae.index,ze=1;if(ne.wireframe===!0){if(De=te.getWireframeAttribute(ae),De===void 0)return;ze=2}const $e=ae.drawRange,et=ae.attributes.position;let Oe=$e.start*ze,tt=($e.start+$e.count)*ze;Pe!==null&&(Oe=Math.max(Oe,Pe.start*ze),tt=Math.min(tt,(Pe.start+Pe.count)*ze)),De!==null?(Oe=Math.max(Oe,0),tt=Math.min(tt,De.count)):et!=null&&(Oe=Math.max(Oe,0),tt=Math.min(tt,et.count));const Mt=tt-Oe;if(Mt<0||Mt===1/0)return;_e.setup(se,ne,Ce,ae,De);let gt,pt=ee;if(De!==null&&(gt=E.get(De),pt=ve,pt.setIndex(gt)),se.isMesh)ne.wireframe===!0?(Te.setLineWidth(ne.wireframeLinewidth*je()),pt.setMode(X.LINES)):pt.setMode(X.TRIANGLES);else if(se.isLine){let Ut=ne.linewidth;Ut===void 0&&(Ut=1),Te.setLineWidth(Ut*je()),se.isLineSegments?pt.setMode(X.LINES):se.isLineLoop?pt.setMode(X.LINE_LOOP):pt.setMode(X.LINE_STRIP)}else se.isPoints?pt.setMode(X.POINTS):se.isSprite&&pt.setMode(X.TRIANGLES);if(se.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))pt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const Ut=se._multiDrawStarts,Fe=se._multiDrawCounts,Gt=se._multiDrawCount,ot=De?E.get(De).bytesPerElement:1,mi=Ge.get(ne).currentProgram.getUniforms();for(let Ot=0;Ot<Gt;Ot++)mi.setValue(X,"_gl_DrawID",Ot),pt.render(Ut[Ot]/ot,Fe[Ot])}else if(se.isInstancedMesh)pt.renderInstances(Oe,Mt,se.count);else if(ae.isInstancedBufferGeometry){const Ut=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Fe=Math.min(ae.instanceCount,Ut);pt.renderInstances(Oe,Mt,Fe)}else pt.render(Oe,Mt)};function pl(R,q,ae,ne){D!==null&&R.isNodeMaterial&&D.setObject(ne,R),le===!0&&Y.setState(R,ae,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,us(R,q,ne),R.side=Ei,R.needsUpdate=!0,us(R,q,ne),R.side=Tn):us(R,q,ne)}this.compile=function(R,q,ae=null){ae===null&&(ae=R),D!==null&&D.renderStart(R,q,ae),y=G.get(ae),y.init(q),M.push(y),ae.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),R!==ae&&R.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),he=this.localClippingEnabled,le=Y.init(this.clippingPlanes,he),le===!0&&Y.setGlobalState(this.clippingPlanes,q),D!==null&&oe.render(y.state.shadowsArray,ae,q);const ne=new Set;return R.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Pe=se.material;if(Pe)if(Array.isArray(Pe))for(let Ue=0;Ue<Pe.length;Ue++){const Ce=Pe[Ue];pl(Ce,ae,q,se),ne.add(Ce)}else pl(Pe,ae,q,se),ne.add(Pe)}),y=M.pop(),D!==null&&D.renderEnd(),ne},this.compileAsync=function(R,q,ae=null){const ne=this.compile(R,q,ae);return new Promise(se=>{function Pe(){if(ne.forEach(function(Ue){const De=Ge.get(Ue).currentProgram;(De===void 0||De.isReady())&&ne.delete(Ue)}),ne.size===0){se(R);return}setTimeout(Pe,10)}Ke.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let jr=null;function fh(R){jr&&jr(R)}function ml(){pi.stop()}function gl(){pi.start()}const pi=new Hu;pi.setAnimationLoop(fh),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(R){jr=R,Me.setAnimationLoop(R),R===null?pi.stop():pi.start()},Me.addEventListener("sessionstart",ml),Me.addEventListener("sessionend",gl),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(R,q);const ae=Me.enabled===!0&&Me.isPresenting===!0,ne=L!==null&&(k===null||ae)&&L.begin(w,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,q,k),y=G.get(R,M.length),y.init(q),y.state.textureUnits=Ve.getTextureUnits(),M.push(y),ge.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?re.setFromArrayCamera(q):W.setFromProjectionMatrix(ge,vn,q.reversedDepth),he=this.localClippingEnabled,le=Y.init(this.clippingPlanes,he),I=Re.get(R,_.length),I.init(),_.push(I),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const Ue=w.xr.getDepthSensingMesh();Ue!==null&&ea(Ue,q,-1/0,w.sortObjects)}ea(R,q,0,w.sortObjects),I.finish(),D!==null&&D.updateLights(y.state.lightsArray),w.sortObjects===!0&&I.sort(Ee,ue),He=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,He&&F.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&Y.beginShadows();const se=y.state.shadowsArray;if(oe.render(se,R,q),le===!0&&Y.endShadows(),(ne&&L.hasRenderPass())===!1){const Ue=I.opaque,Ce=I.transmissive;if(y.setupLights(),q.isArrayCamera){const De=q.cameras;if(Ce.length>0)for(let ze=0,$e=De.length;ze<$e;ze++){const et=De[ze];vl(Ue,Ce,R,et)}He&&F.render(R);for(let ze=0,$e=De.length;ze<$e;ze++){const et=De[ze];_l(I,R,et,et.viewport)}}else Ce.length>0&&vl(Ue,Ce,R,q),He&&F.render(R),_l(I,R,q)}k!==null&&S===0&&(Ve.updateMultisampleRenderTarget(k),Ve.updateRenderTargetMipmap(k)),ne&&L.end(w),R.isScene===!0&&R.onAfterRender(w,R,q),_e.resetDefaultState(),z=-1,J=null,M.pop(),M.length>0?(y=M[M.length-1],Ve.setTextureUnits(y.state.textureUnits),le===!0&&Y.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,D!==null&&D.renderEnd()};function ea(R,q,ae,ne){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){const Ue=q.isArrayCamera?re:W;if(!R.frustumCulled||R.intersectsFrustum(Ue)){ne&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ge);const Ce=xe.update(R),De=R.material;De.visible&&I.push(R,Ce,De,ae,ye.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){const Ue=q.isArrayCamera?re:W;if(!R.frustumCulled||R.intersectsFrustum(Ue)){const Ce=xe.update(R),De=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ye.copy(Ce.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(ge)),Array.isArray(De)){const ze=Ce.groups;for(let $e=0,et=ze.length;$e<et;$e++){const Oe=ze[$e],tt=De[Oe.materialIndex];tt&&tt.visible&&I.push(R,Ce,tt,ae,ye.z,Oe,q)}}else De.visible&&I.push(R,Ce,De,ae,ye.z,null,q)}}}const Pe=R.children;for(let Ue=0,Ce=Pe.length;Ue<Ce;Ue++)ea(Pe[Ue],q,ae,ne)}function _l(R,q,ae,ne){const{opaque:se,transmissive:Pe,transparent:Ue}=R;y.setupLightsView(ae),le===!0&&Y.setGlobalState(w.clippingPlanes,ae),ne&&Te.viewport(B.copy(ne)),se.length>0&&js(se,q,ae),Pe.length>0&&js(Pe,q,ae),Ue.length>0&&js(Ue,q,ae),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function vl(R,q,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ne.id]===void 0){const Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ne.id]=new Dn(1,1,{generateMipmaps:!0,type:Oe?Nn:an,minFilter:ai,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Pe=y.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||B;Pe.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);const Ce=w.getRenderTarget(),De=w.getActiveCubeFace(),ze=w.getActiveMipmapLevel();w.setRenderTarget(Pe),w.getClearColor(Z),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),He&&F.render(ae);const $e=w.toneMapping;w.toneMapping=Yn;const et=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),le===!0&&Y.setGlobalState(w.clippingPlanes,ne),js(R,ae,ne),Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let tt=0,Mt=q.length;tt<Mt;tt++){const gt=q[tt],{object:pt,geometry:Ut,material:Fe,group:Gt}=gt;if(Fe.side===Tn&&pt.layers.test(ne.layers)){const ot=Fe.side;Fe.side=Xt,Fe.needsUpdate=!0,xl(pt,ae,ne,Ut,Fe,Gt),Fe.side=ot,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe))}w.setRenderTarget(Ce,De,ze),w.setClearColor(Z,de),et!==void 0&&(ne.viewport=et),w.toneMapping=$e}function js(R,q,ae){const ne=q.isScene===!0?q.overrideMaterial:null;for(let se=0,Pe=R.length;se<Pe;se++){const Ue=R[se],{object:Ce,geometry:De,group:ze}=Ue;let $e=Ue.material;$e.allowOverride===!0&&ne!==null&&($e=ne),Ce.layers.test(ae.layers)&&xl(Ce,q,ae,De,$e,ze)}}function xl(R,q,ae,ne,se,Pe){D!==null&&se.isNodeMaterial&&D.setObject(R,se),R.onBeforeRender(w,q,ae,ne,se,Pe),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(w,q,ae,ne,R,Pe),se.transparent===!0&&se.side===Tn&&se.forceSinglePass===!1?(se.side=Xt,se.needsUpdate=!0,w.renderBufferDirect(ae,q,ne,se,R,Pe),se.side=Ei,se.needsUpdate=!0,w.renderBufferDirect(ae,q,ne,se,R,Pe),se.side=Tn):w.renderBufferDirect(ae,q,ne,se,R,Pe),R.onAfterRender(w,q,ae,ne,se,Pe)}function Ml(R){let q=0;for(const ae of R)ae.texture!==null&&q++;return q}function us(R,q,ae){q.isScene!==!0&&(q=Be);const ne=Ge.get(R),se=y.state.lights,Pe=y.state.shadowsArray,Ue=se.state.version,Ce=fe.getParameters(R,se.state,Pe,q,ae,y.state.lightProbeGridArray),De=fe.getProgramCacheKey(Ce);let ze=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,ne.fog=q.fog;const $e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=U.get(R.envMap||ne.environment,$e),ne.envMapRotation=ne.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",ut),ze=new Map,ne.programs=ze,ne.programVariants=new Map);let et=ze.get(De);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===Ue)return yl(R,Ce),et}else Ce.uniforms=fe.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ae,Ce),R.onBeforeCompile(Ce,w),et=fe.acquireProgram(Ce,De),ze.set(De,et),ne.uniforms=Ce.uniforms;const Oe=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=Y.uniform),yl(R,Ce),ne.needsLights=_h(R),ne.lightsStateVersion=Ue,ne.needsLights&&(Oe.ambientLightColor.value=se.state.ambient,Oe.lightProbe.value=se.state.probe,Oe.sunLights.value=se.state.sun,Oe.sunLightShadows.value=se.state.sunShadow,Oe.directionalLights.value=se.state.directional,Oe.directionalLightShadows.value=se.state.directionalShadow,Oe.spotLights.value=se.state.spot,Oe.spotLightShadows.value=se.state.spotShadow,Oe.rectAreaLights.value=se.state.rectArea,Oe.ltc_1.value=se.state.rectAreaLTC1,Oe.ltc_2.value=se.state.rectAreaLTC2,Oe.pointLights.value=se.state.point,Oe.pointLightShadows.value=se.state.pointShadow,Oe.hemisphereLights.value=se.state.hemi,Oe.sunShadowMatrix.value=se.state.sunShadowMatrix,Oe.sunShadowCascade.value=se.state.sunShadowCascade,Oe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Oe.spotLightMatrix.value=se.state.spotLightMatrix,Oe.spotLightMap.value=se.state.spotLightMap,Oe.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.numLightProbeGrids=Ml(y.state.lightProbeGridArray),ne.currentProgram=et,ne.uniformsList=null,et}function ph(R,q,ae,ne,se){const Pe=Ge.get(R),Ue=Pe.currentProgram.id+","+ne+","+se;let Ce=Pe.programVariants.get(Ue);return Ce===void 0?(Ce=us(R,q,ae),Pe.programVariants.set(Ue,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=ne,Pe.toneMapping=se),Ce}function Sl(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Or.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function yl(R,q){const ae=Ge.get(R);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function mh(R,q,ae,ne,se){q.isScene!==!0&&(q=Be),Ve.resetTextureUnits();const Pe=q.fog,Ue=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?q.environment:null,Ce=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:it.workingColorSpace,De=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,ze=U.get(ne.envMap||Ue,De),$e=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,et=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Oe=!!ae.morphAttributes.position,tt=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color;let gt=Yn;ne.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(gt=w.toneMapping);const pt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ut=pt!==void 0?pt.length:0,Fe=Ge.get(ne),Gt=y.state.lights;if(le===!0&&(he===!0||R!==J)){const _t=R===J&&ne.id===z;Y.setState(ne,R,_t)}let ot=!1,mi=!1;ne.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Gt.state.version||se.isBatchedMesh&&Fe.batching===!1||!se.isBatchedMesh&&Fe.batching===!0||se.isBatchedMesh&&Fe.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Fe.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Fe.instancing===!1||!se.isInstancedMesh&&Fe.instancing===!0||se.isSkinnedMesh&&Fe.skinning===!1||!se.isSkinnedMesh&&Fe.skinning===!0||se.isInstancedMesh&&Fe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Fe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Fe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Fe.instancingMorph===!1&&se.morphTexture!==null||Fe.envMap!==ze||ne.fog===!0&&Fe.fog!==Pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Y.numPlanes||Fe.numIntersection!==Y.numIntersection)||Fe.vertexAlphas!==$e||Fe.vertexTangents!==et||Fe.morphTargets!==Oe||Fe.morphNormals!==tt||Fe.morphColors!==Mt||Fe.morphTargetsCount!==Ut||Fe.numLightProbeGrids!==Ml(y.state.lightProbeGridArray)?ot=!0:(Fe.outputColorSpace!==Ce||Fe.toneMapping!==gt)&&(mi=!0):(ot=!0,Fe.__version=ne.version);let Ot=Fe.currentProgram;(ot===!0||mi===!0)&&(Ot=mi===!0?ph(ne,q,se,Ce,gt):us(ne,q,se),D&&ne.isNodeMaterial&&D.onUpdateProgram(ne,Ot,Fe));let er=!1,Kn=!1,gi=!1;const st=Ot.getUniforms(),Ct=Fe.uniforms;if(Te.useProgram(Ot.program)&&(er=!0,Kn=!0,gi=!0),ne.id!==z&&(z=ne.id,Kn=!0),er||J!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(X,"projectionMatrix",R.projectionMatrix),st.setValue(X,"viewMatrix",R.matrixWorldInverse);const At=st.map.cameraPosition;At!==void 0&&At.setValue(X,Ie.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&st.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&st.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,Kn=!0,gi=!0)}if(Fe.needsLights&&(Gt.state.sunShadowMap.length>0&&st.setValue(X,"sunShadowMap",Gt.state.sunShadowMap,Ve),Gt.state.directionalShadowMap.length>0&&st.setValue(X,"directionalShadowMap",Gt.state.directionalShadowMap,Ve),Gt.state.spotShadowMap.length>0&&st.setValue(X,"spotShadowMap",Gt.state.spotShadowMap,Ve),Gt.state.pointShadowMap.length>0&&st.setValue(X,"pointShadowMap",Gt.state.pointShadowMap,Ve)),se.isSkinnedMesh){st.setOptional(X,se,"bindMatrix"),st.setOptional(X,se,"bindMatrixInverse");const _t=se.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(X,"boneTexture",_t.boneTexture,Ve))}se.isBatchedMesh&&(st.setOptional(X,se,"batchingTexture"),st.setValue(X,"batchingTexture",se._matricesTexture,Ve),st.setOptional(X,se,"batchingIdTexture"),st.setValue(X,"batchingIdTexture",se._indirectTexture,Ve),st.setOptional(X,se,"batchingColorTexture"),se._colorsTexture!==null&&st.setValue(X,"batchingColorTexture",se._colorsTexture,Ve));const dn=ae.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ie.update(se,ae,Ot),(Kn||Fe.receiveShadow!==se.receiveShadow)&&(Fe.receiveShadow=se.receiveShadow,st.setValue(X,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&q.environment!==null&&(Ct.envMapIntensity.value=q.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=R_()),Kn){if(st.setValue(X,"toneMappingExposure",w.toneMappingExposure),Fe.needsLights&&gh(Ct,gi),Pe&&ne.fog===!0&&we.refreshFogUniforms(Ct,Pe),we.refreshMaterialUniforms(Ct,ne,ce,be,y.state.transmissionRenderTarget[R.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const _t=x;let At=0;for(const On of y.state.lightProbeGridArray)On.texture!==null&&(_t.textures[At]=On.texture,_t.min[At]=On.boundingBox.min,_t.max[At]=On.boundingBox.max,_t.resolution[At]=On.resolution,At++);for(const On in _t)_t[On].length=At;Ct.probesSH.value=_t.textures,Ct.probesMin.value=_t.min,Ct.probesMax.value=_t.max,Ct.probesResolution.value=_t.resolution}Or.upload(X,Sl(Fe),Ct,Ve)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Or.upload(X,Sl(Fe),Ct,Ve),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&st.setValue(X,"center",se.center),st.setValue(X,"modelViewMatrix",se.modelViewMatrix),st.setValue(X,"normalMatrix",se.normalMatrix),st.setValue(X,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){const _t=ne.uniformsGroups;for(let At=0,On=_t.length;At<On;At++){const El=_t[At];Ne.update(El,Ot),Ne.bind(El,Ot)}}return Ot}function gh(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function _h(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,q,ae){const ne=Ge.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=q,Ge.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const ae=Ge.get(R);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ae=0){k=R,O=q,S=ae;let ne=null,se=!1,Pe=!1;if(R){const Ce=Ge.get(R);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(X.FRAMEBUFFER,Ce.__webglFramebuffer),B.copy(R.viewport),$.copy(R.scissor),j=R.scissorTest,Te.viewport(B),Te.scissor($),Te.setScissorTest(j),z=-1;return}else if(Ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Ve.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $e=R.depthTexture;if(Ce.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Pe=!0);const ze=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[q])?ne=ze[q][ae]:ne=ze[q],se=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?ne=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?ne=ze[ae]:ne=ze,B.copy(R.viewport),$.copy(R.scissor),j=R.scissorTest}else B.copy(H).multiplyScalar(ce).floor(),$.copy(Q).multiplyScalar(ce).floor(),j=K;if(ae!==0&&(ne=A),Te.bindFramebuffer(X.FRAMEBUFFER,ne)&&Te.drawBuffers(R,ne),Te.viewport(B),Te.scissor($),Te.setScissorTest(j),se){const Ce=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,ae)}else if(Pe){const Ce=q;for(let De=0;De<R.textures.length;De++){const ze=Ge.get(R.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,ze.__webglTexture,ae,Ce)}}else if(R!==null&&ae!==0){const Ce=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,ae)}z=-1};function bl(R){const q=Ge.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=at.textureFormatReadable(R.format),q.__typeReadable=at.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,ae,ne,se,Pe,Ue,Ce=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De){Te.bindFramebuffer(X.FRAMEBUFFER,De);try{const ze=R.textures[Ce],$e=ze.format,et=ze.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Oe=bl(ze);if(Oe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ne&&ae>=0&&ae<=R.height-se&&X.readPixels(q,ae,ne,se,pe.convert($e),pe.convert(et),Pe)}finally{const ze=k!==null?Ge.get(k).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,q,ae,ne,se,Pe,Ue,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De)if(q>=0&&q<=R.width-ne&&ae>=0&&ae<=R.height-se){Te.bindFramebuffer(X.FRAMEBUFFER,De);const ze=R.textures[Ce],$e=ze.format,et=ze.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Oe=bl(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.bufferData(X.PIXEL_PACK_BUFFER,Pe.byteLength,X.STREAM_READ),X.readPixels(q,ae,ne,se,pe.convert($e),pe.convert(et),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Mt=k!==null?Ge.get(k).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,Mt);const gt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await jh(X,gt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(tt),X.deleteSync(gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ae=0){const ne=Math.pow(2,-ae),se=Math.floor(R.image.width*ne),Pe=Math.floor(R.image.height*ne),Ue=q!==null?q.x:0,Ce=q!==null?q.y:0;Ve.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,ae,0,0,Ue,Ce,se,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(R,q,ae=null,ne=null,se=0,Pe=0){let Ue,Ce,De,ze,$e,et,Oe,tt,Mt;const gt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(ae!==null)Ue=ae.max.x-ae.min.x,Ce=ae.max.y-ae.min.y,De=ae.isBox3?ae.max.z-ae.min.z:1,ze=ae.min.x,$e=ae.min.y,et=ae.isBox3?ae.min.z:0;else{const st=Math.pow(2,-se);Ue=Math.floor(gt.width*st),Ce=Math.floor(gt.height*st),R.isDataArrayTexture?De=gt.depth:R.isData3DTexture?De=Math.floor(gt.depth*st):De=1,ze=0,$e=0,et=0}ne!==null?(Oe=ne.x,tt=ne.y,Mt=ne.z):(Oe=0,tt=0,Mt=0);const pt=pe.convert(q.format),Ut=pe.convert(q.type);let Fe;q.isData3DTexture?(Ve.setTexture3D(q,0),Fe=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ve.setTexture2DArray(q,0),Fe=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D(q,0),Fe=X.TEXTURE_2D),Te.activeTexture(X.TEXTURE0),Te.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const Gt=Te.getParameter(X.UNPACK_ROW_LENGTH),ot=Te.getParameter(X.UNPACK_IMAGE_HEIGHT),mi=Te.getParameter(X.UNPACK_SKIP_PIXELS),Ot=Te.getParameter(X.UNPACK_SKIP_ROWS),er=Te.getParameter(X.UNPACK_SKIP_IMAGES);Te.pixelStorei(X.UNPACK_ROW_LENGTH,gt.width),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt.height),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,ze),Te.pixelStorei(X.UNPACK_SKIP_ROWS,$e),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,et);const Kn=R.isDataArrayTexture||R.isData3DTexture,gi=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const st=Ge.get(R),Ct=Ge.get(q),dn=Ge.get(st.__renderTarget),_t=Ge.get(Ct.__renderTarget);Te.bindFramebuffer(X.READ_FRAMEBUFFER,dn.__webglFramebuffer),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<De;At++)Kn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,se,et+At),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,Pe,Mt+At)),X.blitFramebuffer(ze,$e,ze+Ue,$e+Ce,Oe,tt,Oe+Ue,tt+Ce,X.DEPTH_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(se!==0||R.isRenderTargetTexture||Ge.has(R)){const st=Ge.get(R),Ct=Ge.get(q);Te.bindFramebuffer(X.READ_FRAMEBUFFER,P),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,T);for(let dn=0;dn<De;dn++)Kn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,st.__webglTexture,se,et+dn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,st.__webglTexture,se),gi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ct.__webglTexture,Pe,Mt+dn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,Pe),se!==0?X.blitFramebuffer(ze,$e,ze+Ue,$e+Ce,Oe,tt,Oe+Ue,tt+Ce,X.COLOR_BUFFER_BIT,X.NEAREST):gi?X.copyTexSubImage3D(Fe,Pe,Oe,tt,Mt+dn,ze,$e,Ue,Ce):X.copyTexSubImage2D(Fe,Pe,Oe,tt,ze,$e,Ue,Ce);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,Ut,gt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,gt.data):X.texSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,Ut,gt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,Ue,Ce,pt,Ut,gt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,gt.width,gt.height,pt,gt.data):X.texSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,Ue,Ce,pt,Ut,gt);Te.pixelStorei(X.UNPACK_ROW_LENGTH,Gt),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ot),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,mi),Te.pixelStorei(X.UNPACK_SKIP_ROWS,Ot),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,er),Pe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Fe),Te.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){O=0,S=0,k=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Dc={type:"change"},ll={type:"start"},ju={type:"end"},Tr=new el,Ic=new En,P_=Math.cos(70*yi.DEG2RAD),yt=new V,qt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},La=1e-6;class L_ extends Uf{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new on,this._lastTargetPosition=new V,this._quat=new on().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ls,this._sphericalDelta=new Ls,this._scale=1,this._panOffset=new V,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new V,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I_.bind(this),this._onPointerDown=D_.bind(this),this._onPointerUp=N_.bind(this),this._onContextMenu=G_.bind(this),this._onMouseWheel=F_.bind(this),this._onKeyDown=z_.bind(this),this._onTouchStart=B_.bind(this),this._onTouchMove=k_.bind(this),this._onMouseDown=U_.bind(this),this._onMouseMove=O_.bind(this),this._interceptControlDown=H_.bind(this),this._interceptControlUp=V_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dc),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),s<-Math.PI?s+=qt:s>Math.PI&&(s-=qt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tr.origin.copy(this.object.position),Tr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tr.direction))<P_?this.object.lookAt(this.target):(Ic.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tr.intersectPlane(Ic,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>La||8*(1-this._lastQuaternion.dot(this.object.quaternion))>La||this._lastTargetPosition.distanceToSquared(this.target)>La?(this.dispatchEvent(Dc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function D_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function I_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function N_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ju),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function U_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(ll)}function O_(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function F_(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ju))}function z_(n){this.enabled!==!1&&this._handleKeyDown(n)}function B_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(ll)}function k_(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function G_(n){this.enabled!==!1&&n.preventDefault()}function H_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class W_ extends Mu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new hn;e.deleteAttribute("uv");const t=new bi({side:Xt}),i=new bi,s=new Df(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Eu(e,i,6),o=new It;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new nt(e,Vi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new nt(e,Vi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new nt(e,Vi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new nt(e,Vi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new nt(e,Vi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new nt(e,Vi(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Vi(n){return new Fu({color:0,emissive:16777215,emissiveIntensity:n})}const vs=new V;function cn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vs.copy(e),vs[i]=0,vs.normalize();const c=.5*a/(a+o),u=1-vs.angleTo(n)/l;return Math.sign(vs[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Ys extends hn{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new V,c=new V,u=new V(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,b=new V,m=.5/a;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*r,f[p+1]=u.y*Math.sign(l.y)+c.y*r,f[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:b.set(1,0,0),h[v+0]=cn(b,c,"z","y",r,i),h[v+1]=1-cn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),h[v+0]=1-cn(b,c,"z","y",r,i),h[v+1]=1-cn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),h[v+0]=1-cn(b,c,"x","z",r,e),h[v+1]=cn(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),h[v+0]=1-cn(b,c,"x","z",r,e),h[v+1]=1-cn(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),h[v+0]=1-cn(b,c,"x","y",r,e),h[v+1]=1-cn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),h[v+0]=cn(b,c,"x","y",r,e),h[v+1]=1-cn(b,c,"y","x",r,t);break}}static fromJSON(e){return new Ys(e.width,e.height,e.depth,e.segments,e.radius)}}const Wt=4.5;function Ci(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ar(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const ts=n=>6-Math.abs(7-n);function X_(n){const e=Ci(n),t=[],i=new Map,s=new Map;for(let y=-2;y<=2;y++)for(let _=-2;_<=2;_++)Math.abs(_+y)<=2&&t.push({q:_,r:y,x:Math.sqrt(3)*Wt*(_+y/2),z:1.5*Wt*y});const r=Ar(["bosque","bosque","bosque","bosque","campo","campo","campo","campo","pradera","pradera","pradera","pradera","arcilla","arcilla","arcilla","montana","montana","montana","desierto"],e);t.forEach((y,_)=>y.type=r[_]);const a=t.filter(y=>y.type!=="desierto"),o=(y,_)=>y!==_&&Math.hypot(y.x-_.x,y.z-_.z)<Wt*1.8,l=[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12],c=y=>y.n===6||y.n===8;for(let y=0;y<5e3;y++){const _=Ar(l,e);if(a.forEach((M,L)=>M.n=_[L]),!a.some(M=>c(M)&&a.some(L=>c(L)&&o(M,L))))break}for(const y of t){const _=[];for(let M=0;M<6;M++){const L=Math.PI/6+M*Math.PI/3,w=y.x+Wt*Math.cos(L),N=y.z+Wt*Math.sin(L),D=`${Math.round(w*20)},${Math.round(N*20)}`;i.has(D)||i.set(D,{key:D,x:w,z:N,tiles:[],edges:[]});const A=i.get(D);A.tiles.push(y),_.push(A)}for(let M=0;M<6;M++){const L=_[M],w=_[(M+1)%6],N=[L.key,w.key].sort().join("|");if(!s.has(N)){const D={a:L,b:w,count:0};s.set(N,D),L.edges.push(D),w.edges.push(D)}s.get(N).count++}}const u=[...i.values()],f=[...s.values()],d=f.filter(y=>y.count===1),h=[...new Set(d.flatMap(y=>[y.a,y.b]))].sort((y,_)=>Math.atan2(y.z,y.x)-Math.atan2(_.z,_.x)),g=Ar(["3:1","3:1","3:1","3:1","madera","arcilla","lana","trigo","mineral"],e),b=[0,3,7,10,13,17,20,23,27].map((y,_)=>{const M=h[y],L=h[(y+1)%30],w=(M.x+L.x)/2,N=(M.z+L.z)/2,D=d.find(T=>T.a===M&&T.b===L||T.a===L&&T.b===M),A=M.tiles.find(T=>L.tiles.includes(T)),P=Math.hypot(w-A.x,N-A.z);return{kind:g[_],a:M,b:L,e:D,x:w+(w-A.x)/P*2.05,z:N+(N-A.z)/P*2.05}}),m=(y,_)=>y.a===_?y.b:y.a,p=[],v=[],C=y=>y.tiles.reduce((_,M)=>_+(M.n?ts(M.n):0),0)+e()*5,x=u.map(y=>[C(y),y]).sort((y,_)=>_[0]-y[0]).map(y=>y[1]),I=y=>p.find(_=>_.v===y);for(const y of[0,1,2,3,3,2,1,0]){const _=x.find(M=>!I(M)&&!M.edges.some(L=>I(m(L,M))));p.push({v:_,player:y,city:!1})}for(const y of p){let _=y.v;for(let M=0,L=1+Math.floor(e()*2);M<L;M++){const w=Ar(_.edges,e).find(N=>!v.some(D=>D.e===N)&&!I(m(N,_)));if(!w)break;v.push({e:w,player:y.player}),_=m(w,_)}}return p[0].city=!0,p[5].city=!0,{tiles:t,coast:h,ports:b,buildings:p,roads:v,vertices:u,edges:f}}function Uo(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let d=0,h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const f=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Nc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let b=0;b<a[u].length;++b)h.push(a[u][b][d]);const g=Nc(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Nc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new un(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){const b=u.getComponent(d,g);o.setComponent(d+f,g,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const q_={madera:"#2f6b4a",arcilla:"#c4573a",lana:"#8fb84a",trigo:"#e6ad2e",mineral:"#6d7f96"};function Qs(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Bd(i);return s.colorSpace=$t,s.anisotropy=8,s}function Rr(n,e,t){n.beginPath(),e.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=t,n.fill()}function si(n,e,t,i,s){n.beginPath(),n.arc(e,t,i,0,7),n.fillStyle=s,n.fill()}function Y_(n,e,t,i,s){if(n.save(),n.translate(t,i),n.scale(s/100,s/100),n.lineJoin=n.lineCap="round",e==="madera")for(const[r,a]of[[-6,22],[6,-16]])n.fillStyle="#8a5633",n.beginPath(),n.roundRect(r-42,a-17,84,34,17),n.fill(),n.fillStyle="#6b3f25",n.fillRect(r-26,a+5,46,4),n.fillRect(r-16,a-6,30,4),si(n,r+27,a,17,"#e9bf85"),si(n,r+27,a,10,"#c78f55"),si(n,r+27,a,4.5,"#e9bf85");else if(e==="arcilla")for(const[r,a]of[[-46,8],[2,8],[-22,-24]])n.fillStyle="#8f3523",n.beginPath(),n.roundRect(r,a,44,28,5),n.fill(),n.fillStyle="#d9694a",n.beginPath(),n.roundRect(r,a,44,21,5),n.fill(),n.fillStyle="#f0977a",n.fillRect(r+6,a+4,24,4);else if(e==="lana"){const r="#2b3336",a=[[-26,2,17],[-20,-15,16],[-2,-22,17],[16,-14,15],[20,4,15],[6,13,16],[-14,14,16],[-3,-3,22]];n.strokeStyle=r,n.lineWidth=9,n.lineCap="round";for(const o of[-22,-9,5,17])n.beginPath(),n.moveTo(o,20),n.lineTo(o,42),n.stroke();for(const[o,l,c]of a)si(n,o,l,c+4.5,r);for(const[o,l,c]of a)si(n,o,l,c,"#fffdf6");n.fillStyle=r;for(const[o,l,c]of[[18,-21,-.5],[47,-20,.5]])n.beginPath(),n.ellipse(o,l,10,5.5,c,0,7),n.fill();n.beginPath(),n.ellipse(33,-9,13,18,-.2,0,7),n.fill(),si(n,28,-13,3,"#fffdf6"),si(n,38,-14,3,"#fffdf6")}else if(e==="trigo"){for(const r of[-.42,0,.42]){n.save(),n.translate(0,42),n.rotate(r),n.strokeStyle="#a06a12",n.lineWidth=4,n.beginPath(),n.moveTo(0,0),n.lineTo(0,-62),n.stroke();for(let a=0;a<4;a++)for(const o of[-1,1])n.beginPath(),n.ellipse(o*7,-42-a*12,5.5,9,o*.5,0,7),n.fillStyle=o>0?"#e0a01f":"#f9d565",n.fill();n.restore()}n.fillStyle="#b8452f",n.fillRect(-11,18,22,8)}else Rr(n,[[-44,24],[-34,-12],[-6,-36],[28,-26],[46,8],[34,30],[-20,36]],"#6a7b92"),Rr(n,[[-34,-12],[-6,-36],[4,-6],[-14,12]],"#c3cedb"),Rr(n,[[-6,-36],[28,-26],[4,-6]],"#93a3b8"),Rr(n,[[4,-6],[28,-26],[46,8],[34,30],[8,16]],"#4b5b72");n.restore()}const Z_=(n,e,t)=>Qs(128,128,i=>{i.fillStyle=e,i.fillRect(0,0,128,128);const s=34,r=64,a=94;({1:[[r,r]],2:[[s,s],[a,a]],3:[[s,s],[r,r],[a,a]],4:[[s,s],[a,s],[s,a],[a,a]],5:[[s,s],[a,s],[r,r],[s,a],[a,a]],6:[[s,s],[a,s],[s,r],[a,r],[s,a],[a,a]]})[n].forEach(([l,c])=>si(i,l,c,12,t))}),$_=()=>{const n=Qs(256,256,e=>{const t=Ci(9);e.fillStyle="#888",e.fillRect(0,0,256,256);for(let i=0;i<260;i++)e.fillStyle=t()>.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.fillRect(t()*256-60,t()*256,60+t()*200,1+t()*1.5)});return n.colorSpace=An,n.wrapS=n.wrapT=Br,n.repeat.set(.4,.4),n},K_=""+new URL("agua-relieve-U0oc2ZHq.webp",import.meta.url).href,J_=""+new URL("agua-CSphSDov.webp",import.meta.url).href,Q_=""+new URL("carta-abundancia-Hx5WddMu.webp",import.meta.url).href,j_=""+new URL("carta-arcilla-PngoZqO0.webp",import.meta.url).href,ev=""+new URL("carta-caballero-DBtFxG8a.webp",import.meta.url).href,tv=""+new URL("carta-caminos-DaPxu2de.webp",import.meta.url).href,nv=""+new URL("carta-dorso-shM8tRdC.webp",import.meta.url).href,iv=""+new URL("carta-lana-D7IkoXtL.webp",import.meta.url).href,sv=""+new URL("carta-madera-CtiB5wQ3.webp",import.meta.url).href,rv=""+new URL("carta-mineral-C6UBDG68.webp",import.meta.url).href,av=""+new URL("carta-monopolio-Deax6oxD.webp",import.meta.url).href,ov=""+new URL("carta-punto-DElF1JM6.webp",import.meta.url).href,lv=""+new URL("carta-trigo-eLQ49JBT.webp",import.meta.url).href,cv=""+new URL("costos-0-3RU2LXJZ.webp",import.meta.url).href,uv=""+new URL("costos-1-BFC2d45P.webp",import.meta.url).href,hv=""+new URL("costos-2-Chs7UZTb.webp",import.meta.url).href,dv=""+new URL("costos-3-BXinvfRj.webp",import.meta.url).href,fv=""+new URL("madera-c-DsjLrV6M.webp",import.meta.url).href,pv=""+new URL("madera-g-BJ7AtrWF.webp",import.meta.url).href,mv=""+new URL("premio-army-Lbnw1O_r.webp",import.meta.url).href,gv=""+new URL("premio-road-CdHScYK0.webp",import.meta.url).href,_v=""+new URL("truco-10b-BNltlTkp.webp",import.meta.url).href,vv=""+new URL("truco-10c-wNmuHwLs.webp",import.meta.url).href,xv=""+new URL("truco-10e-Dk4KlWWw.webp",import.meta.url).href,Mv=""+new URL("truco-10o-DwHkF2Nb.webp",import.meta.url).href,Sv=""+new URL("truco-11b-B_dhNHOb.webp",import.meta.url).href,yv=""+new URL("truco-11c-YQNZS4Sp.webp",import.meta.url).href,bv=""+new URL("truco-11e-o4JzUyDC.webp",import.meta.url).href,Ev=""+new URL("truco-11o-DIT1zYtn.webp",import.meta.url).href,wv=""+new URL("truco-12b-B3wGde5b.webp",import.meta.url).href,Tv=""+new URL("truco-12c-C1hmraV3.webp",import.meta.url).href,Av=""+new URL("truco-12e-oYKkC9Mt.webp",import.meta.url).href,Rv=""+new URL("truco-12o-EzOtQXlh.webp",import.meta.url).href,Cv=""+new URL("truco-1b-DnU_f-Nn.webp",import.meta.url).href,Pv=""+new URL("truco-1c-_fHs_5kQ.webp",import.meta.url).href,Lv=""+new URL("truco-1e-D40tCe4-.webp",import.meta.url).href,Dv=""+new URL("truco-1o-WQIaaOot.webp",import.meta.url).href,Iv=""+new URL("truco-2b-B-8iz5cB.webp",import.meta.url).href,Nv=""+new URL("truco-2c-C2GWoVqY.webp",import.meta.url).href,Uv=""+new URL("truco-2e-DtvHMisW.webp",import.meta.url).href,Ov=""+new URL("truco-2o-CjilwYUX.webp",import.meta.url).href,Fv=""+new URL("truco-3b-UnuTM5ZX.webp",import.meta.url).href,zv=""+new URL("truco-3c-BUaTin_3.webp",import.meta.url).href,Bv=""+new URL("truco-3e-Bzu-BE2u.webp",import.meta.url).href,kv=""+new URL("truco-3o-BZwNxp9p.webp",import.meta.url).href,Gv=""+new URL("truco-4b-DnfI-X5v.webp",import.meta.url).href,Hv=""+new URL("truco-4c-CQFv90tR.webp",import.meta.url).href,Vv=""+new URL("truco-4e-CgUolGpf.webp",import.meta.url).href,Wv=""+new URL("truco-4o-BaRaU5qN.webp",import.meta.url).href,Xv=""+new URL("truco-5b-BbwGvKr0.webp",import.meta.url).href,qv=""+new URL("truco-5c-Xq5b7A5f.webp",import.meta.url).href,Yv=""+new URL("truco-5e-t48vmHyU.webp",import.meta.url).href,Zv=""+new URL("truco-5o-B-p6FbAO.webp",import.meta.url).href,$v=""+new URL("truco-6b-CRuF-g8a.webp",import.meta.url).href,Kv=""+new URL("truco-6c-CDXwtTTK.webp",import.meta.url).href,Jv=""+new URL("truco-6e-BBkt-hVJ.webp",import.meta.url).href,Qv=""+new URL("truco-6o-CM6HuRCu.webp",import.meta.url).href,jv=""+new URL("truco-7b-BVCD6XUU.webp",import.meta.url).href,ex=""+new URL("truco-7c-Dvv0TJoy.webp",import.meta.url).href,tx=""+new URL("truco-7e-FbHWQ0u2.webp",import.meta.url).href,nx=""+new URL("truco-7o-CAdNAPMa.webp",import.meta.url).href,ix=""+new URL("truco-dorso-DwkJ0LoM.webp",import.meta.url).href,eh=Object.assign({"./baked/agua-relieve.webp":K_,"./baked/agua.webp":J_,"./baked/carta-abundancia.webp":Q_,"./baked/carta-arcilla.webp":j_,"./baked/carta-caballero.webp":ev,"./baked/carta-caminos.webp":tv,"./baked/carta-dorso.webp":nv,"./baked/carta-lana.webp":iv,"./baked/carta-madera.webp":sv,"./baked/carta-mineral.webp":rv,"./baked/carta-monopolio.webp":av,"./baked/carta-punto.webp":ov,"./baked/carta-trigo.webp":lv,"./baked/costos-0.webp":cv,"./baked/costos-1.webp":uv,"./baked/costos-2.webp":hv,"./baked/costos-3.webp":dv,"./baked/madera-c.webp":fv,"./baked/madera-g.webp":pv,"./baked/premio-army.webp":mv,"./baked/premio-road.webp":gv,"./baked/truco-10b.webp":_v,"./baked/truco-10c.webp":vv,"./baked/truco-10e.webp":xv,"./baked/truco-10o.webp":Mv,"./baked/truco-11b.webp":Sv,"./baked/truco-11c.webp":yv,"./baked/truco-11e.webp":bv,"./baked/truco-11o.webp":Ev,"./baked/truco-12b.webp":wv,"./baked/truco-12c.webp":Tv,"./baked/truco-12e.webp":Av,"./baked/truco-12o.webp":Rv,"./baked/truco-1b.webp":Cv,"./baked/truco-1c.webp":Pv,"./baked/truco-1e.webp":Lv,"./baked/truco-1o.webp":Dv,"./baked/truco-2b.webp":Iv,"./baked/truco-2c.webp":Nv,"./baked/truco-2e.webp":Uv,"./baked/truco-2o.webp":Ov,"./baked/truco-3b.webp":Fv,"./baked/truco-3c.webp":zv,"./baked/truco-3e.webp":Bv,"./baked/truco-3o.webp":kv,"./baked/truco-4b.webp":Gv,"./baked/truco-4c.webp":Hv,"./baked/truco-4e.webp":Vv,"./baked/truco-4o.webp":Wv,"./baked/truco-5b.webp":Xv,"./baked/truco-5c.webp":qv,"./baked/truco-5e.webp":Yv,"./baked/truco-5o.webp":Zv,"./baked/truco-6b.webp":$v,"./baked/truco-6c.webp":Kv,"./baked/truco-6e.webp":Jv,"./baked/truco-6o.webp":Qv,"./baked/truco-7b.webp":jv,"./baked/truco-7c.webp":ex,"./baked/truco-7e.webp":tx,"./baked/truco-7o.webp":nx,"./baked/truco-dorso.webp":ix}),Da={},sx=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)||/iP(hone|ad|od)/.test(navigator.userAgent),th=!sx&&typeof createImageBitmap=="function",nh=async(n,e=2)=>{if(th)try{return await createImageBitmap(await(await fetch(n)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}const t=new Image;t.decoding="async",t.src=n;try{return await t.decode(),t}catch(i){if(!e)throw i;return await new Promise(s=>setTimeout(s,500)),nh(n,e-1)}};function hi(n){if(Da[n])return Da[n];const e=Da[n]=new Dt;return e.colorSpace=$t,e.anisotropy=8,e.userData.ready=nh(eh[`./baked/${n}.webp`]).then(t=>{e.image=t,e.flipY=!(th&&t instanceof ImageBitmap),e.needsUpdate=!0,e.userData.done=!0}),e.userData.ready.catch(()=>{}),e}function Ds(n,e=()=>{}){let t=0;return Promise.all(n.map(i=>hi(i).userData.ready.then(()=>e(++t/n.length))))}const rx=n=>Object.keys(eh).map(e=>e.slice(8,-5)).filter(e=>e.startsWith(n)),ax=`#include <lights_fragment_begin>
  vec3 side = transformDirectionByInverseViewMatrix( geometryNormal, viewMatrix ), part = side * side;
  irradiance += part.x * ( side.x > 0.0 ? 0.95 : 0.78 ) + part.y * ( side.y > 0.0 ? 1.7 : 0.55 ) + part.z * ( side.z > 0.0 ? 1.76 : 0.7 );`,ox=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",ax)};function Jt(n){const e=new Fu(n);return e.onBeforeCompile=ox,e}const Is=Qe,lx="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",Fr=Is.shadowmap_pars_fragment.indexOf(lx),Uc=Is.shadowmap_pars_fragment.indexOf(") * 0.2;",Fr);if(Fr>0&&Uc>Fr){const n=(e,t)=>`texture( shadowMap, vec3( shadowCoord.xy + vec2( ${e}, ${t} ) * radius, shadowCoord.z ) )`;Is.shadowmap_pars_fragment=`${Is.shadowmap_pars_fragment.slice(0,Fr)}shadow = ( ${n("-1.0","-1.0")} + ${n("1.0","-1.0")} + ${n("-1.0","1.0")} + ${n("1.0","1.0")} ) * 0.25;${Is.shadowmap_pars_fragment.slice(Uc+8)}`}else console.warn("Cambió el sombreado de three: revisar src/matte.js");const cx=["#0f8f8a","#ee6a4d","#6f3b72","#e2a51f"],Rn=.24,ni={w:5.4,h:8};function ux(n,e){const t=e?1.2:1,i=e?1.3:1,s=new Pn,r=[],a=[],o=[],l=[],c=Jt({color:"#b9ab92"}),u=Jt({color:"#e6e3d6"}),f=$_(),d=ue=>new Lo({color:ue,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,bumpMap:f,bumpScale:.22}),h=cx.map(d),g=(ue,H,Q)=>{const K=hi(ue);return K.repeat.set(1/H,1/Q),K.offset.set(.5,.5),Jt({map:K,color:"#d3c9b6"})};function b(ue,H,Q=s){return ue.traverse(K=>{K.isMesh&&(K.castShadow=K.receiveShadow=!0)}),H&&(ue.userData.info=H,r.push(ue)),Q.add(ue),ue}const m=ue=>(ue.userData.home={x:ue.position.x,y:ue.position.y,z:ue.position.z,ry:ue.rotation.y},ue);function p(ue,H,Q=.045){const K=new os(new Hs(ue),{depth:H-Q*2,bevelSize:Q,bevelThickness:Q,bevelOffset:-Q,bevelSegments:2});return K.translate(0,0,Q),K.rotateX(-Math.PI/2),K}const v=ue=>[...Array(6)].map((H,Q)=>{const K=Math.PI/6+Q*Math.PI/3;return new me(ue*Math.cos(K),ue*Math.sin(K))}),C=Wt*5.5,x=C*Math.cos(Math.PI/6),I=n.coast.map(ue=>({a:(Math.atan2(-ue.z,ue.x)+Math.PI*2)%(Math.PI*2),p:new me(ue.x,-ue.z)}));for(let ue=0;ue<6;ue++){const H=Math.PI/6+ue*Math.PI/3,Q=H+Math.PI/3,K=(H+Q)/2,W=(he,ge)=>new me(he*Math.cos(ge),he*Math.sin(ge)),re=I.map(he=>({p:he.p,a:he.a<H-.001?he.a+Math.PI*2:he.a})).filter(he=>he.a<=Q+.001).sort((he,ge)=>ge.a-he.a).map(he=>he.p),le=new nt(p([W(x,H),W(C,K),W(x,Q),...re],Rn),[c,c]);b(le).renderOrder=6}const y=new ci(1.05,1.05,.12,48);y.rotateY(Math.PI/2);for(const ue of n.ports){const H=new nt(y,c);H.position.set(ue.x,Rn+.06,ue.z),b(H,{kind:"port",port:ue.kind})}const _=p(v(Wt-.035),Rn),M=new ci(1.32,1.32,.22,6);M.rotateY(Math.PI/2);for(const ue of n.tiles){const H=new Pn;if(H.position.set(ue.x,0,ue.z),H.userData.tile=ue,b(new nt(_,[c,c]),{kind:"tile",type:ue.type,n:ue.n},H).renderOrder=5,ue.n){const Q=new nt(M,c);Q.position.y=Rn+(e?.3:.11),Q.scale.setScalar(i),b(Q,{kind:"token",n:ue.n},H),o.push(Q)}s.add(H),a.push(H)}const L=(ue,H)=>{const Q=new os(new Hs(ue.map(K=>new me(...K))),{depth:H-.12,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:3});return Q.translate(0,0,-(H-.12)/2),Q},w=L([[-.72,0],[.72,0],[.72,.78],[.42,.98],[.42,1.36],[.12,1.36],[.12,1.18],[-.3,1.46],[-.72,.98]],1.1),N=L([[-1.2,0],[1.2,0],[1.2,.95],[.66,1.4],[.02,.98],[.02,1.95],[-.32,1.95],[-.32,1.72],[-.86,1.72],[-.86,1.95],[-1.2,1.95]],1.15),D=new Ys(2.85,.52,.56,4,.14),A=(ue,H,Q,K,W,re,le)=>{const he=new nt(ue,h[H]);return he.position.set(K,W,re),he.rotation.y=le,he.scale.setScalar(t),b(he,{kind:Q,player:H})},P=Ci(31),T=new nt(new Kr([[0,0],[.82,0],[.86,.1],[.8,.24],[.56,.6],[.42,1.25],[.4,1.5],[.98,1.6],[1.02,1.68],[.96,1.75],[.52,1.82],[.46,2.25],[.34,2.4],[0,2.44]].map(ue=>new me(...ue)),56),d("#2b2f33"));T.scale.setScalar(t),b(T,{kind:"robber"});const O=(ue,H,Q=.35)=>{const K=[];for(const[W,re,le]of[[ue/2-Q,H/2-Q,0],[-ue/2+Q,H/2-Q,1],[-ue/2+Q,-H/2+Q,2],[ue/2-Q,-H/2+Q,3]])for(let he=0;he<=6;he++){const ge=(le+he/6)*Math.PI/2;K.push(new me(W+Q*Math.cos(ge),re+Q*Math.sin(ge)))}return K},S=p(O(ni.w,ni.h),.05,.008),k=Object.fromEntries(Object.keys(q_).map(ue=>[ue,g(`carta-${ue}`,ni.w,ni.h)])),z={};function J(ue,H,Q,K,W){z[W.res||"dev"]={x:Q,y:H*.056+.03,z:K,ry:0};const re=new Pn,le=[];for(let he=0;he<H;he++){const ge=new nt(S,[ue,u]);ge.position.set((P()-.5)*.14,he*.056,(P()-.5)*.14),ge.rotation.y=(P()-.5)*.03,he===H-1?re.add(ge):(ge.updateMatrix(),le.push(S.clone().applyMatrix4(ge.matrix)))}return re.add(new nt(Uo(le),u)),re.position.set(Q,0,K),b(re,W)}Object.keys(k).forEach((ue,H)=>J(k[ue],14,-40+H%2*6.6,-12+Math.floor(H/2)*9.4,{kind:"deck",res:ue}));const B=g("carta-dorso",ni.w,ni.h);J(B,18,40,-12,{kind:"dev"});const $={},j=p(O(6.6,8),.12,.02);for(const[ue,H]of[["road",-3.4],["army",5.2]]){const Q=new nt(j,[g(`premio-${ue}`,6.6,8),c]);Q.position.set(40,0,H),Q.rotation.y=(P()-.5)*.08,b(Q,{kind:"award",which:ue}),$[ue]=m(Q)}const Z=(ue,H,Q)=>{const K=b(new nt(S,[ue,u]),Q),W=z[H];return K.position.set(W.x,W.y,W.z),K.visible=!1,m(K)},de={},Se={};for(const ue of Object.keys(k))de[ue]=[...Array(5)].map(()=>Z(k[ue],ue,{kind:"hand"}));de.dev=[Z(B,"dev",{kind:"dev"})];for(const[ue,H]of[["caballero",3],["punto",1],["caminos",1],["abundancia",1],["monopolio",1]]){const Q=g(`carta-${ue}`,ni.w,ni.h);Se[ue]=[...Array(H)].map(()=>Z(Q,"dev",{kind:"dev"}))}const be=[],ce=p(O(6.4,8),.1,.02);[[-26,30,0],[26,30,0],[26,-30,Math.PI],[-26,-30,Math.PI]].forEach(([ue,H,Q],K)=>{const W=(ye,Be)=>Q?[ue-ye,H-Be]:[ue+ye,H+Be],re=()=>(P()-.5)*.1,le=be[K]={road:[],town:[],city:[]};for(let ye=0;ye<15;ye++){const[Be,He]=W(-1.6+ye*.86,3.4);le.road.push(m(A(D,K,"road",Be,.26,He,Math.PI/2+re())))}for(let ye=0;ye<5;ye++){const[Be,He]=W(-1.2+ye*2.1,-.6);le.town.push(m(A(w,K,"town",Be,0,He,Q+re())))}for(let ye=0;ye<4;ye++){const[Be,He]=W(-.8+ye*3,-3.4);le.city.push(m(A(N,K,"city",Be,0,He,Q+re())))}const he=new nt(ce,[g(`costos-${K}`,6.4,8),c]),[ge,Ie]=W(-7,.6);he.position.set(ge,0,Ie),he.rotation.y=Q+re()*.6,b(he,{kind:"cost"})});const Ee=new Ys(1.7,1.7,1.7,5,.24);return[["#f4efe0",hx],["#c93c2b","#fff4e2"]].forEach(([ue,H],Q)=>{const K=new nt(Ee,[3,4,1,6,2,5].map(re=>new Lo({map:Z_(re,ue,H),roughness:.6,specularIntensity:.25}))),W=e?1.5:1.4;K.position.set(38.6+Q*3.4,.85*W,12.5+Q*1.1),K.rotation.y=.3+Q*.7,K.scale.setScalar(W),l.push(b(K,{kind:"dice"}))}),{root:s,picks:r,tiles:a,tokens:o,dice:l,robber:T,pool:be,cards:de,devs:Se,awards:$,deckTop:z,tokenScale:i}}const hx="#1d2b2a",Cr=new V(1,0,0),Oc=new V(0,0,1),dx={1:[Cr,0],6:[Cr,Math.PI],3:[Oc,Math.PI/2],4:[Oc,-Math.PI/2],2:[Cr,-Math.PI/2],5:[Cr,Math.PI/2]};function Fc(n,e){return new on().setFromAxisAngle(new V(0,1,0),e).multiply(new on().setFromAxisAngle(...dx[n]))}const Ia=["madera","arcilla","lana","trigo","mineral","dev"],fx=.21,Na=n=>1-Math.pow(1-n,3),ih={wide:{hand:59.5,dice:{x:-1.8,z:25.2,gap:3.6,dz:0},diceShot:{x:0,z:25.4,w:25,h:12,phi:.42},road:{x:-11.9,z:27.2},roadShow:{x:-11.9,z:27.2},army:{x:11.9,z:27.2},armyShow:{x:11.9,z:27.2}},small:{hand:53.5,dice:{x:13.7,z:21.6,gap:2.4,dz:-2.6},diceShot:{x:14.6,z:20.4,w:15,h:12,phi:.38,m:{x:14.6,z:20.4,w:15,h:12,phi:.38}},road:{x:-18.8,z:18.6},roadShow:{x:0,z:26.6},army:{x:18.8,z:-18.6},armyShow:{x:0,z:36.4}}},sh=(n,e,t)=>{if(!t)return{x:(n-(e-1)/2)*6.1,z:33.5};const i=Math.floor(n/3),s=Math.min(3,e-i*3);return{x:(n%3-(s-1)/2)*6.1,z:27.5+i*8.8}};function px({set:n,tween:e,shades:t,small:i}){const s=ih[i?"small":"wide"],r=new Map,a=[];let o=[],l=[];function c(L,w,{ms:N=620,delay:D=0,arc:A=3.2,hide:P=!1,quat:T=null}={}){const O=L.userData,S=O.moveId=(O.moveId||0)+1;O.liftId=(O.liftId||0)+1,O.baseY=w.y;const k=L.position.clone(),z=L.rotation.y,J=Math.hypot(w.x-k.x,w.z-k.z);if(J<.02&&Math.abs(w.y-k.y)<.02&&!T)return L.rotation.y=w.ry,P&&(L.visible=!1),t.drop(L),Promise.resolve();t.lift(L);const B=Math.atan2(Math.sin(w.ry-z),Math.cos(w.ry-z)),$=Math.min(A,.5+J*.25);return e(N,j=>{if(O.moveId!==S)return;const Z=Na(j);L.position.set(k.x+(w.x-k.x)*Z,k.y+(w.y-k.y)*Z+Math.sin(Z*Math.PI)*$,k.z+(w.z-k.z)*Z),T||(L.rotation.y=z+B*Z),j===1&&(P&&(L.visible=!1),t.drop(L))},D,"light")}function u(L,w,N,{ms:D=900,delay:A=0,out:P=!1}={}){const T=L.userData,O=T.moveId=(T.moveId||0)+1;T.liftId=(T.liftId||0)+1,T.baseY=(P?N:w).y;const S={x:w.x-Math.sin(-w.ry)*20,z:w.z+Math.cos(w.ry)*20};return t.lift(L),e(D,k=>{if(T.moveId!==O)return;const z=P?1-(k<.5?2*k*k:1-2*(1-k)**2):1-(1-k)**2.4,J=1-z,B=Math.min(1,z/.7);L.position.set(J*J*N.x+2*z*J*S.x+z*z*w.x,N.y+(w.y-N.y)*B+Math.sin(B*Math.PI)*6,J*J*N.z+2*z*J*S.z+z*z*w.z),L.rotation.y=N.ry+(w.ry-N.ry)*B,k===1&&(P&&(L.visible=!1),t.drop(L))},A,"light")}function f(L,w){const N=L.userData,D=N.moveId=(N.moveId||0)+1,A=L.position.clone(),P=L.rotation.y,T=w.y<A.y;if(N.liftId=(N.liftId||0)+1,N.baseY=w.y,Math.hypot(w.x-A.x,w.z-A.z)<.02&&Math.abs(w.y-A.y)<.002){L.rotation.y=w.ry,t.drop(L);return}t.lift(L),e(850,O=>{if(N.moveId!==D)return;const S=Na(Math.min(1,O/.6)),k=T?Math.max(0,(O-.6)/.4):Math.min(1,O/.25);L.position.set(A.x+(w.x-A.x)*S,A.y+(w.y-A.y)*k,A.z+(w.z-A.z)*S),L.rotation.y=P+(w.ry-P)*S,O===1&&t.drop(L)},0,"light")}const d=L=>{let w=7;for(const N of L)w=w*31+N.charCodeAt(0)|0;return(w&255)/255-.5};function h(L){const w=new Map;for(const[D,A,P]of L.builds){const T=P?"city":"town",O=`${T}${D}:${A.key}`;w.set(O,{player:D,kind:T,to:{x:A.x,y:Rn,z:A.z,ry:d(O)*.7}})}for(const[D,A]of L.roads){const P=`road${D}:${A.a.key}|${A.b.key}`;w.set(P,{player:D,kind:"road",to:{x:(A.a.x+A.b.x)/2,y:Rn+.26,z:(A.a.z+A.b.z)/2,ry:-Math.atan2(A.b.z-A.a.z,A.b.x-A.a.x)+d(P)*.05}})}for(const[D,A]of r)w.has(D)||(c(A,A.userData.home),A.userData.busy=!1,r.delete(D));let N=0;for(const[D,A]of w){if(r.has(D))continue;const P=n.pool[A.player][A.kind].findLast(T=>!T.userData.busy);P&&(P.userData.busy=!0,r.set(D,P),c(P,A.to,{delay:N++*90}))}}function g(L,w){const N={};for(const T of L)N[T]=(N[T]||0)+1;let D=0;for(const T of[...a]){if(N[T.res]>0){N[T.res]--;continue}a.splice(a.indexOf(T),1),T.mesh.userData.busy=!1,u(T.mesh,{x:T.mesh.position.x,y:T.mesh.position.y,z:T.mesh.position.z,ry:T.mesh.rotation.y},T.mesh.userData.home,{out:!0,delay:D++*90})}const A=new Set;for(const T of Ia)for(let O=N[T]||0;O>0;O--){const S=n.cards[T].find(J=>!J.userData.busy);if(!S)continue;const k=w?.[T]||S.userData.home;S.userData.busy=!0,S.visible=!0,S.userData.moveId=(S.userData.moveId||0)+1,S.position.set(k.x,Math.max(k.y??0,.6),k.z);const z={res:T,mesh:S,away:{x:k.x,y:S.position.y,z:k.z,ry:0}};a.push(z),A.add(z)}a.sort((T,O)=>Ia.indexOf(T.res)-Ia.indexOf(O.res));let P=0;a.forEach((T,O)=>{const S=(O-(a.length-1)/2)*Math.min(.13,.8/a.length),k={x:Math.sin(S)*26,y:.02+O*.058,z:s.hand-Math.cos(S)*26,ry:-S};A.has(T)?u(T.mesh,k,T.away,{delay:P++*170}):f(T.mesh,k)})}function b(L){const w=[],N=L.length;L.forEach((D,A)=>{const P=n.devs[D].find(T=>!w.includes(T));w.push(P),P.visible=!0,c(P,{...sh(A,N,i),y:.03,ry:0},{delay:A*110,ms:750,arc:6})});for(const D of o)w.includes(D)||c(D,D.userData.home,{hide:!0,arc:5});o=w}const m=L=>({center:{x:s.dice.x+L*s.dice.gap,z:s.dice.z+L*s.dice.dz},side:{x:38.6+L*3.4,z:12.5+L}}),p=.85*n.dice[0].scale.x;function v({at:L,vals:w}){n.dice.forEach((N,D)=>{const A=m(D)[L];N.userData.at!==L&&(N.userData.at=L,c(N,{...A,y:p,ry:0},{quat:!0})),N.quaternion.copy(Fc(w[D],.35+D*.6))})}function C(L,w,{ms:N=1250,src:D}={}){const A={x:(m(0)[w].x+m(1)[w].x)/2,z:(m(0)[w].z+m(1)[w].z)/2},P=D||{x:A.x-6,z:A.z+9},T=Math.hypot(P.x-A.x,P.z-A.z)||1,O=(P.x-A.x)/T,S=(P.z-A.z)/T;return Promise.all(n.dice.map((k,z)=>{const J=k.userData,B=J.moveId=(J.moveId||0)+1,$=m(z)[w],j={x:$.x+O*9,z:$.z+S*9};J.at=w,t.lift(k);const Z=Fc(L[z],.35+z*.6),de=new on,Se=new V(.7+Math.random()*.4,Math.random()*.3,-.6+Math.random()*.4).normalize();return e(N,be=>{if(J.moveId!==B)return;const ce=1-Math.pow(1-be,2.4),Ee=Math.abs(Math.sin(Math.pow(be,.75)*Math.PI*2.5))*Math.pow(1-be,1.4)*6;k.position.set(j.x+($.x-j.x)*ce,p+Ee+(1-ce)*2.5+Math.sin(Math.min(1,(1-ce)*1.2)*Math.PI)*.6,j.z+($.z-j.z)*ce),k.quaternion.copy(de.setFromAxisAngle(Se,(1-ce)*14)).multiply(Z),be===1&&(k.quaternion.copy(Z),t.drop(k))},z*70,"light")}))}function x(L=[]){const w=n.tiles.filter(N=>L.includes(N.userData.tile)&&N.children[1]).map(N=>N.children[1]);for(const[N,D]of[[l.filter(A=>!w.includes(A)),0],[w.filter(A=>!l.includes(A)),1]])for(const A of N){const P=A.userData,T=P.moveId=(P.moveId||0)+1,O=A.position.y,S=A.scale.x,k=n.tokenScale*(1+D*(i?.35:.55));t.lift(A),e(420,z=>{if(P.moveId===T){const J=Na(z);A.position.y=O+(Rn+(i?.3:.11)+D*1.5-O)*J,A.scale.setScalar(S+(k-S)*J),z===1&&t.drop(A)}},0,"light")}l=w}function I(L,{from:w}={}){h(L),g(L.hand,w),b(L.shown),v(L.dice);const N=L.robber;c(n.robber,{x:N.x,y:Rn+(N.n?fx*n.tokenScale+(i?.19:0):0),z:N.z,ry:0},{arc:6,ms:800});for(const[D,A]of Object.entries(n.awards))c(A,L.awards[D]?{...s[L.awards[D]==="show"?`${D}Show`:D],y:0,ry:0}:A.userData.home,{arc:5,ms:800})}const y=()=>a.map((L,w)=>{const N=(w-(a.length-1)/2)*Math.min(.13,.8/a.length),D=26+(w%2?-1.8:1.8);return{res:L.res,pos:{x:Math.sin(N)*D,y:.5,z:s.hand-Math.cos(N)*D}}});function _(){let L=0;for(const[w,N]of r)if(/^(town|city)0/.test(w)){const D=N.userData.moveId;t.lift(N),e(1500,A=>{A===1&&t.drop(N),N.userData.moveId===D&&(N.position.y=Rn+Math.abs(Math.sin(A*Math.PI*3))*(1-A)*4.5)},L++*140,"light")}}const M={shot:s.diceShot,sum:(L,w)=>({pos:{x:(m(0).center.x+m(1).center.x)/2,y:1,z:Math.min(m(0).center.z,m(1).center.z)-4},text:`${w?`${w}: `:""}${L[0]} + ${L[1]} = ${L[0]+L[1]}`,sum:!0})};return{apply:I,dice:M,roll:C,raise:x,move:c,handSpots:y,cheer:_}}const Si=(n,e)=>n.a===e?n.b:n.a,Ua=(n,e)=>n.edges.find(t=>Si(t,n)===e),mx=(n,...e)=>e.every(t=>n.tiles.some(i=>i.type===t));function gx(n){const e=n.buildings.filter(T=>T.player===0).map(T=>T.v),t=e.find(T=>mx(T,"bosque","campo","pradera")),i=e.find(T=>T!==t),s=n.ports.find(T=>T.kind==="arcilla"),r=[s.a,s.b].find(T=>Ua(t,T)),a=r===s.a?s.b:s.a,o=T=>n.roads.find(O=>O.e.a===T||O.e.b===T).e,l=n.buildings.filter(T=>T.player!==0).map(T=>({player:T.player,v:T.v,e:o(T.v)})),c=[3,2,1].map(T=>l.slice(0,3).find(O=>O.player===T)),u=[1,2,3].map(T=>l.slice(3).find(O=>O.player===T)),f=new Set([...l.map(T=>T.v),t,i,a]),d=new Set(l.map(T=>T.e)),h=T=>!f.has(T)&&!T.edges.some(O=>f.has(Si(O,T)));let g=null;(function T(O,S){if(!g){if(S.length===3){h(O)&&(g=S);return}for(const k of O.edges){const z=Si(k,O);S.includes(k)||d.has(k)||f.has(z)||z===r||T(z,[...S,k])}}})(t,[]);let b=t;g?.forEach(T=>b=Si(T,b));const m=T=>T.tiles.reduce((O,S)=>O+(S.n?ts(S.n):0),0),p=(T,O,S)=>O.every(k=>Math.hypot(k.x-T.x,k.z-T.z)>S),v=c.flatMap(T=>T.v.edges.map(O=>Si(O,T.v))).find(T=>p(T,[t],12)),C=new Set(c.map(T=>T.v)),x=n.vertices.filter(T=>!C.has(T)&&!T.edges.some(O=>C.has(Si(O,T)))&&p(T,[t,v],12)).sort((T,O)=>m(T)-m(O))[0],I=(T,O)=>O.some(S=>S.tiles.includes(T)),y=[t,i,a],_=l.map(T=>T.v),M=n.tiles.filter(T=>T.n),L=M.filter(T=>I(T,_)&&!I(T,y)).sort((T,O)=>ts(O.n)-ts(T.n))[0],w=l.find(T=>T.v.tiles.includes(L)).player,N=M.find(T=>!I(T,_)&&!I(T,y)),D=n.vertices.filter(T=>T!==t&&T.tiles.length===3&&T.tiles.every(O=>O.n)&&new Set(T.tiles.map(O=>O.type)).size===3&&new Set(T.tiles.map(O=>O.n)).size===3).sort((T,O)=>Math.hypot(T.x,T.z)-Math.hypot(O.x,O.z))[0],A=[...new Set(c.flatMap(T=>T.v.edges.map(O=>Si(O,T.v))))],P=t.tiles.find(T=>T.n===8)||t.tiles[0];return{A:t,B:i,P:a,D:b,step:r,port:s,trail:g,demo:D,banned:A,near:v,poor:x,target:L,victim:w,lonely:N,selfish:P,round1:c,round2:u,rivals:l,desert:n.tiles.find(T=>!T.n),eA:Ua(t,r),eP:Ua(r,a),eB:o(i)}}const _x=["Objetivo","La isla","Preparación","Tu turno","Comercio","Construir","El ladrón","Cartas especiales","Ganar","Repaso"];function vx(n,e){const t=ih[e?"small":"wide"],i=gx(n),s=n.tiles.filter(S=>S.n===8),r=n.tiles.filter(S=>S.n===8||S.n===6),a=S=>n.tiles.filter(k=>k.type===S).sort((k,z)=>z.z-k.z)[0],o=(S,k=1.6)=>({x:S.x,y:k,z:S.z}),l=S=>({x:(S.a.x+S.b.x)/2,y:1,z:(S.a.z+S.b.z)/2}),c=(S,k)=>({...o(S.tiles.find(z=>z.type===k)),y:1.5}),u=(S,...k)=>{for(const z of k)S.hand.splice(S.hand.indexOf(z),1)},f=(S,...k)=>S.hand.push(...k),d={x:0,z:.6,w:40,h:36,phi:.4},h=(S=18,k=11.5)=>({x:0,z:27.6,w:S,h:k,phi:.35}),g=(S,k=21,z=18)=>({x:Math.max(-11,Math.min(11,S.x)),z:Math.max(-9,Math.min(10,S.z)),w:k,h:z,phi:.5}),b={x:0,z:0,w:45,h:43,m:d},m={x:0,z:10.5,w:46,h:61,phi:.6,m:d},p={x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:17,h:15,phi:.7,m:{x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:15,h:12.5,phi:.6}},v={x:0,z:30,w:27,h:20,phi:.5,m:h(21,12)},C={x:0,z:3,w:47,h:56,phi:.5,m:{...d,w:42}},x=e?[{x:-13,z:17},{x:13,z:12},{x:13,z:-15},{x:-13,z:-15}]:[{x:-15,z:24},{x:15,z:24},{x:15,z:-23},{x:-15,z:-23}],I=["Vos","Coral","Ciruela","Mostaza"],y=[[0,4,2],[3,6,5],[2,3,2],[1,5,4]].map(([S,k,z])=>({roll:[k,z],who:I[S],src:{x:x[S].x,z:x[S].z},do:J=>{J.dice.vals=[k,z]},tag:{pos:{...x[S],y:1},text:`${I[S]}: ${k+z}`,big:S===3}})),_=S=>S.map((k,z)=>({m:g(k.v),ms:e?1500:1100,do:J=>{J.builds.push([k.player,k.v]),J.roads.push([k.player,k.e])},tag:{pos:{x:k.v.x,y:2.6,z:k.v.z-1},text:`${z+1}. ${I[k.player]}`}})),M=_(i.round1),L=_(i.round2),w=i.demo.tiles.find(S=>S.type==="arcilla")||i.demo.tiles[0],N={count:4,more:S=>S===1?"Falta 1.":`Faltan ${S}.`,after:S=>u(S,...N.picked||["madera","arcilla","lana","trigo"]),ok:"Descartaste 4. Por eso no conviene guardar demasiadas cartas."},D=[{ch:0,title:"Llegá a 10 puntos",shot:{x:-23,z:29,w:21,h:17,phi:.75,m:{x:-21.7,z:30,w:14.5,h:11.5,phi:.6}},text:"Gana quien llega primero, en su turno. Una casa vale 1 punto y una ciudad, 2. Estas son tus piezas.",tags:[{pos:{x:-23,y:2.4,z:29.4},text:"Casa, 1 punto"},{pos:{x:-21.5,y:3,z:26.4},text:"Ciudad, 2 puntos"},{pos:{x:-21,y:1.4,z:34},text:"Caminos"}]},{ch:1,title:"Cada terreno da un recurso",shot:{...m,m:{x:-1.6,z:11.4,w:31,h:29,phi:.35}},text:"Tocá los seis puntos y mirá qué carta sale de cada terreno.",task:{collect:[["bosque","madera","El bosque da madera."],["arcilla","arcilla","Las colinas dan ladrillo."],["pradera","lana","La pradera da ovejas."],["campo","trigo","El campo da trigo."],["montana","mineral","La montaña da roca."],["desierto",null,"El desierto es el único que no da nada."]].map(([S,k,z])=>({pos:{x:a(S).x,y:.4,z:a(S).z+2.2},name:`Terreno: ${S==="montana"?"montaña":S==="arcilla"?"colinas":S}`,res:k,say:z})),after:S=>f(S,"madera","arcilla","lana","trigo","mineral"),show:[h(22)],ok:"Estos son los 5 recursos. Con ellos se construye todo. El desierto no da nada."}},{ch:1,title:"Los dados dicen qué produce",shot:m,set:S=>S.hand=[],text:"Cada terreno tiene un número. Tirá los dos dados y mirá cuáles se encienden.",task:{button:"Tirar los dados",roll:[5,3],raise:s,after:()=>{},ok:"5 y 3 suman 8: esta vez producen solo los terrenos con un 8."}},{ch:1,title:"El 6 y el 8 son los mejores",shot:b,raise:r,text:"Son los que más salen. Los puntitos te lo muestran: más puntitos, más chances. El 2 y el 12 casi no salen."},{ch:1,title:"Una casa cobra de lo que toca",shot:{...m,m:g(i.demo,20,17)},raise:i.demo.tiles,roll:[3,2],set:S=>{S.builds.push([0,i.demo]),S.dice.vals=[3,2]},text:`Las casas van en las esquinas y tocan hasta 3 terrenos. Los dados suman ${w.n}. ¿Qué terreno le paga a esta casa? Tocalo.`,task:{spots:i.demo.tiles.map(S=>({pos:{x:S.x,y:.4,z:S.z+2.4},good:S===w,name:`Terreno con el número ${S.n}`,no:`Ese tiene el ${S.n}. Paga solo cuando sale su número.`})),after:S=>f(S,"arcilla"),show:[h(14)],from:{arcilla:{x:w.x,y:1,z:w.z}},raise:[w],ok:"Eso es: te da 1 ladrillo. Por eso conviene tocar 3 terrenos distintos, con números buenos."}},{ch:2,title:"¿Quién empieza?",shot:C,set:S=>{S.builds=[],S.hand=[]},text:"El tablero arranca vacío. Cada jugador tira los dos dados, y empieza quien saca más.",task:{button:"Tirar los dados",turns:y,after:S=>y.forEach(k=>k.do(S)),ok:"Mostaza sacó 11 y empieza. Se sigue en el sentido de las agujas del reloj, así que vas último."}},{ch:2,title:"Primera ronda: una casa y un camino",shot:b,turns:M,set:S=>M.forEach(k=>k.do(S)),text:"En el sentido de las agujas del reloj, cada uno pone 1 casa y 1 camino, gratis: mostaza, ciruela, coral y después vos."},{ch:2,title:"Las casas no van pegadas",shot:b,points:!0,text:"Entre dos casas tiene que haber al menos dos bordes. Por eso, las esquinas con una cruz ya no se pueden usar.",tags:i.banned.map(S=>({pos:o(S,.3),text:"✕",no:!0}))},{ch:2,title:"Elegí tu primera esquina",shot:b,points:!0,text:"Te toca: en esta ronda ponés último. Buscá una esquina con 3 terrenos distintos y números que salgan seguido.",task:{spots:[{pos:o(i.A),good:!0,name:"Esquina con oveja 12, madera 8 y trigo 5"},{pos:o(i.near),name:"Esquina al lado de un rival",no:"Muy cerca de un rival. Entre dos casas tiene que haber al menos dos bordes."},{pos:o(i.poor),name:"Esquina de la costa",no:`Se puede, pero ahí solo tocás ${i.poor.tiles.length===1?"un terreno":`${i.poor.tiles.length} terrenos`}. Buscá una con tres.`}],after:S=>S.builds.push([0,i.A]),ok:"Muy buena: oveja, madera y trigo, y con un 8."}},{ch:2,title:"Sumale un camino",shot:p,points:!0,text:"Sale de la casa hacia donde quieras crecer. Acá conviene ir a la costa, donde hay un puerto.",task:{spots:i.A.edges.map(S=>({pos:l(S),good:S===i.eA,name:S===i.eA?"Camino hacia la costa":"Camino hacia el interior",no:"Es válido, pero por ahí te alejás del puerto. Probá hacia la costa."})),after:S=>S.roads.push([0,i.eA]),ok:"Listo. Más adelante vas a llegar al puerto por ahí."}},{ch:2,title:"Sos el último: ponés dos veces",shot:m,points:!0,text:"Ahora empieza la segunda ronda, y arranca quien puso último. Poné tu segunda casa con su camino. Puede estar lejos de la primera.",task:{spots:[{pos:o(i.B),good:!0,name:"Esquina con oveja y ladrillo"},{pos:o(i.step),name:"Esquina al lado de tu casa",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],show:[g(i.B),h(16)],after:S=>{S.builds.push([0,i.B]),S.roads.push([0,i.eB]),f(S,"lana","arcilla","arcilla")},from:{lana:c(i.B,"pradera"),arcilla:c(i.B,"arcilla")},ok:"La segunda casa ya te da cartas: 1 por cada terreno que toca. Cobrás 1 oveja y 2 ladrillos."}},{ch:2,title:"Y se vuelve al revés",shot:b,points:!0,turns:L,set:S=>L.forEach(k=>k.do(S)),text:"En contra de las agujas del reloj: coral, ciruela y, al final, mostaza. Cada uno pone su segunda casa con su camino y cobra sus cartas."},{ch:3,title:"Así es un turno",shot:m,points:!0,phase:"all",text:"Abre mostaza, que puso primero, y se sigue como el reloj. Cada turno tiene tres partes: tirás los dados, cambiás cartas si querés y construís si te alcanza."},{ch:3,title:"Te toca: tirá los dados",shot:m,points:!0,phase:0,text:"Ya jugaron los rivales. Todo turno empieza con los dados, y cobran todos los que toquen ese número.",task:{button:"Tirar los dados",roll:[5,3],raise:s,show:[d,h(19)],after:S=>f(S,"madera","lana"),from:{madera:c(i.A,"bosque"),lana:c(i.B,"pradera")},ok:"Salió 8 y tus dos casas tocan un 8: cobrás 1 madera y 1 oveja."}},{ch:4,title:"Cambiá con otros jugadores",shot:{...v,x:7,w:44,h:22,m:h(20)},points:!0,phase:1,text:"Te sobra una oveja y te falta trigo. En tu turno podés proponer cualquier cambio. Los demás solo pueden comerciar con vos.",task:{button:"Ofrecer 1 oveja por 1 trigo",after:S=>{u(S,"lana"),f(S,"trigo")},from:{trigo:{x:24,y:1,z:28}},ok:"Coral aceptó. Los dos ganaron algo."}},{ch:4,title:"O cambiá con el banco",shot:{x:-13,z:14,w:62,h:58,phi:.5,m:h(24)},points:!0,phase:1,set:S=>f(S,"lana","lana","lana"),text:"Pasaron unos turnos y juntaste 4 ovejas. Si nadie quiere cambiar, el banco siempre acepta: 4 cartas iguales por 1 a elección.",task:{button:"Dar 4 ovejas por 1 madera",after:S=>{u(S,"lana","lana","lana","lana"),f(S,"madera")},ok:"Hecho. Es caro, pero nunca falla."}},{ch:5,title:"Todo tiene un costo",shot:{x:-33,z:30.6,w:12,h:11,phi:.3,m:{x:-33,z:30.6,w:8.2,h:9,phi:.2}},points:!0,phase:2,set:S=>{f(S,"lana"),S.dice.vals=[6,6]},from:{lana:c(i.A,"pradera")},text:"Salió 12 y cobraste 1 oveja más. Esta tabla, que tiene cada jugador, dice qué cartas entregás por cada cosa."},{ch:5,title:"Pagá un camino",shot:v,points:!0,phase:2,text:"Un camino cuesta 1 madera y 1 ladrillo. Tocá esas dos cartas para pagarlo.",task:{need:["madera","arcilla"],no:"Esa no hace falta. El camino lleva 1 madera y 1 ladrillo.",more:()=>"Bien. Falta una.",then:"¡Pagado! Ahora tocá el borde que lleva al puerto. Siempre tiene que seguir desde una pieza tuya.",shot:p,spots:[{pos:l(i.eP),good:!0,name:"Borde que lleva al puerto"}],after:S=>{u(S,"madera","arcilla"),S.roads.push([0,i.eP])},ok:"Listo: tu camino ya llega al puerto."}},{ch:5,title:"Construí una casa",shot:p,points:!0,phase:2,text:"Cuesta 1 madera, 1 ladrillo, 1 oveja y 1 trigo, y justo los tenés. Va en una esquina a la que lleguen tus caminos.",task:{spots:[{pos:o(i.P),good:!0,name:"Esquina del puerto"},{pos:o(i.step),name:"Esquina intermedia",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],after:S=>{u(S,"madera","arcilla","lana","trigo"),S.builds.push([0,i.P])},ok:"¡Ya tenés 3 puntos!"}},{ch:5,title:"Aprovechá el puerto",shot:{x:i.port.x+5,z:27,w:30,h:24,phi:.5,m:{x:i.port.x/2,z:22.6,w:21,h:19,phi:.45}},points:!0,phase:1,set:S=>f(S,"arcilla","arcilla"),text:"Unos turnos después tenés 2 ladrillos. Tu casa toca el puerto de ladrillo, y ahí los cambiás por 1 carta a elección. En los puertos 3:1 son 3 iguales de cualquier recurso.",task:{button:"Dar 2 ladrillos por 1 roca",after:S=>{u(S,"arcilla","arcilla"),f(S,"mineral")},ok:"¡Mucho más barato que las 4 del banco!"}},{ch:5,title:"Convertila en ciudad",shot:{...p,x:i.A.x,z:i.A.z+1,m:{...p.m,x:i.A.x,z:i.A.z}},points:!0,phase:2,set:S=>f(S,"trigo","trigo","mineral","mineral"),text:"Unos turnos después tenés 2 trigos y 3 rocas: lo que cuesta una ciudad. Tocá tu casa para reemplazarla.",task:{spots:[{pos:o(i.A,2.2),good:!0,name:"Tu casa"}],after:S=>{u(S,"trigo","trigo","mineral","mineral","mineral"),S.builds.find(k=>k[1]===i.A)[2]=!0},ok:"Vale 2 puntos y ahora cobra 2 cartas en vez de 1."}},{ch:6,title:"¡Salió 7!",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,roll:[4,3],set:S=>{S.dice.vals=[4,3],S.hand=["madera","madera","arcilla","arcilla","lana","lana","trigo","trigo","mineral"]},text:"Con un 7 no cobra nadie. Y quien tiene más de 7 cartas descarta la mitad, redondeando para abajo. Tenés 9: tocá 4 para devolverlas.",task:N},{ch:6,title:"Mové el ladrón",shot:b,points:!0,text:"Quien sacó el 7 lo lleva a otro terreno, que deja de producir. Elegí uno que moleste a un rival.",task:{spots:[{pos:o(i.target),good:!0,name:`Bosque ${i.target.n}, con un rival`},{pos:o(i.selfish),name:`Bosque ${i.selfish.n}, con tu ciudad`,no:"Ahí está tu propia ciudad: te bloquearías a vos."},{pos:o(i.lonely),name:`Campo ${i.lonely.n}, sin nadie`,no:"Ahí no hay nadie a quien molestar ni robarle."}],show:[g(i.target),h(28,13)],after:S=>{S.robber=i.target,f(S,"mineral")},from:{mineral:{x:i.target.x,y:2,z:i.target.z}},ok:`Tapa el ${i.target.n}: ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.`}},{ch:7,title:"Comprá una carta de desarrollo",shot:{x:18,z:12,w:58,h:56,phi:.55,m:h(18)},points:!0,set:S=>S.hand=["lana","trigo","mineral"],text:"Cuesta 1 roca, 1 oveja y 1 trigo. Se compra boca abajo: solo vos sabés cuál te tocó.",task:{button:"Comprar una carta",after:S=>{u(S,"mineral","lana","trigo"),f(S,"dev")},ok:"Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno."}},{ch:7,title:"Hay cinco tipos",shot:{x:0,z:35,w:31,h:15,phi:.3,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.hand=[],S.shown=["caballero","punto","caminos","abundancia","monopolio"]},text:"Tocá cada carta para ver qué hace.",look:[["Caballero","Caballero: movés el ladrón y robás 1 carta, como si hubiera salido 7."],["Biblioteca","Punto: hay varias, como la Biblioteca o el Mercado, y cada una vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar."],["Dos caminos","Dos caminos: los ponés gratis."],["Abundancia","Abundancia: tomás 2 recursos a elección del banco."],["Monopolio","Monopolio: nombrás un recurso y todos te dan los que tengan."]].map(([S,k],z)=>{const J=sh(z,5,e);return{pos:{x:J.x,y:.2,z:J.z+(e?3.4:5.5)},name:S,say:k,shot:{x:J.x,z:J.z,w:9,h:9.6,phi:.12}}})},{ch:7,title:"El camino más largo",shot:{x:-1,z:14,w:32,h:32,phi:.6,m:{x:-1.5,z:19.2,w:24,h:23,phi:.3}},points:!0,set:S=>{S.shown=[],i.trail.forEach(k=>S.roads.push([0,k])),S.awards.road="show"},text:"Con 5 caminos seguidos ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca."},{ch:7,title:"El ejército más grande",shot:{x:2,z:30,w:34,h:17,phi:.5,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.shown=["caballero","caballero","caballero"],S.awards.road=!0,S.awards.army="show"},text:"Con 3 caballeros jugados te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos."},{ch:8,title:"¡Ganaste!",cheer:!0,shot:{x:0,z:5,w:46,h:52,phi:.6,m:{...d,w:44}},points:!0,set:S=>{S.shown=[],S.awards.army=!0,S.builds.find(k=>k[1]===i.B)[2]=!0,S.builds.push([0,i.D])},text:"Dos ciudades, dos casas y las dos cartas especiales: 10 puntos en tu turno. Se termina la partida.",tags:[[i.A,2],[i.B,2],[i.P,1],[i.D,1],[t.road,2],[t.army,2]].map(([S,k])=>({pos:o(S,2),text:`+${k}`,big:!0}))},{ch:9,title:"Sale un 8 en el turno de un rival. ¿Cobrás?",shot:m,points:!0,raise:s,set:S=>S.dice.vals=[5,3],quiz:[["Sí, si toco un 8",!0,"Exacto. Los dados son para todos, sin importar de quién sea el turno."],["No, solo en mi turno",!1,"En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada."]]},{ch:9,title:"Tenés 7 cartas y sale un 7. ¿Cuántas descartás?",shot:{...m,m:h(24)},points:!0,set:S=>{S.hand=["madera","madera","arcilla","lana","lana","trigo","mineral"],S.dice.vals=[4,3]},quiz:[["3",!1,"Ninguna: solo se descarta si tenés más de 7."],["Ninguna",!0,"Bien. Con 7 zafás: se descarta desde 8."]]},{ch:9,title:"¿Qué te falta para una casa?",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,set:S=>S.hand=["madera","arcilla","trigo"],quiz:[["Una roca",!1,"La roca es para ciudades y cartas de desarrollo. Pensá en la pradera."],["Una oveja",!0,"Eso es: madera, ladrillo, oveja y trigo, uno de cada uno."]]},{ch:9,title:"¿Dónde podés construir una casa?",shot:{...p,w:20,h:18,m:{...p.m,w:18,h:15}},points:!0,quiz:[["En cualquier esquina libre",!1,"Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta la casa más cercana."],["Donde llegue mi camino, a dos bordes de otra",!0,"Eso es. Ya sabés lo que más se olvida en la mesa."]]},{ch:9,title:"Ya sabés jugar",shot:{x:0,z:5,w:60,h:58,phi:.7,m:{...d,w:44}},end:!0,text:"En cada turno: tirás los dados, comerciás y construís. Si en plena partida te queda una duda, tocá esa pieza en la mesa."}],A=()=>({builds:[],roads:[],hand:[],shown:[],awards:{},robber:i.desert,dice:{at:"center",vals:[2,4]}});function P(S,k){const z=A();for(let J=0;J<=S;J++){const B=D[J];B.set?.(z),B.task&&(J<S||k)&&(B.task.after(z),B.task.roll&&(z.dice.vals=B.task.roll))}return z}return{steps:D,stateAt:P,points:S=>S.builds.filter(k=>k[0]===0).reduce((k,z)=>k+(z[2]?2:1),0)+(S.awards.road?2:0)+(S.awards.army?2:0),showcase:()=>({...A(),builds:n.buildings.map(S=>[S.player,S.v,S.city]),roads:n.roads.map(S=>[S.player,S.e]),hand:["madera","arcilla","trigo","trigo","mineral"],dice:{at:"side",vals:[1,1]}}),pips:ts}}const zc=.24,Oa=Math.cos(Math.PI/6),xx=Math.PI*2,Yt=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Ht=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),rn=n=>new Ze(n).toArray(),Fa=(n,e,t=Wt)=>t*Oa-Math.max(Math.abs(n),Math.abs(n/2+e*Oa),Math.abs(n/2-e*Oa)),Vn=(n,e,t,i=1,s=0,r=i,a=0,o=0)=>new ct().compose(new V(n,e,t),new on().setFromEuler(new xn(a,s,o)),new V(i,r,i));function za(n,e,t){const i=Ci(n),s=Float32Array.from({length:e*t},i),r=a=>a*a*(3-2*a);return(a,o)=>{const l=a*e,c=o*t,u=Math.floor(l),f=Math.floor(c),d=r(l-u),h=r(c-f),g=(b,m)=>s[(m%t+t)%t*e+(b%e+e)%e];return(g(u,f)*(1-d)+g(u+1,f)*d)*(1-h)+(g(u,f+1)*(1-d)+g(u+1,f+1)*d)*h}}const Ba=new WeakMap,Mx=new qe;function Sx(n){if(Ba.has(n))return Ba.get(n);const e=n.index?n.toNonIndexed():n.clone();e.computeVertexNormals(),e.computeBoundingBox();const{min:t,max:i}=e.boundingBox,s=e.attributes.position,r=Float32Array.from({length:s.count},(o,l)=>(s.getY(l)-t.y)/(i.y-t.y||1)),a={p:s.array,n:e.attributes.normal.array,v:r,count:s.count};return Ba.set(n,a),a}class Oo{size=0;cap=4096;p=new Float32Array(4096*3);n=new Float32Array(4096*3);c=new Float32Array(4096*3);room(e){if(!(this.size+e<=this.cap)){for(;this.size+e>this.cap;)this.cap*=2;for(const t of["p","n","c"]){const i=this[t];this[t]=new Float32Array(this.cap*3),this[t].set(i.subarray(0,this.size*3))}}}add(e,t,i){const{p:s,n:r,v:a,count:o}=Sx(e),l=i.elements,c=Mx.getNormalMatrix(i).elements,u=typeof t=="function";this.room(o);let f=u?null:t,d=-1;for(let h=0,g=this.size*3;h<o;h++,g+=3){const b=s[h*3],m=s[h*3+1],p=s[h*3+2],v=r[h*3],C=r[h*3+1],x=r[h*3+2];this.p[g]=l[0]*b+l[4]*m+l[8]*p+l[12],this.p[g+1]=l[1]*b+l[5]*m+l[9]*p+l[13],this.p[g+2]=l[2]*b+l[6]*m+l[10]*p+l[14];const I=c[0]*v+c[3]*C+c[6]*x,y=c[1]*v+c[4]*C+c[7]*x,_=c[2]*v+c[5]*C+c[8]*x,M=Math.hypot(I,y,_)||1;this.n[g]=I/M,this.n[g+1]=y/M,this.n[g+2]=_/M,u&&a[h]!==d&&(d=a[h],f=t(d)),this.c[g]=f[0],this.c[g+1]=f[1],this.c[g+2]=f[2]}this.size+=o}raw(e){const t=e.attributes.position.count;this.room(t),this.p.set(e.attributes.position.array,this.size*3),this.n.set(e.attributes.normal.array,this.size*3),this.c.set(e.attributes.color.array,this.size*3),this.size+=t}geometry(){if(!this.size)return null;const e=new Nt;for(const[t,i]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new un(i.slice(0,this.size*3),3));return e}}const Pt=Object.fromEntries(Object.entries({monteA:"#6d675f",monteB:"#a39c90",nieve:"#f2f3f1",pasto:"#56662f",pastoB:"#8a9a45",pastoC:"#6d8636",musgo:"#2b3a1e",musgoB:"#55602f",trigo:"#a87a2c",tierra:"#6b4a2b",arcA:"#8e4025",arcB:"#c56a41",arcC:"#5f2b1c",arcD:"#dc9468",arena:"#d3b27c",arenaB:"#b48f5a"}).map(([n,e])=>[n,rn(e)])),Bc=new $r(1,1),yx=new ci(.018,.018,.16,5),kc=rn("#2c2622"),bx=rn("#e9e2d2"),Ex=new Zr(.05,.44,4,1,!0).translate(0,.22,0),wx=new hn(.24,.09,.12),Fo=new $r(1,1),ii=Fo.attributes.position;for(let n=0;n<ii.count;n++){const e=.8+.4*Math.abs(Math.sin(ii.getX(n)*9+ii.getY(n)*7+ii.getZ(n)*5));ii.setXYZ(n,ii.getX(n)*e,ii.getY(n)*e*.7,ii.getZ(n)*e)}const Tx=[[.36,.12,.62],[.28,.42,.9],[.18,.74,1.25]].map(([n,e,t])=>{const i=new Zr(n,t-e,6,1,!0),s=i.attributes.position;for(let r=0;r<s.count;r++)if(s.getY(r)<0){const a=r%2?1.16:.8;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}return[i.translate(0,(e+t)/2,0),e]});function Ax(n,e){const t=s=>bx.map(r=>r*(.55+s*.5)),i=(s,r,...a)=>n.add(s,r,e.clone().multiply(Vn(...a)));for(const s of[[0,.27,0,.17],[.13,.27,.03,.14],[-.13,.28,-.02,.15],[.03,.34,.05,.12],[-.05,.33,-.05,.12]])i(Bc,t,...s);i(Bc,kc,.3,.32,0,.075,0,.09);for(const[s,r]of[[.12,.07],[.12,-.07],[-.12,.07],[-.12,-.07]])i(yx,kc,s,.09,r)}function Rx(n,e,t){const i=za(e,7,7),s=za(e+1,17,17),r=za(e+2,41,41),a=Ci(e+5),o=(D,A,P)=>D((A/Wt+1)/2,(P/Wt+1)/2),l=a()*3,c=Math.cos(l),u=Math.sin(l),f=Wt-.14,d=(D,A)=>{const P=Math.hypot(D,A),T=o(i,D,A),O=o(s,D,A),S=o(r,D,A),k=Yt(.12,1.05,Fa(D,A,f))*(n==="desierto"?Yt(.7,1.9,P):Yt(1.45,2.15,P));if(n==="montana")return k*(1-.62*Yt(-.6,1.6,A))*(.25+2.1*Math.pow((1-Math.abs(2*O-1))*(.55+T*.6),1.7)+(1-Math.abs(2*S-1))*.42)+S*.05;if(n==="arcilla"){const z=(T*.7+O*.55)*4.4,J=Math.floor(z);return k*(J+Yt(.62,1,z-J))*.27+S*.04}if(n==="pradera")return k*(T*.75+O*.16)+S*.05;if(n==="campo")return k*T*.3+(.5+.5*Math.sin((D*c+A*u)*11))*.07;if(n==="desierto"){const z=(D*c+A*u)*2.1+T*5;return k*(.16+.34*Math.pow(.5+.5*Math.sin(z),1.8))+.025*Math.sin(z*7+O*6)}return k*T*.4+S*.06},h=(D,A,P,T)=>{const O=o(i,D,A),S=o(s,D,A),k=o(r,D,A);let z;return n==="montana"?(z=Ht(Pt.monteA,Pt.monteB,S),z=Ht(z,Pt.pasto,(1-Yt(.1,.42,P))*.85),z=Ht(z,Pt.nieve,Yt(.95,1.35,P+k*.5-T*.12))):n==="arcilla"?(z=Ht(Pt.arcA,Pt.arcB,.5+.5*Math.sin(P*34+O*3)),z=Ht(z,Pt.arcC,Yt(1,2.6,T)*.75),z=Ht(z,Pt.arcD,Yt(.6,.9,S)*.5)):n==="pradera"?(z=Ht(Pt.pastoC,Pt.pastoB,S),z=Ht(z,Pt.pasto,Yt(.55,.85,O)*.8)):n==="campo"?z=Ht(Pt.tierra,Pt.trigo,Yt(0,.09,P)*.8):n==="desierto"?z=Ht(Pt.arenaB,Pt.arena,Yt(.1,.6,S)):z=Ht(Pt.musgo,Pt.musgoB,S),z.map(J=>J*(.82+k*.36))},g=(t?24:28)*(n==="montana"||n==="arcilla"?1:n==="campo"?.875:.5),b=[0,d(0,0),0],m=[],p=D=>D?1+3*D*(D-1):0;for(let D=1;D<=g;D++)for(let A=0;A<6*D;A++){const P=Math.floor(A/D),T=A%D/D,O=Math.PI/6+P*Math.PI/3,S=O+Math.PI/3,k=f*D/g,z=k*(Math.cos(O)*(1-T)+Math.cos(S)*T),J=k*(Math.sin(O)*(1-T)+Math.sin(S)*T);b.push(z,D===g?0:d(z,J),J);const B=p(D),$=B+(A+1)%(6*D),j=P*(D-1)+A%D,Z=de=>D===1?0:p(D-1)+de%(6*(D-1));m.push(B+A,Z(j),$),A%D!==D-1&&m.push($,Z(j),Z(j+1))}const v=new Nt;v.setAttribute("position",new dt(b,3)),v.setIndex(m),v.computeVertexNormals();const C=[],x=v.attributes.normal;for(let D=0;D<b.length/3;D++){const A=Math.max(.2,x.getY(D));C.push(...h(b[D*3],b[D*3+2],b[D*3+1],Math.sqrt(1-A*A)/A))}v.setAttribute("color",new dt(C,3));const I=v.toNonIndexed();n==="montana"&&I.computeVertexNormals();const y=new Oo,_=new Oo;(n==="montana"||n==="arcilla"?y:_).raw(I);const M=(D,A,P=.42,T=t?2:1.62)=>{const O=[];for(let S=0;S<D*30&&O.length<D;S++){const k=(a()*2-1)*Wt,z=(a()*2-1)*Wt;Fa(k,z)>P&&Math.hypot(k,z)>T&&!O.some(J=>Math.hypot(J[0]-k,J[1]-z)<A)&&O.push([k,z])}return O},L=(D,A)=>M(D,.3,.3).forEach(([P,T])=>{const O=.05+a()*.13;y.add(Fo,rn(A).map(S=>S*(.7+a()*.5)),Vn(P,d(P,T)+O*.2,T,O,a()*6))}),w=(D,A,P)=>{const T=Ht(rn("#1c3a1f"),rn("#4c6b2c"),a()),O=d(D,A),S=a()*6,k=(a()-.5)*.1;for(const[z,J]of Tx)y.add(z,B=>T.map($=>$*(.45+B*1.05)),Vn(D,O,A,P,S+J*5,P,k,k))},N=(D,A,P,T)=>{const O=rn(T);for(let S=0;S<3;S++)y.add(Fo,k=>O.map(z=>z*(.5+k*.7)),Vn(D+(a()-.5)*P,d(D,A)+P*.4,A+(a()-.5)*P,P*(.6+a()*.4),a()*6))};if(n==="bosque"&&(M(t?62:72,.36).forEach(([D,A])=>w(D,A,(.62+a()*.55)*(1-.3*Yt(0,1.8,A)*Yt(2.6,1.2,Math.abs(D))))),L(8,"#77736a")),n==="montana"&&(M(9,.4,.3).forEach(([D,A])=>d(D,A)<.55&&w(D,A,.4+a()*.2)),L(14,"#8f897f")),n==="pradera"&&(M(6,1.05,.75,1.8).forEach(([D,A])=>{Ax(y,Vn(D,d(D,A),A,1.2,a()*6))}),M(12,.6).forEach(([D,A])=>N(D,A,.1+a()*.12,"#46602a")),L(9,"#9b958a")),n==="campo"){const D=xx/11,A=rn("#b98528"),P=rn("#efc869");for(let T=-8;T<=8;T++)for(let O=-4.2;O<4.2;O+=t?.18:.165){const S=T*D+D/4+(a()-.5)*.16,k=O+(a()-.5)*.1,z=S*c-k*u,J=S*u+k*c;if(Fa(z,J)<.42||Math.hypot(z,J)<1.6)continue;const B=Ht(A,P,a());_.add(Ex,$=>B.map(j=>j*(.42+$*.75)),Vn(z,d(z,J),J,1,a()*6,.8+a()*.5,(a()-.5)*.4,(a()-.5)*.4))}}return n==="arcilla"&&(M(2,2,1.1,2.1).forEach(([D,A])=>{const P=Vn(D,d(D,A),A,1.15,a()*3);for(let T=0;T<4;T++)for(let O=0;O<3;O++)for(let S=0;S<2;S++)(T<3||O)&&y.add(wx,Ht(rn("#a4492c"),rn("#d47a50"),a()),P.clone().multiply(Vn((O-1)*.26,.045+T*.095,(S-.5)*.14,1,(a()-.5)*.12)))}),L(26,"#a5522f"),M(5,.6).forEach(([D,A])=>N(D,A,.08+a()*.06,"#6d6a34"))),n==="desierto"&&(L(20,"#a98a62"),M(6,.8).forEach(([D,A])=>N(D,A,.08+a()*.07,"#7d7a48"))),[y.geometry(),_.geometry()]}function rh(n,e,t,i,s=["#d9b27a","#a9793f"]){const r=Ci(i);n.fillStyle=s[0],n.fillRect(0,0,e,t),n.strokeStyle=s[1];for(let a=0;a<90;a++){const o=r()*t;n.globalAlpha=.05+r()*.2,n.lineWidth=.7+r()*3.4,n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(e*.3,o+(r()-.5)*26,e*.7,o+(r()-.5)*26,e,o+(r()-.5)*20),n.stroke()}n.globalAlpha=1}const Cx=(n,e)=>Qs(256,256,t=>{rh(t,256,256,n*7),t.fillStyle=n===6||n===8?"#9c1f16":"#2a1a10",t.textAlign="center",t.font=`700 138px ${e}`,t.fillText(n,128,158);const i=ts(n);for(let s=0;s<i;s++)t.beginPath(),t.arc(128+(s-(i-1)/2)*20,192,6.5,0,7),t.fill()}),Px=(n,e)=>Qs(256,256,t=>{rh(t,256,256,n.length*5,["#c99d63","#7f5528"]),t.strokeStyle="#4a2c16",t.lineWidth=7,t.beginPath(),t.arc(128,128,112,0,7),t.stroke(),t.fillStyle="#2a1a10",t.textAlign="center",n==="3:1"?(t.font=`700 96px ${e}`,t.fillText("3:1",128,160)):(Y_(t,n,128,98,92),t.fillStyle="#2a1a10",t.textAlign="center",t.font=`700 60px ${e}`,t.fillText("2:1",128,208))});async function Lx(n,{parts:{set:e,board:t},small:i,font:s,breathe:r}){const a=Jt({vertexColors:!0}),o=Jt({color:"#b79b6a"}),l=x=>(x.castShadow=x.receiveShadow=!0,x);for(const[x,I]of e.tiles.entries())I.children[0].material=[o,I.children[0].material[1]],Rx(I.userData.tile.type,300+x*13,i).forEach((y,_)=>{if(!y)return;const M=l(new nt(y,a));M.castShadow=!_,M.raycast=()=>{},M.position.y=zc+.012,I.add(M)}),await r(x/e.tiles.length);const c=Wt*5.5,u=hi("agua"),f=hi("agua-relieve");f.colorSpace=An;for(const x of[u,f])x.repeat.set(1/(2*c),1/(2*c)),x.offset.set(.5,.5);const d=new bi({map:u,bumpMap:f,bumpScale:1.6,roughness:.2}),h=Jt({color:"#7a5a38"});n.children.slice(0,6).forEach(x=>x.material=[d,h]);const g=Jt({color:"#a87a45"}),b={},m=(x,I)=>b[x]??=Jt({map:I()});for(const x of e.tokens){const I=x.userData.info.n;x.material=[g,m(I,()=>Cx(I,s)),g]}for(const x of n.children)if(x.userData.info?.kind==="port"){const I=x.userData.info.port;x.material=[g,m(I,()=>Px(I,s)),g]}const p=new Oo,v=new hn(.62,.07,.17),C=Ci(9);for(const x of t.ports)for(const I of[x.a,x.b]){const y=I.x-x.x,_=I.z-x.z,M=Math.hypot(y,_),L=Math.atan2(y,_);for(let w=1.1;w<M-.3;w+=.225)p.add(v,Ht(rn("#6b4526"),rn("#a77a48"),C()),Vn(x.x+y*w/M,zc+.08,x.z+_*w/M,1,L+(C()-.5)*.09))}n.add(l(new nt(p.geometry(),a))),e.pool.forEach(x=>{const I=x.road[0].material,y={};I.color.getHSL(y);const _=new bi({color:new Ze().setHSL(y.h,Math.min(1,y.s*1.15),y.l*.8),roughness:.42,bumpMap:I.bumpMap,bumpScale:.6});for(const M of Object.values(x))for(const L of M)L.material=_}),e.robber.material=new bi({color:"#17181a",roughness:.32,bumpMap:e.robber.material.bumpMap,bumpScale:.5})}function Dx(n,e){const t=new Pn,i=(l,c,u,f,d,h=!0)=>{const g=new nt(l,c);return g.position.set(u,f,d),g.castShadow=h,g.receiveShadow=!0,t.add(g),g},[s,r]=e==="catan"?[31,-19]:[25,-15],a=l=>new Lo({transparent:!0,clearcoat:1,...l});i(new ci(3.7,3.7,.22,48),Jt({color:"#8d6a43"}),s,.11,r),i(new ci(2.55,2.3,4.2,40),new bi({color:"#4a1c06",emissive:"#5a1d04",emissiveIntensity:.55,roughness:.12}),s,2.85,r);const o=[[0,0],[2.5,0],[2.62,.2],[2.98,8],[2.84,8.05],[2.46,.7],[0,.6]].map(l=>new me(...l));i(new Kr(o,48),a({color:"#cfd8d4",roughness:.04,opacity:.13,side:Tn,depthWrite:!1}),s,.22,r,!1);for(const[l,c,u,f]of[[.7,4.75,.4,.4],[-.9,4.9,-.5,1.1],[.2,4.6,-1.2,2]])i(new hn(1.35,1.35,1.35),a({color:"#d9a878",roughness:.1,opacity:.5}),s+l,c,r+u,!1).rotation.set(f,f*2,f/2);if(e==="truco"){const l=Qs(512,320,f=>{f.fillStyle="#1d4a45",f.fillRect(0,0,512,320),f.strokeStyle=f.fillStyle="#ecd9ae",f.lineWidth=9,f.strokeRect(22,22,468,276);for(let d=0;d<5;d++)f.save(),f.translate(256+(d-2)*64,160),f.rotate((d-2)*.12),f.fillRect(-7,-58,14,150),f.beginPath(),f.ellipse(0,-72,15,23,0,0,7),f.fill(),f.restore()}),c=Jt({color:"#5a3a26"}),u=Jt({map:l});i(new hn(6.4,1.6,4),[c,c,u,u,c,c],-42,.8,5).rotation.y=.35}n.add(t)}async function Ix(n,e){e.game==="catan"&&await Lx(n,e),Dx(n,e.game)}const qn=()=>innerWidth<=760&&innerHeight>innerWidth;let Gc=null;const Nx=matchMedia("(prefers-reduced-motion: reduce)").matches,Ux={catan:[[-13,25,40],[-1.5,0,3.5]],truco:[[-11,27,42],[0,.8,11.5]]},Ox=26,Fx=1.25,zx="Titulo";let tn,Hc=!0;const Zt={play(n){Gc=n},wood:n=>[n?"madera-c":"madera-g"],scene({scene:n,renderer:e,table:t,small:i}){e.toneMappingExposure=1.12,n.background=new Ze("#123a38"),n.environmentIntensity=.44;const[s]=Zt.wood(i).map(hi);s.wrapS=s.wrapT=kr,s.repeat.set(3.23,3.23),s.anisotropy=4,t.scale.set(1.9,1,1.9),t.material=new Tf({map:s,specular:"#5a4a38",shininess:22}),t.material.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <specularmap_fragment>","float specularStrength = clamp( 0.3 + diffuseColor.g * 1.6, 0.0, 0.75 );")},t.renderOrder=10,tn=new Pf("#ffe6c4",23e3,0,.82,1,2),tn.position.set(-13,66,-15),tn.castShadow=!0,tn.shadow.mapSize.setScalar(1024),tn.shadow.radius=1.3,tn.shadow.bias=-4e-4,tn.shadow.normalBias=.12,Object.assign(tn.shadow.camera,{near:20,far:140}),n.add(tn,tn.target)},shot(n){const e=innerWidth>760;return qn()&&n.m?n.m:{...n,phi:Math.min(1,(n.phi??.5)+(e?.2:.02)),w:n.w*(e?.8:.96),h:n.h*(e?.8:1)}},lamp:()=>tn.target.position,light(n,e){tn.target.position.set(n,0,e),tn.position.set(n-13,66,e-15)},pieces:(n,e)=>Ix(n,{...e,font:zx}),ms:n=>{const e=Hc;return Hc=!1,e?1700:n},enter({camera:n,controls:e}){const[t,i]=Ux[Gc];n.position.set(...t),e.target.set(...i)},zoom({camera:n,tween:e,applyOffset:t}){const i=n.fov,s=Math.tan(Ox*Math.PI/360)*Math.min(1,Fx/(innerWidth/innerHeight)),r=Math.atan(s)*360/Math.PI,a=o=>{const l=o<.5?8*o**4:1-Math.pow(-2*o+2,4)/2;n.fov=r+(i-r)*l,t()};return a(0),()=>e(1700,a,0,!1)}};if(!Nx){const n=(e,t)=>new MutationObserver(()=>e.animate([{opacity:0,transform:"translateY(.7em)"},{opacity:1,transform:"none"}],{duration:520,delay:t,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})).observe(e,{childList:!0});n(document.querySelector("#title"),0),n(document.querySelector("#say"),70)}const nn=n=>document.querySelector(n),xs=n=>new Promise(e=>setTimeout(e,n));function ah({game:n,tutorial:e,stage:t,shoot:i,setTags:s,setFree:r}){const{steps:a,stateAt:o}=e,l=n.chapters,c={get:()=>{try{return+localStorage.getItem(n.key)||0}catch{return 0}},set:H=>{try{localStorage.setItem(n.key,H)}catch{}}},u=nn("#lesson"),f=nn("#title"),d=nn("#say"),h=nn("#choices"),g=nn("#next"),b=nn("#back"),m=nn("#chapter"),p=nn("#score"),v=nn("#index"),C=nn("#phase"),x=nn(".track"),I=new Set;let y=-1,_=0,M="home",L=null;const w=(H,Q)=>i(L=H,Q);function N(H,Q=""){d.textContent=H,d.dataset.tone=Q}function D(H,Q,K){const W=document.createElement("button");W.textContent=H,W.className=K?"main":"option",W.addEventListener("click",()=>Q(W)),h.append(W)}function A(H){u.classList.toggle("indexing",H),m.setAttribute("aria-expanded",H)}function P(H){const Q=n.score(a[y],H);p.hidden=!Q,p.textContent=Q}function T(){r(!1),_++,y=-1,M="home",u.hidden=!1,u.className="home",A(!1),f.textContent=n.name,N(n.intro),h.replaceChildren();const H=Math.min(c.get(),a.length-1),Q=H>0&&H<a.length-1;Q&&D(`Seguir desde “${l[a[H].ch]}”`,()=>be(H),!0),D(Q?"Empezar de nuevo":"Empezar",S,!Q),D(n.free.label,k),D("Elegir otro juego",()=>{const K=new URL(location.href);K.searchParams.delete("juego"),location.href=K}),s([]),t.raise(),t.apply(e.showcase()),w(n.home,1500)}const O=H=>qn()&&H?.show?H.show.at(-1):H?.shot;function S(){I.clear(),be(0)}function k(){if(n.free.go!==void 0)return be(n.free.go);_++,u.hidden=!0,M="free",r(!0)}async function z(H,Q,{src:K,who:W,ms:re,hold:le=1300}={}){return s([]),L!==t.dice.shot&&(w(t.dice.shot,750),await xs(520),Q!==_)||(await t.roll(H,"center",{src:K,ms:re}),Q!==_)||(s([t.dice.sum(H,W)]),await xs(le),Q!==_)?!1:(s([]),!0)}async function J(H,Q,K){let W=[];for(const re of H){if(re.m&&qn()&&(w(re.m,750),await xs(420),K!==_)||re.roll&&!await z(re.roll,K,{src:re.src,who:re.who,ms:950,hold:850}))return!1;if(re.do?.(Q),t.apply(Q),re.alone&&(W=[]),re.tag&&W.push(re.tag),P(Q),!re.roll&&(s(W),await xs(re.ms||1100),K!==_))return!1}return(H.some(re=>re.roll)||qn()&&H.some(re=>re.m))&&w(a[y].shot,900),H.some(re=>re.roll)&&s(W),!0}const B=H=>{H.classList.remove("nope"),H.offsetWidth,H.classList.add("nope")},$=H=>H.reduce((Q,K)=>[...K.alone?[]:Q,...K.tag?[K.tag]:[]],[]),j=H=>s(H.map(Q=>({...Q,onTap:K=>{if(Q.good)return ce();B(K),N(Q.no,"hint")}})));function Z(H){let Q=[];const K=()=>s(H.map(W=>{const re=Q.indexOf(W);return{...W,mark:re<0?"":`${re+1}`,name:re<0?W.name:`${W.name}, puesta en el lugar ${re+1}. Tocá para sacarla`,onTap:()=>{if(re>=0)return Q=Q.filter(he=>he!==W),N("La sacaste. Elegí de nuevo."),K();if(Q.push(W),Q.length<H.length)return N(`Van ${Q.length} de ${H.length}. Si te equivocaste, tocá la carta otra vez para sacarla.`),K();const le=H.findIndex((he,ge)=>Q[ge]!==he);if(le<0)return ce();Q=Q.slice(0,le),N(`${le===0?"La primera no es esa":le===1?"La primera está bien, la segunda no":"Las dos primeras están bien, la tercera no"}: hay una más fuerte. Seguí desde ahí.`,"hint"),K()}}}).sort((W,re)=>W.pos.z-re.pos.z||W.pos.x-re.pos.x));K()}function de(H,Q){const K=new Set,W=H.collect.filter(le=>!le.no).length,re=()=>s(H.collect.map(le=>({...le,mark:K.has(le)?"✓":"",onTap:he=>{if(le.no)return B(he),N(le.no,"hint");if(K.delete(le))return le.res&&(Q.hand.splice(Q.hand.lastIndexOf(le.res),1),t.apply(Q)),N("La sacaste. Tocá de nuevo para elegirla."),re();if(K.add(le),le.res&&(Q.hand.push(le.res),t.apply(Q,{from:{[le.res]:le.pos}})),K.size===W)return ce();N(le.say,"good"),re()}})));re()}function Se(H,Q){const K=H.need&&[...H.need],W=[],re=()=>{const he=W.pop();K?.push(he),Q.hand.push(he),t.apply(Q),N(W.length?H.more(K?K.length:H.count-W.length):a[y].text),le()},le=()=>{h.replaceChildren(),W.length&&D("Devolver la última",re),s(t.handSpots().map(he=>({pos:he.pos,name:`Carta de ${n.cardName(he.res)}`,onTap:ge=>{if(K&&!K.includes(he.res))return B(ge),N(H.no,"hint");K?.splice(K.indexOf(he.res),1),Q.hand.splice(Q.hand.indexOf(he.res),1),W.push(he.res);const Ie=K?K.length:H.count-W.length;if(Ie)return t.apply(Q),N(H.more(Ie),"good"),le();if(H.picked=W,!H.spots)return ce();h.replaceChildren(),t.apply(Q),w(H.shot),N(H.then,"good"),j(H.spots)}})))};le()}async function be(H){const Q=++_,K=a[H],W=I.has(H),re=H===y+1;y=H,M="step",c.set(H),u.className="",A(!1),m.querySelector("span").textContent=l[K.ch],nn("#bar").style.scale=`${(H+1)/a.length} 1`,x.setAttribute("aria-valuenow",H+1),f.textContent=K.title,h.replaceChildren(),W&&K.task?N(K.task.ok,"good"):N(K.text||"Elegí una respuesta.");const le=(K.task||K.quiz)&&!W;g.disabled=!1,g.hidden=!!K.end,g.textContent=K.task&&!W?K.task.button||"Mostrame":"Seguir",g.classList.toggle("quiet",!!le&&!K.task?.button),K.quiz?.forEach(([Ie,ye,Be])=>D(Ie,He=>{for(const je of h.children)delete je.dataset.state;He.dataset.state=ye?"right":"wrong",N(Be,ye?"good":"hint"),ye&&(I.add(H),g.classList.remove("quiet"))})),W||K.task?.options?.forEach(([Ie,ye,Be])=>D(Ie,He=>{if(ye)return ce();He.dataset.state="wrong",N(Be,"hint")})),K.end&&(D(n.free.label,k,!0),D("Repetir el tutorial",S));const he=o(H,W);P(he),s([]);const ge=K.roll&&re;if(ge||w(W&&O(K.task)||K.shot),C.hidden=K.phase===void 0,[...C.children].forEach((Ie,ye)=>{const Be=K.phase===ye||K.phase==="all";Ie.classList.toggle("on",Be),K.phase===ye?Ie.setAttribute("aria-current","step"):Ie.removeAttribute("aria-current")}),ge){if(!await z(K.roll,Q))return;w(K.shot)}if(K.turns&&re){const Ie=()=>e.beforeTurns?e.beforeTurns(H):o(H-1,!0);if(t.raise(),t.apply(Ie()),n.wait&&await new Promise(ye=>setTimeout(ye,n.wait)),Q!==_||!await J(K.turns,Ie(),Q)||!K.task)return}t.raise(K.raise||W&&K.task?.raise||[]),t.apply(he,{from:K.from}),K.cheer&&setTimeout(()=>Q===_&&t.cheer(),1100),K.task?.sequence&&!W?Z(K.task.sequence):K.task?.collect&&!W?de(K.task,he):(K.task?.need||K.task?.count)&&!W?Se(K.task,he):K.task?.spots&&!W?j(K.task.spots):K.look?s(K.look.map(Ie=>({...Ie,onTap:ye=>{const Be=ye.classList.contains("on");if(document.querySelectorAll(".spot.on").forEach(He=>He.classList.remove("on")),Ie.shot&&w(Be?K.shot:Ie.shot,700),Be)return N(K.text);ye.classList.add("on"),N(`${Ie.say}${Ie.shot?" Tocala de nuevo para ver las demás.":""}`)}}))):W&&K.task?.tags?s(K.task.tags):W&&K.task?.turns?s($(K.task.turns)):K.tags?s(K.tags):K.turns&&s($(K.turns))}async function ce(){const H=y,Q=a[H].task,K=++_;if(I.add(H),s([]),h.replaceChildren(),Q.roll){if(g.disabled=!0,!await z(Q.roll,K))return;g.disabled=!1}if(Q.turns){if(g.disabled=!0,!await J(Q.turns,o(H,!1),K))return;g.disabled=!1}const W=o(H,!0),re=qn()&&Q.show;if(t.raise(Q.raise||[]),re){if(N(Q.ok,"good"),re.length>1&&(w(re[0],800),t.apply({...W,hand:o(H,!1).hand}),g.textContent="Seguir",g.classList.remove("quiet"),await xs(1900),K!==_))return;w(re.at(-1),900)}else{const le=Q.shot||Q.roll&&a[H].shot;le&&L!==le&&w(le)}t.apply(W,{from:Q.from}),Q.tags&&s(Q.tags),N(Q.ok,"good"),P(W),g.textContent="Seguir",g.classList.remove("quiet"),g.focus({preventScroll:!0})}function Ee(){M!=="step"||g.disabled||(a[y].task&&!I.has(y)?ce():y<a.length-1&&be(y+1))}const ue=()=>y>0?be(y-1):T();return g.addEventListener("click",Ee),b.addEventListener("click",ue),nn("#exit").addEventListener("click",T),m.addEventListener("click",()=>A(!u.classList.contains("indexing"))),l.forEach((H,Q)=>{const K=document.createElement("button");K.textContent=H,K.addEventListener("click",()=>be(a.findIndex(W=>W.ch===Q))),v.append(K)}),x.setAttribute("aria-valuemax",a.length),{home:T,go:be,forward:Ee,at:()=>M==="step"?y:-1,reframe:()=>L&&i(L,1),key(H){M!=="step"||H.altKey||H.ctrlKey||H.metaKey||(H.key==="ArrowRight"?Ee():H.key==="ArrowLeft"?ue():H.key==="Escape"&&A(!1))}}}const Bx={bosque:["Bosque","madera"],arcilla:["Colinas","ladrillos"],pradera:["Pradera","ovejas"],campo:["Campo","trigo"],montana:["Montaña","rocas"]},Vc={madera:"maderas",arcilla:"ladrillos",lana:"ovejas",trigo:"trigos",mineral:"rocas"},ka=["turquesa","coral","ciruela","mostaza"],Wc=n=>6-Math.abs(7-n);function kx(n){switch(n.kind){case"tile":{if(n.type==="desierto")return["Desierto","No da nada y no lleva número. El ladrón empieza la partida acá."];const[e,t]=Bx[n.type];return[e,`Da ${t}. Produce cuando los dados suman ${n.n}.`]}case"token":return[`Número ${n.n}`,`Si los dados suman ${n.n}, este terreno produce. Pasa ${Wc(n.n)} de cada 36 tiradas${Wc(n.n)===1?"":", y los puntitos te lo recuerdan"}.`];case"town":return["Casa",`Vale 1 punto. Se apoya en una esquina y recibe 1 recurso de cada terreno que toca. Esta es del jugador ${ka[n.player]}.`];case"city":return["Ciudad",`Vale 2 puntos y recibe 2 recursos en vez de 1. Se construye reemplazando una casa. Esta es del jugador ${ka[n.player]}.`];case"road":return["Camino",`Va en el borde entre dos esquinas y te deja llegar a lugares nuevos. Este es del jugador ${ka[n.player]}.`];case"robber":return["Ladrón","El terreno donde está parado no produce. Se mueve cuando los dados suman 7."];case"port":return["Puerto",n.port==="3:1"?"Con una casa o ciudad en este puerto, cambiás 3 recursos iguales por 1 a elección.":`Con una casa o ciudad en este puerto, cambiás 2 ${Vc[n.port]} por 1 recurso a elección.`];case"deck":return[`Mazo de ${Vc[n.res]}`,"De acá salen las cartas que dan los terrenos, y acá vuelven cuando construís."];case"dev":return["Cartas de desarrollo","Se compran boca abajo. Cada una cuesta 1 roca, 1 oveja y 1 trigo."];case"cost":return["Tabla de costos","Qué recursos pagás para construir cada cosa. Conviene tenerla siempre a la vista."];case"award":return n.which==="road"?["Camino más largo","Vale 2 puntos. Es de quien tenga la ruta continua más larga, con 5 caminos como mínimo."]:["Ejército más grande","Vale 2 puntos. Es de quien haya jugado más caballeros, con 3 como mínimo."];case"hand":return["Tu mano","Los recursos que juntaste. En la partida real no se los mostrás a nadie."];case"dice":return["Dados","Cada turno empieza tirando los dos. La suma dice qué terrenos producen, para todos los jugadores."]}}const yn=n=>document.querySelector(n),Wi=n=>document.querySelectorAll(n),Xc=n=>new Promise(e=>setTimeout(e,n));function Gx({set:n,stage:e,board:t,camera:i,controls:s,tween:r,shoot:a,canvas:o,flying:l}){const c=new Gu,u=new me,f=new fi,d=yn("#panel");let h=null,g=null,b=!1,m=null,p=null,v=!1,C=-1e3;const x={mesa:()=>({x:0,z:4,w:96,h:84,phi:.67,th:-.16,m:{x:0,z:1,w:43,h:44,phi:.45}}),arriba:()=>({x:0,z:0,w:52,h:48,phi:.02,m:{x:0,z:0,w:41,h:40,phi:.02}}),ras:()=>({x:0,z:1,w:24,h:16,phi:1.4,th:-.35})};function I(A,P){return Wi("[data-view]").forEach(T=>T.setAttribute("aria-pressed",T.dataset.view===A)),a(x[A](),P)}function y(A){u.set(A.clientX/innerWidth*2-1,-(A.clientY/innerHeight)*2+1),c.setFromCamera(u,i);let P=c.intersectObject(n.root,!0).find(T=>T.object.visible)?.object;for(;P&&!P.userData.info;)P=P.parent;return P||null}function _(A,P){A.userData.info.kind==="tile"&&(A=A.parent);const T=A.userData,O=T.liftId=(T.liftId||0)+1;T.baseY??=A.position.y;const S=A.position.y,k=T.baseY+P;r(280,z=>{T.liftId===O&&(A.position.y=S+(k-S)*(1-Math.pow(1-z,4)))})}const M=A=>A&&A.userData.info.kind!=="dice";function L(A){A!==g&&(M(g)&&g!==h&&_(g,0),g=A,M(A)&&A!==h&&_(A,.18),o.style.cursor=A?"pointer":"grab")}function w(){M(h)&&_(h,0),h=null,d.hidden=!0,Wi("[data-piece]").forEach(A=>A.setAttribute("aria-pressed","false"))}function N(A){h!==A&&w(),h=A,M(A)&&_(A,.45);const P=A.userData.info,[T,O]=kx(P);yn("#panel h2").textContent=T,yn("#panel p").textContent=O,yn("#roll").hidden=P.kind!=="dice",d.hidden=!1,Wi("[data-piece]").forEach(B=>B.setAttribute("aria-pressed",B.dataset.piece.split(" ").includes(P.kind))),Wi("[data-view]").forEach(B=>B.setAttribute("aria-pressed","false")),f.setFromObject(A);const S=f.getCenter(new V),k=f.getSize(new V).length(),z=Math.max(12,k*(qn()?1.5:2.2)),J=!["town","city","road","robber","dice"].includes(P.kind);a({x:S.x,z:S.z+(qn()?z*.2:0),w:z,h:z,phi:J?.62:.98,th:yi.clamp(s.getAzimuthalAngle(),-.6,.6)})}const D=()=>b&&h?.userData.info.kind==="dice";return o.addEventListener("pointerdown",A=>m={x:A.clientX,y:A.clientY}),o.addEventListener("pointerup",A=>{if(!b||!m||Math.hypot(A.clientX-m.x,A.clientY-m.y)>7||l()||A.timeStamp-C<450)return;C=A.timeStamp;const P=y(A),T=h;if(P&&P!==T)return N(P);w(),T&&I("mesa")}),o.addEventListener("pointermove",A=>{p=b&&A.pointerType==="mouse"&&!A.buttons?A:null}),o.addEventListener("pointerleave",()=>{p=null,L(null)}),yn("#close").addEventListener("click",()=>{w(),I("mesa")}),Wi("[data-view]").forEach(A=>A.addEventListener("click",()=>{w(),I(A.dataset.view)})),Wi("[data-piece]").forEach(A=>A.addEventListener("click",()=>{const P=A.dataset.piece.split(" "),T=n.picks.filter(O=>O.visible&&P.includes(O.userData.info.kind)).sort((O,S)=>!!S.userData.busy-!!O.userData.busy);N(T[(T.indexOf(h)+1)%T.length])})),yn("#roll").addEventListener("click",async()=>{if(v)return;v=!0,yn("#roll").disabled=!0;const A=[0,1].map(()=>1+Math.floor(Math.random()*6)),P=A[0]+A[1];await e.roll(A,"side");const T=t.tiles.filter(O=>O.n===P);D()&&(yn("#panel h2").textContent=`Salió ${P}`,yn("#panel p").textContent=P===7?"Con 7 no produce nadie: se mueve el ladrón.":`${T.length===1?"Produce 1 terreno":`Producen ${T.length} terrenos`} con el número ${P}.`,await Xc(1300),D()&&(await I("arriba"),e.raise(T),await Xc(1800),b&&e.raise())),v=!1,yn("#roll").disabled=!1}),{view:I,on:()=>b,enable(A){w(),L(null),b=A},tick(){p&&!l()&&(L(y(p)),p=null)},reframe(){h||I("mesa",1)},key(A){A.key==="Escape"&&!d.hidden&&(w(),I("mesa"))}}}const Hx={madera:"madera",arcilla:"ladrillo",lana:"oveja",trigo:"trigo",mineral:"roca",dev:"desarrollo"},oh=["agua","agua-relieve",...["madera","arcilla","lana","trigo","mineral","dorso","caballero","punto","caminos","abundancia","monopolio"].map(n=>`carta-${n}`),"premio-road","premio-army","costos-0","costos-1","costos-2","costos-3"];function Vx(n){const e=X_(2026);return{board:e,set:ux(e,n)}}function Wx({scene:n,tween:e,shoot:t,setTags:i,small:s,shades:r,built:a,...o}){document.title="Catán en 3D · Isla Seis";const{board:l,set:c}=a;n.add(c.root);const u=px({set:c,tween:e,shades:r,small:s}),f=vx(l,s),d=Gx({set:c,stage:u,board:l,tween:e,shoot:t,...o});function h(m){d.enable(m),document.body.classList.toggle("free",m),m&&(i([]),u.raise(),u.apply(f.showcase()),d.view("mesa"))}const b=ah({game:{chapters:_x,key:"isla-seis-paso-3",name:"Catán",intro:"Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.",home:{x:0,z:1,w:52,h:50,phi:.72,th:-.22,m:{x:0,z:0,w:42,h:38,phi:.55,th:-.12}},free:{label:"Explorar la mesa"},cardName:m=>Hx[m],score(m,p){const v=f.points(p);return m.points?v===1?"1 punto":`${v} puntos`:""}},tutorial:f,stage:u,shoot:t,setTags:i,setFree:h});return document.querySelector("#learn").addEventListener("click",()=>b.home()),{guide:b,explorer:d,set:c,board:l,tutorial:f}}const zo=5.6,qc=zo*(640/416),Xx=n=>1-Math.pow(1-n,3),lh=[-6.6,0,6.6],Zs={near:8,far:15.8},Ln={x:-29,z:[6.2,-6.2]};function qx({tween:n,wake:e,shades:t}){const i=new Pn,s=new Map,r=o("dorso"),a=Jt({color:"#e4dcc6"});function o($,j){const Z=hi(`truco-${$}`),de=Jt({color:"#f3ead6"});Z.repeat.set(1/zo,1/qc),Z.offset.set(.5,.5);const Se=()=>{de.map=Z,de.needsUpdate=!0,e()};return Z.userData.done?Se():(de.map=j||null,Z.userData.ready.then(Se,()=>{})),de}const l=new Hs,c=.36,u=zo/2,f=qc/2;l.moveTo(u,f-c),l.absarc(u-c,f-c,c,0,Math.PI/2),l.absarc(-u+c,f-c,c,Math.PI/2,Math.PI),l.absarc(-u+c,-f+c,c,Math.PI,Math.PI*1.5),l.absarc(u-c,-f+c,c,Math.PI*1.5,Math.PI*2);const d=new rl(l,6),h=.05,g=d.toNonIndexed().rotateX(-Math.PI/2).translate(0,h/2+.004,0),b=d.toNonIndexed().rotateX(-Math.PI/2).rotateZ(Math.PI).translate(0,-h/2-.004,0),m=new os(l,{depth:h,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).translate(0,-h/2,0),p=m.groups[1],v=new Nt;for(const $ of["position","normal","uv"]){const j=m.attributes[$];v.setAttribute($,new un(j.array.slice(p.start*j.itemSize,(p.start+p.count)*j.itemSize),j.itemSize))}const C=Uo([g,b,v],!0),x={x:24,z:0,ry:.12},I={x:x.x,y:1.2,z:x.z,rx:0,ry:x.ry,rz:Math.PI};function y($){if(s.has($))return s.get($);const j=new nt(C,[$[0]==="?"?r:o($,r.map),r,a]);return j.castShadow=j.receiveShadow=!0,j.rotation.order="YXZ",j.visible=!1,j.userData.cur={...I},_(j,I),i.add(j),s.set($,j),j}function _($,j){$.position.set(j.x,j.y,j.z),$.rotation.set(j.rx,j.ry,j.rz),$.userData.cur=j}const M=["x","y","z","rx","ry","rz"];function L($,j,{ms:Z=620,delay:de=0,arc:Se=4,hide:be}={}){const ce=$.userData,Ee=ce.moveId=(ce.moveId||0)+1,ue={...ce.cur},H=Math.hypot(j.x-ue.x,j.z-ue.z),Q=Math.abs(j.rz-ue.rz)>1;if(M.every(W=>Math.abs(ue[W]-j[W])<.004)){be&&($.visible=!1),t.drop($);return}const K=Q?Math.max(3.4,Se):Math.min(Se,.3+H*.2);t.lift($),n(Z,W=>{if(ce.moveId!==Ee)return;const re=Xx(W),le={};for(const he of M)le[he]=ue[he]+(j[he]-ue[he])*re;le.y+=Math.sin(re*Math.PI)*K,_($,le),W===1&&(be&&($.visible=!1),t.drop($))},de,"light")}const w=new nt(new os(l,{depth:1.1,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2),a),N=new nt(C,[r,r,a]);N.position.y=1.13,N.rotation.z=Math.PI;const D=new Pn;D.add(w,N),D.position.set(x.x,0,x.z),D.rotation.y=x.ry,D.traverse($=>$.castShadow=$.receiveShadow=!0),i.add(D);const A=($,j)=>{const Z=new Ze(j),de=$.attributes.position.count;return $.setAttribute("color",new un(new Float32Array([...Array(de)].flatMap(()=>[Z.r,Z.g,Z.b])),3)),$},P=3.1,T=Uo([A(new hn(P,.2,.2),"#e9c78e"),A(new al(.24,12,8).scale(1.45,1,1).translate(P/2,0,0),"#b92d20")]),O=Jt({vertexColors:!0}),S=[0,1].map($=>[...Array(30)].map((j,Z)=>{const de=Math.floor(Z/5),Se=Z%5,be=P/2+.12,ce=Ln.x+(de%3-1)*4.5,Ee=Ln.z[$]+(de<3?-2.5:2.5),ue=Z*37%11/11-.5,[H,Q,K]=[[-be,0,Math.PI/2],[0,-be,0],[be,0,-Math.PI/2],[0,be,Math.PI],[0,0,Math.PI/4]][Se],W=new nt(T,O);return W.castShadow=W.receiveShadow=!0,W.visible=!1,W.rotation.order="YXZ",W.userData.to={x:ce+H+ue*.12,y:Se===4?.33:.1,z:Ee+Q,rx:0,ry:K+ue*.07,rz:0},W.userData.off={x:Ln.x-11,y:.2,z:Ln.z[$],rx:0,ry:K+1,rz:0},_(W,W.userData.off),i.add(W),W}));let k=[];const z=($=[])=>{k=$};function J($){const j=new Map,Z=ce=>((ce.charCodeAt(0)*31+ce.charCodeAt(ce.length-1)*7)%13/13-.5)*.09,de=(ce,Ee)=>ce.forEach((ue,H)=>j.set(ue,Ee(H-(ce.length-1)/2))),Se=!$.played.length&&$.rival.length&&!$.solo?Zs.near:Zs.far;de($.mine,ce=>({x:ce*5.95,y:1.75,z:Se+Math.abs(ce)*.35,rx:.36,ry:-ce*.07,rz:0})),de($.rival,ce=>$.open?{x:ce*5.95,y:.05,z:.4-Se,rx:0,ry:0,rz:0}:{x:ce*4.4,y:1.8+ce*.2,z:.4-Se,rx:.36,ry:ce*.1,rz:Math.PI}),$.played.forEach(([ce,Ee,ue])=>j.set(Ee,{x:lh[ue]+(ce?.5:-.2),y:.04,z:ce?-4.7:4.7,rx:0,ry:Z(Ee),rz:0}));for(const{id:ce,x:Ee,z:ue,down:H,lift:Q=0}of $.spread)j.set(ce,{x:Ee,y:.04+Q*.07,z:ue,rx:0,ry:H?Z(ce)*2:0,rz:H?Math.PI:0});for(const ce of k)j.has(ce)&&(j.get(ce).y+=1.5);let be=0;for(const[ce,Ee]of j){const ue=y(ce),H=!ue.userData.on;ue.userData.on=!0,ue.visible=!0,L(ue,Ee,H?{ms:720,delay:be++*110,arc:6}:{ms:560})}for(const[ce,Ee]of s)!j.has(ce)&&Ee.userData.on&&(Ee.userData.on=!1,L(Ee,I,{hide:!0,ms:480}));S.forEach((ce,Ee)=>{let ue=0;ce.forEach((H,Q)=>{const K=Q<$.score[Ee];K!==!!H.userData.on&&(H.userData.on=K,K?(H.visible=!0,L(H,H.userData.to,{delay:ue++*60,arc:3})):L(H,H.userData.off,{hide:!0,ms:400}))})})}function B(){let $=0;for(const j of s.values())if(j.userData.on){const Z=j.userData,de=Z.moveId,Se=Z.cur.y;t.lift(j),n(1500,be=>{be===1&&Z.moveId===de&&t.drop(j),Z.moveId===de&&(j.position.y=Se+Math.abs(Math.sin(be*Math.PI*3))*(1-be)*4)},$++*90,"light")}}return{root:i,stage:{mesh:y,apply:J,raise:z,cheer:B,roll:async()=>{}}}}const Yx={e:"espada",b:"basto",o:"oro",c:"copa"},Bo=n=>parseInt(n,10),ko=n=>n.at(-1),Go=[["1e"],["1b"],["7e"],["7o"],["3e","3b","3o","3c"],["2e","2b","2o","2c"],["1o","1c"],["12e","12b","12o","12c"],["11e","11b","11o","11c"],["10e","10b","10o","10c"],["7b","7c"],["6e","6b","6o","6c"],["5e","5b","5o","5c"],["4e","4b","4o","4c"]],Yc=n=>Go.length-Go.findIndex(e=>e.includes(n)),Zx=(n,e)=>Yc(n)-Yc(e),zr=n=>Bo(n)>=10?0:Bo(n);function $x(n){let e=Math.max(...n.map(zr));return n.forEach((t,i)=>n.slice(i+1).forEach(s=>{ko(t)===ko(s)&&(e=Math.max(e,20+zr(t)+zr(s)))})),e}const Kx=n=>20+n.reduce((e,t)=>e+zr(t),0);function Jx(n,e="vos"){const t=n.map(([s,r])=>Math.sign(Zx(s,r))),i=s=>s>0?"vos":"rival";return t.length<2?null:t[0]===0?t[1]?i(t[1]):t.length<3?null:t[2]?i(t[2]):e:t[1]===0||t[1]===t[0]?i(t[0]):t.length<3?null:t[2]?i(t[2]):i(t[0])}const Qx=(n,e)=>n<15&&e<15?"partido":30-Math.max(n,e);function Xi(n){const e=Bo(n),t=Yx[ko(n)];return`${e===1?t==="espada"||t==="basto"?"ancho":"ancho falso":e} de ${t}`}const jx=["La idea","Las cartas","La mano","El truco","El envido","Mentir","La flor","De a cuatro","Repaso"],Pr={x:0,z:1,w:25,h:44,phi:.5},Ms={x:0,z:Zs.far-.9,w:20,h:16,phi:.5,m:{x:0,z:Zs.far-.4,w:19.6,h:13,phi:.52}},sn={x:0,z:0,w:22,h:32,phi:.5,m:{x:0,z:0,w:19,h:25,phi:.5}},Zc={x:-3.3,z:.6,w:18,h:27,phi:.35,m:{x:-3.3,z:.8,w:15,h:21,phi:.35}},Ns={x:0,z:-.4,w:17.5,h:26,phi:.35,m:{x:0,z:.4,w:16.5,h:22,phi:.37}},eM={...Ns,w:22,m:{...Ns.m,w:22.6}},Ga={x:Ln.x,z:0,w:19,h:30,phi:.35,m:{x:Ln.x,z:0,w:17,h:24,phi:.37}},qi={x:0,z:-.4,w:27,h:26,phi:.35,m:{x:0,z:.2,w:22.6,h:20,phi:.37}},bn=n=>({pos:{x:0,y:.4,z:.1},text:n,voice:"vos"}),Hn=n=>({pos:{x:0,y:.4,z:-1.6},text:n,voice:"rival"}),bt=(n,e=1300)=>({tag:n,ms:e,alone:!0}),Yi=n=>n[0].toUpperCase()+n.slice(1);function tM(){const n=B=>($=>B.played.filter(j=>j[0]===$).length),e=(B,$)=>({alone:!0,do:j=>{const Z=B?j.rival:j.mine,de=n(j)(B);Z.splice(Z.indexOf($),1),j.played.push([B,$,de])}}),t=B=>e(0,B),i=B=>e(1,B),s=(B,$)=>j=>{Object.assign(j,{mine:[...B],rival:[...$],played:[],spread:[],open:!1,solo:!1})},r=(B,$)=>j=>{s(B,$)(j),j.solo=!0},a=(B,$)=>j=>{j.score[B]+=$},o=(B,$)=>{const j=B.indexOf($)-(B.length-1)/2;return{x:j*5.95,y:.8,z:Zs.far+3.8+Math.abs(j)*.3}},l=(B,$,j)=>B.map(Z=>({pos:o(B,Z),name:Yi(Xi(Z)),good:Z===$,no:j[Z]})),c=(B,$,j=6.3,Z=9.6)=>B.map((de,Se)=>{const be=Math.floor(Se/$),ce=Math.min($,B.length-be*$),Ee=Math.ceil(B.length/$);return{id:de,x:(Se%$-(ce-1)/2)*j,z:(be-(Ee-1)/2)*Z}}),u=(B,$)=>B.map((j,Z)=>({pos:{x:j.x,y:.3,z:j.z+5.2},text:$[Z]})).filter(j=>j.text),f=B=>({x:B.x,y:.3,z:B.z+4.1}),d=B=>$=>{Object.assign($,{spread:B,mine:[],rival:[],played:[]})},h=["1e","1b","7e","7o"],g=c(h,2,8.8,11.6),b=[2,0,3,1].map((B,$)=>({id:h[B],x:g[$].x,z:g[$].z})),m=c(["3o","2c","1c","12b","11e","10o"],3,7.2,11.6),p=c(["7b","6c","5o","4e"],2,7.2,11.6),v=c(["12b","2c"],2,8.4),C=c(Go.map(B=>B[B.length>2?2:0]),5,6.4,9.8),x=["El ancho de espada le gana a todas.","El ancho de basto: solo pierde con el de espada.","El 7 de espada: tercero.","El 7 de oro: cuarto, y el último de los fuertes.","Los 3, de cualquier palo.","Los 2, de cualquier palo.","Los anchos falsos: el 1 de oro y el 1 de copa.","Los 12.","Los 11.","Los 10.","Los 7 falsos: el de basto y el de copa.","Los 6.","Los 5.","Los 4: no le ganan a ninguna."],I=c(["1e","1b","7e","7o","3o","2c"],3,7.2,10.6),y=["Ancho de espada: levantás las cejas.","Ancho de basto: guiñás un ojo.","7 de espada: torcés la boca a la derecha.","7 de oro: torcés la boca a la izquierda.","Un 3: te mordés el labio de abajo.","Un 2: tirás un besito."],_=[...c(["?a","?b","?c"],3,2.6).map((B,$)=>({...B,z:-14.5,down:!0,lift:$})),...[-1,1].flatMap(B=>["d","e","f"].map(($,j)=>({id:`?${$}${B}`,x:B*13,z:(j-1)*2.6,down:!0,lift:j})))],M={mine:["2b","7o","5c"],rival:["12c","3e","6o"]},L={mine:["3e","6c","1b"],rival:["2o","7e","12o"]},w={mine:["7o","6o","2b"],rival:["5b","4b","12e"]},N={mine:["7b","4b","5o"],rival:["1o","3c","6e"]},D={mine:["4c","5o","6e"],rival:["12b","11c","2e"]},A={mine:["3c","6c","11c"],rival:["4o","7e","10b"]},P=["Primera","Segunda"].map((B,$)=>({pos:{x:lh[$],y:.3,z:10},text:B})),T=(...B)=>$=>{Object.assign($,{mine:[],rival:[],spread:[],played:B.flatMap(([j,Z],de)=>[[0,j,de],[1,Z,de]])})},O=[{ch:0,title:"Llegá a 30 puntos",shot:Ga,set:B=>B.score=[7,4],text:"Gana quien llega primero. Se anota con fósforos: cuatro arman un cuadrado y el quinto lo cruza. Cada cuadrado cruzado son 5 puntos.",tags:[{pos:{x:Ln.x+4.6,y:.4,z:Ln.z[0]+2.4},text:"Vos: 7"},{pos:{x:Ln.x+4.6,y:.4,z:Ln.z[1]+2.4},text:"Rival: 4"}]},{ch:0,title:"Las malas y las buenas",shot:Ga,set:B=>B.score=[17,9],text:"Los primeros 15 puntos son las malas. De ahí a 30, las buenas. Los tuyos son los de abajo: ¿cuántos tenés?",task:{options:[["12",!1,"Contá de nuevo: cada cuadrado cruzado son 5."],["17",!0],["20",!1,"Casi. El último cuadrado todavía no está completo."]],ok:"Tres cuadrados y 2 sueltos: 17. Ya estás en las buenas. Tu rival, con 9, sigue en las malas."}},{ch:0,title:"Tres cartas para cada uno",shot:sn,set:B=>B.score=[0,0],text:"Se juega con cartas españolas, sin los 8, los 9 ni los comodines. En cada mano se reparten 3.",task:{button:"Repartir",after:s(M.mine,M.rival),ok:"Las de abajo son tuyas. Quien no repartió es mano: juega primero, y eso le da ventaja en los empates."}},{ch:1,title:"Las cuatro más fuertes",shot:Ns,set:d(g),text:"En el truco el número engaña: el 1 de espada le gana a todo. Estas son las cuatro mejores, en orden.",tags:u(g,["1. Ancho de espada","2. Ancho de basto","3. Siete de espada","4. Siete de oro"])},{ch:1,title:"Ahora ordenalas vos",shot:Ns,set:d(b),text:"Tocalas de la más fuerte a la más floja. Si te equivocás, tocá la carta otra vez para sacarla.",task:{sequence:h.map(B=>({pos:f(b.find($=>$.id===B)),name:Yi(Xi(B))})),after:d(g),ok:"Eso: espada, basto, 7 de espada y 7 de oro. Son las únicas que hay que saber de memoria.",tags:u(g,["1","2","3","4"])}},{ch:1,title:"Después vienen los 3",shot:eM,set:d(m),text:"Siguen los 3 y los 2. Después los anchos falsos, que son el 1 de oro y el de copa. Y recién ahí las figuras: 12, 11 y 10.",tags:u(m,["5. Los 3","6. Los 2","7. Ancho falso","8. Los 12","9. Los 11","10. Los 10"])},{ch:1,title:"Y las más flojas",shot:Ns,set:d(p),text:"Los 7 de basto y de copa son los 7 falsos: valen poco. Al final quedan los 6, los 5 y los 4.",tags:u(p,["11. Los 7 falsos","12. Los 6","13. Los 5","14. Los 4"])},{ch:1,title:"¿Cuál gana?",shot:{...qi,h:17,w:20,m:{...qi.m,w:17,h:12}},set:d(v),text:"Un 12 de basto contra un 2 de copa. Tocá la que gana.",task:{spots:v.map(B=>({pos:f(B),name:Yi(Xi(B.id)),good:B.id==="2c",no:"Parece, pero no: las figuras están abajo de los 3, los 2 y los 1."})),ok:"El 2 mata al 12. El palo no importa, salvo en los 1 y los 7."}},{ch:1,id:"orden",title:"El orden completo",shot:{x:0,z:-.6,w:32,h:38,phi:.25,m:{x:0,z:0,w:33.4,h:31,phi:.27}},set:d(C),text:"Tocá cualquiera para recordar su lugar. Las que tienen el mismo número empatan, salvo los 1 y los 7.",look:C.map((B,$)=>({pos:f(B),name:Yi(Xi(B.id)),say:`${$+1}. ${x[$]}`}))},{ch:2,title:"La primera",shot:Pr,set:B=>{s(M.mine,M.rival)(B),i("12c").do(B)},turns:[i("12c")],before:s(M.mine,M.rival),text:"Cada uno tira una carta por vez, y gana la más fuerte. El rival es mano y tiró un 12 de copa. ¿Con cuál le ganás gastando lo menos posible?",task:{spots:l(M.mine,"2b",{"7o":"Le gana, pero es una de tus mejores cartas. Con menos alcanza.","5c":"El 5 pierde contra el 12."}),turns:[t("2b")],ok:"Ganaste la primera con lo justo. Quien gana tira primero en la que sigue."}},{ch:2,title:"La segunda",shot:Pr,text:"Te quedan un 7 de oro y un 5. Guardate la buena para el final: tirá el 5.",task:{spots:l(["7o","5c"],"5c",{"7o":"También se puede, y es buena jugada. Esta vez guardalo, así ves cómo se define una tercera."}),turns:[t("5c"),i("3e")],ok:"El 3 mata al 5. Ganaron una cada uno, así que se define en la tercera."}},{ch:2,title:"La tercera",shot:Pr,set:B=>i("6o").do(B),turns:[i("6o")],text:"El rival ganó la segunda, así que tira primero: un 6. Te queda una sola carta.",task:{spots:l(["7o"],"7o",{}),turns:[t("7o"),{do:a(0,1)}],ok:"Ganaste dos de tres, y con eso la mano: 1 punto. Un fósforo para vos."}},{ch:2,title:"Si empatan, es parda",shot:Zc,tags:P,set:T(["3c","3b"],["2o","12e"]),who:"vos",text:"Dos cartas de igual valor empatan. La primera salió parda y en la segunda tiraste un 2 contra un 12. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["El rival",!1,"Fijate en la segunda: el 2 mata al 12."],["Falta la tercera",!1,"No hace falta. Con la primera parda, define la segunda."]],ok:"Con la primera parda, gana quien se lleva la segunda. Ya está: no se juega la tercera.",tags:P}},{ch:2,title:"La primera vale más",shot:Zc,tags:P,set:T(["3o","2e"],["6o","6b"]),who:"vos",text:"Ahora ganaste la primera y la segunda salió parda. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["Nadie",!1,"Siempre gana alguien. ¿Quién se llevó la primera?"],["Falta la tercera",!1,"No hace falta: quien ganó la primera ya tiene ventaja."]],ok:"Con cualquier empate después, gana quien se llevó la primera. ¿Y si las tres salen pardas? Gana el mano.",tags:P}},{ch:3,title:"Cantá truco",shot:sn,set:s(L.mine,L.rival),text:"Una mano vale 1 punto. Si alguien canta truco y el otro quiere, pasa a valer 2. Tenés ancho de basto, 3 y 6: hay con qué.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Hn("Quiero"))],ok:'Quiso: la mano vale 2. Si te decía "no quiero", se terminaba ahí y te llevabas 1.'}},{ch:3,title:"Te suben la apuesta",shot:sn,turns:[bt(Hn("¡Quiero retruco!"))],text:"Quien quiso puede subir. Retruco vale 3 y vale cuatro vale 4. Tenés ancho de basto, 3 y 6. ¿Qué le decís?",task:{options:[["Quiero",!0],["No quiero",!1,"Con el ancho de basto y un 3 conviene pelearla. Si no querés, se lleva 2."],["¡Quiero vale cuatro!",!1,"Se puede, y él tendría que contestar. Pero el ancho de espada puede estar del otro lado. Esta vez, con querer alcanza."]],turns:[bt(bn("Quiero"))],ok:'La mano ahora vale 3. Solo puede subir quien dijo el último "quiero": o sea, vos.'}},{ch:3,title:"A jugarla",shot:sn,text:"Sos mano, así que arrancás. Mirá cómo se define.",task:{button:"Jugar la mano",shot:Pr,turns:[t("3e"),i("2o"),t("6c"),i("7e"),i("12o"),t("1b"),{do:a(0,3)}],ok:"El 3 ganó la primera, el 7 de espada la segunda y tu ancho de basto la tercera. Son 3 puntos."}},{ch:3,title:"¿Cuánto se pierde?",shot:sn,turns:[bt(Hn("¡Truco!"))],set:s(["4e","10c","6b"],["3b","1o","5e"]),text:"Nueva mano, y te cantan truco. Si no querés, ¿cuántos puntos se lleva el rival?",task:{options:[["Ninguno",!1,"Algo se lleva: no querer tiene su precio."],["1 punto",!0],["2 puntos",!1,"Serían 2 si querías y perdías la mano."]],turns:[bt(bn("No quiero")),{do:a(1,1)}],ok:"No querer cuesta lo que valía antes de subir: truco 1, retruco 2, vale cuatro 3."}},{ch:4,title:"El envido va aparte",shot:Ms,set:r(w.mine,w.rival),text:"Es otra apuesta: quién suma más con dos cartas del mismo palo. Tocá las dos que son del mismo palo.",task:{collect:w.mine.map(B=>({pos:o(w.mine,B),name:Yi(Xi(B)),...B==="2b"?{no:"Esa es de basto. Buscá las dos de oro."}:{say:"Esa es de oro. Falta la otra."}})),raise:["7o","6o"],ok:"Dos del mismo palo valen 20 más sus números: 20 + 7 + 6 son 33. Es el máximo que existe."}},{ch:4,title:"Las figuras valen cero",shot:Ms,set:r(["12c","5c","3e"],w.rival),points:25,text:"Para el envido, el 10, el 11 y el 12 valen 0. ¿Cuánto tenés acá?",task:{options:[["37",!1,"El 12 no suma 12: para el envido vale 0."],["25",!0],["28",!1,"El 3 es de espada. Contá solo las dos de copa."]],raise:["12c","5c"],ok:"20 + 0 + 5 son 25."}},{ch:4,title:"Sin dos del mismo palo",shot:Ms,set:r(["7e","4c","11b"],w.rival),points:7,text:"Si las tres son de distinto palo, no se suman los 20: vale solo tu carta más alta. ¿Cuánto tenés?",task:{options:[["31",!1,"Los 20 van solo con dos cartas del mismo palo."],["11",!1,"El 11 es figura: vale 0."],["7",!0]],raise:["7e"],ok:"Tenés 7. Con tan poco conviene callarse, o mentir."}},{ch:4,title:"Cantá envido",shot:sn,set:s(w.mine,w.rival),text:"Se canta en la primera, antes de tirar tu carta. Tenés 33: aprovechalo.",task:{button:"Cantar envido",turns:[bt(bn("¡Envido!")),bt(Hn("Quiero")),bt(bn("Treinta y tres")),bt(Hn("Son buenas")),{do:a(0,2)}],ok:'"Son buenas" quiere decir que perdió: tenía 29. El envido vale 2. Si empatan, gana el mano. Y ahora se juegan las cartas.'}},{ch:4,title:"Se puede subir",shot:sn,text:"Envido suma 2 y real envido suma 3. Si no se quiere, vale lo que ya estaba cantado, o 1 si recién empezaba. Cantaron envido, real envido y quiero. ¿Cuánto vale?",task:{options:[["3",!1,"Se suman los dos cantos, no solo el último."],["5",!0],["6",!1,"Envido son 2 y real envido son 3."]],ok:"2 + 3 son 5. Si no lo querían, eran 2: los del envido que ya estaba."}},{ch:4,title:"La falta envido",shot:Ga,set:B=>{B.keep=B.score,B.score=[22,18],B.mine=[],B.rival=[]},falta:[22,18,8],text:"Depende de la mesa: arréglenlo antes. Lo común: con los dos en las malas, va el partido. Si no, vale lo que le falta para 30 al que va ganando. ¿Cuánto vale con 22 a 18?",task:{options:[["12",!1,"Eso le falta a quien va perdiendo."],["8",!0],["30",!1,"No: solo lo que le falta al que va ganando."]],ok:"De 22 a 30 faltan 8. Si la gana quien va adelante, se termina el partido."}},{ch:4,title:"El envido está primero",shot:sn,set:B=>{B.score=B.keep,s(N.mine,N.rival)(B)},turns:[bt(Hn("¡Truco!"))],text:"Te cantan truco de entrada, pero tenés 31 de envido. ¿Qué le decís?",task:{options:[["¡El envido está primero!",!0],["Quiero",!1,"Si querés el truco, ya no podés cantar envido. Y tenés 31."],["No quiero",!1,"Así perdés 1 punto sin aprovechar tus 31."]],turns:[bt(bn("¡El envido está primero!")),bt(Hn("No quiero")),{do:a(0,1)}],ok:"No quiso: 1 punto para vos. Primero se resuelve el envido y después contestás el truco."}},{ch:5,title:"Acá se miente",shot:sn,set:s(D.mine,D.rival),text:"Un 4, un 5 y un 6: no le ganás a nadie. Pero el rival no lo sabe. Cantá igual.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Hn("No quiero")),{do:a(0,1)}],ok:"Se achicó y ganaste 1 punto con las peores cartas. Y no tenés que mostrarlas."}},{ch:5,title:"A veces no te creen",shot:sn,set:s(["4e","6o","5b"],["1e","3c","2b"]),turns:[bt(bn("¡Truco!")),bt(Hn("¡Quiero retruco!"))],text:"Probaste de nuevo y esta vez te subió. Tenés un 4, un 6 y un 5. ¿Qué hacés?",task:{options:[["Quiero",!1,"Valiente, pero con estas cartas perderías 3."],["No quiero",!0]],turns:[bt(bn("No quiero")),{do:a(1,2)}],ok:'Perdiste 2 en vez de 3. También podés "irte al mazo": dejás la mano y el rival cobra lo que estaba en juego.'}},{ch:6,title:"La flor",shot:Ms,set:r(A.mine,A.rival),text:"En general no se usa, así que arréglenlo antes de empezar. Es tener las tres cartas del mismo palo, como estas de copa.",task:{button:"Cantar flor",shot:sn,turns:[{do:B=>{B.solo=!1}},bt(bn("¡Flor!")),{do:a(0,3)}],ok:"Vale 3 puntos, y en esa mano no se juega el envido. Si juegan sin flor, contás el envido con tus dos mejores."}},{ch:6,title:"Flor contra flor",shot:Ms,set:B=>B.solo=!0,flor:29,text:"Si los dos tienen, gana la más alta: 20 más las tres cartas. ¿Cuánto vale la tuya?",task:{options:[["40",!1,"El 11 es figura: vale 0."],["26",!1,"Te faltó sumar una carta."],["29",!0]],raise:A.mine,ok:"20 + 3 + 6 + 0 son 29. También se puede subir, con contraflor y contraflor al resto. Cuánto valen cambia según la mesa."}},{ch:7,title:"De a cuatro, en parejas",shot:{x:0,z:0,w:34,h:42,phi:.45},set:B=>{s(["3b","7c","12o"],[])(B),B.spread=_},text:"Tu compañero se sienta enfrente y los puntos son de los dos. En cada vuelta tiran los cuatro y gana la carta más alta. En el envido cuenta el mejor de cada pareja.",tags:[{pos:{x:0,y:.4,z:-8.6},text:"Tu compañero"},{pos:{x:-13,y:.4,z:7.6},text:"Rival"},{pos:{x:13,y:.4,z:7.6},text:"Rival"},{pos:{x:0,y:.4,z:9.9},text:"Vos"}]},{ch:7,title:"Las señas",shot:qi,set:d(I),text:"Con tu compañero se avisan las cartas con gestos, sin que los vean. Tocá cada una. Pueden cambiar un poco según dónde juegues.",look:I.map((B,$)=>({pos:f(B),name:Yi(Xi(B.id)),say:y[$]}))},{ch:8,title:"¿Cuál es la más fuerte?",shot:{...qi,h:17,m:{...qi.m,w:23,h:12}},set:d(c(["1c","3b","7c"],3,7.6)),quiz:[["El 1 de copa",!1,"Es un ancho falso: pierde contra los 3 y los 2."],["El 3 de basto",!0,"Bien. El 1 de copa y el 7 de copa son falsos."],["El 7 de copa",!1,"Es un 7 falso. Los buenos son el de espada y el de oro."]]},{ch:8,title:"Los dos tienen 27 de envido y vos sos mano. ¿Quién gana?",shot:sn,set:s(["5e","2e","10b"],["4o","3o","11c"]),quiz:[["Yo",!0,"Eso: en el envido, el empate es del mano."],["El rival",!1,"El empate tiene dueño: el que juega primero."],["Nadie",!1,"Siempre lo gana alguien."]]},{ch:8,title:"Cantaste truco, te dicen retruco y querés. ¿Cuánto vale la mano?",shot:sn,quiz:[["2 puntos",!1,"Eso vale el truco solo."],["3 puntos",!0,"Bien: truco 2, retruco 3, vale cuatro 4."],["4 puntos",!1,"Eso es el vale cuatro."]]},{ch:8,title:"Ya sabés jugar al truco",shot:qi,set:d(g),end:!0,cheer:!0,text:"Lo que falta se aprende jugando: cuándo cantar, cuándo callarse y cuándo mentir. Si te trabás con las cartas, volvé a mirar el orden."}],S=B=>$=>B?.forEach(j=>j.do?.($)),k=()=>({mine:[],rival:[],played:[],spread:[],score:[0,0],open:!1});function z(B,$){const j=k();for(let Z=0;Z<=B;Z++){const de=O[Z];de.set?.(j),de.task&&(Z<B||$)&&(S(de.task.turns)(j),de.task.after?.(j))}return j}function J(B){const $=z(B-1,!0),j=O[B];return j.before?j.before($):j.turns.some(Z=>Z.do)||j.set?.($),$}return{steps:O,stateAt:z,beforeTurns:J,check:{envido:$x,falta:Qx,flor:Kx,winner:Jx},showcase:()=>({...k(),mine:["1b","1e","7o"],rival:["?a","?b","?c"],played:[[1,"12c",0],[0,"3o",0]],score:[7,4]})}}const ch=["dorso","1b","1e","7o","12c","3o","2b","5c","7e"].map(n=>`truco-${n}`);function nM({scene:n,tapCards:e,tween:t,wake:i,shades:s,shoot:r,setTags:a}){document.body.classList.add("truco"),document.title="Truco en 3D · Isla Seis",document.querySelector("#scene").setAttribute("aria-label","Mesa en 3D con cartas españolas y fósforos para anotar.");const{root:o,stage:l}=qx({tween:t,wake:i,shades:s}),c=tM();n.add(o),e({w:5.8,h:8.8});const u={chapters:jx,key:"truco-paso-1",name:"Truco",wait:900,intro:"Aprendé truco argentino jugando: qué carta gana, cuándo cantar y cómo mentir. Mano a mano, paso por paso.",home:{x:0,z:1,w:27,h:42,phi:.62,th:-.16},free:{label:"Ver el orden de las cartas",go:c.steps.findIndex(f=>f.id==="orden")},score:(f,d)=>f.ch<2||f.ch>6?"":`Vos ${d.score[0]} · Rival ${d.score[1]}`};return{guide:ah({game:u,tutorial:c,stage:l,shoot:r,setTags:a,setFree:()=>{}}),tutorial:c,stage:l,root:o,ahead:[...new Set(c.steps.flatMap((f,d)=>{const h=c.stateAt(d,!0);return[...h.mine,...h.rival,...h.played.map(g=>g[1]),...h.spread.map(g=>g.id)]}))].filter(f=>f[0]!=="?").map(f=>({ready:()=>hi(`truco-${f}`).userData.ready,make:()=>l.mesh(f)}))}}const Ha=90,iM=Wt*5.5*Math.cos(Math.PI/6),sM=(n,e)=>Math.max(Math.abs(e),Math.abs(n*.866+e/2),Math.abs(n*.866-e/2))<iM;function rM(n,e){const t=new Ks(1,1).rotateX(-Math.PI/2),i=new Ao(new Float32Array(Ha),1);t.setAttribute("dark",i);const s=new ui({transparent:!0,depthWrite:!1,vertexShader:"attribute float dark; varying float k; varying vec2 p; void main() { k = dark; p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying float k; varying vec2 p; void main() { vec2 q = p * p; float d = 1.0 - smoothstep( 0.1, 1.0, sqrt( q.x * q.x + q.y * q.y ) ); gl_FragColor = vec4( 0.05, 0.025, 0.01, d * k ); }"}),r=new Eu(t,s,Ha);r.frustumCulled=!1,r.renderOrder=20,r.count=0,n.add(r);const a=new Set,o=new Set,l=new V,c=new ct,u=new on,f=new V,d=new V(0,1,0);let h=!1,g=0;const b=()=>{for(const m of o)m.castShadow=!0,a.delete(m);o.clear(),h=!1};return{lift(m){o.delete(m),!a.has(m)&&(a.add(m),m.castShadow=!1,h=!0)},drop(m){a.has(m)&&o.add(m)},settle:b,tick(m){let p=h;o.size&&(o.size===a.size||m-g>260)&&(p=!0),p&&(b(),g=m);let v=0;for(const C of a){if(!C.visible||v>=Ha)continue;C.geometry.boundingBox||C.geometry.computeBoundingBox();const x=C.geometry.boundingBox;C.getWorldPosition(l);const I=e&&sM(l.x,l.z)?e:0,y=Math.max(0,l.y-I),_=1.25+y*.05;f.set((x.max.x-x.min.x)*C.scale.x*_,1,(x.max.z-x.min.z)*C.scale.z*_),l.set(l.x+y*.2,I+.03,l.z+y*.23),r.setMatrixAt(v,c.compose(l,u.setFromAxisAngle(d,C.rotation.y),f)),i.array[v++]=.62*(1-Math.min(.72,y/11))}return(r.count||v)&&(r.count=v,r.instanceMatrix.needsUpdate=i.needsUpdate=!0),p}}}const Es=n=>document.querySelector(n),Bt=matchMedia("(max-width: 760px), (pointer: coarse)").matches,Lr=matchMedia("(prefers-reduced-motion: reduce)").matches,Zi=(n,e,t)=>new V(n,e,t),uh={catan:[Wx,oh],truco:[nM,ch]};let $c=performance.now();const kt=async()=>{performance.now()-$c<24||(await new Promise(n=>{const e=setTimeout(n,40);requestAnimationFrame(()=>{clearTimeout(e),setTimeout(n)})}),$c=performance.now())},uM=async()=>{if(await Ds(Zt.wood(Bt)),await cl(),!navigator.connection?.saveData){for(const[,n]of Object.values(uh))await Ds(n);await oM(),Us!=="catan"&&await Ds(rx("truco-"))}},aM=["Titulo",'"Instrument Sans Variable"'],hh=()=>Promise.all(aM.map(n=>document.fonts.load(`400 40px ${n}`,"Aá8")));let Us=null,Ki=null;const dh=(n=()=>{})=>(Ki??={tell:n,done:(async()=>{await hh(),await kt();const e=Vx(Bt);return await kt(),await Zt.pieces(e.set.root,{parts:e,small:Bt,game:"catan",breathe:t=>(Ki.tell(t),kt())}),e})()},Ki.tell=n,Ki.done);async function oM(){const{renderer:n,scene:e}=await cl();if(Us)return;const{root:t}=(await dh()).set,i=new Kt(32,1,4,500);i.position.set(0,90,60),i.lookAt(0,0,0);for(const r of[...oh,...ch]){if(await kt(),Us)return;n.initTexture(hi(r))}await n.compileAsync(t,i,e);const s=[...t.children];for(let r=0;r<s.length;r+=6){if(await kt(),Us)return;const a=[],o=new Set(s.slice(r,r+6));for(const l of s)a.push([l,"visible",l.visible]),l.visible=o.has(l);for(const l of o)l.traverse(c=>{a.push([c,"frustumCulled",c.frustumCulled]),c.frustumCulled=!1});e.add(t),n.setPixelRatio(1),n.setSize(64,64,!1),n.shadowMap.needsUpdate=!0,n.render(e,i),e.remove(t);for(const[l,c,u]of a)l[c]=u}}function lM(){Ki?.done.then(({set:n})=>n.root.traverse(e=>{e.geometry?.dispose();for(const t of[e.material].flat())t?.map?.dispose()}),()=>{}),Ki=null}let cM=null;const cl=()=>cM??=(async()=>{await kt();const n=new C_({canvas:Es("#scene"),antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ws,n.shadowMap.autoUpdate=!1,n.toneMapping=Ho;const e=new Mu;await kt();const t=new qs(n);e.environment=t.fromScene(new W_,.04).texture,await kt();const i=new nt(new Ys(112,4,92,4,1.4),void 0);return i.position.y=-2,i.receiveShadow=!0,e.add(i),Zt.scene({scene:e,renderer:n,table:i,small:Bt}),await kt(),await Ds(Zt.wood(Bt)),n.initTexture(i.material.map),await kt(),{renderer:n,scene:e}})();async function hM(n,e,t){const[i,s]=uh[n];Us=n,n!=="catan"&&lM();let r=0;const a=G=>e(r=Math.max(r,G)),o=Ds([...Zt.wood(Bt),...s],G=>a(.05+G*.35));o.catch(()=>{}),await hh();const{renderer:l,scene:c}=await cl(),u=n==="catan"?await dh(G=>a(.4+G*.35)):null;Zt.play(n);const f=rM(c,n==="catan"?Rn:0),d=new Kt(32,1,4,500),h=new L_(d,l.domElement);Object.assign(h,{enableDamping:!Lr,minDistance:11,maxDistance:230,maxPolarAngle:Bt?1.2:1.45,zoomToCursor:!0,rotateSpeed:Bt?.45:.7}),h.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN};const g=Bt?.24:.12,b=()=>Math.min(devicePixelRatio,Bt?2:1.5),m=Bt?.5:.85;let p=1,v=0,C=0,x=0,I=0,y=!1,_=!1,M=24,L=null,w=0;function N(G){Math.abs(G-v)<.01||(v=G,l.setPixelRatio(G),l.setSize(innerWidth,innerHeight,!1),J())}function D(G){const Y=G-C;if(C=G,!(Y>250)){if(L){if(++L.n>4&&(L.sum+=Y),L.n<16)return;const oe=L.sum/12;oe>L.was*.85&&(p=L.level,M=oe*1.5),L=null,x=I=0;return}Y>M?(x+=1,I=0,w+=Y):(I++,x=Math.max(0,x-.5),x||(w=0)),x>=10&&p>m&&(L={n:0,sum:0,was:Math.min(w/10,60),level:p},p=Math.max(m,p*.82),x=I=w=0),I>1500&&p<1&&(p=Math.min(1,p*1.12),I=0)}}let A=4;const P=(G=4)=>A=Math.max(A,G),T=new Set,O=G=>G<.5?8*G**4:1-Math.pow(-2*G+2,4)/2,S=(G,Y,oe=0,F=!0)=>new Promise(ie=>{T.add({t0:performance.now()+(Lr?0:oe),ms:Lr?1:G,fn:Y,done:ie,moves:F})});h.addEventListener("change",()=>P());const k=Es("#lesson");let z=0;function J(){l.setScissorTest(z>0),l.setScissor(0,z,innerWidth,innerHeight-z)}new ResizeObserver(()=>{z=k.hidden||k.classList.contains("indexing")?0:Math.max(0,k.offsetHeight-11*parseFloat(getComputedStyle(document.documentElement).fontSize)-8),J(),P()}).observe(k);let B=null,$=!1;const j={x:0,y:0};function Z(){const G=innerWidth,Y=innerHeight;if(k.hidden)return{x:0,y:0,w:G,h:Y};const oe=k.getBoundingClientRect();return qn()?{x:0,y:46,w:G,h:Math.max(140,oe.top-18)}:oe.width>G*.7?{x:0,y:0,w:G,h:Math.max(120,oe.top)}:{x:oe.right,y:0,w:G-oe.right,h:Y}}const de=()=>d.setViewOffset(innerWidth,innerHeight,-j.x,-j.y,innerWidth,innerHeight);function Se(G,Y){const oe=Z(),F=Math.tan(d.fov*Math.PI/360);return Math.max(Y/2/F*(innerHeight/oe.h),G/2/(F*d.aspect)*(innerWidth/oe.w))}function be(G,Y,oe=1100){const F=d.position.clone(),ie=h.target.clone(),ee=Zt.lamp().clone(),ve=B={},pe=new Ls().setFromVector3(F.clone().sub(ie)),_e=new Ls().setFromVector3(G.clone().sub(Y)),Ne=Math.atan2(Math.sin(_e.theta-pe.theta),Math.cos(_e.theta-pe.theta)),Xe=Z(),Me={...j},ke={x:Xe.x+Xe.w/2-innerWidth/2,y:Xe.y+Xe.h/2-innerHeight/2};return S(oe,Ye=>{if(B!==ve)return;const Ae=O(Ye);j.x=Me.x+(ke.x-Me.x)*Ae,j.y=Me.y+(ke.y-Me.y)*Ae,de(),ee.distanceTo(Y)>.5&&($=Ye===1,Zt.light(ee.x+(Y.x-ee.x)*Ae,ee.z+(Y.z-ee.z)*Ae)),h.target.lerpVectors(ie,Y,Ae),d.position.setFromSpherical(new Ls(pe.radius+(_e.radius-pe.radius)*Ae,pe.phi+(_e.phi-pe.phi)*Ae,pe.theta+Ne*Ae)).add(h.target),Ye===1&&(B=null)},0,!1)}const ce=l.domElement;let Ee=null;ce.addEventListener("pointerdown",G=>{Ee=[G.clientX,G.clientY],_=!0}),ce.addEventListener("pointermove",G=>{Ee&&Math.hypot(G.clientX-Ee[0],G.clientY-Ee[1])>8&&(B=null)});for(const G of["pointerup","pointercancel"])addEventListener(G,()=>{Ee=null,_=!1});ce.addEventListener("wheel",()=>B=null,{passive:!0});let ue=null,H=null;function Q(G,Y){ue=G;const{x:oe,z:F,w:ie,h:ee,phi:ve=.5,th:pe=0}=Zt.shot(G),_e=Zi(oe,0,F),Ne=qn()&&G.m?Se(ie,ee*Math.cos(ve)+3):Se(ie*1.06,(ee*Math.cos(ve)+3)*1.1);return K(),H={pos:Zi(0,0,0).setFromSphericalCoords(Ne,ve,pe).add(_e),t:_e,d:Ne,th:pe},be(H.pos,_e,Zt.ms(Y))}function K(){Object.assign(h,{minDistance:6,maxDistance:230,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0})}function W(){if(!H||B||ft?.on())return;Object.assign(h,{minDistance:H.d*.4,maxDistance:H.d*1.5,minAzimuthAngle:H.th-.9,maxAzimuthAngle:H.th+.9});const G=h.target,Y=H.d*.32,oe=yi.clamp(G.x,H.t.x-Y,H.t.x+Y)-G.x,F=yi.clamp(G.z,H.t.z-Y,H.t.z+Y)-G.z;(oe||F)&&(G.x+=oe,G.z+=F,d.position.x+=oe,d.position.z+=F)}const re=Es("#center");let le=!1;re.addEventListener("click",()=>Q(ue,700));function he(){const G=!!H&&!B&&(d.position.distanceTo(H.pos)>H.d*.07||h.target.distanceTo(H.t)>H.d*.05);G!==le&&(le=G,re.classList.toggle("on",G),re.tabIndex=G?0:-1,G&&(re.style.top=`${(k.hidden?Es(".dock").getBoundingClientRect().top+40:Z().h)-30}px`))}const ge=Es("#tags"),Ie=Zi(0,0,0);let ye=[];function Be(G){ge.replaceChildren(),ye=G.map(Y=>{const oe=document.createElement(Y.onTap?"button":"span");return oe.className=Y.onTap?"spot":Y.voice?`voice ${Y.voice}`:Y.no?"tag no":Y.sum?"tag sum":Y.big?"tag big":"tag",Y.mark&&(oe.classList.add("mark"),oe.textContent=Y.mark),Y.onTap?(oe.setAttribute("aria-label",Y.name),oe.addEventListener("click",()=>Y.onTap(oe))):oe.textContent=Y.text,ge.append(oe),{el:oe,pos:Zi(Y.pos.x,Y.pos.y,Y.pos.z),tap:!!Y.onTap,label:!Y.onTap&&!Y.voice&&!Y.no}});for(const Y of ye)Y.label&&(Y.w=Y.el.offsetWidth,Y.h=Y.el.offsetHeight);He(),P()}function He(){const G=[];for(const Y of ye){Ie.copy(Y.pos).project(d);let oe=(Ie.x+1)/2*innerWidth,F=(1-Ie.y)/2*innerHeight;if(Y.label){const ie=Y.w/2+6;oe>0&&oe<innerWidth&&(oe=Math.max(ie,Math.min(innerWidth-ie,oe)));for(const ee of G)Math.abs(ee.x-oe)<(ee.w+Y.w)/2+4&&Math.abs(ee.y-F)<(ee.h+Y.h)/2+3&&(F=ee.y+(ee.h+Y.h)/2+3);G.push({x:oe,y:F,w:Y.w,h:Y.h})}Y.el.style.translate=`${oe}px ${F}px`}}function je({w:G,h:Y}){const oe=l.domElement,F=new Gu,ie=new En(Zi(0,1,0),-.6),ee=Zi(0,0,0);let ve=null;oe.addEventListener("pointerdown",pe=>ve=[pe.clientX,pe.clientY]),oe.addEventListener("pointerup",pe=>{!ve||Math.hypot(pe.clientX-ve[0],pe.clientY-ve[1])>8||(F.setFromCamera(new me(pe.clientX/innerWidth*2-1,1-pe.clientY/innerHeight*2),d),F.ray.intersectPlane(ie,ee)&&ye.find(_e=>_e.tap&&Math.abs(ee.x-_e.pos.x)<G/2&&ee.z<_e.pos.z+1&&ee.z>_e.pos.z-Y)?.el.click())})}const{guide:X,explorer:ft,ahead:Ke=[],...at}=i({built:u,tapCards:je,scene:c,small:Bt,tween:S,shades:f,wake:P,shoot:Q,setTags:Be,camera:d,controls:h,canvas:l.domElement,flying:()=>B});addEventListener("keydown",G=>ft?.on()?ft.key(G):X.key(G)),await kt(),u||await Zt.pieces(at.root||at.set.root,{parts:at,small:Bt,game:n,breathe:G=>(a(.4+G*.35),kt())}),await o,a(.78);function Te(){d.aspect=innerWidth/innerHeight,de(),v=0,N(b()*p),J(),P()}let mt=[innerWidth,innerHeight];addEventListener("resize",()=>{Te(),le=!1,re.classList.remove("on"),!(innerWidth===mt[0]&&Math.abs(innerHeight-mt[1])<90)&&(mt=[innerWidth,innerHeight],ft?.on()?ft.reframe():X.reframe())}),Te(),h.target.set(0,0,4),d.position.set(-30,130,90),h.update(),l.shadowMap.needsUpdate=!0;let Ge=0,Ve=0;const U=G=>{h.dampingFactor=1-Math.pow(1-g,Math.min(G-Ge,50)/16.7),Ge=G,ft?.tick();let Y=!1,oe=!1;for(const ie of[...T]){if(G<ie.t0)continue;const ee=Math.min(1,(G-ie.t0)/ie.ms);ie.fn(ee),ie.moves===!0&&(Y=!0,oe||=ee===1),ee===1&&(T.delete(ie),ie.done())}(f.tick(G)||oe||$||Y&&G-Ve>(Bt?32:24))&&(l.shadowMap.needsUpdate=!0,Ve=G,$=!1),T.size&&P(),W(),h.update();const F=h.target;if(F.set(yi.clamp(F.x,-48,48),yi.clamp(F.y,0,4),yi.clamp(F.z,-40,40)),A>0)A--,y=!1,D(G),N(b()*p);else if(!y&&!_&&G-C>(Bt?450:160)){if(y=!0,p===1||b()*p>=.99)return;N(b())}else return;l.render(c,d),He(),he()},E="volver-al-paso";ce.addEventListener("webglcontextlost",()=>{try{sessionStorage.setItem(E,X.at())}catch{}}),ce.addEventListener("webglcontextrestored",()=>location.reload());async function te(){const G=[],Y=[],oe=new Set;c.traverse(ie=>{if(!ie.isLight&&(ie.visible||(G.push(ie),ie.visible=!0),!!ie.material)){ie.frustumCulled&&(Y.push(ie),ie.frustumCulled=!1);for(const ee of[ie.material].flat())for(const ve in ee)ee[ve]?.isTexture&&ee[ve].image&&oe.add(ee[ve])}});let F=0;for(const ie of oe)l.initTexture(ie),a(.78+.12*(++F/oe.size)),await kt();await l.compileAsync(c,d),a(.95),await kt(),l.shadowMap.needsUpdate=!0,l.render(c,d);for(const ie of G)ie.visible=!1;for(const ie of Y)ie.frustumCulled=!0;l.shadowMap.needsUpdate=!0}async function xe(){const G=l.getContext(),Y=new Uint8Array(4),oe=async pe=>{N(b()*pe);let _e=1/0;for(let Ne=0;Ne<4;Ne++){await kt();const Xe=performance.now();l.render(c,d),G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,Y),Ne&&(_e=Math.min(_e,performance.now()-Xe))}return _e},F=await oe(.5),ie=await oe(1),ee=7.5,ve=ie<=ee?1:Math.sqrt(Math.max(0,.25+.75*(ee-F)/Math.max(.1,ie-F)));p=Math.min(1,Math.max(Bt?1.4/b():m,ve)),p>.93&&(p=1),N(b()*p)}Zt.enter({camera:d,controls:h}),X.home();for(const G of[...T])G.moves&&(T.delete(G),G.fn(1),G.done());const fe=Zt.zoom({camera:d,tween:S,applyOffset:de});f.settle(),await te(),await xe(),a(1),l.shadowMap.needsUpdate=!0,l.render(c,d),await t,await kt(),document.body.classList.add("ready"),await new Promise(G=>setTimeout(G,Lr?0:420));for(const G of T)G.t0=Math.max(G.t0,performance.now());fe(),l.setAnimationLoop(U);let we=-1;try{we=+(sessionStorage.getItem(E)??-1),sessionStorage.removeItem(E)}catch{}we>=0&&X.go(we);for(const G of Ke)G.ready().then(()=>{G.done=!0},()=>{});const Re=setInterval(()=>{if(!Ke.length)return clearInterval(Re);if(A>0||T.size||_)return;const G=Ke.findIndex(oe=>oe.done);if(G<0)return;const Y=Ke.splice(G,1)[0].make();for(const oe of[Y.material].flat())oe.map?.image&&l.initTexture(oe.map)},60)}export{uM as preload,hM as start};
