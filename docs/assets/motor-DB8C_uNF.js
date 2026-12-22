const Ki={ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ph=0,bl=1,mh=2,Es=1,gh=2,Ms=3,Ei=0,qt=1,Tn=2,Ji=0,ws=1,El=2,wl=3,Tl=4,_h=5,Zi=100,vh=101,xh=102,Mh=103,Sh=104,yh=200,bh=201,Eh=202,wh=203,Yc=204,Zc=205,Th=206,Ah=207,Rh=208,Ch=209,Ph=210,Lh=211,Dh=212,Ih=213,Nh=214,Ga=0,Ha=1,Va=2,Ns=3,Wa=4,Xa=5,qa=6,Ya=7,Xr=0,Uh=1,Oh=2,Yn=0,$c=1,Kc=2,Jc=3,ko=4,Qc=5,jc=6,eu=7,tu=300,ts=301,Us=302,jr=303,ea=304,Fr=1e3,Vn=1001,zr=1002,Dt=1003,Fh=1004,Qs=1005,jt=1006,ta=1007,ai=1008,an=1009,nu=1010,iu=1011,Os=1012,Go=1013,Dn=1014,_n=1015,In=1016,Ho=1017,Vo=1018,ns=1020,su=35902,ru=35899,au=1021,ou=1022,Cn=1023,li=1026,oi=1027,Wo=1028,Xo=1029,wi=1030,qo=1031,Yo=1033,Cr=33776,Pr=33777,Lr=33778,Dr=33779,Za=35840,$a=35841,Ka=35842,Ja=35843,Qa=36196,ja=37492,eo=37496,to=37488,no=37489,Br=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,uo=37814,ho=37815,fo=37816,po=37817,mo=37818,go=37819,_o=37820,vo=37821,xo=36492,Mo=36494,So=36495,yo=36283,bo=36284,kr=36285,Eo=36286,zh=3200,Fs=0,Bh=1,An="",Kt="srgb",Gr="srgb-linear",Hr="linear",ht="srgb",na=7680,kh=519,Gh=512,Hh=513,Vh=514,lu=515,Wh=516,Xh=517,cu=518,uu=519,qh=35044,Al="300 es",vn=2e3,zs=2001;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zh(){const n=Vr("canvas");return n.style.display="block",n}const Rl={};function Cl(...n){const e="THREE."+n.shift();console.log(e,...n)}function hu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=hu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=hu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qi(...n){const e=n.join(" ");e in Rl||(Rl[e]=!0,We(...n))}function $h(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Kh={[Ga]:Ga,[Va]:qa,[Wa]:Wa,[Ns]:Xa,[Ha]:Ha,[qa]:Va,[Ya]:Ya,[Xa]:Ns};class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const Ts=Math.PI/180,is=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Zo(n,e){return(n%e+e)%e}function Jh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Qh(n,e,t){return n!==e?(t-n)/(e-n):0}function As(n,e,t){return(1-t)*n+t*e}function jh(n,e,t,i){return As(n,e,1-Math.exp(-t*i))}function ed(n,e=1){return e-Math.abs(Zo(n,e*2)-e)}function td(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function nd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function id(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sd(n,e){return n+Math.random()*(e-n)}function rd(n){return n*(.5-Math.random())}function ad(n){n!==void 0&&(Pl=n);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function od(n){return n*Ts}function ld(n){return n*is}function cd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ud(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function du(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hd(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),h=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*h,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(n,e){if(e.constructor===Float32Array)return n;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function pu(n,e){if(e.constructor===Float32Array)return n;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const yi={DEG2RAD:Ts,RAD2DEG:is,generateUUID:Ai,clamp:Je,euclideanModulo:Zo,mapLinear:Jh,inverseLerp:Qh,lerp:As,damp:jh,pingpong:ed,smoothstep:td,smootherstep:nd,randInt:id,randFloat:sd,randFloatSpread:rd,seededRandom:ad,degToRad:od,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:ud,floorPowerOfTwo:du,setQuaternionFromProperEuler:hd,normalize:pu,denormalize:fu},ll=class ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;let ge=ll;class on{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],h=r[a+1],_=r[a+2],b=r[a+3];if(d!==b||l!==f||c!==h||u!==_){let m=l*f+c*h+u*_+d*b;m<0&&(f=-f,h=-h,_=-_,b=-b,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),C=Math.sin(v);p=Math.sin(p*v)/C,o=Math.sin(o*v)/C,l=l*p+f*o,c=c*p+h*o,u=u*p+_*o,d=d*p+b*o}else{l=l*p+f*o,c=c*p+h*o,u=u*p+_*o,d=d*p+b*o;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],h=r[a+2],_=r[a+3];return e[t]=o*_+u*d+l*h-c*f,e[t+1]=l*_+u*f+c*d-o*h,e[t+2]=c*_+u*h+o*f-l*d,e[t+3]=u*_-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),h=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"YXZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"ZXY":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"ZYX":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"YZX":this._x=f*u*d+c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d-f*h*_;break;case"XZY":this._x=f*u*d-c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d+f*h*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let V=cl;const ia=new V,Ll=new on,ul=class ul{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],_=i[8],b=s[0],m=s[3],p=s[6],v=s[1],C=s[4],x=s[7],N=s[2],y=s[5],g=s[8];return r[0]=a*b+o*v+l*N,r[3]=a*m+o*C+l*y,r[6]=a*p+o*x+l*g,r[1]=c*b+u*v+d*N,r[4]=c*m+u*C+d*y,r[7]=c*p+u*x+d*g,r[2]=f*b+h*v+_*N,r[5]=f*m+h*C+_*y,r[8]=f*p+h*x+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,h=c*r-a*l,_=t*d+i*f+s*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/_;return e[0]=d*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=h*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sa.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ul.prototype.isMatrix3=!0;let qe=ul;const sa=new qe,Dl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:e,whitePoint:i,transfer:Hr,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}const it=dd();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pi;class fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pi===void 0&&(Pi=Vr("canvas")),Pi.width=e.width,Pi.height=e.height;const s=Pi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pd=0;class Ko{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let md=0;const aa=new V;class It extends di{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=Vn,s=Vn,r=jt,a=ai,o=Cn,l=an,c=It.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ai(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=tu;It.DEFAULT_ANISOTROPY=1;const hl=class hl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],_=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,x=(h+1)/2,N=(p+1)/2,y=(u+f)/4,g=(d+b)/4,M=(_+m)/4;return C>x&&C>N?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=y/i,r=g/i):x>N?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=y/s,r=M/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=g/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-_)*(m-_)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(d-b)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;let vt=hl;class gd extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ko(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends gd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class mu extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Wr=class Wr{constructor(e,t,i,s,r,a,o,l,c,u,d,f,h,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,h,_,b,m)}set(e,t,i,s,r,a,o,l,c,u,d,f,h,_,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=_,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,h=a*d,_=o*u,b=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+_*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=_+h*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,_=c*u,b=c*d;t[0]=f+b*o,t[4]=_*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-_,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,_=c*u,b=c*d;t[0]=f-b*o,t[4]=-a*d,t[8]=_+h*o,t[1]=h+_*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,h=a*d,_=o*u,b=o*d;t[0]=l*u,t[4]=_*c-h,t[8]=f*c+b,t[1]=l*d,t[5]=b*c+f,t[9]=h*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,_=o*l,b=o*c;t[0]=l*u,t[4]=b-f*d,t[8]=_*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+_,t[10]=f-b*d}else if(e.order==="XZY"){const f=a*l,h=a*c,_=o*l,b=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+b,t[5]=a*u,t[9]=h*d-_,t[2]=_*d-h,t[6]=o*u,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,xd)}lookAt(e,t,i){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Jn.crossVectors(i,en),Jn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Jn.crossVectors(i,en)),Jn.normalize(),js.crossVectors(en,Jn),s[0]=Jn.x,s[4]=js.x,s[8]=en.x,s[1]=Jn.y,s[5]=js.y,s[9]=en.y,s[2]=Jn.z,s[6]=js.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],_=i[2],b=i[6],m=i[10],p=i[14],v=i[3],C=i[7],x=i[11],N=i[15],y=s[0],g=s[4],M=s[8],L=s[12],T=s[1],U=s[5],I=s[9],A=s[13],D=s[2],w=s[6],F=s[10],S=s[14],B=s[3],P=s[7],k=s[11],Z=s[15];return r[0]=a*y+o*T+l*D+c*B,r[4]=a*g+o*U+l*w+c*P,r[8]=a*M+o*I+l*F+c*k,r[12]=a*L+o*A+l*S+c*Z,r[1]=u*y+d*T+f*D+h*B,r[5]=u*g+d*U+f*w+h*P,r[9]=u*M+d*I+f*F+h*k,r[13]=u*L+d*A+f*S+h*Z,r[2]=_*y+b*T+m*D+p*B,r[6]=_*g+b*U+m*w+p*P,r[10]=_*M+b*I+m*F+p*k,r[14]=_*L+b*A+m*S+p*Z,r[3]=v*y+C*T+x*D+N*B,r[7]=v*g+C*U+x*w+N*P,r[11]=v*M+C*I+x*F+N*k,r[15]=v*L+C*A+x*S+N*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],_=e[3],b=e[7],m=e[11],p=e[15],v=l*h-c*f,C=o*h-c*d,x=o*f-l*d,N=a*h-c*u,y=a*f-l*u,g=a*d-o*u;return t*(b*v-m*C+p*x)-i*(_*v-m*N+p*y)+s*(_*C-b*N+p*g)-r*(_*x-b*y+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],_=e[12],b=e[13],m=e[14],p=e[15],v=t*o-i*a,C=t*l-s*a,x=t*c-r*a,N=i*l-s*o,y=i*c-r*o,g=s*c-r*l,M=u*b-d*_,L=u*m-f*_,T=u*p-h*_,U=d*m-f*b,I=d*p-h*b,A=f*p-h*m,D=v*A-C*I+x*U+N*T-y*L+g*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/D;return e[0]=(o*A-l*I+c*U)*w,e[1]=(s*I-i*A-r*U)*w,e[2]=(b*g-m*y+p*N)*w,e[3]=(f*y-d*g-h*N)*w,e[4]=(l*T-a*A-c*L)*w,e[5]=(t*A-s*T+r*L)*w,e[6]=(m*x-_*g-p*C)*w,e[7]=(u*g-f*x+h*C)*w,e[8]=(a*I-o*T+c*M)*w,e[9]=(i*T-t*I-r*M)*w,e[10]=(_*y-b*x+p*v)*w,e[11]=(d*x-u*y-h*v)*w,e[12]=(o*L-a*U-l*M)*w,e[13]=(t*U-i*L+s*M)*w,e[14]=(b*C-_*N-m*v)*w,e[15]=(u*N-d*C+f*v)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,h=r*u,_=r*d,b=a*u,m=a*d,p=o*d,v=l*c,C=l*u,x=l*d,N=i.x,y=i.y,g=i.z;return s[0]=(1-(b+p))*N,s[1]=(h+x)*N,s[2]=(_-C)*N,s[3]=0,s[4]=(h-x)*y,s[5]=(1-(f+p))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(_+C)*g,s[9]=(m-v)*g,s[10]=(1-(f+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);const c=1/a,u=1/o,d=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=vn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let _,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===vn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===zs)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),h=-(i+s)/(i-s);let _,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===vn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===zs)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wr.prototype.isMatrix4=!0;let ct=Wr;const Li=new V,fn=new ct,vd=new V(0,0,0),xd=new V(1,1,1),Jn=new V,js=new V,en=new V,Nl=new ct,Ul=new on;class xn{constructor(e=0,t=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Md=0;const Ol=new V,Di=new on,On=new ct,er=new V,us=new V,Sd=new V,yd=new on,Fl=new V(1,0,0),zl=new V(0,1,0),Bl=new V(0,0,1),kl={type:"added"},bd={type:"removed"},Ii={type:"childadded",child:null},oa={type:"childremoved",child:null};class Nt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new V,t=new xn,i=new on,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?er.copy(e):er.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(us,er,this.up):On.lookAt(er,us,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(On),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new V(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ed={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&f>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ca(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Zo(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ca(a,r,e+1/3),this.g=ca(a,r,e),this.b=ca(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return it.workingToColorSpace(Bt.copy(this),e),Math.round(Je(Bt.r*255,0,255))*65536+Math.round(Je(Bt.g*255,0,255))*256+Math.round(Je(Bt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Kt){it.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,s=Bt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(tr);const i=As(Qn.h,tr.h,t),s=As(Qn.s,tr.s,t),r=As(Qn.l,tr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ze;Ze.NAMES=gu;class _u extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new V,Fn=new V,ua=new V,zn=new V,Ni=new V,Ui=new V,Gl=new V,ha=new V,da=new V,fa=new V,pa=new vt,ma=new vt,ga=new vt;class gn{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),Fn.subVectors(i,t),ua.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Fn),l=pn.dot(ua),c=Fn.dot(Fn),u=Fn.dot(ua),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,i),ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),Fn.subVectors(e,t),pn.cross(Fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,i),Ui.subVectors(r,i),ha.subVectors(e,i);const l=Ni.dot(ha),c=Ui.dot(ha);if(l<=0&&c<=0)return t.copy(i);da.subVectors(e,s);const u=Ni.dot(da),d=Ui.dot(da);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ni,a);fa.subVectors(e,r);const h=Ni.dot(fa),_=Ui.dot(fa);if(_>=0&&h<=_)return t.copy(r);const b=h*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ui,o);const m=u*_-h*d;if(m<=0&&d-u>=0&&h-_>=0)return Gl.subVectors(r,s),o=(d-u)/(d-u+(h-_)),t.copy(s).addScaledVector(Gl,o);const p=1/(m+b+f);return a=b*p,o=f*p,t.copy(i).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nr.copy(i.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),ir.subVectors(this.max,hs),Oi.subVectors(e.a,hs),Fi.subVectors(e.b,hs),zi.subVectors(e.c,hs),jn.subVectors(Fi,Oi),ei.subVectors(zi,Fi),_i.subVectors(Oi,zi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-_i.z,_i.y,jn.z,0,-jn.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!_a(t,Oi,Fi,zi,ir)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,Oi,Fi,zi,ir))?!1:(sr.crossVectors(jn,ei),t=[sr.x,sr.y,sr.z],_a(t,Oi,Fi,zi,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,nr=new fi,Oi=new V,Fi=new V,zi=new V,jn=new V,ei=new V,_i=new V,hs=new V,ir=new V,sr=new V,vi=new V;function _a(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const St=new V,rr=new ge;let wd=0;class un extends di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}}class vu extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xu extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Td=new fi,ds=new V,va=new V;class qs{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Td.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(va)),this.expandByPoint(ds.copy(e.center).sub(va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ad=0;const ln=new ct,xa=new Nt,Bi=new V,tn=new fi,fs=new fi,Rt=new V;class Ut extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?xu:vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return xa.lookAt(e),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(tn.min,fs.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,fs.max),tn.expandByPoint(Rt)):(tn.expandByPoint(fs.min),tn.expandByPoint(fs.max))}tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Rt.add(Bi)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new V,l[L]=new V;const u=new V,d=new V,f=new V,h=new ge,_=new ge,b=new ge,m=new V,p=new V;function v(L,T,U){c[L]=c[T]=c[U]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,U),h.fromBufferAttribute(r,L),_.fromBufferAttribute(r,T),b.fromBufferAttribute(r,U),d.sub(u),f.sub(u),_.sub(h),b.sub(h);const I=1/(_.x*b.y-b.x*_.y);isFinite(I)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(I),p.copy(f).multiplyScalar(_.x).addScaledVector(d,-b.x).multiplyScalar(I),o[L].add(m),o[T].add(m),o[U].add(m),l[L].add(p),l[T].add(p),l[U].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,T=C.length;L<T;++L){const U=C[L],I=U.start,A=U.count;for(let D=I,w=I+A;D<w;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new V,N=new V,y=new V,g=new V;function M(L){y.fromBufferAttribute(s,L),g.copy(y);const T=o[L];x.copy(T),x.sub(y.multiplyScalar(y.dot(T))).normalize(),N.crossVectors(g,T);const I=N.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,I)}for(let L=0,T=i.count;L<T;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,h=e.count;f<h;f+=3){const _=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?h=l[b]*o.data.stride+o.offset:h=l[b]*u;for(let p=0;p<u;p++)f[_++]=c[h++]}return new un(f,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ma=new V,Rd=new V,Cd=new qe;class En{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ma.subVectors(i,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ma),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cd.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Pd=0;class Ri extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=ws,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new En().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const kn=new V,Sa=new V,ar=new V,or=new V;class Qo{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sa.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),or.copy(this.origin).sub(Sa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=or.dot(this.direction),l=-or.dot(ar),c=or.lengthSq(),u=Math.abs(1-a*a);let d,f,h,_;if(u>0)if(d=a*l-o,f=a*o-l,_=r*u,d>=0)if(f>=-_)if(f<=_){const b=1/u;d*=b,f*=b,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sa).addScaledVector(ar,f),h}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);const i=kn.dot(this.direction),s=kn.dot(kn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,_=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,C=i.z-a.z,x=Math.abs(l),N=Math.abs(c),y=Math.abs(u);let g,M,L,T,U,I,A,D,w,F,S,B;if(x>=N&&x>=y?(L=l,I=d,w=_,B=p,l>=0?(g=c,M=u,T=f,U=h,A=b,D=m,F=v,S=C):(g=u,M=c,T=h,U=f,A=m,D=b,F=C,S=v)):N>=y?(L=c,I=f,w=b,B=v,c>=0?(g=u,M=l,T=h,U=d,A=m,D=_,F=C,S=p):(g=l,M=u,T=d,U=h,A=_,D=m,F=p,S=C)):(L=u,I=h,w=m,B=C,u>=0?(g=l,M=c,T=d,U=f,A=_,D=b,F=p,S=v):(g=c,M=l,T=f,U=d,A=b,D=_,F=v,S=p)),L===0)return null;const P=g/L,k=M/L,Z=1/L,ie=T-P*I,ae=U-k*I,J=A-P*w,pe=D-k*w,Ee=F-P*B,fe=S-k*B,he=Ee*pe-fe*J,we=ie*fe-ae*Ee,ce=J*ae-pe*ie;if(s){if(he<0||we<0||ce<0)return null}else if((he<0||we<0||ce<0)&&(he>0||we>0||ce>0))return null;const H=he+we+ce;if(H===0)return null;const K=Z*(he*I+we*w+ce*B);return(H>0?K<0:K>0)?null:this.at(K/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ld extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hl=new ct,xi=new Qo,lr=new qs,Vl=new V,cr=new V,ur=new V,hr=new V,ya=new V,dr=new V,Wl=new V,fr=new V;class nt extends Nt{constructor(e=new Ut,t=new Ld){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(ya.fromBufferAttribute(d,e),a?dr.addScaledVector(ya,u):dr.addScaledVector(ya.sub(t),u))}t.add(dr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(lr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(lr,Vl)===null||xi.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Hl.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Hl),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){const m=f[_],p=a[m.materialIndex],v=Math.max(m.start,h.start),C=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=v,N=C;x<N;x+=3){const y=o.getX(x),g=o.getX(x+1),M=o.getX(x+2);s=pr(this,p,e,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let m=_,p=b;m<p;m+=3){const v=o.getX(m),C=o.getX(m+1),x=o.getX(m+2);s=pr(this,a,e,i,c,u,d,v,C,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){const m=f[_],p=a[m.materialIndex],v=Math.max(m.start,h.start),C=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=v,N=C;x<N;x+=3){const y=x,g=x+1,M=x+2;s=pr(this,p,e,i,c,u,d,y,g,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),b=Math.min(l.count,h.start+h.count);for(let m=_,p=b;m<p;m+=3){const v=m,C=m+1,x=m+2;s=pr(this,a,e,i,c,u,d,v,C,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Dd(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;fr.copy(o),fr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(fr);return c<t.near||c>t.far?null:{distance:c,point:fr.clone(),object:n}}function pr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,cr),n.getVertexPosition(l,ur),n.getVertexPosition(c,hr);const u=Dd(n,e,t,i,cr,ur,hr,Wl);if(u){const d=new V;gn.getBarycoord(Wl,cr,ur,hr,d),s&&(u.uv=gn.getInterpolatedAttribute(s,o,l,c,d,new ge)),r&&(u.uv1=gn.getInterpolatedAttribute(r,o,l,c,d,new ge)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new V,materialIndex:0};gn.getNormal(cr,ur,hr,f.normal),u.face=f,u.barycoord=d}return u}class Mu extends It{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Dt,u=Dt,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wo extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ki=new ct,Xl=new ct,mr=[],ql=new fi,Id=new ct,ps=new nt,ms=new qs;class Su extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Id)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),ql.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),ms.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(i),e.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),Xl.multiplyMatrices(i,ki),ps.matrixWorld=Xl,ps.raycast(e,mr);for(let a=0,o=mr.length;a<o;a++){const l=mr[a];l.instanceId=r,l.object=this,t.push(l)}mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mu(new Float32Array(s*this.count),s,this.count,Wo,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mi=new qs,Nd=new ge(.5,.5),gr=new V;class Bs{constructor(e=new En,t=new En,i=new En,s=new En,r=new En,a=new En){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],_=r[8],b=r[9],m=r[10],p=r[11],v=r[12],C=r[13],x=r[14],N=r[15];if(s[0].setComponents(c-a,h-u,p-_,N-v).normalize(),s[1].setComponents(c+a,h+u,p+_,N+v).normalize(),s[2].setComponents(c+o,h+d,p+b,N+C).normalize(),s[3].setComponents(c-o,h-d,p-b,N-C).normalize(),i)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,h-f,p-m,N-x).normalize();else if(s[4].setComponents(c-l,h-f,p-m,N-x).normalize(),t===vn)s[5].setComponents(c+l,h+f,p+m,N+x).normalize();else if(t===zs)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Nd.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(gr.x=s.normal.x>0?e.max.x:e.min.x,gr.y=s.normal.y>0?e.max.y:e.min.y,gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yl=new ct;class jo{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(Yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new jo().copy(this)}}class yu extends It{constructor(e=[],t=ts,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ud extends It{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss extends It{constructor(e,t,i=Dn,s,r,a,o=Dt,l=Dt,c,u=li,d=1){if(u!==li&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bu extends ss{constructor(e,t=Dn,i=ts,s,r,a=Dt,o=Dt,l,c=li){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eu extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,h=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function _(b,m,p,v,C,x,N,y,g,M,L){const T=x/g,U=N/M,I=x/2,A=N/2,D=y/2,w=g+1,F=M+1;let S=0,B=0;const P=new V;for(let k=0;k<F;k++){const Z=k*U-A;for(let ie=0;ie<w;ie++){const ae=ie*T-I;P[b]=ae*v,P[m]=Z*C,P[p]=D,c.push(P.x,P.y,P.z),P[b]=0,P[m]=0,P[p]=y>0?1:-1,u.push(P.x,P.y,P.z),d.push(ie/g),d.push(1-k/M),S+=1}}for(let k=0;k<M;k++)for(let Z=0;Z<g;Z++){const ie=f+Z+w*k,ae=f+Z+w*(k+1),J=f+(Z+1)+w*(k+1),pe=f+(Z+1)+w*k;l.push(ie,ae,pe),l.push(ae,J,pe),B+=6}o.addGroup(h,B,L),h+=B,f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ci extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],h=[];let _=0;const b=[],m=i/2;let p=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(h,2));function v(){const x=new V,N=new V;let y=0;const g=(t-e)/i;for(let M=0;M<=r;M++){const L=[],T=M/r,U=T*(t-e)+e;for(let I=0;I<=s;I++){const A=I/s,D=A*l+o,w=Math.sin(D),F=Math.cos(D);N.x=U*w,N.y=-T*i+m,N.z=U*F,d.push(N.x,N.y,N.z),x.set(w,g,F).normalize(),f.push(x.x,x.y,x.z),h.push(A,1-T),L.push(_++)}b.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){const T=b[L][M],U=b[L+1][M],I=b[L+1][M+1],A=b[L][M+1];(e>0||L!==0)&&(u.push(T,U,A),y+=3),(t>0||L!==r-1)&&(u.push(U,I,A),y+=3)}c.addGroup(p,y,0),p+=y}function C(x){const N=_,y=new ge,g=new V;let M=0;const L=x===!0?e:t,T=x===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*T,0),f.push(0,T,0),h.push(.5,.5),_++;const U=_;for(let I=0;I<=s;I++){const D=I/s*l+o,w=Math.cos(D),F=Math.sin(D);g.x=L*F,g.y=m*T,g.z=L*w,d.push(g.x,g.y,g.z),f.push(0,T,0),y.x=w*.5+.5,y.y=F*.5*T+.5,h.push(y.x,y.y),_++}for(let I=0;I<s;I++){const A=N+I,D=U+I;x===!0?u.push(D,D+1,A):u.push(D+1,D,A),M+=3}c.addGroup(p,M,x===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends ci{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends Ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const C=new V,x=new V,N=new V;for(let y=0;y<t.length;y+=3)h(t[y+0],C),h(t[y+1],x),h(t[y+2],N),l(C,x,N,v)}function l(v,C,x,N){const y=N+1,g=[];for(let M=0;M<=y;M++){g[M]=[];const L=v.clone().lerp(x,M/y),T=C.clone().lerp(x,M/y),U=y-M;for(let I=0;I<=U;I++)I===0&&M===y?g[M][I]=L:g[M][I]=L.clone().lerp(T,I/U)}for(let M=0;M<y;M++)for(let L=0;L<2*(y-M)-1;L++){const T=Math.floor(L/2);L%2===0?(f(g[M][T+1]),f(g[M+1][T]),f(g[M][T])):(f(g[M][T+1]),f(g[M+1][T+1]),f(g[M+1][T]))}}function c(v){const C=new V;for(let x=0;x<r.length;x+=3)C.x=r[x+0],C.y=r[x+1],C.z=r[x+2],C.normalize().multiplyScalar(v),r[x+0]=C.x,r[x+1]=C.y,r[x+2]=C.z}function u(){const v=new V;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];const x=m(v)/2/Math.PI+.5,N=p(v)/Math.PI+.5;a.push(x,1-N)}_(),d()}function d(){for(let v=0;v<a.length;v+=6){const C=a[v+0],x=a[v+2],N=a[v+4],y=Math.max(C,x,N),g=Math.min(C,x,N);y>.9&&g<.1&&(C<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),N<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,C){const x=v*3;C.x=e[x+0],C.y=e[x+1],C.z=e[x+2]}function _(){const v=new V,C=new V,x=new V,N=new V,y=new ge,g=new ge,M=new ge;for(let L=0,T=0;L<r.length;L+=9,T+=6){v.set(r[L+0],r[L+1],r[L+2]),C.set(r[L+3],r[L+4],r[L+5]),x.set(r[L+6],r[L+7],r[L+8]),y.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),N.copy(v).add(C).add(x).divideScalar(3);const U=m(N);b(y,T+0,v,U),b(g,T+2,C,U),b(M,T+4,x,U)}}function b(v,C,x,N){N<0&&v.x===1&&(a[C]=v.x-1),x.x===0&&x.z===0&&(a[C]=N/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.vertices,e.indices,e.radius,e.detail)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,h=(a-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new V,s=[],r=[],a=[],o=new V,l=new ct;for(let h=0;h<=e;h++){const _=h/e;s[h]=this.getTangentAt(_,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,_))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Je(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],h*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class tl extends Nn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Od extends tl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,s(a,o,f,h)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Zl=new V,$l=new V,ba=new nl,Ea=new nl,wa=new nl;class Fd extends Nn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($l.subVectors(s[0],s[1]).add(s[0]),c=$l);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),h),b=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);b<1e-4&&(b=1),_<1e-4&&(_=b),m<1e-4&&(m=b),ba.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,b,m),Ea.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,b,m),wa.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,b,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ea.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),wa.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(ba.calc(l),Ea.calc(l),wa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function zd(n,e){const t=1-n;return t*t*e}function Bd(n,e){return 2*(1-n)*n*e}function kd(n,e){return n*n*e}function Rs(n,e,t,i){return zd(n,e)+Bd(n,t)+kd(n,i)}function Gd(n,e){const t=1-n;return t*t*t*e}function Hd(n,e){const t=1-n;return 3*t*t*n*e}function Vd(n,e){return 3*(1-n)*n*n*e}function Wd(n,e){return n*n*n*e}function Cs(n,e,t,i,s){return Gd(n,e)+Hd(n,t)+Vd(n,i)+Wd(n,s)}class wu extends Nn{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Cs(e,s.x,r.x,a.x,o.x),Cs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xd extends Nn{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Cs(e,s.x,r.x,a.x,o.x),Cs(e,s.y,r.y,a.y,o.y),Cs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tu extends Nn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qd extends Nn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends Nn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yd extends Nn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y),Rs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Kl(o,l.x,c.x,u.x,d.x),Kl(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:Od,CatmullRomCurve3:Fd,CubicBezierCurve:wu,CubicBezierCurve3:Xd,EllipseCurve:tl,LineCurve:Tu,LineCurve3:qd,QuadraticBezierCurve:Au,QuadraticBezierCurve3:Yd,SplineCurve:Ru});class Zd extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new To[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Jl extends Zd{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Tu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Au(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new wu(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ru(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new tl(e,t,i,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ks extends Jl{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Jl().fromJSON(s))}return this}}function $d(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Cu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ef(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<s;f+=t){const h=n[f],_=n[f+1];h<o&&(o=h),_<l&&(l=_),h>u&&(u=h),_>d&&(d=_)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Gs(r,a,t,o,l,c,0),a}function Cu(n,e,t,i,s){let r;if(s===df(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ql(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ql(a/i|0,n[a],n[a+1],r);return r&&rs(r,r.next)&&(Vs(r),r=r.next),r}function Ti(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(rs(t,t.next)||xt(t.prev,t,t.next)===0)){if(Vs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Gs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&af(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Jd(n,i,s,r):Kd(n)){e.push(l.i,n.i,c.i),Vs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Qd(Ti(n),e),Gs(n,e,t,i,s,r,2)):a===2&&jd(n,e,t,i,s,r):Gs(Ti(n),e,t,i,s,r,1);break}}}function Kd(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),h=Math.max(o,l,c);let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=h&&Ss(s,o,r,l,a,c,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Jd(n,e,t,i){const s=n.prev,r=n,a=n.next;if(xt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,h=Math.min(o,l,c),_=Math.min(u,d,f),b=Math.max(o,l,c),m=Math.max(u,d,f),p=Ao(h,_,e,t,i),v=Ao(b,m,e,t,i);let C=n.prevZ,x=n.nextZ;for(;C&&C.z>=p&&x&&x.z<=v;){if(C.x>=h&&C.x<=b&&C.y>=_&&C.y<=m&&C!==s&&C!==a&&Ss(o,u,l,d,c,f,C.x,C.y)&&xt(C.prev,C,C.next)>=0||(C=C.prevZ,x.x>=h&&x.x<=b&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ss(o,u,l,d,c,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;C&&C.z>=p;){if(C.x>=h&&C.x<=b&&C.y>=_&&C.y<=m&&C!==s&&C!==a&&Ss(o,u,l,d,c,f,C.x,C.y)&&xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;x&&x.z<=v;){if(x.x>=h&&x.x<=b&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ss(o,u,l,d,c,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Qd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!rs(i,s)&&Lu(i,t,t.next,s)&&Hs(i,s)&&Hs(s,i)&&(e.push(i.i,t.i,s.i),Vs(t),Vs(t.next),t=n=s),t=t.next}while(t!==n);return Ti(t)}function jd(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cf(a,o)){let l=Du(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Gs(a,e,t,i,s,r,0),Gs(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ef(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Cu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(lf(c))}s.sort(tf);for(let r=0;r<s.length;r++)t=nf(s[r],t);return t}function tf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function nf(n,e){const t=sf(n,e);if(!t)return e;const i=Du(t,n);return Ti(i,i.next),Ti(t,t.next)}function sf(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(rs(n,t))return t;do{if(rs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Pu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);Hs(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&rf(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function rf(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function af(n,e,t,i){let s=n;do s.z===0&&(s.z=Ao(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,of(s)}function of(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ao(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function lf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ss(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Pu(n,e,t,i,s,r,a,o)}function cf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!uf(n,e)&&(Hs(n,e)&&Hs(e,n)&&hf(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||rs(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function rs(n,e){return n.x===e.x&&n.y===e.y}function Lu(n,e,t,i){const s=vr(xt(n,e,t)),r=vr(xt(n,e,i)),a=vr(xt(t,i,n)),o=vr(xt(t,i,e));return!!(s!==r&&a!==o||s===0&&_r(n,t,e)||r===0&&_r(n,i,e)||a===0&&_r(t,n,i)||o===0&&_r(t,e,i))}function _r(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vr(n){return n>0?1:n<0?-1:0}function uf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hs(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function hf(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Du(n,e){const t=Ro(n.i,n.x,n.y),i=Ro(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ql(n,e,t,i){const s=Ro(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ro(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function df(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class ff{static triangulate(e,t,i=2){return $d(e,t,i)}}class Wn{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Wn.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];jl(e),ec(i,e);let a=e.length;t.forEach(jl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ec(i,t[l]);const o=ff.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function jl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ec(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class as extends Ut{constructor(e=new ks([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:h-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:pf;let C,x=!1,N,y,g,M;if(p){C=p.getSpacedPoints(u),x=!0,f=!1;const W=p.isCatmullRomCurve3?p.closed:!1;N=p.computeFrenetFrames(u,W),y=new V,g=new V,M=new V}f||(m=0,h=0,_=0,b=0);const L=o.extractPoints(c);let T=L.shape;const U=L.holes;if(!Wn.isClockWise(T)){T=T.reverse();for(let W=0,se=U.length;W<se;W++){const le=U[W];Wn.isClockWise(le)&&(U[W]=le.reverse())}}function A(W){const le=10000000000000001e-36;let ue=W[0];for(let _e=1;_e<=W.length;_e++){const Ie=_e%W.length,ye=W[Ie],Be=ye.x-ue.x,He=ye.y-ue.y,je=Be*Be+He*He,X=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ue.x),Math.abs(ue.y)),ft=le*X*X;if(je<=ft){W.splice(Ie,1),_e--;continue}ue=ye}}A(T),U.forEach(A);const D=U.length,w=T;for(let W=0;W<D;W++){const se=U[W];T=T.concat(se)}function F(W,se,le){return se||rt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(se,le)}const S=T.length;function B(W,se,le){let ue,_e,Ie;const ye=W.x-se.x,Be=W.y-se.y,He=le.x-W.x,je=le.y-W.y,X=ye*ye+Be*Be,ft=ye*je-Be*He;if(Math.abs(ft)>Number.EPSILON){const Ke=Math.sqrt(X),at=Math.sqrt(He*He+je*je),Te=se.x-Be/Ke,mt=se.y+ye/Ke,Ge=le.x-je/at,Ve=le.y+He/at,O=((Ge-Te)*je-(Ve-mt)*He)/(ye*je-Be*He);ue=Te+ye*O-W.x,_e=mt+Be*O-W.y;const E=ue*ue+_e*_e;if(E<=2)return new ge(ue,_e);Ie=Math.sqrt(E/2)}else{let Ke=!1;ye>Number.EPSILON?He>Number.EPSILON&&(Ke=!0):ye<-Number.EPSILON?He<-Number.EPSILON&&(Ke=!0):Math.sign(Be)===Math.sign(je)&&(Ke=!0),Ke?(ue=-Be,_e=ye,Ie=Math.sqrt(X)):(ue=ye,_e=Be,Ie=Math.sqrt(X/2))}return new ge(ue/Ie,_e/Ie)}const P=[];for(let W=0,se=w.length,le=se-1,ue=W+1;W<se;W++,le++,ue++)le===se&&(le=0),ue===se&&(ue=0),P[W]=B(w[W],w[le],w[ue]);const k=[];let Z,ie=P.concat();for(let W=0,se=D;W<se;W++){const le=U[W];Z=[];for(let ue=0,_e=le.length,Ie=_e-1,ye=ue+1;ue<_e;ue++,Ie++,ye++)Ie===_e&&(Ie=0),ye===_e&&(ye=0),Z[ue]=B(le[ue],le[Ie],le[ye]);k.push(Z),ie=ie.concat(Z)}let ae;if(m===0)ae=Wn.triangulateShape(w,U);else{const W=[],se=[];for(let le=0;le<m;le++){const ue=le/m,_e=h*Math.cos(ue*Math.PI/2),Ie=_*Math.sin(ue*Math.PI/2)+b;for(let ye=0,Be=w.length;ye<Be;ye++){const He=F(w[ye],P[ye],Ie);we(He.x,He.y,-_e),ue===0&&W.push(He)}for(let ye=0,Be=D;ye<Be;ye++){const He=U[ye];Z=k[ye];const je=[];for(let X=0,ft=He.length;X<ft;X++){const Ke=F(He[X],Z[X],Ie);we(Ke.x,Ke.y,-_e),ue===0&&je.push(Ke)}ue===0&&se.push(je)}}ae=Wn.triangulateShape(W,se)}const J=ae.length,pe=_+b;for(let W=0;W<S;W++){const se=f?F(T[W],ie[W],pe):T[W];x?(g.copy(N.normals[0]).multiplyScalar(se.x),y.copy(N.binormals[0]).multiplyScalar(se.y),M.copy(C[0]).add(g).add(y),we(M.x,M.y,M.z)):we(se.x,se.y,0)}for(let W=1;W<=u;W++)for(let se=0;se<S;se++){const le=f?F(T[se],ie[se],pe):T[se];x?(g.copy(N.normals[W]).multiplyScalar(le.x),y.copy(N.binormals[W]).multiplyScalar(le.y),M.copy(C[W]).add(g).add(y),we(M.x,M.y,M.z)):we(le.x,le.y,d/u*W)}for(let W=m-1;W>=0;W--){const se=W/m,le=h*Math.cos(se*Math.PI/2),ue=_*Math.sin(se*Math.PI/2)+b;for(let _e=0,Ie=w.length;_e<Ie;_e++){const ye=F(w[_e],P[_e],ue);we(ye.x,ye.y,d+le)}for(let _e=0,Ie=U.length;_e<Ie;_e++){const ye=U[_e];Z=k[_e];for(let Be=0,He=ye.length;Be<He;Be++){const je=F(ye[Be],Z[Be],ue);x?we(je.x,je.y+C[u-1].y,C[u-1].x+le):we(je.x,je.y,d+le)}}}Ee(),fe();function Ee(){const W=s.length/3;if(f){let se=0,le=S*se;for(let ue=0;ue<J;ue++){const _e=ae[ue];ce(_e[2]+le,_e[1]+le,_e[0]+le)}se=u+m*2,le=S*se;for(let ue=0;ue<J;ue++){const _e=ae[ue];ce(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let se=0;se<J;se++){const le=ae[se];ce(le[2],le[1],le[0])}for(let se=0;se<J;se++){const le=ae[se];ce(le[0]+S*u,le[1]+S*u,le[2]+S*u)}}i.addGroup(W,s.length/3-W,0)}function fe(){const W=s.length/3;let se=0;he(w,se),se+=w.length;for(let le=0,ue=U.length;le<ue;le++){const _e=U[le];he(_e,se),se+=_e.length}i.addGroup(W,s.length/3-W,1)}function he(W,se){let le=W.length;for(;--le>=0;){const ue=le;let _e=le-1;_e<0&&(_e=W.length-1);for(let Ie=0,ye=u+m*2;Ie<ye;Ie++){const Be=S*Ie,He=S*(Ie+1),je=se+ue+Be,X=se+_e+Be,ft=se+_e+He,Ke=se+ue+He;H(je,X,ft,Ke)}}}function we(W,se,le){l.push(W),l.push(se),l.push(le)}function ce(W,se,le){K(W),K(se),K(le);const ue=s.length/3,_e=v.generateTopUV(i,s,ue-3,ue-2,ue-1);$(_e[0]),$(_e[1]),$(_e[2])}function H(W,se,le,ue){K(W),K(se),K(ue),K(se),K(le),K(ue);const _e=s.length/3,Ie=v.generateSideWallUV(i,s,_e-6,_e-3,_e-2,_e-1);$(Ie[0]),$(Ie[1]),$(Ie[3]),$(Ie[1]),$(Ie[2]),$(Ie[3])}function K(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function $(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mf(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new To[s.type]().fromJSON(s)),new as(i,e.options)}}const pf={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],h=e[s*3+1],_=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-d),new ge(f,1-_),new ge(b,1-p)]:[new ge(o,1-l),new ge(u,1-d),new ge(h,1-_),new ge(m,1-p)]}};function mf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Yr extends el{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yr(e.radius,e.detail)}}class Zr extends Ut{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,d=new V,f=new ge,h=new V,_=new V,b=new V;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,b.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.x+=b.x,h.y+=b.y,h.z+=b.z,h.normalize(),l.push(h.x,h.y,h.z),b.copy(_)}for(let v=0;v<=t;v++){const C=i+v*u*s,x=Math.sin(C),N=Math.cos(C);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*x,d.y=e[y].y,d.z=e[y].x*N,a.push(d.x,d.y,d.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);const g=l[3*y+0]*x,M=l[3*y+1],L=l[3*y+0]*N;c.push(g,M,L)}}for(let v=0;v<t;v++)for(let C=0;C<e.length-1;C++){const x=C+v*e.length,N=x,y=x+e.length,g=x+e.length+1,M=x+1;r.push(N,y,M),r.push(g,M,y)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ys extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,h=[],_=[],b=[],m=[];for(let p=0;p<u;p++){const v=p*f-a;for(let C=0;C<c;C++){const x=C*d-r;_.push(x,-v,0),b.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const C=v+c*p,x=v+c*(p+1),N=v+1+c*(p+1),y=v+1+c*p;h.push(C,x,y),h.push(x,N,y)}this.setIndex(h),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class il extends Ut{constructor(e=new ks([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(u){const d=s.length/3,f=u.extractPoints(t);let h=f.shape;const _=f.holes;Wn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=_.length;m<p;m++){const v=_[m];Wn.isClockWise(v)===!0&&(_[m]=v.reverse())}const b=Wn.triangulateShape(h,_);for(let m=0,p=_.length;m<p;m++){const v=_[m];h=h.concat(v)}for(let m=0,p=h.length;m<p;m++){const v=h[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=b.length;m<p;m++){const v=b[m],C=v[0]+d,x=v[1]+d,N=v[2]+d;i.push(C,x,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return gf(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new il(i,e.curveSegments)}}function gf(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class sl extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new V,f=new V,h=[],_=[],b=[],m=[];for(let p=0;p<=i;p++){const v=[],C=p/i,x=a+C*o,N=e*Math.cos(x),y=Math.sqrt(e*e-N*N);let g=0;p===0&&a===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){const L=M/t,T=s+L*r;d.x=-y*Math.cos(T),d.y=N,d.z=y*Math.sin(T),_.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),m.push(L+g,1-C),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const C=u[p][v+1],x=u[p][v],N=u[p+1][v],y=u[p+1][v+1];(p!==0||a>0)&&h.push(C,x,y),(p!==i-1||l<Math.PI)&&h.push(x,N,y)}this.setIndex(h),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(tc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const s in i)e[s]=i[s]}return e}function tc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _f(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const vf={clone:os,merge:Wt};var xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Sf extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bi extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Co extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yf extends Ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nu extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bf extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ef extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uu extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ta=new ct,nc=new V,ic=new V;class Ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(nc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xr=new V,Mr=new on,Mn=new V;class Fu extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xr,Mr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,Mr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(xr,Mr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,Mr,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ti=new V,sc=new ge,rc=new ge;class Jt extends Fu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,sc,rc),t.subVectors(rc,sc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ts*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class wf extends Ou{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Tf extends Uu{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Af extends Ou{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}}class Rf extends Uu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cf extends Fu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gi=-90,Hi=1;class Po extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Gi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Gi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Pf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ac=new ct;class zu{constructor(e,t,i=0,s=1/0){this.ray=new Qo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(e,t=!0,i=[]){return Lo(e,this,i,t),i.sort(oc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Lo(e[s],this,i,t);return i.sort(oc),i}}function oc(n,e){return n.distance-e.distance}function Lo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],e,t,!0)}}class Ps{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lf extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function lc(n,e,t,i){const s=Df(i);switch(t){case au:return n*e;case Wo:return n*e/s.components*s.byteLength;case Xo:return n*e/s.components*s.byteLength;case wi:return n*e*2/s.components*s.byteLength;case qo:return n*e*2/s.components*s.byteLength;case ou:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Yo:return n*e*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ja:return Math.max(n,16)*Math.max(e,8)/4;case Za:case Ka:return Math.max(n,8)*Math.max(e,8)/2;case Qa:case ja:case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eo:case Br:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xo:case Mo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yo:case bo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kr:case Eo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(n){switch(n){case an:case nu:return{byteLength:1,components:1};case Os:case iu:case In:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Dn:case Go:case _n:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function If(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){const _=d[f],b=d[h];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,d[f]=b)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){const b=d[h];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Dp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Nf,alphahash_pars_fragment:Uf,alphamap_fragment:Of,alphamap_pars_fragment:Ff,alphatest_fragment:zf,alphatest_pars_fragment:Bf,aomap_fragment:kf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Qf,color_fragment:jf,color_pars_fragment:ep,color_pars_vertex:tp,color_vertex:np,common:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:up,envmap_fragment:hp,envmap_common_pars_fragment:dp,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:wp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:bp,lights_pars_begin:Ep,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Rp,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Ip,lights_fragment_end:Np,lightprobes_pars_fragment:Up,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Bp,map_fragment:kp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Zp,morphtarget_pars_vertex:$p,morphtarget_vertex:Kp,normal_fragment_begin:Jp,normal_fragment_maps:Qp,normal_pars_fragment:jp,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:am,opaque_fragment:om,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:um,dithering_fragment:hm,dithering_pars_fragment:dm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:xm,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:ym,specularmap_fragment:bm,specularmap_pars_fragment:Em,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Im,background_frag:Nm,backgroundCube_vert:Um,backgroundCube_frag:Om,cube_vert:Fm,cube_frag:zm,depth_vert:Bm,depth_frag:km,distance_vert:Gm,distance_frag:Hm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:Km,meshmatcap_vert:Jm,meshmatcap_frag:Qm,meshnormal_vert:jm,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:u0,sprite_vert:h0,sprite_frag:d0},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},wn={basic:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Wt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Wt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Wt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Wt([Le.points,Le.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Wt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Wt([Le.common,Le.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Wt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Wt([Le.sprite,Le.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Wt([Le.common,Le.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Wt([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};wn.physical={uniforms:Wt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Sr={r:0,b:0,g:0},f0=new ct,ku=new qe;ku.set(-1,0,0,0,1,0,0,0,1);function p0(n,e,t,i,s,r){const a=new Ze(0);let o=s===!0?0:1,l,c,u=null,d=0,f=null;function h(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){const x=v.backgroundBlurriness>0;C=e.get(C,x)}return C}function _(v){let C=!1;const x=h(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),C=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,C){const x=h(C);x&&x.isCubeTexture?(c===void 0&&(c=new nt(new hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:os(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,y,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=it.getTransfer(x.colorSpace)!==ht,(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nt(new Ys(2,2),new ui({name:"BackgroundMaterial",uniforms:os(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,C){v.getRGB(Sr,Iu(n)),t.buffers.color.setClear(Sr.r,Sr.g,Sr.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:_,addToRenderList:b,dispose:p}}function m0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(U,I,A,D,w){let F=!1;const S=d(U,D,A,I);r!==S&&(r=S,c(r.object)),F=h(U,D,A,w),F&&_(U,D,A,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(U,I,A,D),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,I,A,D){const w=D.wireframe===!0;let F=i[I.id];F===void 0&&(F={},i[I.id]=F);const S=U.isInstancedMesh===!0?U.id:0;let B=F[S];B===void 0&&(B={},F[S]=B);let P=B[A.id];P===void 0&&(P={},B[A.id]=P);let k=P[w];return k===void 0&&(k=f(l()),P[w]=k),k}function f(U){const I=[],A=[],D=[];for(let w=0;w<t;w++)I[w]=0,A[w]=0,D[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:D,object:U,attributes:{},index:null}}function h(U,I,A,D){const w=r.attributes,F=I.attributes;let S=0;const B=A.getAttributes();for(const P in B)if(B[P].location>=0){const Z=w[P];let ie=F[P];if(ie===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;S++}return r.attributesNum!==S||r.index!==D}function _(U,I,A,D){const w={},F=I.attributes;let S=0;const B=A.getAttributes();for(const P in B)if(B[P].location>=0){let Z=F[P];Z===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));const ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),w[P]=ie,S++}r.attributes=w,r.attributesNum=S,r.index=D}function b(){const U=r.newAttributes;for(let I=0,A=U.length;I<A;I++)U[I]=0}function m(U){p(U,0)}function p(U,I){const A=r.newAttributes,D=r.enabledAttributes,w=r.attributeDivisors;A[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),w[U]!==I&&(n.vertexAttribDivisor(U,I),w[U]=I)}function v(){const U=r.newAttributes,I=r.enabledAttributes;for(let A=0,D=I.length;A<D;A++)I[A]!==U[A]&&(n.disableVertexAttribArray(A),I[A]=0)}function C(U,I,A,D,w,F,S){S===!0?n.vertexAttribIPointer(U,I,A,w,F):n.vertexAttribPointer(U,I,A,D,w,F)}function x(U,I,A,D){b();const w=D.attributes,F=A.getAttributes(),S=I.defaultAttributeValues;for(const B in F){const P=F[B];if(P.location>=0){let k=w[B];if(k===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){const Z=k.normalized,ie=k.itemSize,ae=e.get(k);if(ae===void 0)continue;const J=ae.buffer,pe=ae.type,Ee=ae.bytesPerElement,fe=pe===n.INT||pe===n.UNSIGNED_INT||k.gpuType===Go;if(k.isInterleavedBufferAttribute){const he=k.data,we=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ce=k.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let H=0;H<P.locationSize;H++)p(P.location+H,he.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let H=0;H<P.locationSize;H++)m(P.location+H);n.bindBuffer(n.ARRAY_BUFFER,J);for(let H=0;H<P.locationSize;H++)C(P.location+H,ie/P.locationSize,pe,Z,we*Ee,(ce+ie/P.locationSize*H)*Ee,fe)}else{if(k.isInstancedBufferAttribute){for(let he=0;he<P.locationSize;he++)p(P.location+he,k.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let he=0;he<P.locationSize;he++)m(P.location+he);n.bindBuffer(n.ARRAY_BUFFER,J);for(let he=0;he<P.locationSize;he++)C(P.location+he,ie/P.locationSize,pe,Z,ie*Ee,ie/P.locationSize*he*Ee,fe)}}else if(S!==void 0){const Z=S[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(P.location,Z);break;case 3:n.vertexAttrib3fv(P.location,Z);break;case 4:n.vertexAttrib4fv(P.location,Z);break;default:n.vertexAttrib1fv(P.location,Z)}}}}v()}function N(){L();for(const U in i){const I=i[U];for(const A in I){const D=I[A];for(const w in D){const F=D[w];for(const S in F)u(F[S].object),delete F[S];delete D[w]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;const I=i[U.id];for(const A in I){const D=I[A];for(const w in D){const F=D[w];for(const S in F)u(F[S].object),delete F[S];delete D[w]}}delete i[U.id]}function g(U){for(const I in i){const A=i[I];for(const D in A){const w=A[D];if(w[U.id]===void 0)continue;const F=w[U.id];for(const S in F)u(F[S].object),delete F[S];delete w[U.id]}}}function M(U){for(const I in i){const A=i[I],D=U.isInstancedMesh===!0?U.id:0,w=A[D];if(w!==void 0){for(const F in w){const S=w[F];for(const B in S)u(S[B].object),delete S[B];delete w[F]}delete A[D],Object.keys(A).length===0&&delete i[I]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function g0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Cn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const M=g===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==an&&g!==_n&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:x,maxSamples:N,samples:y}}function v0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new En,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||s;return s=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const _=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const v=r?0:i,C=v*4;let x=p.clippingState||null;l.value=x,x=u(_,f,C,h);for(let N=0;N!==C;++N)x[N]=t[N];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,_){const b=d!==null?d.length:0;let m=null;if(b!==0){if(m=l.value,_!==!0||m===null){const p=h+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,x=h;C!==b;++C,x+=4)a.copy(d[C]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class rl extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Ji});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=jt),new Po(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const cc=256,x0=3,M0=20,Gu=256,Hu=16,S0=3,y0=new V,b0=new Ze;class Ws{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Po(1,10,null),this._boxMesh=new nt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=y0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(b0));const m=new Po(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=_,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cc,du(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Us?this._setSize(e.image.length===0?cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=uc(e,!1,!1),i=Math.log2(e)-x0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=w0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hu);for(let a=0;a<=i;a++){const o=Ws.lodToRoughness(a,i);if(a>i-S0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function uc(n,e,t){return new rl(n,{minFilter:ai,generateMipmaps:e,type:In,colorSpace:Gr,depthBuffer:t})}function Zs(n,e,t){return new ui({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:qt,blending:Ji,depthTest:!1,depthWrite:!1})}function E0(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function w0(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function T0(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function hc(){return Zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dc(){return Zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===jr||h===ea)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const b=new rl(_.height);return b.fromEquirectangularTexture(n,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,_=h===jr||h===ea,b=h===ts||h===Us;if(_||b){let m=t.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Ws(n)),m=_?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return _&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new Ws(n)),m=_?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===jr?f.mapping=ts:h===ea&&(f.mapping=Us),f}function l(f){let h=0;const _=6;for(let b=0;b<_;b++)f[b]!==void 0&&h++;return h===_}function c(f){const h=f.target;h.removeEventListener("dispose",c);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function R0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qi("WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const b=r.get(_);b&&(e.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(_){const b=_.attributes;for(const m in b)e.update(b[m],n.ARRAY_BUFFER)}function d(_){const b=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const v=b!==null?b.array.length:m.array.length/3-1,C=m.count>=65535?xu:vu,x=new C(Math.ceil(v/3)*6,1),N=x.array;if(b!==null){const g=b.array;p=b.version;for(let M=0,L=0;M<v;M+=3){const T=g[M+0],U=g[M+1],I=g[M+2];N[L++]=T,N[L++]=U,N[L++]=U,N[L++]=I,N[L++]=I,N[L++]=T}}else{p=m.version;for(let g=0,M=0;g<v;g+=3){const L=g+0,T=g+1,U=g+2;N[M++]=L,N[M++]=T,N[M++]=T,N[M++]=U,N[M++]=U,N[M++]=L}}x.version=p;const y=r.get(_);y&&e.remove(y),r.set(_,x)}function f(_){const b=r.get(_);if(b){const m=_.index;m!==null&&b.version<m.version&&d(_)}else d(_);return r.get(_)}function h(){for(const _ in s){const b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function P0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,r,d*a,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,h);let b=0;for(let m=0;m<h;m++)b+=f[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function L0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,e,t){const i=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let C=0;h===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let x=o.attributes.position.count*C,N=1;x>e.maxTextureSize&&(N=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const y=new Float32Array(x*N*4*d),g=new mu(y,x,N,d);g.type=_n,g.needsUpdate=!0;const M=C*4;for(let T=0;T<d;T++){const U=m[T],I=p[T],A=v[T],D=x*N*4*T;for(let w=0;w<U.count;w++){const F=w*M;h===!0&&(s.fromBufferAttribute(U,w),y[D+F+0]=s.x,y[D+F+1]=s.y,y[D+F+2]=s.z,y[D+F+3]=0),_===!0&&(s.fromBufferAttribute(I,w),y[D+F+4]=s.x,y[D+F+5]=s.y,y[D+F+6]=s.z,y[D+F+7]=0),b===!0&&(s.fromBufferAttribute(A,w),y[D+F+8]=s.x,y[D+F+9]=s.y,y[D+F+10]=s.z,y[D+F+11]=A.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new ge(x,N)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];const _=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function I0(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const N0={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function U0(n,e,t,i,s,r){const a=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ut;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));const d=new Sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(u,d),h=new Cf(-1,1,1,-1,0,1);let _=null,b=null,m=!1,p,v=null,C=[],x=!1;this.setSize=function(N,y){a.setSize(N,y),o!==null&&o.setSize(N,y),l!==null&&l.setSize(N,y);for(let g=0;g<C.length;g++){const M=C[g];M.setSize&&M.setSize(N,y)}},this.setEffects=function(N){C=N,x=C.length>0&&C[0].isRenderPass===!0;const y=a.width,g=a.height;C.length>0&&o===null&&(o=new Ln(y,g,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(y,g,{type:In,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&C.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ss(y,g),r===!0&&(c.format=oi,c.type=ns)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<C.length;L++){const T=C[L];T.setSize&&T.setSize(y,g),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(N,y){if(m||N.toneMapping===Yn&&C.length===0)return!1;if(v=y,y!==null){const g=y.width,M=y.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return x===!1&&N.setRenderTarget(a),p=N.toneMapping,N.toneMapping=Yn,!0},this.hasRenderPass=function(){return x},this.end=function(N,y){N.toneMapping=p,m=!0;let g=a,M=o;for(let L=0;L<C.length;L++){const T=C[L];T.enabled!==!1&&(T.render(N,M,g,y),T.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(_!==N.outputColorSpace||b!==N.toneMapping){_=N.outputColorSpace,b=N.toneMapping,d.defines={},it.getTransfer(_)===ht&&(d.defines.SRGB_TRANSFER="");const L=N0[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,N.setRenderTarget(v),N.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Vu=new It,Wu=new ss(1,1),Xu=new bu(1),qu=new mu,Yu=new _d,Zu=new yu,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function ls(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $r(n,e){let t=pc[e];t===void 0&&(t=new Int32Array(e),pc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function F0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function k0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;_c.set(i),n.uniformMatrix2fv(this.addr,!1,_c),wt(t,i)}}function G0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;gc.set(i),n.uniformMatrix3fv(this.addr,!1,gc),wt(t,i)}}function H0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;mc.set(i),n.uniformMatrix4fv(this.addr,!1,mc),wt(t,i)}}function V0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function X0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Y0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function Kr(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function J0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kr(Wu):r=Vu,t.setTexture2D(e||r,s)}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yu,s)}function j0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kr(Xu):r=Zu,t.setTextureCube(e||r,s)}function eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qu,s)}function tg(n){switch(n){case 5126:return O0;case 35664:return F0;case 35665:return z0;case 35666:return B0;case 35674:return k0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return eg}}function ng(n,e){n.uniform1fv(this.addr,e)}function ig(n,e){const t=ls(e,this.size,2);n.uniform2fv(this.addr,t)}function sg(n,e){const t=ls(e,this.size,3);n.uniform3fv(this.addr,t)}function rg(n,e){const t=ls(e,this.size,4);n.uniform4fv(this.addr,t)}function ag(n,e){const t=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function og(n,e){const t=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lg(n,e){const t=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cg(n,e){n.uniform1iv(this.addr,e)}function ug(n,e){n.uniform2iv(this.addr,e)}function hg(n,e){n.uniform3iv(this.addr,e)}function dg(n,e){n.uniform4iv(this.addr,e)}function fg(n,e){n.uniform1uiv(this.addr,e)}function pg(n,e){n.uniform2uiv(this.addr,e)}function mg(n,e){n.uniform3uiv(this.addr,e)}function gg(n,e){n.uniform4uiv(this.addr,e)}function _g(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kr(Wu):a=Vu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function vg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yu,r[a])}function xg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kr(Xu):a=Zu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,r[a])}function Sg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Mg}}class yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}}class bg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}}class Eg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function vc(n,e){n.seq.push(e),n.map[e.id]=e}function wg(n,e,t){const i=n.name,s=i.length;for(Aa.lastIndex=0;;){const r=Aa.exec(i),a=Aa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vc(t,c===void 0?new yg(o,n,e):new bg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Eg(o),vc(t,d)),t=d}}}class Ir{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function xc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Tg=37297;let Ag=0;function Rg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Mc=new qe;function Cg(n){it._getMatrix(Mc,it.workingColorSpace,n);const e=`mat3( ${Mc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Hr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rg(n.getShaderSource(e),o)}else return r}function Pg(n,e){const t=Cg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Lg={[$c]:"Linear",[Kc]:"Reinhard",[Jc]:"Cineon",[ko]:"ACESFilmic",[jc]:"AgX",[eu]:"Neutral",[Qc]:"Custom"};function Dg(n,e){const t=Lg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yr=new V;function Ig(){it.getLuminanceCoefficients(yr);const n=yr.x.toFixed(4),e=yr.y.toFixed(4),t=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Ug(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Og(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ys(n){return n!==""}function yc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(n){return n.replace(Fg,zg)}function zg(n,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Do(t)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(n){return n.replace(Bg,kg)}function kg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Gg={[Es]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Hg(n){return Gg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vg={[Us]:"ENVMAP_MODE_REFRACTION"};function Wg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xg={[Xr]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function qg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[n.combine]||"ENVMAP_BLENDING_NONE"}function Yg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Hg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Wg(t),d=qg(t),f=Ng(t),h=Ug(r),_=s.createProgram();let b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ys).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ys).join(`
`),m.length>0&&(m+=`
`)):(b=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),m=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=Do(a),a=yc(a,t),a=bc(a,t),o=Do(o),o=yc(o,t),o=bc(o,t),a=Ec(a),o=Ec(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+b+a,C=p+m+o,x=xc(s,s.VERTEX_SHADER,v),N=xc(s,s.FRAGMENT_SHADER,C);s.attachShader(_,x),s.attachShader(_,N),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(T){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(x)||"",A=s.getShaderInfoLog(N)||"",D=U.trim(),w=I.trim(),F=A.trim();let S=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(S=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,x,N);else{const P=Sc(s,x,"vertex"),k=Sc(s,N,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+P+`
`+k)}else D!==""?We("WebGLProgram: Program Info Log:",D):(w===""||F==="")&&(B=!1);B&&(T.diagnostics={runnable:S,programLog:D,vertexShader:{log:w,prefix:b},fragmentShader:{log:F,prefix:m}})}s.deleteShader(x),s.deleteShader(N),g=new Ir(s,_),M=Og(s,_)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Tg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=N,this}let Zg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Kg(e),t.set(e,i)),i}}class Kg{constructor(e){this.id=Zg++,this.code=e,this.usedTimes=0}}function Jg(n){return n===wi||n===Br||n===kr}function Qg(n,e,t,i,s,r){const a=new Jo,o=new $g,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,L,T,U,I){const A=T.fog,D=U.geometry,w=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,S=e.get(g.envMap||w,F),B=f[g.type];let P=i.precision;g.precision!==null&&(P=i.getMaxPrecision(g.precision),P!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));const k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=k!==void 0?k.length:0;let ie=0;D.morphAttributes.position!==void 0&&(ie=1),D.morphAttributes.normal!==void 0&&(ie=2),D.morphAttributes.color!==void 0&&(ie=3);let ae,J,pe,Ee;if(B){const Ae=wn[B];ae=Ae.vertexShader,J=Ae.fragmentShader}else{ae=g.vertexShader,J=g.fragmentShader;const Ae=o.getVertexShaderStage(g),ut=o.getFragmentShaderStage(g);o.update(g,Ae,ut),pe=Ae.id,Ee=ut.id}const fe=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,H=!!g.map,K=!!g.matcap,$=!!S,W=$&&S.isPMREMTexture===!0,se=!!g.aoMap,le=!!g.lightMap,ue=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,Ie=!!g.displacementMap,ye=!!g.emissiveMap,Be=!!g.metalnessMap,He=!!g.roughnessMap,je=g.anisotropy>0,X=g.clearcoat>0,ft=g.diffuseRoughness>0,Ke=g.dispersion>0,at=g.retroreflectivity>0,Te=g.iridescence>0,mt=g.sheen>0,Ge=g.transmission>0,Ve=je&&!!g.anisotropyMap,O=X&&!!g.clearcoatMap,E=X&&!!g.clearcoatNormalMap,j=X&&!!g.clearcoatRoughnessMap,Me=ft&&!!g.diffuseRoughnessMap,de=Te&&!!g.iridescenceMap,be=Te&&!!g.iridescenceThicknessMap,Re=mt&&!!g.sheenColorMap,G=mt&&!!g.sheenRoughnessMap,Y=!!g.specularMap,oe=!!g.specularColorMap,z=!!g.specularIntensityMap,te=Ge&&!!g.transmissionMap,Q=Ge&&!!g.thicknessMap,xe=!!g.gradientMap,me=!!g.alphaMap,ve=g.alphaTest>0,Ne=!!g.alphaHash,Xe=!!g.extensions;let Se=Yn;g.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Se=n.toneMapping);const ke=W?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Ye={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:ae,fragmentShader:J,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:H,matcap:K,envMap:$,envMapMode:$&&S.mapping,envMapPMREM:W,envMapMaxLod:W?ke.length-1:null,envMapSize:W?ke[0].width:null,aoMap:se,lightMap:le,bumpMap:ue,normalMap:_e,displacementMap:Ie,emissiveMap:ye,normalMapObjectSpace:_e&&g.normalMapType===Bh,normalMapTangentSpace:_e&&g.normalMapType===Fs,packedNormalMap:_e&&g.normalMapType===Fs&&Jg(g.normalMap.format),metalnessMap:Be,roughnessMap:He,anisotropy:je,anisotropyMap:Ve,clearcoat:X,clearcoatMap:O,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:ft,diffuseRoughnessMap:Me,dispersion:Ke,retroreflection:at,iridescence:Te,iridescenceMap:de,iridescenceThicknessMap:be,sheen:mt,sheenColorMap:Re,sheenRoughnessMap:G,specularMap:Y,specularColorMap:oe,specularIntensityMap:z,transmission:Ge,transmissionMap:te,thicknessMap:Q,gradientMap:xe,opaque:g.transparent===!1&&g.blending===ws&&g.alphaToCoverage===!1,alphaMap:me,alphaTest:ve,alphaHash:Ne,combine:g.combine,mapUv:H&&h(g.map.channel),aoMapUv:se&&h(g.aoMap.channel),lightMapUv:le&&h(g.lightMap.channel),bumpMapUv:ue&&h(g.bumpMap.channel),normalMapUv:_e&&h(g.normalMap.channel),displacementMapUv:Ie&&h(g.displacementMap.channel),emissiveMapUv:ye&&h(g.emissiveMap.channel),metalnessMapUv:Be&&h(g.metalnessMap.channel),roughnessMapUv:He&&h(g.roughnessMap.channel),anisotropyMapUv:Ve&&h(g.anisotropyMap.channel),clearcoatMapUv:O&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:de&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:be&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:G&&h(g.sheenRoughnessMap.channel),specularMapUv:Y&&h(g.specularMap.channel),specularColorMapUv:oe&&h(g.specularColorMap.channel),specularIntensityMapUv:z&&h(g.specularIntensityMap.channel),transmissionMapUv:te&&h(g.transmissionMap.channel),thicknessMapUv:Q&&h(g.thicknessMap.channel),alphaMapUv:me&&h(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||je),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(H||me),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:H&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Tn,flipSided:g.side===qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function b(g){const M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g),M.push(n.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const M=f[g.type];let L;if(M){const T=wn[M];L=vf.clone(T.uniforms)}else L=g.uniforms;return L}function C(g,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new Yg(n,M,g,s),c.push(L),u.set(M,L)),L}function x(g){if(--g.usedTimes===0){const M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function N(g){o.remove(g)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:v,acquireProgram:C,releaseProgram:x,releaseShaderCache:N,programs:c,dispose:y}}function jg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ac(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,_,b,m,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=_,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,h,_,b,m,p,v){v.reversedDepth===!0&&(m=-m);const C=o(f,h,_,b,m,p);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(f,h,_,b,m,p){const v=o(f,h,_,b,m,p);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||e_),i.length>1&&i.sort(h||Tc),s.length>1&&s.sort(h||Tc)}function d(){for(let f=e,h=n.length;f<h;f++){const _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function t_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ac,n.set(i,[a])):s>=r.length?(a=new Ac,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function n_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ze};break;case"SpotLight":t={position:new V,direction:new V,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function i_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let s_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a_(n){const e=new n_,t=i_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const s=new V,r=new ct,a=new ct;function o(c){let u=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let h=0,_=0,b=0,m=0,p=0,v=0,C=0,x=0,N=0,y=0,g=0,M=0,L=0,T=0;c.sort(r_);for(let I=0,A=c.length;I<A;I++){const D=c[I],w=D.color,F=D.intensity,S=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===wi?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=w.r*F,d+=w.g*F,f+=w.b*F;else if(D.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(D.sh.coefficients[P],F);T++}else if(D.isSunLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,Z=t.get(D);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=B;const ie=k.getViewportCount();for(let ae=0;ae<ie;ae++)i.sunShadowMatrix[b+ae]=k.getMatrix(ae),i.sunShadowCascade[b+ae]=k._cascadeData[ae];b+=ie,_++}i.sun[h]=P,h++}else if(D.isDirectionalLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,Z=t.get(D);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=D.shadow.matrix,N++}i.directional[m]=P,m++}else if(D.isSpotLight){const P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(w).multiplyScalar(F),P.distance=S,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,i.spot[v]=P;const k=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,k.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[v]=k.matrix,D.castShadow){const Z=t.get(D);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=B,g++}v++}else if(D.isRectAreaLight){const P=e.get(D);P.color.copy(w).multiplyScalar(F),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),i.rectArea[C]=P,C++}else if(D.isPointLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){const k=D.shadow,Z=t.get(D);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=P,p++}else if(D.isHemisphereLight){const P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(F),P.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[x]=P,x++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const U=i.hash;(U.sunLength!==h||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==C||U.hemiLength!==x||U.numSunShadows!==_||U.numDirectionalShadows!==N||U.numPointShadows!==y||U.numSpotShadows!==g||U.numSpotMaps!==M||U.numLightProbes!==T)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=C,i.point.length=p,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=T,U.sunLength=h,U.directionalLength=m,U.pointLength=p,U.spotLength=v,U.rectAreaLength=C,U.hemiLength=x,U.numSunShadows=_,U.numDirectionalShadows=N,U.numPointShadows=y,U.numSpotShadows=g,U.numSpotMaps=M,U.numLightProbes=T,i.version=s_++)}function l(c,u){let d=0,f=0,h=0,_=0,b=0,m=0;const p=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){const x=c[v];if(x.isSunLight){const N=i.sun[d];N.direction.setFromMatrixPosition(x.matrixWorld),N.direction.transformDirection(p),d++}else if(x.isDirectionalLight){const N=i.directional[f];N.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(p),f++}else if(x.isSpotLight){const N=i.spot[_];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(p),N.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(p),_++}else if(x.isRectAreaLight){const N=i.rectArea[b];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),N.halfWidth.set(x.width*.5,0,0),N.halfHeight.set(0,x.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){const N=i.point[h];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(p),h++}else if(x.isHemisphereLight){const N=i.hemi[m];N.direction.setFromMatrixPosition(x.matrixWorld),N.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Rc(n){const e=new a_(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Rc(n),e.set(s,[o])):r>=a.length?(o=new Rc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,u_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],h_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Cc=new ct,gs=new V,Ra=new V;function d_(n,e,t){let i=new Bs;const s=new ge,r=new ge,a=new vt,o=new bf,l=new Ef,c={},u=t.maxTextureSize,d={[Ei]:qt,[qt]:Ei,[Tn]:Tn},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let p=this.type;this.render=function(y,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===gh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);const L=n.getRenderTarget(),T=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ji),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const A=p!==this.type;A&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(w=>w.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,w=y.length;D<w;D++){const F=y[D],S=F.shadow;if(S===void 0){We("WebGLShadowMap:",F,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);const B=S.getFrameExtents();s.multiply(B),r.copy(S.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,S.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,S.mapSize.y=r.y));const P=n.state.buffers.depth.getReversed();if(S.camera._reversedDepth=P,S.map===null||A===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===Ms){if(F.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new Ln(s.x,s.y,{format:wi,type:In,minFilter:jt,magFilter:jt,generateMipmaps:!1}),S.map.texture.name=F.name+".shadowMap",S.map.depthTexture=new ss(s.x,s.y,_n),S.map.depthTexture.name=F.name+".shadowMapDepth",S.map.depthTexture.format=li,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Dt,S.map.depthTexture.magFilter=Dt}else F.isPointLight?(S.map=new rl(s.x),S.map.depthTexture=new bu(s.x,Dn)):(S.map=new Ln(s.x,s.y),S.map.depthTexture=new ss(s.x,s.y,Dn)),S.map.depthTexture.name=F.name+".shadowMap",S.map.depthTexture.format=li,this.type===Es?(S.map.depthTexture.compareFunction=P?cu:lu,S.map.depthTexture.minFilter=jt,S.map.depthTexture.magFilter=jt):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Dt,S.map.depthTexture.magFilter=Dt);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==s.x||S.map.height!==s.y)&&S.map.setSize(s.x,s.y);const k=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();F.isPointLight!==!0&&S.updateMatrices(F,M);const Z=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:M.layers;for(let ie=0;ie<k;ie++){const ae=S.getCamera(ie);if(F.isPointLight){const J=S.camera,pe=S.matrix,Ee=F.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),gs.setFromMatrixPosition(F.matrixWorld),J.position.copy(gs),Ra.copy(J.position),Ra.add(u_[ie]),J.up.copy(h_[ie]),J.lookAt(Ra),J.updateMatrixWorld(),pe.makeTranslation(-gs.x,-gs.y,-gs.z),Cc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),S._frustum.setFromProjectionMatrix(Cc,J.coordinateSystem,J.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)n.setRenderTarget(S.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(S.map),n.clear());const J=S.getViewport(ie);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a)}i=S.getFrustum(ie),x(g,M,ae,F,Z,this.type)}S.isPointLightShadow!==!0&&this.type===Ms&&v(S,M),S.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,T,U)};function v(y,g){const M=e.update(b);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ln(s.x,s.y,{format:wi,type:In}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,M,f,b,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,M,h,b,null)}function C(y,g,M,L){let T=null;const U=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)T=U;else if(T=M.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const I=T.uuid,A=g.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let w=D[A];w===void 0&&(w=T.clone(),D[A]=w,g.addEventListener("dispose",N)),T=w}if(T.visible=g.visible,T.wireframe=g.wireframe,L===Ms?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=n.properties.get(T);I.light=M}return T}function x(y,g,M,L,T,U){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Ms)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const D=e.update(y),w=y.material;if(Array.isArray(w)){const F=D.groups;for(let S=0,B=F.length;S<B;S++){const P=F[S],k=w[P.materialIndex];if(k&&k.visible){const Z=C(y,k,L,U);y.onBeforeShadow(n,y,g,M,D,Z,P),n.renderBufferDirect(M,null,D,Z,y,P),y.onAfterShadow(n,y,g,M,D,Z,P)}}}else if(w.visible){const F=C(y,w,L,U);y.onBeforeShadow(n,y,g,M,D,F,null),n.renderBufferDirect(M,null,D,F,y,null),y.onAfterShadow(n,y,g,M,D,F,null)}}const A=y.children;for(let D=0,w=A.length;D<w;D++)x(A[D],g,M,L,T,U)}function N(y){y.target.removeEventListener("dispose",N);for(const M in c){const L=c[M],T=y.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function f_(n,e){function t(){let z=!1;const te=new vt;let Q=null;const xe=new vt(0,0,0,0);return{setMask:function(me){Q!==me&&!z&&(n.colorMask(me,me,me,me),Q=me)},setLocked:function(me){z=me},setClear:function(me,ve,Ne,Xe,Se){Se===!0&&(me*=Xe,ve*=Xe,Ne*=Xe),te.set(me,ve,Ne,Xe),xe.equals(te)===!1&&(n.clearColor(me,ve,Ne,Xe),xe.copy(te))},reset:function(){z=!1,Q=null,xe.set(-1,0,0,0)}}}function i(){let z=!1,te=!1,Q=null,xe=null,me=null;return{setReversed:function(ve){if(te!==ve){const Ne=e.get("EXT_clip_control");ve?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),te=ve;const Xe=me;me=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(ve){ve?he(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!z&&(n.depthMask(ve),Q=ve)},setFunc:function(ve){if(te&&(ve=Kh[ve]),xe!==ve){switch(ve){case Ga:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Wa:n.depthFunc(n.EQUAL);break;case Xa:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case Ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ve}},setLocked:function(ve){z=ve},setClear:function(ve){me!==ve&&(me=ve,te&&(ve=1-ve),n.clearDepth(ve))},reset:function(){z=!1,Q=null,xe=null,me=null,te=!1}}}function s(){let z=!1,te=null,Q=null,xe=null,me=null,ve=null,Ne=null,Xe=null,Se=null;return{setTest:function(ke){z||(ke?he(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ke){te!==ke&&!z&&(n.stencilMask(ke),te=ke)},setFunc:function(ke,Ye,Ae){(Q!==ke||xe!==Ye||me!==Ae)&&(n.stencilFunc(ke,Ye,Ae),Q=ke,xe=Ye,me=Ae)},setOp:function(ke,Ye,Ae){(ve!==ke||Ne!==Ye||Xe!==Ae)&&(n.stencilOp(ke,Ye,Ae),ve=ke,Ne=Ye,Xe=Ae)},setLocked:function(ke){z=ke},setClear:function(ke){Se!==ke&&(n.clearStencil(ke),Se=ke)},reset:function(){z=!1,te=null,Q=null,xe=null,me=null,ve=null,Ne=null,Xe=null,Se=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,_=[],b=null,m=!1,p=null,v=null,C=null,x=null,N=null,y=null,g=null,M=new Ze(0,0,0),L=0,T=!1,U=null,I=null,A=null,D=null,w=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let S=!1,B=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(P)[1]),S=B>=1):P.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),S=B>=2);let k=null,Z={};const ie=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),J=new vt().fromArray(ie),pe=new vt().fromArray(ae);function Ee(z,te,Q,xe){const me=new Uint8Array(4),ve=n.createTexture();n.bindTexture(z,ve),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<Q;Ne++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(te+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ve}const fe={};fe[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Ns),ue(!1),_e(bl),he(n.CULL_FACE),se(Ji);function he(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function we(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ce(z,te){return f[z]!==te?(n.bindFramebuffer(z,te),f[z]=te,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function H(z,te){let Q=_,xe=!1;if(z){Q=h.get(te),Q===void 0&&(Q=[],h.set(te,Q));const me=z.textures;if(Q.length!==me.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Ne=me.length;ve<Ne;ve++)Q[ve]=n.COLOR_ATTACHMENT0+ve;Q.length=me.length,xe=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,xe=!0);xe&&n.drawBuffers(Q)}function K(z){return b!==z?(n.useProgram(z),b=z,!0):!1}const $={[Zi]:n.FUNC_ADD,[vh]:n.FUNC_SUBTRACT,[xh]:n.FUNC_REVERSE_SUBTRACT};$[Mh]=n.MIN,$[Sh]=n.MAX;const W={[yh]:n.ZERO,[bh]:n.ONE,[Eh]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[Ph]:n.SRC_ALPHA_SATURATE,[Rh]:n.DST_COLOR,[Th]:n.DST_ALPHA,[wh]:n.ONE_MINUS_SRC_COLOR,[Zc]:n.ONE_MINUS_SRC_ALPHA,[Ch]:n.ONE_MINUS_DST_COLOR,[Ah]:n.ONE_MINUS_DST_ALPHA,[Lh]:n.CONSTANT_COLOR,[Dh]:n.ONE_MINUS_CONSTANT_COLOR,[Ih]:n.CONSTANT_ALPHA,[Nh]:n.ONE_MINUS_CONSTANT_ALPHA};function se(z,te,Q,xe,me,ve,Ne,Xe,Se,ke){if(z===Ji){m===!0&&(we(n.BLEND),m=!1);return}if(m===!1&&(he(n.BLEND),m=!0),z!==_h){if(z!==p||ke!==T){if((v!==Zi||N!==Zi)&&(n.blendEquation(n.FUNC_ADD),v=Zi,N=Zi),ke)switch(z){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",z);break}else switch(z){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",z);break}C=null,x=null,y=null,g=null,M.set(0,0,0),L=0,p=z,T=ke}return}me=me||te,ve=ve||Q,Ne=Ne||xe,(te!==v||me!==N)&&(n.blendEquationSeparate($[te],$[me]),v=te,N=me),(Q!==C||xe!==x||ve!==y||Ne!==g)&&(n.blendFuncSeparate(W[Q],W[xe],W[ve],W[Ne]),C=Q,x=xe,y=ve,g=Ne),(Xe.equals(M)===!1||Se!==L)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Se),M.copy(Xe),L=Se),p=z,T=!1}function le(z,te){z.side===Tn?we(n.CULL_FACE):he(n.CULL_FACE);let Q=z.side===qt;te&&(Q=!Q),ue(Q),z.blending===ws&&z.transparent===!1?se(Ji):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const xe=z.stencilWrite;o.setTest(xe),xe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){U!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),U=z)}function _e(z){z!==ph?(he(n.CULL_FACE),z!==I&&(z===bl?n.cullFace(n.BACK):z===mh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),I=z}function Ie(z){z!==A&&(S&&n.lineWidth(z),A=z)}function ye(z,te,Q){z?(he(n.POLYGON_OFFSET_FILL),(D!==te||w!==Q)&&(D=te,w=Q,a.getReversed()&&(te=-te,Q=-Q),n.polygonOffset(te,Q))):we(n.POLYGON_OFFSET_FILL)}function Be(z){z?he(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function He(z){z===void 0&&(z=n.TEXTURE0+F-1),k!==z&&(n.activeTexture(z),k=z)}function je(z,te,Q){Q===void 0&&(k===null?Q=n.TEXTURE0+F-1:Q=k);let xe=Z[Q];xe===void 0&&(xe={type:void 0,texture:void 0},Z[Q]=xe),(xe.type!==z||xe.texture!==te)&&(k!==Q&&(n.activeTexture(Q),k=Q),n.bindTexture(z,te||fe[z]),xe.type=z,xe.texture=te)}function X(){const z=Z[k];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function at(){try{n.texSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Te(){try{n.texSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ve(){try{n.texStorage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function O(){try{n.texStorage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function E(){try{n.texImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function j(){try{n.texImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Me(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function de(z,te){d[z]!==te&&(n.pixelStorei(z,te),d[z]=te)}function be(z){J.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function Re(z){pe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),pe.copy(z))}function G(z,te){let Q=c.get(te);Q===void 0&&(Q=new WeakMap,c.set(te,Q));let xe=Q.get(z);xe===void 0&&(xe=n.getUniformBlockIndex(te,z.name),n.uniformBlockBinding(te,xe,xe),Q.set(z,xe))}function Y(z,te,Q){const me=c.get(te).get(z);l[me]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,Q),l[me]=Q)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},k=null,Z={},f={},l={},h=new WeakMap,_=[],b=null,m=!1,p=null,v=null,C=null,x=null,N=null,y=null,g=null,M=new Ze(0,0,0),L=0,T=!1,U=null,I=null,A=null,D=null,w=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:ce,drawBuffers:H,useProgram:K,setBlending:se,setMaterial:le,setFlipSided:ue,setCullFace:_e,setLineWidth:Ie,setPolygonOffset:ye,setScissorTest:Be,activeTexture:He,bindTexture:je,unbindTexture:X,compressedTexImage2D:ft,compressedTexImage3D:Ke,texImage2D:E,texImage3D:j,pixelStorei:de,getParameter:Me,updateUBOMapping:G,uniformBlockBinding:Y,texStorage2D:Ve,texStorage3D:O,texSubImage2D:at,texSubImage3D:Te,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ge,scissor:be,viewport:Re,reset:oe}}function p_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set;let f;const h=new WeakMap,_=new Set,b=new FinalizationRegistry(O=>_.delete(O));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,E){return m?new OffscreenCanvas(O,E):Vr("canvas")}function v(O,E,j){let Me=1;const de=Ve(O);if((de.width>j||de.height>j)&&(Me=j/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const be=Math.floor(Me*de.width),Re=Math.floor(Me*de.height);f===void 0&&(f=p(be,Re));const G=E?p(be,Re):f;return G.width=be,G.height=Re,G.getContext("2d").drawImage(O,0,0,be,Re),We("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+be+"x"+Re+")."),G}else return"data"in O&&We("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),O;return O}function C(O){return O.generateMipmaps}function x(O){n.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,E,j,Me,de,be=!1){if(O!==null){if(n[O]!==void 0)return n[O];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Re;Me&&(Re=e.get("EXT_texture_norm16"),Re||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=E;if(E===n.RED&&(j===n.FLOAT&&(G=n.R32F),j===n.HALF_FLOAT&&(G=n.R16F),j===n.UNSIGNED_BYTE&&(G=n.R8),j===n.UNSIGNED_SHORT&&Re&&(G=Re.R16_EXT),j===n.SHORT&&Re&&(G=Re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(G=n.R8UI),j===n.UNSIGNED_SHORT&&(G=n.R16UI),j===n.UNSIGNED_INT&&(G=n.R32UI),j===n.BYTE&&(G=n.R8I),j===n.SHORT&&(G=n.R16I),j===n.INT&&(G=n.R32I)),E===n.RG&&(j===n.FLOAT&&(G=n.RG32F),j===n.HALF_FLOAT&&(G=n.RG16F),j===n.UNSIGNED_BYTE&&(G=n.RG8),j===n.UNSIGNED_SHORT&&Re&&(G=Re.RG16_EXT),j===n.SHORT&&Re&&(G=Re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(G=n.RG8UI),j===n.UNSIGNED_SHORT&&(G=n.RG16UI),j===n.UNSIGNED_INT&&(G=n.RG32UI),j===n.BYTE&&(G=n.RG8I),j===n.SHORT&&(G=n.RG16I),j===n.INT&&(G=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(G=n.RGB8UI),j===n.UNSIGNED_SHORT&&(G=n.RGB16UI),j===n.UNSIGNED_INT&&(G=n.RGB32UI),j===n.BYTE&&(G=n.RGB8I),j===n.SHORT&&(G=n.RGB16I),j===n.INT&&(G=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),j===n.UNSIGNED_INT&&(G=n.RGBA32UI),j===n.BYTE&&(G=n.RGBA8I),j===n.SHORT&&(G=n.RGBA16I),j===n.INT&&(G=n.RGBA32I)),E===n.RGB&&(j===n.UNSIGNED_SHORT&&Re&&(G=Re.RGB16_EXT),j===n.SHORT&&Re&&(G=Re.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),E===n.RGBA){const Y=be?Hr:it.getTransfer(de);j===n.FLOAT&&(G=n.RGBA32F),j===n.HALF_FLOAT&&(G=n.RGBA16F),j===n.UNSIGNED_BYTE&&(G=Y===ht?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Re&&(G=Re.RGBA16_EXT),j===n.SHORT&&Re&&(G=Re.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function g(O,E){let j;return O?E===null||E===Dn||E===ns?j=n.DEPTH24_STENCIL8:E===_n?j=n.DEPTH32F_STENCIL8:E===Os&&(j=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Dn||E===ns?j=n.DEPTH_COMPONENT24:E===_n?j=n.DEPTH_COMPONENT32F:E===Os&&(j=n.DEPTH_COMPONENT16),j}function M(O,E){return C(O)===!0||O.isFramebufferTexture&&O.minFilter!==Dt&&O.minFilter!==jt?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function L(O){const E=new WeakRef(O);i.get(O).__ref=E,_.add(E),b.register(O,E,E)}function T(O){const E=i.get(O).__ref;E!==void 0&&(_.delete(E),b.unregister(E))}function U(O){A(O.target)}function I(O){D(O.target)}function A(O){O.removeEventListener("dispose",U),T(O),F(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&d.delete(O)}function D(O){O.removeEventListener("dispose",I),T(O),B(O)}function w(){for(const O of _){const E=O.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):A(E))}_.clear(),d.clear()}function F(O){const E=i.get(O);if(E.__webglInit===void 0)return;const j=O.source,Me=h.get(j);if(Me){const de=Me[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&S(O),Object.keys(Me).length===0&&h.delete(j)}i.remove(O)}function S(O){const E=i.get(O);n.deleteTexture(E.__webglTexture);const j=O.source,Me=h.get(j);delete Me[E.__cacheKey],a.memory.textures--}function B(O){const E=i.get(O);E.__depthDisposeCallback&&E.__depthDisposeCallback();const j=O.depthTexture;if(j&&j.renderTarget===O&&A(j),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let be=0;be<E.__webglFramebuffer[de].length;be++)n.deleteFramebuffer(E.__webglFramebuffer[de][be]);else n.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)n.deleteFramebuffer(E.__webglFramebuffer[de]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Me=O.textures;for(let de=0,be=Me.length;de<be;de++){const Re=i.get(Me[de]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(Me[de])}i.remove(O)}let P=0;function k(){P=0}function Z(){return P}function ie(O){P=O}function ae(){const O=P;return O>=s.maxTextures&&We("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,O}function J(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.mipmapsAutoUpdate),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function pe(O,E){const j=i.get(O);if(O.isVideoTexture&&mt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&j.__version!==O.version){const Me=O.image;if(Me===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(j,O,E);return}}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function Ee(O,E){const j=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){le(j,O,E);return}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function fe(O,E){const j=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){le(j,O,E);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function he(O,E){const j=i.get(O);if(O.version>0&&j.__version!==O.version){ue(j,O,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}const we={[Fr]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[zr]:n.MIRRORED_REPEAT},ce={[Dt]:n.NEAREST,[Fh]:n.NEAREST_MIPMAP_NEAREST,[Qs]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[ta]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},H={[Gh]:n.NEVER,[uu]:n.ALWAYS,[Hh]:n.LESS,[lu]:n.LEQUAL,[Vh]:n.EQUAL,[cu]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function K(O,E){if(E.type===_n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===jt||E.magFilter===ta||E.magFilter===Qs||E.magFilter===ai||E.minFilter===jt||E.minFilter===ta||E.minFilter===Qs||E.minFilter===ai)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,we[E.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,we[E.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,we[E.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,ce[E.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,H[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dt||E.minFilter!==Qs&&E.minFilter!==ai||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function $(O,E){let j=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",U),L(E));const Me=E.source;let de=h.get(Me);de===void 0&&(de={},h.set(Me,de));const be=J(E);if(be!==O.__cacheKey){de[be]===void 0&&(de[be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[be].usedTimes++;const Re=de[O.__cacheKey];Re!==void 0&&(de[O.__cacheKey].usedTimes--,Re.usedTimes===0&&S(E)),O.__cacheKey=be,O.__webglTexture=de[be].texture}return j}function W(O,E,j){return Math.floor(Math.floor(O/j)/E)}function se(O,E,j,Me){const be=O.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,j,Me,E.data);else{be.sort((z,te)=>z.start-te.start);let Re=0;for(let z=1;z<be.length;z++){const te=be[Re],Q=be[z],xe=te.start+te.count,me=W(Q.start,E.width,4),ve=W(te.start,E.width,4);Q.start<=xe+1&&me===ve&&W(Q.start+Q.count-1,E.width,4)===me?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++Re,be[Re]=Q)}be.length=Re+1;const G=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let z=0,te=be.length;z<te;z++){const Q=be[z],xe=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),ve=xe%E.width,Ne=Math.floor(xe/E.width),Xe=me,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,ve,Ne,Xe,Se,j,Me,E.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,G),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function le(O,E,j){let Me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Me=n.TEXTURE_3D);const de=$(O,E),be=E.source;t.bindTexture(Me,O.__webglTexture,n.TEXTURE0+j);const Re=i.get(be);if(be.version!==Re.__version||de===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Se=it.getPrimaries(it.workingColorSpace),ke=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Ye=E.colorSpace===An||Se===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=v(E.image,!1,s.maxTextureSize);Y=Ge(E,Y);const oe=r.convert(E.format,E.colorSpace),z=r.convert(E.type);let te=y(E.internalFormat,oe,z,E.normalized,E.colorSpace,E.isVideoTexture);K(Me,E);let Q;const xe=E.mipmaps,me=E.isVideoTexture!==!0,ve=Re.__version===void 0||de===!0,Ne=be.dataReady,Xe=M(E,Y);if(E.isDepthTexture)te=g(E.format===oi,E.type),ve&&(me?t.texStorage2D(n.TEXTURE_2D,1,te,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,te,Y.width,Y.height,0,oe,z,null));else if(E.isDataTexture)if(xe.length>0){me&&ve&&t.texStorage2D(n.TEXTURE_2D,Xe,te,xe[0].width,xe[0].height);for(let Se=0,ke=xe.length;Se<ke;Se++)Q=xe[Se],me?Ne&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,z,Q.data):t.texImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,oe,z,Q.data);E.generateMipmaps=!1}else me?(ve&&t.texStorage2D(n.TEXTURE_2D,Xe,te,Y.width,Y.height),Ne&&se(E,Y,oe,z)):t.texImage2D(n.TEXTURE_2D,0,te,Y.width,Y.height,0,oe,z,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,xe[0].width,xe[0].height,Y.depth);for(let Se=0,ke=xe.length;Se<ke;Se++)if(Q=xe[Se],E.format!==Cn)if(oe!==null)if(me){if(Ne)if(E.layerUpdates.size>0){const Ye=lc(Q.width,Q.height,E.format,E.type);for(const Ae of E.layerUpdates){const ut=Q.data.subarray(Ae*Ye/Q.data.BYTES_PER_ELEMENT,(Ae+1)*Ye/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ae,Q.width,Q.height,1,oe,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,Y.depth,oe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,te,Q.width,Q.height,Y.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,Y.depth,oe,z,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,te,Q.width,Q.height,Y.depth,0,oe,z,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&ve&&t.texStorage2D(n.TEXTURE_2D,Xe,te,xe[0].width,xe[0].height);for(let Se=0,ke=xe.length;Se<ke;Se++)Q=xe[Se],E.format!==Cn?oe!==null?me?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ne&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,z,Q.data):t.texImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,oe,z,Q.data)}else if(E.isDataArrayTexture)if(me){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,Y.width,Y.height,Y.depth),Ne)if(E.layerUpdates.size>0){const Se=lc(Y.width,Y.height,E.format,E.type);for(const ke of E.layerUpdates){const Ye=Y.data.subarray(ke*Se/Y.data.BYTES_PER_ELEMENT,(ke+1)*Se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,Y.width,Y.height,1,oe,z,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,z,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Y.width,Y.height,Y.depth,0,oe,z,Y.data);else if(E.isData3DTexture)me?(ve&&t.texStorage3D(n.TEXTURE_3D,Xe,te,Y.width,Y.height,Y.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,z,Y.data)):t.texImage3D(n.TEXTURE_3D,0,te,Y.width,Y.height,Y.depth,0,oe,z,Y.data);else if(E.isFramebufferTexture){if(ve)if(me)t.texStorage2D(n.TEXTURE_2D,Xe,te,Y.width,Y.height);else{let Se=Y.width,ke=Y.height;for(let Ye=0;Ye<Xe;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,te,Se,ke,0,oe,z,null),Se>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Y.parentNode!==Se){Se.appendChild(Y),d.add(E),Se.onpaint=ke=>{const Ye=ke.changedElements;for(const Ae of d)Ye.includes(Ae.image)&&(Ae.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const Ye=n.RGBA,Ae=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Ae,ut,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(me&&ve){const Se=Ve(xe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,te,Se.width,Se.height)}for(let Se=0,ke=xe.length;Se<ke;Se++)Q=xe[Se],me?Ne&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,oe,z,Q):t.texImage2D(n.TEXTURE_2D,Se,te,oe,z,Q);E.generateMipmaps=!1}else if(me){if(ve){const Se=Ve(Y);t.texStorage2D(n.TEXTURE_2D,Xe,te,Se.width,Se.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,z,Y)}else t.texImage2D(n.TEXTURE_2D,0,te,oe,z,Y);C(E)&&E.mipmapsAutoUpdate===!0&&x(Me),Re.__version=be.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function ue(O,E,j){if(E.image.length!==6)return;const Me=$(O,E),de=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+j);const be=i.get(de);if(de.version!==be.__version||Me===!0){t.activeTexture(n.TEXTURE0+j);const Re=it.getPrimaries(it.workingColorSpace),G=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Y=E.colorSpace===An||Re===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,z=E.image[0]&&E.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!oe&&!z?te[Ae]=v(E.image[Ae],!0,s.maxCubemapSize):te[Ae]=z?E.image[Ae].image:E.image[Ae],te[Ae]=Ge(E,te[Ae]);const Q=te[0],xe=r.convert(E.format,E.colorSpace),me=r.convert(E.type);let ve=y(E.internalFormat,xe,me,E.normalized,E.colorSpace);const Ne=E.isVideoTexture!==!0,Xe=be.__version===void 0||Me===!0,Se=de.dataReady;let ke=M(E,Q);K(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(ve=g(E.format===oi,E.type),Xe)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,Q.width,Q.height,0,xe,me,null)}else if(oe){Ne&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ve,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){Ye=te[Ae].mipmaps;for(let ut=0;ut<Ye.length;ut++){const Tt=Ye[ut];E.format!==Cn?xe!==null?Ne?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Tt.width,Tt.height,xe,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,ve,Tt.width,Tt.height,0,Tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Tt.width,Tt.height,xe,me,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,ve,Tt.width,Tt.height,0,xe,me,Tt.data)}}}else{if(Ye=E.mipmaps,Ne&&Xe){Ye.length>0&&ke++;const Ae=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ve,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(z){Ne?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,xe,me,te[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,te[Ae].width,te[Ae].height,0,xe,me,te[Ae].data);for(let ut=0;ut<Ye.length;ut++){const $n=Ye[ut].image[Ae].image;Ne?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,$n.width,$n.height,xe,me,$n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,ve,$n.width,$n.height,0,xe,me,$n.data)}}else{Ne?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,xe,me,te[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,xe,me,te[Ae]);for(let ut=0;ut<Ye.length;ut++){const Tt=Ye[ut];Ne?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,xe,me,Tt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,ve,xe,me,Tt.image[Ae])}}}C(E)&&E.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),be.__version=de.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function _e(O,E,j,Me,de,be){const Re=r.convert(j.format,j.colorSpace),G=r.convert(j.type),Y=y(j.internalFormat,Re,G,j.normalized,j.colorSpace),oe=i.get(E),z=i.get(j);if(z.__renderTarget=E,!oe.__hasExternalTextures){const te=Math.max(1,E.width>>be),Q=Math.max(1,E.height>>be);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,be,Y,te,Q,E.depth,0,Re,G,null):t.texImage2D(de,be,Y,te,Q,0,Re,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,de,z.__webglTexture,0,at(E)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,de,z.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(O,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,O),E.depthBuffer){const Me=E.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,be=g(E.stencilBuffer,de),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),be,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),be,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,be,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,O)}else{const Me=E.textures;for(let de=0;de<Me.length;de++){const be=Me[de],Re=r.convert(be.format,be.colorSpace),G=r.convert(be.type),Y=y(be.internalFormat,Re,G,be.normalized,be.colorSpace);Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),Y,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(O,E,j){const Me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(E.depthTexture);de.__renderTarget=E;const be=Me?E.depthTexture.image[0]:E.depthTexture.image;(!de.__webglTexture||be.width!==E.width||be.height!==E.height)&&(be.width=E.width,be.height=E.height,E.depthTexture.needsUpdate=!0),Me?he(E.depthTexture,0):pe(E.depthTexture,0);const Re=de.__webglTexture,G=at(E),Y=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,oe=E.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else if(E.depthTexture.format===oi)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(O){const E=i.get(O),j=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const Me=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Me){const de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=Me}if(O.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let Me=0;Me<6;Me++)ye(E.__webglFramebuffer[Me],O,Me);else O.texture.mipmaps.length>0?ye(E.__webglFramebuffer[0],O,0):ye(E.__webglFramebuffer,O,0);else if(j){E.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Me]),E.__webglDepthbuffer[Me]===void 0)E.__webglDepthbuffer[Me]=n.createRenderbuffer(),Ie(E.__webglDepthbuffer[Me],O,!1);else{const de=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ie(E.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(O,E,j){const Me=i.get(O);E!==void 0&&_e(Me.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Be(O)}function je(O){const E=O.texture,j=i.get(O),Me=i.get(E);O.addEventListener("dispose",I),L(O);const de=O.textures,be=O.isWebGLCubeRenderTarget===!0,Re=de.length>1;if(Re||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=E.version,a.memory.textures++),be){j.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps.length>0){j.__webglFramebuffer[G]=[];for(let Y=0;Y<E.mipmaps.length;Y++)j.__webglFramebuffer[G][Y]=n.createFramebuffer()}else j.__webglFramebuffer[G]=n.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)j.__webglFramebuffer[G]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Re)for(let G=0,Y=de.length;G<Y;G++){const oe=i.get(de[G]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&Te(O)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let G=0;G<de.length;G++){const Y=de[G];j.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[G]);const oe=r.convert(Y.format,Y.colorSpace),z=r.convert(Y.type),te=y(Y.internalFormat,oe,z,Y.normalized,Y.colorSpace,O.isXRRenderTarget===!0),Q=at(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,te,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,j.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(j.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),K(n.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)_e(j.__webglFramebuffer[G][Y],O,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Y);else _e(j.__webglFramebuffer[G],O,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);C(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let G=0,Y=de.length;G<Y;G++){const oe=de[G],z=i.get(oe);let te=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(te=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,z.__webglTexture),K(te,oe),_e(j.__webglFramebuffer,O,oe,n.COLOR_ATTACHMENT0+G,te,0),C(oe)&&x(te)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(G=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,Me.__webglTexture),K(G,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)_e(j.__webglFramebuffer[Y],O,E,n.COLOR_ATTACHMENT0,G,Y);else _e(j.__webglFramebuffer,O,E,n.COLOR_ATTACHMENT0,G,0);C(E)?x(G):E.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Be(O)}function X(O){const E=O.textures;for(let j=0,Me=E.length;j<Me;j++){const de=E[j];if(C(de)&&de.mipmapsAutoUpdate===!0){const be=N(O),Re=i.get(de).__webglTexture;t.bindTexture(be,Re),x(be),t.unbindTexture()}}}const ft=[];function Ke(O){if(O.samples>0){if(Te(O)===!1){const E=O.textures,j=O.width,Me=O.height;let de=n.COLOR_BUFFER_BIT;const be=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(O),G=E.length>1;if(G)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const z=i.get(E[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,j,Me,0,0,j,Me,de,n.NEAREST),l===!0&&(ft.length=0,ft.push(n.COLOR_ATTACHMENT0+oe),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&ft.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const z=i.get(E[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const E=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function at(O){return Math.min(s.maxSamples,O.samples)}function Te(O){const E=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(O){const E=a.render.frame;u.get(O)!==E&&(u.set(O,E),O.update())}function Ge(O,E){const j=O.colorSpace,Me=O.format,de=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||j!==Gr&&j!==An&&(it.getTransfer(j)===ht?(Me!==Cn||de!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",j)),E}function Ve(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=k,this.getTextureUnits=Z,this.setTextureUnits=ie,this.setTexture2D=pe,this.setTexture2DArray=Ee,this.setTexture3D=fe,this.setTextureCube=he,this.rebindTextures=He,this.setupRenderTarget=je,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.dispose=w}function m_(n,e){function t(i,s=An){let r;const a=it.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===Go)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===ou)return n.RGB;if(i===Cn)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===Xo)return n.RED_INTEGER;if(i===wi)return n.RG;if(i===qo)return n.RG_INTEGER;if(i===Yo)return n.RGBA_INTEGER;if(i===Cr||i===Pr||i===Lr||i===Dr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===$a||i===Ka||i===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===ja||i===eo||i===to||i===no||i===Br||i===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===ja)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===to)return r.COMPRESSED_R11_EAC;if(i===no)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Br)return r.COMPRESSED_RG11_EAC;if(i===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===_o||i===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===so)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xo||i===Mo||i===So)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yo||i===bo||i===kr||i===Eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`;class v_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:g_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x_ extends di{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,_=null;const b=typeof XRWebGLBinding<"u",m=new v_,p={},v=t.getContextAttributes();let C=null,x=null;const N=[],y=[],g=new ge;let M=null,L=null;const T=new Jt;T.viewport=new vt;const U=new Jt;U.viewport=new vt;const I=[T,U],A=new Pf;let D=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=N[J];return pe===void 0&&(pe=new la,N[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=N[J];return pe===void 0&&(pe=new la,N[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=N[J];return pe===void 0&&(pe=new la,N[J]=pe),pe.getHandSpace()};function F(J){const pe=y.indexOf(J.inputSource);if(pe===-1)return;const Ee=N[pe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,c||a),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function S(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",B);for(let J=0;J<N.length;J++){const pe=y[J];pe!==null&&(y[J]=null,N[J].disconnect(pe))}D=null,w=null,m.reset();for(const J in p)delete p[J];if(e.setRenderTarget(C),h=null,f=null,d=null,s=null,x=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){const J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",S),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,fe=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?oi:li,fe=v.stencil?ns:Dn);const we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Ln(f.textureWidth,f.textureHeight,{format:Cn,type:an,depthTexture:new ss(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Ln(h.framebufferWidth,h.framebufferHeight,{format:Cn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(J){for(let pe=0;pe<J.removed.length;pe++){const Ee=J.removed[pe],fe=y.indexOf(Ee);fe>=0&&(y[fe]=null,N[fe].disconnect(Ee))}for(let pe=0;pe<J.added.length;pe++){const Ee=J.added[pe];let fe=y.indexOf(Ee);if(fe===-1){for(let we=0;we<N.length;we++)if(we>=y.length){y.push(Ee),fe=we;break}else if(y[we]===null){y[we]=Ee,fe=we;break}if(fe===-1)break}const he=N[fe];he&&he.connect(Ee)}}function P(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,Ee=J.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),A.near=U.near=T.near=pe,A.far=U.far=T.far=Ee,(D!==A.near||w!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,w=A.far),A.layers.mask=J.layers.mask|6,T.layers.mask=A.layers.mask&-5,U.layers.mask=A.layers.mask&-3;const fe=J.parent,he=A.cameras;P(A,fe);for(let we=0;we<he.length;we++)P(he[we],fe);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),k(J,A,fe)};function k(J,pe,Ee){Ee===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(J){return p[J]};let Z=null;function ie(J,pe){if(u=pe.getViewerPose(c||a),_=pe,u!==null){const Ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let fe=!1;Ee.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let H=0;H<Ee.length;H++){const K=Ee[H];let $=null;if(h!==null)$=h.getViewport(K);else{const se=d.getViewSubImage(f,K);$=se.viewport,H===0&&(e.setRenderTargetTextures(x,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(x))}let W=I[H];W===void 0&&(W=new Jt,W.layers.enable(H),W.viewport=new vt,I[H]=W),W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(K.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set($.x,$.y,$.width,$.height),H===0&&(A.matrix.copy(W.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(W)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();const H=d.getDepthInformation(Ee[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(he&&he.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let H=0;H<Ee.length;H++){const K=Ee[H].camera;if(K){let $=p[K];$||($=new Eu,p[K]=$);const W=d.getCameraImage(K);$.sourceTexture=W}}}}for(let Ee=0;Ee<N.length;Ee++){const fe=y[Ee],he=N[Ee];fe!==null&&he!==void 0&&he.update(fe,pe,c||a)}Z&&Z(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null}const ae=new Bu;ae.setAnimationLoop(ie),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}}const M_=new ct,$u=new qe;$u.set(-1,0,0,0,1,0,0,0,1);function S_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Iu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,C,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),C=v.envMap,x=v.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($u),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function y_(n,e,t,i){let s={},r={};function a(v,C){const x=C.program;i.uniformBlockBinding(v,x,s[v.id])}function o(v,C){let x=s[v.id];x===void 0&&(_(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));const N=C.program;i.updateUBOMapping(v,N);const y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){const C=n.createBuffer(),x=v.__size,N=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,x,N),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(v){const C=s[v.id],x=v.uniforms,N=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let y=0,g=x.length;y<g;y++){const M=x[y];if(Array.isArray(M))for(let L=0,T=M.length;L<T;L++)u(M[L],y,L,N);else u(M,y,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,C,x,N){if(f(v,C,x,N)===!0){const y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){const T=g[L],U=b(T,!0);d(T,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function d(v,C,x){typeof v=="number"||typeof v=="boolean"?C[x]=v:v.isMatrix3?(C[x]=v.elements[0],C[x+1]=v.elements[1],C[x+2]=v.elements[2],C[x+3]=0,C[x+4]=v.elements[3],C[x+5]=v.elements[4],C[x+6]=v.elements[5],C[x+7]=0,C[x+8]=v.elements[6],C[x+9]=v.elements[7],C[x+10]=v.elements[8],C[x+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-x),x):v.toArray(C,x)}function f(v,C,x,N){const y=v.value,g=C+"_"+x;if(Array.isArray(y)){N[g]===void 0&&(N[g]=[]);const M=N[g];let L=!1;for(let T=0;T<y.length;T++)h(y[T],M,T)===!0&&(L=!0);return L}return h(y,N,g)}function h(v,C,x){if(C[x]===void 0)return typeof v=="number"||typeof v=="boolean"?C[x]=v:ArrayBuffer.isView(v)?C[x]=v.slice():C[x]=v.clone(),!0;{const N=C[x];if(typeof v=="number"||typeof v=="boolean"){if(N!==v)return C[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(N.equals(v)===!1)return N.copy(v),!0}}return!1}function _(v){const C=v.uniforms;let x=0;const N=16;for(let g=0,M=C.length;g<M;g++){const L=Array.isArray(C[g])?C[g]:[C[g]];for(let T=0,U=L.length;T<U;T++){const I=L[T],A=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(C[g])||Array.isArray(I.value);let w=x;for(let S=0,B=A.length;S<B;S++){const P=A[S],k=b(P,D),Z=x%N,ie=Z%k.boundary,ae=Z+ie;x+=ie,ae!==0&&N-ae<k.storage&&(x+=N-ae),S===0&&(w=x),x+=k.storage}const F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((x-w)/Float32Array.BYTES_PER_ELEMENT),I.__offset=w}}const y=x%N;return y>0&&(x+=N-y),v.__size=x,v.__cache={},this}function b(v,C){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){const C=v.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}const b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function E_(){return Sn===null&&(Sn=new Mu(b_,16,16,wi,In),Sn.name="DFG_LUT",Sn.minFilter=jt,Sn.magFilter=jt,Sn.wrapS=Vn,Sn.wrapT=Vn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class w_{constructor(e={}){const{canvas:t=Zh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=an}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const b=h,m=new Set([Yo,qo,Xo]),p=new Set([an,Dn,Os,ns,Ho,Vo]),v=new Uint32Array(4),C=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let N=null,y=null;const g=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let U=!1,I=null,A=null,D=null,w=null;this._outputColorSpace=Kt;let F=0,S=0,B=null,P=-1,k=null;const Z=new vt,ie=new vt;let ae=null;const J=new Ze(0);let pe=0,Ee=t.width,fe=t.height,he=1,we=null,ce=null;const H=new vt(0,0,Ee,fe),K=new vt(0,0,Ee,fe);let $=!1;const W=new Bs,se=new jo;let le=!1,ue=!1;const _e=new ct,Ie=new V,ye=new vt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function je(){return B===null?he:1}let X=i;function ft(R,q){return t.getContext(R,q)}let Ke,at,Te,mt,Ge,Ve,O,E,j,Me,de,be,Re,G,Y,oe,z,te,Q,xe,me,ve,Ne;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),X===null){const q="webgl2";if(X=ft(q,R),X===null)throw ft(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),rt("WebGLRenderer: "+R.message),R}function Xe(){Ke=new R0(X),Ke.init(),me=new m_(X,Ke),at=new _0(X,Ke,e,me),Te=new f_(X,Ke),at.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),A=X.createFramebuffer(),D=X.createFramebuffer(),w=X.createFramebuffer(),mt=new L0(X),Ge=new jg,Ve=new p_(X,Ke,Te,Ge,at,me,mt),O=new A0(T),E=new If(X),ve=new m0(X,E),j=new C0(X,E,mt,ve),Me=new I0(X,j,E,ve,mt),te=new D0(X,at,Ve),Y=new v0(Ge),de=new Qg(T,O,Ke,at,ve,Y),be=new S_(T,Ge),Re=new t_,G=new o_(Ke),z=new p0(T,O,Te,Me,_,l),oe=new d_(T,Me,at),Ne=new y_(X,mt,at,Te),Q=new g0(X,Ke,mt),xe=new P0(X,Ke,mt),mt.programs=de.programs,T.capabilities=at,T.extensions=Ke,T.properties=Ge,T.renderLists=Re,T.shadowMap=oe,T.state=Te,T.info=mt}b!==an&&(L=new U0(b,t.width,t.height,o,s,r));const Se=new x_(T,X);this.xr=Se,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=Ke.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ke.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(R){R!==void 0&&(he=R,this.setSize(Ee,fe,!1))},this.getSize=function(R){return R.set(Ee,fe)},this.setSize=function(R,q,re=!0){if(Se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=R,fe=q,t.width=Math.floor(R*he),t.height=Math.floor(q*he),re===!0&&(t.style.width=R+"px",t.style.height=q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Ee*he,fe*he).floor()},this.setDrawingBufferSize=function(R,q,re){Ee=R,fe=q,he=re,t.width=Math.floor(R*re),t.height=Math.floor(q*re),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(b===an){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,q,re,ee){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,q,re,ee),Te.viewport(Z.copy(H).multiplyScalar(je()).round())},this.getScissor=function(R){return R.copy(K)},this.setScissor=function(R,q,re,ee){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,q,re,ee),Te.scissor(ie.copy(K).multiplyScalar(je()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(R){Te.setScissorTest($=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,re=!0){let ee=0;if(R){let ne=!1;if(B!==null){const Pe=B.texture.format;ne=m.has(Pe)}if(ne){const Pe=B.texture.type,Ue=p.has(Pe),Ce=z.getClearColor(),De=z.getClearAlpha(),ze=Ce.r,$e=Ce.g,et=Ce.b;Ue?(v[0]=ze,v[1]=$e,v[2]=et,v[3]=De,X.clearBufferuiv(X.COLOR,0,v)):(C[0]=ze,C[1]=$e,C[2]=et,C[3]=De,X.clearBufferiv(X.COLOR,0,C))}else ee|=X.COLOR_BUFFER_BIT}q&&(ee|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&X.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),z.dispose(),Re.dispose(),G.dispose(),Ve.dispose(),Ge.dispose(),O.dispose(),Me.dispose(),j.dispose(),ve.dispose(),Ne.dispose(),de.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",fl),Se.removeEventListener("sessionend",pl),pi.stop()};function ke(R){R.preventDefault(),Cl("WebGLRenderer: Context Lost."),U=!0}function Ye(){Cl("WebGLRenderer: Context Restored."),U=!1;const R=mt.autoReset,q=oe.enabled,re=oe.autoUpdate,ee=oe.needsUpdate,ne=oe.type;Xe(),mt.autoReset=R,oe.enabled=q,oe.autoUpdate=re,oe.needsUpdate=ee,oe.type=ne}function Ae(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const q=R.target;q.removeEventListener("dispose",ut),Tt(q)}function Tt(R){$n(R),Ge.remove(R)}function $n(R){const q=Ge.get(R).programs;q!==void 0&&(q.forEach(function(re){de.releaseProgram(re)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,re,ee,ne,Pe){q===null&&(q=Be);const Ue=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ce=hh(R,q,re,ee,ne);Te.setMaterial(ee,Ue);let De=re.index,ze=1;if(ee.wireframe===!0){if(De=j.getWireframeAttribute(re),De===void 0)return;ze=2}const $e=re.drawRange,et=re.attributes.position;let Oe=$e.start*ze,tt=($e.start+$e.count)*ze;Pe!==null&&(Oe=Math.max(Oe,Pe.start*ze),tt=Math.min(tt,(Pe.start+Pe.count)*ze)),De!==null?(Oe=Math.max(Oe,0),tt=Math.min(tt,De.count)):et!=null&&(Oe=Math.max(Oe,0),tt=Math.min(tt,et.count));const Mt=tt-Oe;if(Mt<0||Mt===1/0)return;ve.setup(ne,ee,Ce,re,De);let gt,pt=Q;if(De!==null&&(gt=E.get(De),pt=xe,pt.setIndex(gt)),ne.isMesh)ee.wireframe===!0?(Te.setLineWidth(ee.wireframeLinewidth*je()),pt.setMode(X.LINES)):pt.setMode(X.TRIANGLES);else if(ne.isLine){let Ot=ee.linewidth;Ot===void 0&&(Ot=1),Te.setLineWidth(Ot*je()),ne.isLineSegments?pt.setMode(X.LINES):ne.isLineLoop?pt.setMode(X.LINE_LOOP):pt.setMode(X.LINE_STRIP)}else ne.isPoints?pt.setMode(X.POINTS):ne.isSprite&&pt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))pt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Ot=ne._multiDrawStarts,Fe=ne._multiDrawCounts,Ht=ne._multiDrawCount,ot=De?E.get(De).bytesPerElement:1,mi=Ge.get(ee).currentProgram.getUniforms();for(let Ft=0;Ft<Ht;Ft++)mi.setValue(X,"_gl_DrawID",Ft),pt.render(Ot[Ft]/ot,Fe[Ft])}else if(ne.isInstancedMesh)pt.renderInstances(Oe,Mt,ne.count);else if(re.isInstancedBufferGeometry){const Ot=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Fe=Math.min(re.instanceCount,Ot);pt.renderInstances(Oe,Mt,Fe)}else pt.render(Oe,Mt)};function dl(R,q,re,ee){I!==null&&R.isNodeMaterial&&I.setObject(ee,R),le===!0&&Y.setState(R,re,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,cs(R,q,ee),R.side=Ei,R.needsUpdate=!0,cs(R,q,ee),R.side=Tn):cs(R,q,ee)}this.compile=function(R,q,re=null){re===null&&(re=R),I!==null&&I.renderStart(R,q,re),y=G.get(re),y.init(q),M.push(y),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),R!==re&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),ue=this.localClippingEnabled,le=Y.init(this.clippingPlanes,ue),le===!0&&Y.setGlobalState(this.clippingPlanes,q),I!==null&&oe.render(y.state.shadowsArray,re,q);const ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Pe=ne.material;if(Pe)if(Array.isArray(Pe))for(let Ue=0;Ue<Pe.length;Ue++){const Ce=Pe[Ue];dl(Ce,re,q,ne),ee.add(Ce)}else dl(Pe,re,q,ne),ee.add(Pe)}),y=M.pop(),I!==null&&I.renderEnd(),ee},this.compileAsync=function(R,q,re=null){const ee=this.compile(R,q,re);return new Promise(ne=>{function Pe(){if(ee.forEach(function(Ue){const De=Ge.get(Ue).currentProgram;(De===void 0||De.isReady())&&ee.delete(Ue)}),ee.size===0){ne(R);return}setTimeout(Pe,10)}Ke.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Jr=null;function ch(R){Jr&&Jr(R)}function fl(){pi.stop()}function pl(){pi.start()}const pi=new Bu;pi.setAnimationLoop(ch),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(R){Jr=R,Se.setAnimationLoop(R),R===null?pi.stop():pi.start()},Se.addEventListener("sessionstart",fl),Se.addEventListener("sessionend",pl),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(R,q);const re=Se.enabled===!0&&Se.isPresenting===!0,ee=L!==null&&(B===null||re)&&L.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(q),q=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,q,B),y=G.get(R,M.length),y.init(q),y.state.textureUnits=Ve.getTextureUnits(),M.push(y),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?se.setFromArrayCamera(q):W.setFromProjectionMatrix(_e,vn,q.reversedDepth),ue=this.localClippingEnabled,le=Y.init(this.clippingPlanes,ue),N=Re.get(R,g.length),N.init(),g.push(N),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const Ue=T.xr.getDepthSensingMesh();Ue!==null&&Qr(Ue,q,-1/0,T.sortObjects)}Qr(R,q,0,T.sortObjects),N.finish(),I!==null&&I.updateLights(y.state.lightsArray),T.sortObjects===!0&&N.sort(we,ce),He=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,He&&z.addToRenderList(N,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&Y.beginShadows();const ne=y.state.shadowsArray;if(oe.render(ne,R,q),le===!0&&Y.endShadows(),(ee&&L.hasRenderPass())===!1){const Ue=N.opaque,Ce=N.transmissive;if(y.setupLights(),q.isArrayCamera){const De=q.cameras;if(Ce.length>0)for(let ze=0,$e=De.length;ze<$e;ze++){const et=De[ze];gl(Ue,Ce,R,et)}He&&z.render(R);for(let ze=0,$e=De.length;ze<$e;ze++){const et=De[ze];ml(N,R,et,et.viewport)}}else Ce.length>0&&gl(Ue,Ce,R,q),He&&z.render(R),ml(N,R,q)}B!==null&&S===0&&(Ve.updateMultisampleRenderTarget(B),Ve.updateRenderTargetMipmap(B)),ee&&L.end(T),R.isScene===!0&&R.onAfterRender(T,R,q),ve.resetDefaultState(),P=-1,k=null,M.pop(),M.length>0?(y=M[M.length-1],Ve.setTextureUnits(y.state.textureUnits),le===!0&&Y.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?N=g[g.length-1]:N=null,I!==null&&I.renderEnd()};function Qr(R,q,re,ee){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){const Ue=q.isArrayCamera?se:W;if(!R.frustumCulled||R.intersectsFrustum(Ue)){ee&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const Ce=Me.update(R),De=R.material;De.visible&&N.push(R,Ce,De,re,ye.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){const Ue=q.isArrayCamera?se:W;if(!R.frustumCulled||R.intersectsFrustum(Ue)){const Ce=Me.update(R),De=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ye.copy(Ce.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(De)){const ze=Ce.groups;for(let $e=0,et=ze.length;$e<et;$e++){const Oe=ze[$e],tt=De[Oe.materialIndex];tt&&tt.visible&&N.push(R,Ce,tt,re,ye.z,Oe,q)}}else De.visible&&N.push(R,Ce,De,re,ye.z,null,q)}}}const Pe=R.children;for(let Ue=0,Ce=Pe.length;Ue<Ce;Ue++)Qr(Pe[Ue],q,re,ee)}function ml(R,q,re,ee){const{opaque:ne,transmissive:Pe,transparent:Ue}=R;y.setupLightsView(re),le===!0&&Y.setGlobalState(T.clippingPlanes,re),ee&&Te.viewport(Z.copy(ee)),ne.length>0&&Ks(ne,q,re),Pe.length>0&&Ks(Pe,q,re),Ue.length>0&&Ks(Ue,q,re),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function gl(R,q,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){const Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new Ln(1,1,{generateMipmaps:!0,type:Oe?In:an,minFilter:ai,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Pe=y.state.transmissionRenderTarget[ee.id],Ue=ee.viewport||Z;Pe.setSize(Ue.z*T.transmissionResolutionScale,Ue.w*T.transmissionResolutionScale);const Ce=T.getRenderTarget(),De=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(Pe),T.getClearColor(J),pe=T.getClearAlpha(),pe<1&&T.setClearColor(16777215,.5),T.clear(),He&&z.render(re);const $e=T.toneMapping;T.toneMapping=Yn;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),le===!0&&Y.setGlobalState(T.clippingPlanes,ee),Ks(R,re,ee),Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let tt=0,Mt=q.length;tt<Mt;tt++){const gt=q[tt],{object:pt,geometry:Ot,material:Fe,group:Ht}=gt;if(Fe.side===Tn&&pt.layers.test(ee.layers)){const ot=Fe.side;Fe.side=qt,Fe.needsUpdate=!0,_l(pt,re,ee,Ot,Fe,Ht),Fe.side=ot,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe))}T.setRenderTarget(Ce,De,ze),T.setClearColor(J,pe),et!==void 0&&(ee.viewport=et),T.toneMapping=$e}function Ks(R,q,re){const ee=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Pe=R.length;ne<Pe;ne++){const Ue=R[ne],{object:Ce,geometry:De,group:ze}=Ue;let $e=Ue.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Ce.layers.test(re.layers)&&_l(Ce,q,re,De,$e,ze)}}function _l(R,q,re,ee,ne,Pe){I!==null&&ne.isNodeMaterial&&I.setObject(R,ne),R.onBeforeRender(T,q,re,ee,ne,Pe),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(T,q,re,ee,R,Pe),ne.transparent===!0&&ne.side===Tn&&ne.forceSinglePass===!1?(ne.side=qt,ne.needsUpdate=!0,T.renderBufferDirect(re,q,ee,ne,R,Pe),ne.side=Ei,ne.needsUpdate=!0,T.renderBufferDirect(re,q,ee,ne,R,Pe),ne.side=Tn):T.renderBufferDirect(re,q,ee,ne,R,Pe),R.onAfterRender(T,q,re,ee,ne,Pe)}function vl(R){let q=0;for(const re of R)re.texture!==null&&q++;return q}function cs(R,q,re){q.isScene!==!0&&(q=Be);const ee=Ge.get(R),ne=y.state.lights,Pe=y.state.shadowsArray,Ue=ne.state.version,Ce=de.getParameters(R,ne.state,Pe,q,re,y.state.lightProbeGridArray),De=de.getProgramCacheKey(Ce);let ze=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;const $e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=O.get(R.envMap||ee.environment,$e),ee.envMapRotation=ee.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",ut),ze=new Map,ee.programs=ze,ee.programVariants=new Map);let et=ze.get(De);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Ue)return Ml(R,Ce),et}else Ce.uniforms=de.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,re,Ce),R.onBeforeCompile(Ce,T),et=de.acquireProgram(Ce,De),ze.set(De,et),ee.uniforms=Ce.uniforms;const Oe=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=Y.uniform),Ml(R,Ce),ee.needsLights=fh(R),ee.lightsStateVersion=Ue,ee.needsLights&&(Oe.ambientLightColor.value=ne.state.ambient,Oe.lightProbe.value=ne.state.probe,Oe.sunLights.value=ne.state.sun,Oe.sunLightShadows.value=ne.state.sunShadow,Oe.directionalLights.value=ne.state.directional,Oe.directionalLightShadows.value=ne.state.directionalShadow,Oe.spotLights.value=ne.state.spot,Oe.spotLightShadows.value=ne.state.spotShadow,Oe.rectAreaLights.value=ne.state.rectArea,Oe.ltc_1.value=ne.state.rectAreaLTC1,Oe.ltc_2.value=ne.state.rectAreaLTC2,Oe.pointLights.value=ne.state.point,Oe.pointLightShadows.value=ne.state.pointShadow,Oe.hemisphereLights.value=ne.state.hemi,Oe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Oe.sunShadowCascade.value=ne.state.sunShadowCascade,Oe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Oe.spotLightMatrix.value=ne.state.spotLightMatrix,Oe.spotLightMap.value=ne.state.spotLightMap,Oe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=vl(y.state.lightProbeGridArray),ee.currentProgram=et,ee.uniformsList=null,et}function uh(R,q,re,ee,ne){const Pe=Ge.get(R),Ue=Pe.currentProgram.id+","+ee+","+ne;let Ce=Pe.programVariants.get(Ue);return Ce===void 0?(Ce=cs(R,q,re),Pe.programVariants.set(Ue,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=ee,Pe.toneMapping=ne),Ce}function xl(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ml(R,q){const re=Ge.get(R);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function hh(R,q,re,ee,ne){q.isScene!==!0&&(q=Be),Ve.resetTextureUnits();const Pe=q.fog,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Ce=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:it.workingColorSpace,De=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ze=O.get(ee.envMap||Ue,De),$e=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,et=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Oe=!!re.morphAttributes.position,tt=!!re.morphAttributes.normal,Mt=!!re.morphAttributes.color;let gt=Yn;ee.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(gt=T.toneMapping);const pt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ot=pt!==void 0?pt.length:0,Fe=Ge.get(ee),Ht=y.state.lights;if(le===!0&&(ue===!0||R!==k)){const _t=R===k&&ee.id===P;Y.setState(ee,R,_t)}let ot=!1,mi=!1;ee.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Ht.state.version||ne.isBatchedMesh&&Fe.batching===!1||!ne.isBatchedMesh&&Fe.batching===!0||ne.isBatchedMesh&&Fe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Fe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Fe.instancing===!1||!ne.isInstancedMesh&&Fe.instancing===!0||ne.isSkinnedMesh&&Fe.skinning===!1||!ne.isSkinnedMesh&&Fe.skinning===!0||ne.isInstancedMesh&&Fe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Fe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Fe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Fe.instancingMorph===!1&&ne.morphTexture!==null||Fe.envMap!==ze||ee.fog===!0&&Fe.fog!==Pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Y.numPlanes||Fe.numIntersection!==Y.numIntersection)||Fe.vertexAlphas!==$e||Fe.vertexTangents!==et||Fe.morphTargets!==Oe||Fe.morphNormals!==tt||Fe.morphColors!==Mt||Fe.morphTargetsCount!==Ot||Fe.numLightProbeGrids!==vl(y.state.lightProbeGridArray)?ot=!0:(Fe.outputColorSpace!==Ce||Fe.toneMapping!==gt)&&(mi=!0):(ot=!0,Fe.__version=ee.version);let Ft=Fe.currentProgram;(ot===!0||mi===!0)&&(Ft=mi===!0?uh(ee,q,ne,Ce,gt):cs(ee,q,ne),I&&ee.isNodeMaterial&&I.onUpdateProgram(ee,Ft,Fe));let Js=!1,Kn=!1,gi=!1;const st=Ft.getUniforms(),Pt=Fe.uniforms;if(Te.useProgram(Ft.program)&&(Js=!0,Kn=!0,gi=!0),ee.id!==P&&(P=ee.id,Kn=!0),Js||k!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(X,"projectionMatrix",R.projectionMatrix),st.setValue(X,"viewMatrix",R.matrixWorldInverse);const At=st.map.cameraPosition;At!==void 0&&At.setValue(X,Ie.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&st.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&st.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,Kn=!0,gi=!0)}if(Fe.needsLights&&(Ht.state.sunShadowMap.length>0&&st.setValue(X,"sunShadowMap",Ht.state.sunShadowMap,Ve),Ht.state.directionalShadowMap.length>0&&st.setValue(X,"directionalShadowMap",Ht.state.directionalShadowMap,Ve),Ht.state.spotShadowMap.length>0&&st.setValue(X,"spotShadowMap",Ht.state.spotShadowMap,Ve),Ht.state.pointShadowMap.length>0&&st.setValue(X,"pointShadowMap",Ht.state.pointShadowMap,Ve)),ne.isSkinnedMesh){st.setOptional(X,ne,"bindMatrix"),st.setOptional(X,ne,"bindMatrixInverse");const _t=ne.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(X,"boneTexture",_t.boneTexture,Ve))}ne.isBatchedMesh&&(st.setOptional(X,ne,"batchingTexture"),st.setValue(X,"batchingTexture",ne._matricesTexture,Ve),st.setOptional(X,ne,"batchingIdTexture"),st.setValue(X,"batchingIdTexture",ne._indirectTexture,Ve),st.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&st.setValue(X,"batchingColorTexture",ne._colorsTexture,Ve));const dn=re.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(ne,re,Ft),(Kn||Fe.receiveShadow!==ne.receiveShadow)&&(Fe.receiveShadow=ne.receiveShadow,st.setValue(X,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(Pt.envMapIntensity.value=q.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=E_()),Kn){if(st.setValue(X,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&dh(Pt,gi),Pe&&ee.fog===!0&&be.refreshFogUniforms(Pt,Pe),be.refreshMaterialUniforms(Pt,ee,he,fe,y.state.transmissionRenderTarget[R.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const _t=x;let At=0;for(const Un of y.state.lightProbeGridArray)Un.texture!==null&&(_t.textures[At]=Un.texture,_t.min[At]=Un.boundingBox.min,_t.max[At]=Un.boundingBox.max,_t.resolution[At]=Un.resolution,At++);for(const Un in _t)_t[Un].length=At;Pt.probesSH.value=_t.textures,Pt.probesMin.value=_t.min,Pt.probesMax.value=_t.max,Pt.probesResolution.value=_t.resolution}Ir.upload(X,xl(Fe),Pt,Ve)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ir.upload(X,xl(Fe),Pt,Ve),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&st.setValue(X,"center",ne.center),st.setValue(X,"modelViewMatrix",ne.modelViewMatrix),st.setValue(X,"normalMatrix",ne.normalMatrix),st.setValue(X,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const _t=ee.uniformsGroups;for(let At=0,Un=_t.length;At<Un;At++){const yl=_t[At];Ne.update(yl,Ft),Ne.bind(yl,Ft)}}return Ft}function dh(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function fh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,q,re){const ee=Ge.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=q,Ge.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const re=Ge.get(R);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,re=0){B=R,F=q,S=re;let ee=null,ne=!1,Pe=!1;if(R){const Ce=Ge.get(R);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(X.FRAMEBUFFER,Ce.__webglFramebuffer),Z.copy(R.viewport),ie.copy(R.scissor),ae=R.scissorTest,Te.viewport(Z),Te.scissor(ie),Te.setScissorTest(ae),P=-1;return}else if(Ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Ve.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $e=R.depthTexture;if(Ce.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Pe=!0);const ze=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[q])?ee=ze[q][re]:ee=ze[q],ne=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?ee=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?ee=ze[re]:ee=ze,Z.copy(R.viewport),ie.copy(R.scissor),ae=R.scissorTest}else Z.copy(H).multiplyScalar(he).floor(),ie.copy(K).multiplyScalar(he).floor(),ae=$;if(re!==0&&(ee=A),Te.bindFramebuffer(X.FRAMEBUFFER,ee)&&Te.drawBuffers(R,ee),Te.viewport(Z),Te.scissor(ie),Te.setScissorTest(ae),ne){const Ce=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,re)}else if(Pe){const Ce=q;for(let De=0;De<R.textures.length;De++){const ze=Ge.get(R.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,ze.__webglTexture,re,Ce)}}else if(R!==null&&re!==0){const Ce=Ge.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,re)}P=-1};function Sl(R){const q=Ge.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=at.textureFormatReadable(R.format),q.__typeReadable=at.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,re,ee,ne,Pe,Ue,Ce=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De){Te.bindFramebuffer(X.FRAMEBUFFER,De);try{const ze=R.textures[Ce],$e=ze.format,et=ze.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Oe=Sl(ze);if(Oe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ee&&re>=0&&re<=R.height-ne&&X.readPixels(q,re,ee,ne,me.convert($e),me.convert(et),Pe)}finally{const ze=B!==null?Ge.get(B).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,q,re,ee,ne,Pe,Ue,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De)if(q>=0&&q<=R.width-ee&&re>=0&&re<=R.height-ne){Te.bindFramebuffer(X.FRAMEBUFFER,De);const ze=R.textures[Ce],$e=ze.format,et=ze.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Oe=Sl(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.bufferData(X.PIXEL_PACK_BUFFER,Pe.byteLength,X.STREAM_READ),X.readPixels(q,re,ee,ne,me.convert($e),me.convert(et),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Mt=B!==null?Ge.get(B).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,Mt);const gt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await $h(X,gt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(tt),X.deleteSync(gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,re=0){const ee=Math.pow(2,-re),ne=Math.floor(R.image.width*ee),Pe=Math.floor(R.image.height*ee),Ue=q!==null?q.x:0,Ce=q!==null?q.y:0;Ve.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,Ue,Ce,ne,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(R,q,re=null,ee=null,ne=0,Pe=0){let Ue,Ce,De,ze,$e,et,Oe,tt,Mt;const gt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(re!==null)Ue=re.max.x-re.min.x,Ce=re.max.y-re.min.y,De=re.isBox3?re.max.z-re.min.z:1,ze=re.min.x,$e=re.min.y,et=re.isBox3?re.min.z:0;else{const st=Math.pow(2,-ne);Ue=Math.floor(gt.width*st),Ce=Math.floor(gt.height*st),R.isDataArrayTexture?De=gt.depth:R.isData3DTexture?De=Math.floor(gt.depth*st):De=1,ze=0,$e=0,et=0}ee!==null?(Oe=ee.x,tt=ee.y,Mt=ee.z):(Oe=0,tt=0,Mt=0);const pt=me.convert(q.format),Ot=me.convert(q.type);let Fe;q.isData3DTexture?(Ve.setTexture3D(q,0),Fe=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ve.setTexture2DArray(q,0),Fe=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D(q,0),Fe=X.TEXTURE_2D),Te.activeTexture(X.TEXTURE0),Te.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const Ht=Te.getParameter(X.UNPACK_ROW_LENGTH),ot=Te.getParameter(X.UNPACK_IMAGE_HEIGHT),mi=Te.getParameter(X.UNPACK_SKIP_PIXELS),Ft=Te.getParameter(X.UNPACK_SKIP_ROWS),Js=Te.getParameter(X.UNPACK_SKIP_IMAGES);Te.pixelStorei(X.UNPACK_ROW_LENGTH,gt.width),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt.height),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,ze),Te.pixelStorei(X.UNPACK_SKIP_ROWS,$e),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,et);const Kn=R.isDataArrayTexture||R.isData3DTexture,gi=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const st=Ge.get(R),Pt=Ge.get(q),dn=Ge.get(st.__renderTarget),_t=Ge.get(Pt.__renderTarget);Te.bindFramebuffer(X.READ_FRAMEBUFFER,dn.__webglFramebuffer),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<De;At++)Kn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,ne,et+At),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,Pe,Mt+At)),X.blitFramebuffer(ze,$e,ze+Ue,$e+Ce,Oe,tt,Oe+Ue,tt+Ce,X.DEPTH_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||Ge.has(R)){const st=Ge.get(R),Pt=Ge.get(q);Te.bindFramebuffer(X.READ_FRAMEBUFFER,D),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,w);for(let dn=0;dn<De;dn++)Kn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,st.__webglTexture,ne,et+dn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,st.__webglTexture,ne),gi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pt.__webglTexture,Pe,Mt+dn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,Pe),ne!==0?X.blitFramebuffer(ze,$e,ze+Ue,$e+Ce,Oe,tt,Oe+Ue,tt+Ce,X.COLOR_BUFFER_BIT,X.NEAREST):gi?X.copyTexSubImage3D(Fe,Pe,Oe,tt,Mt+dn,ze,$e,Ue,Ce):X.copyTexSubImage2D(Fe,Pe,Oe,tt,ze,$e,Ue,Ce);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,Ot,gt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,gt.data):X.texSubImage3D(Fe,Pe,Oe,tt,Mt,Ue,Ce,De,pt,Ot,gt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,Ue,Ce,pt,Ot,gt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,gt.width,gt.height,pt,gt.data):X.texSubImage2D(X.TEXTURE_2D,Pe,Oe,tt,Ue,Ce,pt,Ot,gt);Te.pixelStorei(X.UNPACK_ROW_LENGTH,Ht),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ot),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,mi),Te.pixelStorei(X.UNPACK_SKIP_ROWS,Ft),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,Js),Pe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Fe),Te.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){F=0,S=0,B=null,Te.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Pc={type:"change"},al={type:"start"},Ku={type:"end"},br=new Qo,Lc=new En,T_=Math.cos(70*yi.DEG2RAD),yt=new V,Yt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ca=1e-6;class A_ extends Lf{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new on,this._lastTargetPosition=new V,this._quat=new on().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new V,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new V,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=C_.bind(this),this._onPointerDown=R_.bind(this),this._onPointerUp=P_.bind(this),this._onContextMenu=F_.bind(this),this._onMouseWheel=I_.bind(this),this._onKeyDown=N_.bind(this),this._onTouchStart=U_.bind(this),this._onTouchMove=O_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=z_.bind(this),this._interceptControlUp=B_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pc),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Yt:i>Math.PI&&(i-=Yt),s<-Math.PI?s+=Yt:s>Math.PI&&(s-=Yt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(br.origin.copy(this.object.position),br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(br.direction))<T_?this.object.lookAt(this.target):(Lc.setFromNormalAndCoplanarPoint(this.object.up,this.target),br.intersectPlane(Lc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ca||this._lastTargetPosition.distanceToSquared(this.target)>Ca?(this.dispatchEvent(Pc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function R_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function C_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function P_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ku),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(al)}function D_(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function I_(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(al),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ku))}function N_(n){this.enabled!==!1&&this._handleKeyDown(n)}function U_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(al)}function O_(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function F_(n){this.enabled!==!1&&n.preventDefault()}function z_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class k_ extends _u{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new hn;e.deleteAttribute("uv");const t=new bi({side:qt}),i=new bi,s=new Rf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Su(e,i,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new nt(e,Vi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new nt(e,Vi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new nt(e,Vi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const d=new nt(e,Vi(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const f=new nt(e,Vi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const h=new nt(e,Vi(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Vi(n){return new Nu({color:0,emissive:16777215,emissiveIntensity:n})}const _s=new V;function cn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;_s.copy(e),_s[i]=0,_s.normalize();const c=.5*a/(a+o),u=1-_s.angleTo(n)/l;return Math.sign(_s[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Xs extends hn{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new V,c=new V,u=new V(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,b=new V,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:b.set(1,0,0),h[v+0]=cn(b,c,"z","y",r,i),h[v+1]=1-cn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),h[v+0]=1-cn(b,c,"z","y",r,i),h[v+1]=1-cn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),h[v+0]=1-cn(b,c,"x","z",r,e),h[v+1]=cn(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),h[v+0]=1-cn(b,c,"x","z",r,e),h[v+1]=1-cn(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),h[v+0]=1-cn(b,c,"x","y",r,e),h[v+1]=1-cn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),h[v+0]=cn(b,c,"x","y",r,e),h[v+1]=1-cn(b,c,"y","x",r,t);break}}static fromJSON(e){return new Xs(e.width,e.height,e.depth,e.segments,e.radius)}}const Xt=4.5;function Ci(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Er(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const es=n=>6-Math.abs(7-n);function G_(n){const e=Ci(n),t=[],i=new Map,s=new Map;for(let y=-2;y<=2;y++)for(let g=-2;g<=2;g++)Math.abs(g+y)<=2&&t.push({q:g,r:y,x:Math.sqrt(3)*Xt*(g+y/2),z:1.5*Xt*y});const r=Er(["bosque","bosque","bosque","bosque","campo","campo","campo","campo","pradera","pradera","pradera","pradera","arcilla","arcilla","arcilla","montana","montana","montana","desierto"],e);t.forEach((y,g)=>y.type=r[g]);const a=t.filter(y=>y.type!=="desierto"),o=(y,g)=>y!==g&&Math.hypot(y.x-g.x,y.z-g.z)<Xt*1.8,l=[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12],c=y=>y.n===6||y.n===8;for(let y=0;y<5e3;y++){const g=Er(l,e);if(a.forEach((M,L)=>M.n=g[L]),!a.some(M=>c(M)&&a.some(L=>c(L)&&o(M,L))))break}for(const y of t){const g=[];for(let M=0;M<6;M++){const L=Math.PI/6+M*Math.PI/3,T=y.x+Xt*Math.cos(L),U=y.z+Xt*Math.sin(L),I=`${Math.round(T*20)},${Math.round(U*20)}`;i.has(I)||i.set(I,{key:I,x:T,z:U,tiles:[],edges:[]});const A=i.get(I);A.tiles.push(y),g.push(A)}for(let M=0;M<6;M++){const L=g[M],T=g[(M+1)%6],U=[L.key,T.key].sort().join("|");if(!s.has(U)){const I={a:L,b:T,count:0};s.set(U,I),L.edges.push(I),T.edges.push(I)}s.get(U).count++}}const u=[...i.values()],d=[...s.values()],f=d.filter(y=>y.count===1),h=[...new Set(f.flatMap(y=>[y.a,y.b]))].sort((y,g)=>Math.atan2(y.z,y.x)-Math.atan2(g.z,g.x)),_=Er(["3:1","3:1","3:1","3:1","madera","arcilla","lana","trigo","mineral"],e),b=[0,3,7,10,13,17,20,23,27].map((y,g)=>{const M=h[y],L=h[(y+1)%30],T=(M.x+L.x)/2,U=(M.z+L.z)/2,I=f.find(w=>w.a===M&&w.b===L||w.a===L&&w.b===M),A=M.tiles.find(w=>L.tiles.includes(w)),D=Math.hypot(T-A.x,U-A.z);return{kind:_[g],a:M,b:L,e:I,x:T+(T-A.x)/D*2.05,z:U+(U-A.z)/D*2.05}}),m=(y,g)=>y.a===g?y.b:y.a,p=[],v=[],C=y=>y.tiles.reduce((g,M)=>g+(M.n?es(M.n):0),0)+e()*5,x=u.map(y=>[C(y),y]).sort((y,g)=>g[0]-y[0]).map(y=>y[1]),N=y=>p.find(g=>g.v===y);for(const y of[0,1,2,3,3,2,1,0]){const g=x.find(M=>!N(M)&&!M.edges.some(L=>N(m(L,M))));p.push({v:g,player:y,city:!1})}for(const y of p){let g=y.v;for(let M=0,L=1+Math.floor(e()*2);M<L;M++){const T=Er(g.edges,e).find(U=>!v.some(I=>I.e===U)&&!N(m(U,g)));if(!T)break;v.push({e:T,player:y.player}),g=m(T,g)}}return p[0].city=!0,p[5].city=!0,{tiles:t,coast:h,ports:b,buildings:p,roads:v,vertices:u,edges:d}}function Io(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in d.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(d.attributes[_]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in d.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(d.morphAttributes[_]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=d.index.count;else if(d.attributes.position!==void 0)_=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const h=n[f].index;for(let _=0;_<h.count;++_)d.push(h.getX(_)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Dc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let b=0;b<a[u].length;++b)h.push(a[u][b][f]);const _=Dc(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Dc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new un(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,h=u.count;f<h;f++)for(let _=0;_<t;_++){const b=u.getComponent(f,_);o.setComponent(f+d,_,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const H_={madera:"#2f6b4a",arcilla:"#c4573a",lana:"#8fb84a",trigo:"#e6ad2e",mineral:"#6d7f96"};function $s(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Ud(i);return s.colorSpace=Kt,s.anisotropy=8,s}function wr(n,e,t){n.beginPath(),e.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=t,n.fill()}function si(n,e,t,i,s){n.beginPath(),n.arc(e,t,i,0,7),n.fillStyle=s,n.fill()}function V_(n,e,t,i,s){if(n.save(),n.translate(t,i),n.scale(s/100,s/100),n.lineJoin=n.lineCap="round",e==="madera")for(const[r,a]of[[-6,22],[6,-16]])n.fillStyle="#8a5633",n.beginPath(),n.roundRect(r-42,a-17,84,34,17),n.fill(),n.fillStyle="#6b3f25",n.fillRect(r-26,a+5,46,4),n.fillRect(r-16,a-6,30,4),si(n,r+27,a,17,"#e9bf85"),si(n,r+27,a,10,"#c78f55"),si(n,r+27,a,4.5,"#e9bf85");else if(e==="arcilla")for(const[r,a]of[[-46,8],[2,8],[-22,-24]])n.fillStyle="#8f3523",n.beginPath(),n.roundRect(r,a,44,28,5),n.fill(),n.fillStyle="#d9694a",n.beginPath(),n.roundRect(r,a,44,21,5),n.fill(),n.fillStyle="#f0977a",n.fillRect(r+6,a+4,24,4);else if(e==="lana"){const r="#2b3336",a=[[-26,2,17],[-20,-15,16],[-2,-22,17],[16,-14,15],[20,4,15],[6,13,16],[-14,14,16],[-3,-3,22]];n.strokeStyle=r,n.lineWidth=9,n.lineCap="round";for(const o of[-22,-9,5,17])n.beginPath(),n.moveTo(o,20),n.lineTo(o,42),n.stroke();for(const[o,l,c]of a)si(n,o,l,c+4.5,r);for(const[o,l,c]of a)si(n,o,l,c,"#fffdf6");n.fillStyle=r;for(const[o,l,c]of[[18,-21,-.5],[47,-20,.5]])n.beginPath(),n.ellipse(o,l,10,5.5,c,0,7),n.fill();n.beginPath(),n.ellipse(33,-9,13,18,-.2,0,7),n.fill(),si(n,28,-13,3,"#fffdf6"),si(n,38,-14,3,"#fffdf6")}else if(e==="trigo"){for(const r of[-.42,0,.42]){n.save(),n.translate(0,42),n.rotate(r),n.strokeStyle="#a06a12",n.lineWidth=4,n.beginPath(),n.moveTo(0,0),n.lineTo(0,-62),n.stroke();for(let a=0;a<4;a++)for(const o of[-1,1])n.beginPath(),n.ellipse(o*7,-42-a*12,5.5,9,o*.5,0,7),n.fillStyle=o>0?"#e0a01f":"#f9d565",n.fill();n.restore()}n.fillStyle="#b8452f",n.fillRect(-11,18,22,8)}else wr(n,[[-44,24],[-34,-12],[-6,-36],[28,-26],[46,8],[34,30],[-20,36]],"#6a7b92"),wr(n,[[-34,-12],[-6,-36],[4,-6],[-14,12]],"#c3cedb"),wr(n,[[-6,-36],[28,-26],[4,-6]],"#93a3b8"),wr(n,[[4,-6],[28,-26],[46,8],[34,30],[8,16]],"#4b5b72");n.restore()}const W_=(n,e,t)=>$s(128,128,i=>{i.fillStyle=e,i.fillRect(0,0,128,128);const s=34,r=64,a=94;({1:[[r,r]],2:[[s,s],[a,a]],3:[[s,s],[r,r],[a,a]],4:[[s,s],[a,s],[s,a],[a,a]],5:[[s,s],[a,s],[r,r],[s,a],[a,a]],6:[[s,s],[a,s],[s,r],[a,r],[s,a],[a,a]]})[n].forEach(([l,c])=>si(i,l,c,12,t))}),X_=()=>{const n=$s(256,256,e=>{const t=Ci(9);e.fillStyle="#888",e.fillRect(0,0,256,256);for(let i=0;i<260;i++)e.fillStyle=t()>.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.fillRect(t()*256-60,t()*256,60+t()*200,1+t()*1.5)});return n.colorSpace=An,n.wrapS=n.wrapT=Fr,n.repeat.set(.4,.4),n},q_=""+new URL("agua-relieve-U0oc2ZHq.webp",import.meta.url).href,Y_=""+new URL("agua-CSphSDov.webp",import.meta.url).href,Z_=""+new URL("carta-abundancia-Hx5WddMu.webp",import.meta.url).href,$_=""+new URL("carta-arcilla-PngoZqO0.webp",import.meta.url).href,K_=""+new URL("carta-caballero-DBtFxG8a.webp",import.meta.url).href,J_=""+new URL("carta-caminos-DaPxu2de.webp",import.meta.url).href,Q_=""+new URL("carta-dorso-shM8tRdC.webp",import.meta.url).href,j_=""+new URL("carta-lana-D7IkoXtL.webp",import.meta.url).href,ev=""+new URL("carta-madera-CtiB5wQ3.webp",import.meta.url).href,tv=""+new URL("carta-mineral-C6UBDG68.webp",import.meta.url).href,nv=""+new URL("carta-monopolio-Deax6oxD.webp",import.meta.url).href,iv=""+new URL("carta-punto-DElF1JM6.webp",import.meta.url).href,sv=""+new URL("carta-trigo-eLQ49JBT.webp",import.meta.url).href,rv=""+new URL("costos-0-3RU2LXJZ.webp",import.meta.url).href,av=""+new URL("costos-1-BFC2d45P.webp",import.meta.url).href,ov=""+new URL("costos-2-Chs7UZTb.webp",import.meta.url).href,lv=""+new URL("costos-3-BXinvfRj.webp",import.meta.url).href,cv=""+new URL("madera-c-DsjLrV6M.webp",import.meta.url).href,uv=""+new URL("madera-g-BJ7AtrWF.webp",import.meta.url).href,hv=""+new URL("premio-army-Lbnw1O_r.webp",import.meta.url).href,dv=""+new URL("premio-road-CdHScYK0.webp",import.meta.url).href,fv=""+new URL("truco-10b-BNltlTkp.webp",import.meta.url).href,pv=""+new URL("truco-10c-wNmuHwLs.webp",import.meta.url).href,mv=""+new URL("truco-10e-Dk4KlWWw.webp",import.meta.url).href,gv=""+new URL("truco-10o-DwHkF2Nb.webp",import.meta.url).href,_v=""+new URL("truco-11b-B_dhNHOb.webp",import.meta.url).href,vv=""+new URL("truco-11c-YQNZS4Sp.webp",import.meta.url).href,xv=""+new URL("truco-11e-o4JzUyDC.webp",import.meta.url).href,Mv=""+new URL("truco-11o-DIT1zYtn.webp",import.meta.url).href,Sv=""+new URL("truco-12b-B3wGde5b.webp",import.meta.url).href,yv=""+new URL("truco-12c-C1hmraV3.webp",import.meta.url).href,bv=""+new URL("truco-12e-oYKkC9Mt.webp",import.meta.url).href,Ev=""+new URL("truco-12o-EzOtQXlh.webp",import.meta.url).href,wv=""+new URL("truco-1b-DnU_f-Nn.webp",import.meta.url).href,Tv=""+new URL("truco-1c-_fHs_5kQ.webp",import.meta.url).href,Av=""+new URL("truco-1e-D40tCe4-.webp",import.meta.url).href,Rv=""+new URL("truco-1o-WQIaaOot.webp",import.meta.url).href,Cv=""+new URL("truco-2b-B-8iz5cB.webp",import.meta.url).href,Pv=""+new URL("truco-2c-C2GWoVqY.webp",import.meta.url).href,Lv=""+new URL("truco-2e-DtvHMisW.webp",import.meta.url).href,Dv=""+new URL("truco-2o-CjilwYUX.webp",import.meta.url).href,Iv=""+new URL("truco-3b-UnuTM5ZX.webp",import.meta.url).href,Nv=""+new URL("truco-3c-BUaTin_3.webp",import.meta.url).href,Uv=""+new URL("truco-3e-Bzu-BE2u.webp",import.meta.url).href,Ov=""+new URL("truco-3o-BZwNxp9p.webp",import.meta.url).href,Fv=""+new URL("truco-4b-DnfI-X5v.webp",import.meta.url).href,zv=""+new URL("truco-4c-CQFv90tR.webp",import.meta.url).href,Bv=""+new URL("truco-4e-CgUolGpf.webp",import.meta.url).href,kv=""+new URL("truco-4o-BaRaU5qN.webp",import.meta.url).href,Gv=""+new URL("truco-5b-BbwGvKr0.webp",import.meta.url).href,Hv=""+new URL("truco-5c-Xq5b7A5f.webp",import.meta.url).href,Vv=""+new URL("truco-5e-t48vmHyU.webp",import.meta.url).href,Wv=""+new URL("truco-5o-B-p6FbAO.webp",import.meta.url).href,Xv=""+new URL("truco-6b-CRuF-g8a.webp",import.meta.url).href,qv=""+new URL("truco-6c-CDXwtTTK.webp",import.meta.url).href,Yv=""+new URL("truco-6e-BBkt-hVJ.webp",import.meta.url).href,Zv=""+new URL("truco-6o-CM6HuRCu.webp",import.meta.url).href,$v=""+new URL("truco-7b-BVCD6XUU.webp",import.meta.url).href,Kv=""+new URL("truco-7c-Dvv0TJoy.webp",import.meta.url).href,Jv=""+new URL("truco-7e-FbHWQ0u2.webp",import.meta.url).href,Qv=""+new URL("truco-7o-CAdNAPMa.webp",import.meta.url).href,jv=""+new URL("truco-dorso-DwkJ0LoM.webp",import.meta.url).href,Ju=Object.assign({"./baked/agua-relieve.webp":q_,"./baked/agua.webp":Y_,"./baked/carta-abundancia.webp":Z_,"./baked/carta-arcilla.webp":$_,"./baked/carta-caballero.webp":K_,"./baked/carta-caminos.webp":J_,"./baked/carta-dorso.webp":Q_,"./baked/carta-lana.webp":j_,"./baked/carta-madera.webp":ev,"./baked/carta-mineral.webp":tv,"./baked/carta-monopolio.webp":nv,"./baked/carta-punto.webp":iv,"./baked/carta-trigo.webp":sv,"./baked/costos-0.webp":rv,"./baked/costos-1.webp":av,"./baked/costos-2.webp":ov,"./baked/costos-3.webp":lv,"./baked/madera-c.webp":cv,"./baked/madera-g.webp":uv,"./baked/premio-army.webp":hv,"./baked/premio-road.webp":dv,"./baked/truco-10b.webp":fv,"./baked/truco-10c.webp":pv,"./baked/truco-10e.webp":mv,"./baked/truco-10o.webp":gv,"./baked/truco-11b.webp":_v,"./baked/truco-11c.webp":vv,"./baked/truco-11e.webp":xv,"./baked/truco-11o.webp":Mv,"./baked/truco-12b.webp":Sv,"./baked/truco-12c.webp":yv,"./baked/truco-12e.webp":bv,"./baked/truco-12o.webp":Ev,"./baked/truco-1b.webp":wv,"./baked/truco-1c.webp":Tv,"./baked/truco-1e.webp":Av,"./baked/truco-1o.webp":Rv,"./baked/truco-2b.webp":Cv,"./baked/truco-2c.webp":Pv,"./baked/truco-2e.webp":Lv,"./baked/truco-2o.webp":Dv,"./baked/truco-3b.webp":Iv,"./baked/truco-3c.webp":Nv,"./baked/truco-3e.webp":Uv,"./baked/truco-3o.webp":Ov,"./baked/truco-4b.webp":Fv,"./baked/truco-4c.webp":zv,"./baked/truco-4e.webp":Bv,"./baked/truco-4o.webp":kv,"./baked/truco-5b.webp":Gv,"./baked/truco-5c.webp":Hv,"./baked/truco-5e.webp":Vv,"./baked/truco-5o.webp":Wv,"./baked/truco-6b.webp":Xv,"./baked/truco-6c.webp":qv,"./baked/truco-6e.webp":Yv,"./baked/truco-6o.webp":Zv,"./baked/truco-7b.webp":$v,"./baked/truco-7c.webp":Kv,"./baked/truco-7e.webp":Jv,"./baked/truco-7o.webp":Qv,"./baked/truco-dorso.webp":jv}),Pa={},ex=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)||/iP(hone|ad|od)/.test(navigator.userAgent),Qu=!ex&&typeof createImageBitmap=="function",ju=async(n,e=2)=>{if(Qu)try{return await createImageBitmap(await(await fetch(n)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}const t=new Image;t.decoding="async",t.src=n;try{return await t.decode(),t}catch(i){if(!e)throw i;return await new Promise(s=>setTimeout(s,500)),ju(n,e-1)}};function hi(n){if(Pa[n])return Pa[n];const e=Pa[n]=new It;return e.colorSpace=Kt,e.anisotropy=8,e.userData.ready=ju(Ju[`./baked/${n}.webp`]).then(t=>{e.image=t,e.flipY=!(Qu&&t instanceof ImageBitmap),e.needsUpdate=!0,e.userData.done=!0}),e.userData.ready.catch(()=>{}),e}function Ls(n,e=()=>{}){let t=0;return Promise.all(n.map(i=>hi(i).userData.ready.then(()=>e(++t/n.length))))}const tx=n=>Object.keys(Ju).map(e=>e.slice(8,-5)).filter(e=>e.startsWith(n)),nx=`#include <lights_fragment_begin>
  vec3 side = transformDirectionByInverseViewMatrix( geometryNormal, viewMatrix ), part = side * side;
  irradiance += part.x * ( side.x > 0.0 ? 0.95 : 0.78 ) + part.y * ( side.y > 0.0 ? 1.7 : 0.55 ) + part.z * ( side.z > 0.0 ? 1.76 : 0.7 );`,ix=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",nx)};function Qt(n){const e=new Nu(n);return e.onBeforeCompile=ix,e}const Ds=Qe,sx="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",Nr=Ds.shadowmap_pars_fragment.indexOf(sx),Ic=Ds.shadowmap_pars_fragment.indexOf(") * 0.2;",Nr);if(Nr>0&&Ic>Nr){const n=(e,t)=>`texture( shadowMap, vec3( shadowCoord.xy + vec2( ${e}, ${t} ) * radius, shadowCoord.z ) )`;Ds.shadowmap_pars_fragment=`${Ds.shadowmap_pars_fragment.slice(0,Nr)}shadow = ( ${n("-1.0","-1.0")} + ${n("1.0","-1.0")} + ${n("-1.0","1.0")} + ${n("1.0","1.0")} ) * 0.25;${Ds.shadowmap_pars_fragment.slice(Ic+8)}`}else console.warn("Cambió el sombreado de three: revisar src/matte.js");const rx=["#0f8f8a","#ee6a4d","#6f3b72","#e2a51f"],Rn=.24,ni={w:5.4,h:8};function ax(n,e){const t=e?1.2:1,i=e?1.3:1,s=new Pn,r=[],a=[],o=[],l=[],c=Qt({color:"#b9ab92"}),u=Qt({color:"#e6e3d6"}),d=X_(),f=ce=>new Co({color:ce,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,bumpMap:d,bumpScale:.22}),h=rx.map(f),_=(ce,H,K)=>{const $=hi(ce);return $.repeat.set(1/H,1/K),$.offset.set(.5,.5),Qt({map:$,color:"#d3c9b6"})};function b(ce,H,K=s){return ce.traverse($=>{$.isMesh&&($.castShadow=$.receiveShadow=!0)}),H&&(ce.userData.info=H,r.push(ce)),K.add(ce),ce}const m=ce=>(ce.userData.home={x:ce.position.x,y:ce.position.y,z:ce.position.z,ry:ce.rotation.y},ce);function p(ce,H,K=.045){const $=new as(new ks(ce),{depth:H-K*2,bevelSize:K,bevelThickness:K,bevelOffset:-K,bevelSegments:2});return $.translate(0,0,K),$.rotateX(-Math.PI/2),$}const v=ce=>[...Array(6)].map((H,K)=>{const $=Math.PI/6+K*Math.PI/3;return new ge(ce*Math.cos($),ce*Math.sin($))}),C=Xt*5.5,x=C*Math.cos(Math.PI/6),N=n.coast.map(ce=>({a:(Math.atan2(-ce.z,ce.x)+Math.PI*2)%(Math.PI*2),p:new ge(ce.x,-ce.z)}));for(let ce=0;ce<6;ce++){const H=Math.PI/6+ce*Math.PI/3,K=H+Math.PI/3,$=(H+K)/2,W=(ue,_e)=>new ge(ue*Math.cos(_e),ue*Math.sin(_e)),se=N.map(ue=>({p:ue.p,a:ue.a<H-.001?ue.a+Math.PI*2:ue.a})).filter(ue=>ue.a<=K+.001).sort((ue,_e)=>_e.a-ue.a).map(ue=>ue.p),le=new nt(p([W(x,H),W(C,$),W(x,K),...se],Rn),[c,c]);b(le).renderOrder=6}const y=new ci(1.05,1.05,.12,48);y.rotateY(Math.PI/2);for(const ce of n.ports){const H=new nt(y,c);H.position.set(ce.x,Rn+.06,ce.z),b(H,{kind:"port",port:ce.kind})}const g=p(v(Xt-.035),Rn),M=new ci(1.32,1.32,.22,6);M.rotateY(Math.PI/2);for(const ce of n.tiles){const H=new Pn;if(H.position.set(ce.x,0,ce.z),H.userData.tile=ce,b(new nt(g,[c,c]),{kind:"tile",type:ce.type,n:ce.n},H).renderOrder=5,ce.n){const K=new nt(M,c);K.position.y=Rn+(e?.3:.11),K.scale.setScalar(i),b(K,{kind:"token",n:ce.n},H),o.push(K)}s.add(H),a.push(H)}const L=(ce,H)=>{const K=new as(new ks(ce.map($=>new ge(...$))),{depth:H-.12,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:3});return K.translate(0,0,-(H-.12)/2),K},T=L([[-.72,0],[.72,0],[.72,.78],[.42,.98],[.42,1.36],[.12,1.36],[.12,1.18],[-.3,1.46],[-.72,.98]],1.1),U=L([[-1.2,0],[1.2,0],[1.2,.95],[.66,1.4],[.02,.98],[.02,1.95],[-.32,1.95],[-.32,1.72],[-.86,1.72],[-.86,1.95],[-1.2,1.95]],1.15),I=new Xs(2.85,.52,.56,4,.14),A=(ce,H,K,$,W,se,le)=>{const ue=new nt(ce,h[H]);return ue.position.set($,W,se),ue.rotation.y=le,ue.scale.setScalar(t),b(ue,{kind:K,player:H})},D=Ci(31),w=new nt(new Zr([[0,0],[.82,0],[.86,.1],[.8,.24],[.56,.6],[.42,1.25],[.4,1.5],[.98,1.6],[1.02,1.68],[.96,1.75],[.52,1.82],[.46,2.25],[.34,2.4],[0,2.44]].map(ce=>new ge(...ce)),56),f("#2b2f33"));w.scale.setScalar(t),b(w,{kind:"robber"});const F=(ce,H,K=.35)=>{const $=[];for(const[W,se,le]of[[ce/2-K,H/2-K,0],[-ce/2+K,H/2-K,1],[-ce/2+K,-H/2+K,2],[ce/2-K,-H/2+K,3]])for(let ue=0;ue<=6;ue++){const _e=(le+ue/6)*Math.PI/2;$.push(new ge(W+K*Math.cos(_e),se+K*Math.sin(_e)))}return $},S=p(F(ni.w,ni.h),.05,.008),B=Object.fromEntries(Object.keys(H_).map(ce=>[ce,_(`carta-${ce}`,ni.w,ni.h)])),P={};function k(ce,H,K,$,W){P[W.res||"dev"]={x:K,y:H*.056+.03,z:$,ry:0};const se=new Pn,le=[];for(let ue=0;ue<H;ue++){const _e=new nt(S,[ce,u]);_e.position.set((D()-.5)*.14,ue*.056,(D()-.5)*.14),_e.rotation.y=(D()-.5)*.03,ue===H-1?se.add(_e):(_e.updateMatrix(),le.push(S.clone().applyMatrix4(_e.matrix)))}return se.add(new nt(Io(le),u)),se.position.set(K,0,$),b(se,W)}Object.keys(B).forEach((ce,H)=>k(B[ce],14,-40+H%2*6.6,-12+Math.floor(H/2)*9.4,{kind:"deck",res:ce}));const Z=_("carta-dorso",ni.w,ni.h);k(Z,18,40,-12,{kind:"dev"});const ie={},ae=p(F(6.6,8),.12,.02);for(const[ce,H]of[["road",-3.4],["army",5.2]]){const K=new nt(ae,[_(`premio-${ce}`,6.6,8),c]);K.position.set(40,0,H),K.rotation.y=(D()-.5)*.08,b(K,{kind:"award",which:ce}),ie[ce]=m(K)}const J=(ce,H,K)=>{const $=b(new nt(S,[ce,u]),K),W=P[H];return $.position.set(W.x,W.y,W.z),$.visible=!1,m($)},pe={},Ee={};for(const ce of Object.keys(B))pe[ce]=[...Array(5)].map(()=>J(B[ce],ce,{kind:"hand"}));pe.dev=[J(Z,"dev",{kind:"dev"})];for(const[ce,H]of[["caballero",3],["punto",1],["caminos",1],["abundancia",1],["monopolio",1]]){const K=_(`carta-${ce}`,ni.w,ni.h);Ee[ce]=[...Array(H)].map(()=>J(K,"dev",{kind:"dev"}))}const fe=[],he=p(F(6.4,8),.1,.02);[[-26,30,0],[26,30,0],[26,-30,Math.PI],[-26,-30,Math.PI]].forEach(([ce,H,K],$)=>{const W=(ye,Be)=>K?[ce-ye,H-Be]:[ce+ye,H+Be],se=()=>(D()-.5)*.1,le=fe[$]={road:[],town:[],city:[]};for(let ye=0;ye<15;ye++){const[Be,He]=W(-1.6+ye*.86,3.4);le.road.push(m(A(I,$,"road",Be,.26,He,Math.PI/2+se())))}for(let ye=0;ye<5;ye++){const[Be,He]=W(-1.2+ye*2.1,-.6);le.town.push(m(A(T,$,"town",Be,0,He,K+se())))}for(let ye=0;ye<4;ye++){const[Be,He]=W(-.8+ye*3,-3.4);le.city.push(m(A(U,$,"city",Be,0,He,K+se())))}const ue=new nt(he,[_(`costos-${$}`,6.4,8),c]),[_e,Ie]=W(-7,.6);ue.position.set(_e,0,Ie),ue.rotation.y=K+se()*.6,b(ue,{kind:"cost"})});const we=new Xs(1.7,1.7,1.7,5,.24);return[["#f4efe0",ox],["#c93c2b","#fff4e2"]].forEach(([ce,H],K)=>{const $=new nt(we,[3,4,1,6,2,5].map(se=>new Co({map:W_(se,ce,H),roughness:.6,specularIntensity:.25}))),W=e?1.5:1.4;$.position.set(38.6+K*3.4,.85*W,12.5+K*1.1),$.rotation.y=.3+K*.7,$.scale.setScalar(W),l.push(b($,{kind:"dice"}))}),{root:s,picks:r,tiles:a,tokens:o,dice:l,robber:w,pool:fe,cards:pe,devs:Ee,awards:ie,deckTop:P,tokenScale:i}}const ox="#1d2b2a",Tr=new V(1,0,0),Nc=new V(0,0,1),lx={1:[Tr,0],6:[Tr,Math.PI],3:[Nc,Math.PI/2],4:[Nc,-Math.PI/2],2:[Tr,-Math.PI/2],5:[Tr,Math.PI/2]};function Uc(n,e){return new on().setFromAxisAngle(new V(0,1,0),e).multiply(new on().setFromAxisAngle(...lx[n]))}const La=["madera","arcilla","lana","trigo","mineral","dev"],cx=.21,Da=n=>1-Math.pow(1-n,3),eh={wide:{hand:59.5,dice:{x:-1.8,z:25.2,gap:3.6,dz:0},diceShot:{x:0,z:25.4,w:25,h:12,phi:.42},road:{x:-11.9,z:27.2},roadShow:{x:-11.9,z:27.2},army:{x:11.9,z:27.2},armyShow:{x:11.9,z:27.2}},small:{hand:53.5,dice:{x:13.7,z:21.6,gap:2.4,dz:-2.6},diceShot:{x:14.6,z:20.4,w:15,h:12,phi:.38,m:{x:14.6,z:20.4,w:15,h:12,phi:.38}},road:{x:-18.8,z:18.6},roadShow:{x:0,z:26.6},army:{x:18.8,z:-18.6},armyShow:{x:0,z:36.4}}},th=(n,e,t)=>{if(!t)return{x:(n-(e-1)/2)*6.1,z:33.5};const i=Math.floor(n/3),s=Math.min(3,e-i*3);return{x:(n%3-(s-1)/2)*6.1,z:27.5+i*8.8}};function ux({set:n,tween:e,shades:t,small:i}){const s=eh[i?"small":"wide"],r=new Map,a=[];let o=[],l=[];function c(L,T,{ms:U=620,delay:I=0,arc:A=3.2,hide:D=!1,quat:w=null}={}){const F=L.userData,S=F.moveId=(F.moveId||0)+1;F.liftId=(F.liftId||0)+1,F.baseY=T.y;const B=L.position.clone(),P=L.rotation.y,k=Math.hypot(T.x-B.x,T.z-B.z);if(k<.02&&Math.abs(T.y-B.y)<.02&&!w)return L.rotation.y=T.ry,D&&(L.visible=!1),t.drop(L),Promise.resolve();t.lift(L);const Z=Math.atan2(Math.sin(T.ry-P),Math.cos(T.ry-P)),ie=Math.min(A,.5+k*.25);return e(U,ae=>{if(F.moveId!==S)return;const J=Da(ae);L.position.set(B.x+(T.x-B.x)*J,B.y+(T.y-B.y)*J+Math.sin(J*Math.PI)*ie,B.z+(T.z-B.z)*J),w||(L.rotation.y=P+Z*J),ae===1&&(D&&(L.visible=!1),t.drop(L))},I,"light")}function u(L,T,U,{ms:I=900,delay:A=0,out:D=!1}={}){const w=L.userData,F=w.moveId=(w.moveId||0)+1;w.liftId=(w.liftId||0)+1,w.baseY=(D?U:T).y;const S={x:T.x-Math.sin(-T.ry)*20,z:T.z+Math.cos(T.ry)*20};return t.lift(L),e(I,B=>{if(w.moveId!==F)return;const P=D?1-(B<.5?2*B*B:1-2*(1-B)**2):1-(1-B)**2.4,k=1-P,Z=Math.min(1,P/.7);L.position.set(k*k*U.x+2*P*k*S.x+P*P*T.x,U.y+(T.y-U.y)*Z+Math.sin(Z*Math.PI)*6,k*k*U.z+2*P*k*S.z+P*P*T.z),L.rotation.y=U.ry+(T.ry-U.ry)*Z,B===1&&(D&&(L.visible=!1),t.drop(L))},A,"light")}function d(L,T){const U=L.userData,I=U.moveId=(U.moveId||0)+1,A=L.position.clone(),D=L.rotation.y,w=T.y<A.y;if(U.liftId=(U.liftId||0)+1,U.baseY=T.y,Math.hypot(T.x-A.x,T.z-A.z)<.02&&Math.abs(T.y-A.y)<.002){L.rotation.y=T.ry,t.drop(L);return}t.lift(L),e(850,F=>{if(U.moveId!==I)return;const S=Da(Math.min(1,F/.6)),B=w?Math.max(0,(F-.6)/.4):Math.min(1,F/.25);L.position.set(A.x+(T.x-A.x)*S,A.y+(T.y-A.y)*B,A.z+(T.z-A.z)*S),L.rotation.y=D+(T.ry-D)*S,F===1&&t.drop(L)},0,"light")}const f=L=>{let T=7;for(const U of L)T=T*31+U.charCodeAt(0)|0;return(T&255)/255-.5};function h(L){const T=new Map;for(const[I,A,D]of L.builds){const w=D?"city":"town",F=`${w}${I}:${A.key}`;T.set(F,{player:I,kind:w,to:{x:A.x,y:Rn,z:A.z,ry:f(F)*.7}})}for(const[I,A]of L.roads){const D=`road${I}:${A.a.key}|${A.b.key}`;T.set(D,{player:I,kind:"road",to:{x:(A.a.x+A.b.x)/2,y:Rn+.26,z:(A.a.z+A.b.z)/2,ry:-Math.atan2(A.b.z-A.a.z,A.b.x-A.a.x)+f(D)*.05}})}for(const[I,A]of r)T.has(I)||(c(A,A.userData.home),A.userData.busy=!1,r.delete(I));let U=0;for(const[I,A]of T){if(r.has(I))continue;const D=n.pool[A.player][A.kind].findLast(w=>!w.userData.busy);D&&(D.userData.busy=!0,r.set(I,D),c(D,A.to,{delay:U++*90}))}}function _(L,T){const U={};for(const w of L)U[w]=(U[w]||0)+1;let I=0;for(const w of[...a]){if(U[w.res]>0){U[w.res]--;continue}a.splice(a.indexOf(w),1),w.mesh.userData.busy=!1,u(w.mesh,{x:w.mesh.position.x,y:w.mesh.position.y,z:w.mesh.position.z,ry:w.mesh.rotation.y},w.mesh.userData.home,{out:!0,delay:I++*90})}const A=new Set;for(const w of La)for(let F=U[w]||0;F>0;F--){const S=n.cards[w].find(k=>!k.userData.busy);if(!S)continue;const B=T?.[w]||S.userData.home;S.userData.busy=!0,S.visible=!0,S.userData.moveId=(S.userData.moveId||0)+1,S.position.set(B.x,Math.max(B.y??0,.6),B.z);const P={res:w,mesh:S,away:{x:B.x,y:S.position.y,z:B.z,ry:0}};a.push(P),A.add(P)}a.sort((w,F)=>La.indexOf(w.res)-La.indexOf(F.res));let D=0;a.forEach((w,F)=>{const S=(F-(a.length-1)/2)*Math.min(.13,.8/a.length),B={x:Math.sin(S)*26,y:.02+F*.058,z:s.hand-Math.cos(S)*26,ry:-S};A.has(w)?u(w.mesh,B,w.away,{delay:D++*170}):d(w.mesh,B)})}function b(L){const T=[],U=L.length;L.forEach((I,A)=>{const D=n.devs[I].find(w=>!T.includes(w));T.push(D),D.visible=!0,c(D,{...th(A,U,i),y:.03,ry:0},{delay:A*110,ms:750,arc:6})});for(const I of o)T.includes(I)||c(I,I.userData.home,{hide:!0,arc:5});o=T}const m=L=>({center:{x:s.dice.x+L*s.dice.gap,z:s.dice.z+L*s.dice.dz},side:{x:38.6+L*3.4,z:12.5+L}}),p=.85*n.dice[0].scale.x;function v({at:L,vals:T}){n.dice.forEach((U,I)=>{const A=m(I)[L];U.userData.at!==L&&(U.userData.at=L,c(U,{...A,y:p,ry:0},{quat:!0})),U.quaternion.copy(Uc(T[I],.35+I*.6))})}function C(L,T,{ms:U=1250,src:I}={}){const A={x:(m(0)[T].x+m(1)[T].x)/2,z:(m(0)[T].z+m(1)[T].z)/2},D=I||{x:A.x-6,z:A.z+9},w=Math.hypot(D.x-A.x,D.z-A.z)||1,F=(D.x-A.x)/w,S=(D.z-A.z)/w;return Promise.all(n.dice.map((B,P)=>{const k=B.userData,Z=k.moveId=(k.moveId||0)+1,ie=m(P)[T],ae={x:ie.x+F*9,z:ie.z+S*9};k.at=T,t.lift(B);const J=Uc(L[P],.35+P*.6),pe=new on,Ee=new V(.7+Math.random()*.4,Math.random()*.3,-.6+Math.random()*.4).normalize();return e(U,fe=>{if(k.moveId!==Z)return;const he=1-Math.pow(1-fe,2.4),we=Math.abs(Math.sin(Math.pow(fe,.75)*Math.PI*2.5))*Math.pow(1-fe,1.4)*6;B.position.set(ae.x+(ie.x-ae.x)*he,p+we+(1-he)*2.5+Math.sin(Math.min(1,(1-he)*1.2)*Math.PI)*.6,ae.z+(ie.z-ae.z)*he),B.quaternion.copy(pe.setFromAxisAngle(Ee,(1-he)*14)).multiply(J),fe===1&&(B.quaternion.copy(J),t.drop(B))},P*70,"light")}))}function x(L=[]){const T=n.tiles.filter(U=>L.includes(U.userData.tile)&&U.children[1]).map(U=>U.children[1]);for(const[U,I]of[[l.filter(A=>!T.includes(A)),0],[T.filter(A=>!l.includes(A)),1]])for(const A of U){const D=A.userData,w=D.moveId=(D.moveId||0)+1,F=A.position.y,S=A.scale.x,B=n.tokenScale*(1+I*(i?.35:.55));t.lift(A),e(420,P=>{if(D.moveId===w){const k=Da(P);A.position.y=F+(Rn+(i?.3:.11)+I*1.5-F)*k,A.scale.setScalar(S+(B-S)*k),P===1&&t.drop(A)}},0,"light")}l=T}function N(L,{from:T}={}){h(L),_(L.hand,T),b(L.shown),v(L.dice);const U=L.robber;c(n.robber,{x:U.x,y:Rn+(U.n?cx*n.tokenScale+(i?.19:0):0),z:U.z,ry:0},{arc:6,ms:800});for(const[I,A]of Object.entries(n.awards))c(A,L.awards[I]?{...s[L.awards[I]==="show"?`${I}Show`:I],y:0,ry:0}:A.userData.home,{arc:5,ms:800})}const y=()=>a.map((L,T)=>{const U=(T-(a.length-1)/2)*Math.min(.13,.8/a.length),I=26+(T%2?-1.8:1.8);return{res:L.res,pos:{x:Math.sin(U)*I,y:.5,z:s.hand-Math.cos(U)*I}}});function g(){let L=0;for(const[T,U]of r)if(/^(town|city)0/.test(T)){const I=U.userData.moveId;t.lift(U),e(1500,A=>{A===1&&t.drop(U),U.userData.moveId===I&&(U.position.y=Rn+Math.abs(Math.sin(A*Math.PI*3))*(1-A)*4.5)},L++*140,"light")}}const M={shot:s.diceShot,sum:(L,T)=>({pos:{x:(m(0).center.x+m(1).center.x)/2,y:1,z:Math.min(m(0).center.z,m(1).center.z)-4},text:`${T?`${T}: `:""}${L[0]} + ${L[1]} = ${L[0]+L[1]}`,sum:!0})};return{apply:N,dice:M,roll:C,raise:x,move:c,handSpots:y,cheer:g}}const Si=(n,e)=>n.a===e?n.b:n.a,Ia=(n,e)=>n.edges.find(t=>Si(t,n)===e),hx=(n,...e)=>e.every(t=>n.tiles.some(i=>i.type===t));function dx(n){const e=n.buildings.filter(w=>w.player===0).map(w=>w.v),t=e.find(w=>hx(w,"bosque","campo","pradera")),i=e.find(w=>w!==t),s=n.ports.find(w=>w.kind==="arcilla"),r=[s.a,s.b].find(w=>Ia(t,w)),a=r===s.a?s.b:s.a,o=w=>n.roads.find(F=>F.e.a===w||F.e.b===w).e,l=n.buildings.filter(w=>w.player!==0).map(w=>({player:w.player,v:w.v,e:o(w.v)})),c=[3,2,1].map(w=>l.slice(0,3).find(F=>F.player===w)),u=[1,2,3].map(w=>l.slice(3).find(F=>F.player===w)),d=new Set([...l.map(w=>w.v),t,i,a]),f=new Set(l.map(w=>w.e)),h=w=>!d.has(w)&&!w.edges.some(F=>d.has(Si(F,w)));let _=null;(function w(F,S){if(!_){if(S.length===3){h(F)&&(_=S);return}for(const B of F.edges){const P=Si(B,F);S.includes(B)||f.has(B)||d.has(P)||P===r||w(P,[...S,B])}}})(t,[]);let b=t;_?.forEach(w=>b=Si(w,b));const m=w=>w.tiles.reduce((F,S)=>F+(S.n?es(S.n):0),0),p=(w,F,S)=>F.every(B=>Math.hypot(B.x-w.x,B.z-w.z)>S),v=c.flatMap(w=>w.v.edges.map(F=>Si(F,w.v))).find(w=>p(w,[t],12)),C=new Set(c.map(w=>w.v)),x=n.vertices.filter(w=>!C.has(w)&&!w.edges.some(F=>C.has(Si(F,w)))&&p(w,[t,v],12)).sort((w,F)=>m(w)-m(F))[0],N=(w,F)=>F.some(S=>S.tiles.includes(w)),y=[t,i,a],g=l.map(w=>w.v),M=n.tiles.filter(w=>w.n),L=M.filter(w=>N(w,g)&&!N(w,y)).sort((w,F)=>es(F.n)-es(w.n))[0],T=l.find(w=>w.v.tiles.includes(L)).player,U=M.find(w=>!N(w,g)&&!N(w,y)),I=n.vertices.filter(w=>w!==t&&w.tiles.length===3&&w.tiles.every(F=>F.n)&&new Set(w.tiles.map(F=>F.type)).size===3&&new Set(w.tiles.map(F=>F.n)).size===3).sort((w,F)=>Math.hypot(w.x,w.z)-Math.hypot(F.x,F.z))[0],A=[...new Set(c.flatMap(w=>w.v.edges.map(F=>Si(F,w.v))))],D=t.tiles.find(w=>w.n===8)||t.tiles[0];return{A:t,B:i,P:a,D:b,step:r,port:s,trail:_,demo:I,banned:A,near:v,poor:x,target:L,victim:T,lonely:U,selfish:D,round1:c,round2:u,rivals:l,desert:n.tiles.find(w=>!w.n),eA:Ia(t,r),eP:Ia(r,a),eB:o(i)}}const fx=["Objetivo","La isla","Preparación","Tu turno","Comercio","Construir","El ladrón","Cartas especiales","Ganar","Repaso"];function px(n,e){const t=eh[e?"small":"wide"],i=dx(n),s=n.tiles.filter(S=>S.n===8),r=n.tiles.filter(S=>S.n===8||S.n===6),a=S=>n.tiles.filter(B=>B.type===S).sort((B,P)=>P.z-B.z)[0],o=(S,B=1.6)=>({x:S.x,y:B,z:S.z}),l=S=>({x:(S.a.x+S.b.x)/2,y:1,z:(S.a.z+S.b.z)/2}),c=(S,B)=>({...o(S.tiles.find(P=>P.type===B)),y:1.5}),u=(S,...B)=>{for(const P of B)S.hand.splice(S.hand.indexOf(P),1)},d=(S,...B)=>S.hand.push(...B),f={x:0,z:.6,w:40,h:36,phi:.4},h=(S=18,B=11.5)=>({x:0,z:27.6,w:S,h:B,phi:.35}),_=(S,B=21,P=18)=>({x:Math.max(-11,Math.min(11,S.x)),z:Math.max(-9,Math.min(10,S.z)),w:B,h:P,phi:.5}),b={x:0,z:0,w:45,h:43,m:f},m={x:0,z:10.5,w:46,h:61,phi:.6,m:f},p={x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:17,h:15,phi:.7,m:{x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:15,h:12.5,phi:.6}},v={x:0,z:30,w:27,h:20,phi:.5,m:h(21,12)},C={x:0,z:3,w:47,h:56,phi:.5,m:{...f,w:42}},x=e?[{x:-13,z:17},{x:13,z:12},{x:13,z:-15},{x:-13,z:-15}]:[{x:-15,z:24},{x:15,z:24},{x:15,z:-23},{x:-15,z:-23}],N=["Vos","Coral","Ciruela","Mostaza"],y=[[0,4,2],[3,6,5],[2,3,2],[1,5,4]].map(([S,B,P])=>({roll:[B,P],who:N[S],src:{x:x[S].x,z:x[S].z},do:k=>{k.dice.vals=[B,P]},tag:{pos:{...x[S],y:1},text:`${N[S]}: ${B+P}`,big:S===3}})),g=S=>S.map((B,P)=>({m:_(B.v),ms:e?1500:1100,do:k=>{k.builds.push([B.player,B.v]),k.roads.push([B.player,B.e])},tag:{pos:{x:B.v.x,y:2.6,z:B.v.z-1},text:`${P+1}. ${N[B.player]}`}})),M=g(i.round1),L=g(i.round2),T=i.demo.tiles.find(S=>S.type==="arcilla")||i.demo.tiles[0],U={count:4,more:S=>S===1?"Falta 1.":`Faltan ${S}.`,after:S=>u(S,...U.picked||["madera","arcilla","lana","trigo"]),ok:"Descartaste 4. Por eso no conviene guardar demasiadas cartas."},I=[{ch:0,title:"Llegá a 10 puntos",shot:{x:-23,z:29,w:21,h:17,phi:.75,m:{x:-21.7,z:30,w:14.5,h:11.5,phi:.6}},text:"Gana quien llega primero, en su turno. Una casa vale 1 punto y una ciudad, 2. Estas son tus piezas.",tags:[{pos:{x:-23,y:2.4,z:29.4},text:"Casa, 1 punto"},{pos:{x:-21.5,y:3,z:26.4},text:"Ciudad, 2 puntos"},{pos:{x:-21,y:1.4,z:34},text:"Caminos"}]},{ch:1,title:"Cada terreno da un recurso",shot:{...m,m:{x:-1.6,z:11.4,w:31,h:29,phi:.35}},text:"Tocá los seis puntos y mirá qué carta sale de cada terreno.",task:{collect:[["bosque","madera","El bosque da madera."],["arcilla","arcilla","Las colinas dan ladrillo."],["pradera","lana","La pradera da ovejas."],["campo","trigo","El campo da trigo."],["montana","mineral","La montaña da roca."],["desierto",null,"El desierto es el único que no da nada."]].map(([S,B,P])=>({pos:{x:a(S).x,y:.4,z:a(S).z+2.2},name:`Terreno: ${S==="montana"?"montaña":S==="arcilla"?"colinas":S}`,res:B,say:P})),after:S=>d(S,"madera","arcilla","lana","trigo","mineral"),show:[h(22)],ok:"Estos son los 5 recursos. Con ellos se construye todo. El desierto no da nada."}},{ch:1,title:"Los dados dicen qué produce",shot:m,set:S=>S.hand=[],text:"Cada terreno tiene un número. Tirá los dos dados y mirá cuáles se encienden.",task:{button:"Tirar los dados",roll:[5,3],raise:s,after:()=>{},ok:"5 y 3 suman 8: esta vez producen solo los terrenos con un 8."}},{ch:1,title:"El 6 y el 8 son los mejores",shot:b,raise:r,text:"Son los que más salen. Los puntitos te lo muestran: más puntitos, más chances. El 2 y el 12 casi no salen."},{ch:1,title:"Una casa cobra de lo que toca",shot:{...m,m:_(i.demo,20,17)},raise:i.demo.tiles,roll:[3,2],set:S=>{S.builds.push([0,i.demo]),S.dice.vals=[3,2]},text:`Las casas van en las esquinas y tocan hasta 3 terrenos. Los dados suman ${T.n}. ¿Qué terreno le paga a esta casa? Tocalo.`,task:{spots:i.demo.tiles.map(S=>({pos:{x:S.x,y:.4,z:S.z+2.4},good:S===T,name:`Terreno con el número ${S.n}`,no:`Ese tiene el ${S.n}. Paga solo cuando sale su número.`})),after:S=>d(S,"arcilla"),show:[h(14)],from:{arcilla:{x:T.x,y:1,z:T.z}},raise:[T],ok:"Eso es: te da 1 ladrillo. Por eso conviene tocar 3 terrenos distintos, con números buenos."}},{ch:2,title:"¿Quién empieza?",shot:C,set:S=>{S.builds=[],S.hand=[]},text:"El tablero arranca vacío. Cada jugador tira los dos dados, y empieza quien saca más.",task:{button:"Tirar los dados",turns:y,after:S=>y.forEach(B=>B.do(S)),ok:"Mostaza sacó 11 y empieza. Se sigue en el sentido de las agujas del reloj, así que vas último."}},{ch:2,title:"Primera ronda: una casa y un camino",shot:b,turns:M,set:S=>M.forEach(B=>B.do(S)),text:"En el sentido de las agujas del reloj, cada uno pone 1 casa y 1 camino, gratis: mostaza, ciruela, coral y después vos."},{ch:2,title:"Las casas no van pegadas",shot:b,points:!0,text:"Entre dos casas tiene que haber al menos dos bordes. Por eso, las esquinas con una cruz ya no se pueden usar.",tags:i.banned.map(S=>({pos:o(S,.3),text:"✕",no:!0}))},{ch:2,title:"Elegí tu primera esquina",shot:b,points:!0,text:"Te toca: en esta ronda ponés último. Buscá una esquina con 3 terrenos distintos y números que salgan seguido.",task:{spots:[{pos:o(i.A),good:!0,name:"Esquina con oveja 12, madera 8 y trigo 5"},{pos:o(i.near),name:"Esquina al lado de un rival",no:"Muy cerca de un rival. Entre dos casas tiene que haber al menos dos bordes."},{pos:o(i.poor),name:"Esquina de la costa",no:`Se puede, pero ahí solo tocás ${i.poor.tiles.length===1?"un terreno":`${i.poor.tiles.length} terrenos`}. Buscá una con tres.`}],after:S=>S.builds.push([0,i.A]),ok:"Muy buena: oveja, madera y trigo, y con un 8."}},{ch:2,title:"Sumale un camino",shot:p,points:!0,text:"Sale de la casa hacia donde quieras crecer. Acá conviene ir a la costa, donde hay un puerto.",task:{spots:i.A.edges.map(S=>({pos:l(S),good:S===i.eA,name:S===i.eA?"Camino hacia la costa":"Camino hacia el interior",no:"Es válido, pero por ahí te alejás del puerto. Probá hacia la costa."})),after:S=>S.roads.push([0,i.eA]),ok:"Listo. Más adelante vas a llegar al puerto por ahí."}},{ch:2,title:"Sos el último: ponés dos veces",shot:m,points:!0,text:"Ahora empieza la segunda ronda, y arranca quien puso último. Poné tu segunda casa con su camino. Puede estar lejos de la primera.",task:{spots:[{pos:o(i.B),good:!0,name:"Esquina con oveja y ladrillo"},{pos:o(i.step),name:"Esquina al lado de tu casa",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],show:[_(i.B),h(16)],after:S=>{S.builds.push([0,i.B]),S.roads.push([0,i.eB]),d(S,"lana","arcilla","arcilla")},from:{lana:c(i.B,"pradera"),arcilla:c(i.B,"arcilla")},ok:"La segunda casa ya te da cartas: 1 por cada terreno que toca. Cobrás 1 oveja y 2 ladrillos."}},{ch:2,title:"Y se vuelve al revés",shot:b,points:!0,turns:L,set:S=>L.forEach(B=>B.do(S)),text:"En contra de las agujas del reloj: coral, ciruela y, al final, mostaza. Cada uno pone su segunda casa con su camino y cobra sus cartas."},{ch:3,title:"Así es un turno",shot:m,points:!0,phase:"all",text:"Abre mostaza, que puso primero, y se sigue como el reloj. Cada turno tiene tres partes: tirás los dados, cambiás cartas si querés y construís si te alcanza."},{ch:3,title:"Te toca: tirá los dados",shot:m,points:!0,phase:0,text:"Ya jugaron los rivales. Todo turno empieza con los dados, y cobran todos los que toquen ese número.",task:{button:"Tirar los dados",roll:[5,3],raise:s,show:[f,h(19)],after:S=>d(S,"madera","lana"),from:{madera:c(i.A,"bosque"),lana:c(i.B,"pradera")},ok:"Salió 8 y tus dos casas tocan un 8: cobrás 1 madera y 1 oveja."}},{ch:4,title:"Cambiá con otros jugadores",shot:{...v,x:7,w:44,h:22,m:h(20)},points:!0,phase:1,text:"Te sobra una oveja y te falta trigo. En tu turno podés proponer cualquier cambio. Los demás solo pueden comerciar con vos.",task:{button:"Ofrecer 1 oveja por 1 trigo",after:S=>{u(S,"lana"),d(S,"trigo")},from:{trigo:{x:24,y:1,z:28}},ok:"Coral aceptó. Los dos ganaron algo."}},{ch:4,title:"O cambiá con el banco",shot:{x:-13,z:14,w:62,h:58,phi:.5,m:h(24)},points:!0,phase:1,set:S=>d(S,"lana","lana","lana"),text:"Pasaron unos turnos y juntaste 4 ovejas. Si nadie quiere cambiar, el banco siempre acepta: 4 cartas iguales por 1 a elección.",task:{button:"Dar 4 ovejas por 1 madera",after:S=>{u(S,"lana","lana","lana","lana"),d(S,"madera")},ok:"Hecho. Es caro, pero nunca falla."}},{ch:5,title:"Todo tiene un costo",shot:{x:-33,z:30.6,w:12,h:11,phi:.3,m:{x:-33,z:30.6,w:8.2,h:9,phi:.2}},points:!0,phase:2,set:S=>{d(S,"lana"),S.dice.vals=[6,6]},from:{lana:c(i.A,"pradera")},text:"Salió 12 y cobraste 1 oveja más. Esta tabla, que tiene cada jugador, dice qué cartas entregás por cada cosa."},{ch:5,title:"Pagá un camino",shot:v,points:!0,phase:2,text:"Un camino cuesta 1 madera y 1 ladrillo. Tocá esas dos cartas para pagarlo.",task:{need:["madera","arcilla"],no:"Esa no hace falta. El camino lleva 1 madera y 1 ladrillo.",more:()=>"Bien. Falta una.",then:"¡Pagado! Ahora tocá el borde que lleva al puerto. Siempre tiene que seguir desde una pieza tuya.",shot:p,spots:[{pos:l(i.eP),good:!0,name:"Borde que lleva al puerto"}],after:S=>{u(S,"madera","arcilla"),S.roads.push([0,i.eP])},ok:"Listo: tu camino ya llega al puerto."}},{ch:5,title:"Construí una casa",shot:p,points:!0,phase:2,text:"Cuesta 1 madera, 1 ladrillo, 1 oveja y 1 trigo, y justo los tenés. Va en una esquina a la que lleguen tus caminos.",task:{spots:[{pos:o(i.P),good:!0,name:"Esquina del puerto"},{pos:o(i.step),name:"Esquina intermedia",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],after:S=>{u(S,"madera","arcilla","lana","trigo"),S.builds.push([0,i.P])},ok:"¡Ya tenés 3 puntos!"}},{ch:5,title:"Aprovechá el puerto",shot:{x:i.port.x+5,z:27,w:30,h:24,phi:.5,m:{x:i.port.x/2,z:22.6,w:21,h:19,phi:.45}},points:!0,phase:1,set:S=>d(S,"arcilla","arcilla"),text:"Unos turnos después tenés 2 ladrillos. Tu casa toca el puerto de ladrillo, y ahí los cambiás por 1 carta a elección. En los puertos 3:1 son 3 iguales de cualquier recurso.",task:{button:"Dar 2 ladrillos por 1 roca",after:S=>{u(S,"arcilla","arcilla"),d(S,"mineral")},ok:"¡Mucho más barato que las 4 del banco!"}},{ch:5,title:"Convertila en ciudad",shot:{...p,x:i.A.x,z:i.A.z+1,m:{...p.m,x:i.A.x,z:i.A.z}},points:!0,phase:2,set:S=>d(S,"trigo","trigo","mineral","mineral"),text:"Unos turnos después tenés 2 trigos y 3 rocas: lo que cuesta una ciudad. Tocá tu casa para reemplazarla.",task:{spots:[{pos:o(i.A,2.2),good:!0,name:"Tu casa"}],after:S=>{u(S,"trigo","trigo","mineral","mineral","mineral"),S.builds.find(B=>B[1]===i.A)[2]=!0},ok:"Vale 2 puntos y ahora cobra 2 cartas en vez de 1."}},{ch:6,title:"¡Salió 7!",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,roll:[4,3],set:S=>{S.dice.vals=[4,3],S.hand=["madera","madera","arcilla","arcilla","lana","lana","trigo","trigo","mineral"]},text:"Con un 7 no cobra nadie. Y quien tiene más de 7 cartas descarta la mitad, redondeando para abajo. Tenés 9: tocá 4 para devolverlas.",task:U},{ch:6,title:"Mové el ladrón",shot:b,points:!0,text:"Quien sacó el 7 lo lleva a otro terreno, que deja de producir. Elegí uno que moleste a un rival.",task:{spots:[{pos:o(i.target),good:!0,name:`Bosque ${i.target.n}, con un rival`},{pos:o(i.selfish),name:`Bosque ${i.selfish.n}, con tu ciudad`,no:"Ahí está tu propia ciudad: te bloquearías a vos."},{pos:o(i.lonely),name:`Campo ${i.lonely.n}, sin nadie`,no:"Ahí no hay nadie a quien molestar ni robarle."}],show:[_(i.target),h(28,13)],after:S=>{S.robber=i.target,d(S,"mineral")},from:{mineral:{x:i.target.x,y:2,z:i.target.z}},ok:`Tapa el ${i.target.n}: ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.`}},{ch:7,title:"Comprá una carta de desarrollo",shot:{x:18,z:12,w:58,h:56,phi:.55,m:h(18)},points:!0,set:S=>S.hand=["lana","trigo","mineral"],text:"Cuesta 1 roca, 1 oveja y 1 trigo. Se compra boca abajo: solo vos sabés cuál te tocó.",task:{button:"Comprar una carta",after:S=>{u(S,"mineral","lana","trigo"),d(S,"dev")},ok:"Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno."}},{ch:7,title:"Hay cinco tipos",shot:{x:0,z:35,w:31,h:15,phi:.3,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.hand=[],S.shown=["caballero","punto","caminos","abundancia","monopolio"]},text:"Tocá cada carta para ver qué hace.",look:[["Caballero","Caballero: movés el ladrón y robás 1 carta, como si hubiera salido 7."],["Biblioteca","Punto: hay varias, como la Biblioteca o el Mercado, y cada una vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar."],["Dos caminos","Dos caminos: los ponés gratis."],["Abundancia","Abundancia: tomás 2 recursos a elección del banco."],["Monopolio","Monopolio: nombrás un recurso y todos te dan los que tengan."]].map(([S,B],P)=>{const k=th(P,5,e);return{pos:{x:k.x,y:.2,z:k.z+(e?3.4:5.5)},name:S,say:B,shot:{x:k.x,z:k.z,w:9,h:9.6,phi:.12}}})},{ch:7,title:"El camino más largo",shot:{x:-1,z:14,w:32,h:32,phi:.6,m:{x:-1.5,z:19.2,w:24,h:23,phi:.3}},points:!0,set:S=>{S.shown=[],i.trail.forEach(B=>S.roads.push([0,B])),S.awards.road="show"},text:"Con 5 caminos seguidos ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca."},{ch:7,title:"El ejército más grande",shot:{x:2,z:30,w:34,h:17,phi:.5,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.shown=["caballero","caballero","caballero"],S.awards.road=!0,S.awards.army="show"},text:"Con 3 caballeros jugados te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos."},{ch:8,title:"¡Ganaste!",cheer:!0,shot:{x:0,z:5,w:46,h:52,phi:.6,m:{...f,w:44}},points:!0,set:S=>{S.shown=[],S.awards.army=!0,S.builds.find(B=>B[1]===i.B)[2]=!0,S.builds.push([0,i.D])},text:"Dos ciudades, dos casas y las dos cartas especiales: 10 puntos en tu turno. Se termina la partida.",tags:[[i.A,2],[i.B,2],[i.P,1],[i.D,1],[t.road,2],[t.army,2]].map(([S,B])=>({pos:o(S,2),text:`+${B}`,big:!0}))},{ch:9,title:"Sale un 8 en el turno de un rival. ¿Cobrás?",shot:m,points:!0,raise:s,set:S=>S.dice.vals=[5,3],quiz:[["Sí, si toco un 8",!0,"Exacto. Los dados son para todos, sin importar de quién sea el turno."],["No, solo en mi turno",!1,"En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada."]]},{ch:9,title:"Tenés 7 cartas y sale un 7. ¿Cuántas descartás?",shot:{...m,m:h(24)},points:!0,set:S=>{S.hand=["madera","madera","arcilla","lana","lana","trigo","mineral"],S.dice.vals=[4,3]},quiz:[["3",!1,"Ninguna: solo se descarta si tenés más de 7."],["Ninguna",!0,"Bien. Con 7 zafás: se descarta desde 8."]]},{ch:9,title:"¿Qué te falta para una casa?",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,set:S=>S.hand=["madera","arcilla","trigo"],quiz:[["Una roca",!1,"La roca es para ciudades y cartas de desarrollo. Pensá en la pradera."],["Una oveja",!0,"Eso es: madera, ladrillo, oveja y trigo, uno de cada uno."]]},{ch:9,title:"¿Dónde podés construir una casa?",shot:{...p,w:20,h:18,m:{...p.m,w:18,h:15}},points:!0,quiz:[["En cualquier esquina libre",!1,"Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta la casa más cercana."],["Donde llegue mi camino, a dos bordes de otra",!0,"Eso es. Ya sabés lo que más se olvida en la mesa."]]},{ch:9,title:"Ya sabés jugar",shot:{x:0,z:5,w:60,h:58,phi:.7,m:{...f,w:44}},end:!0,text:"En cada turno: tirás los dados, comerciás y construís. Si en plena partida te queda una duda, tocá esa pieza en la mesa."}],A=()=>({builds:[],roads:[],hand:[],shown:[],awards:{},robber:i.desert,dice:{at:"center",vals:[2,4]}});function D(S,B){const P=A();for(let k=0;k<=S;k++){const Z=I[k];Z.set?.(P),Z.task&&(k<S||B)&&(Z.task.after(P),Z.task.roll&&(P.dice.vals=Z.task.roll))}return P}return{steps:I,stateAt:D,points:S=>S.builds.filter(B=>B[0]===0).reduce((B,P)=>B+(P[2]?2:1),0)+(S.awards.road?2:0)+(S.awards.army?2:0),showcase:()=>({...A(),builds:n.buildings.map(S=>[S.player,S.v,S.city]),roads:n.roads.map(S=>[S.player,S.e]),hand:["madera","arcilla","trigo","trigo","mineral"],dice:{at:"side",vals:[1,1]}}),pips:es}}const Oc=.24,Na=Math.cos(Math.PI/6),mx=Math.PI*2,Zt=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Vt=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),rn=n=>new Ze(n).toArray(),Ua=(n,e,t=Xt)=>t*Na-Math.max(Math.abs(n),Math.abs(n/2+e*Na),Math.abs(n/2-e*Na)),Hn=(n,e,t,i=1,s=0,r=i,a=0,o=0)=>new ct().compose(new V(n,e,t),new on().setFromEuler(new xn(a,s,o)),new V(i,r,i));function Oa(n,e,t){const i=Ci(n),s=Float32Array.from({length:e*t},i),r=a=>a*a*(3-2*a);return(a,o)=>{const l=a*e,c=o*t,u=Math.floor(l),d=Math.floor(c),f=r(l-u),h=r(c-d),_=(b,m)=>s[(m%t+t)%t*e+(b%e+e)%e];return(_(u,d)*(1-f)+_(u+1,d)*f)*(1-h)+(_(u,d+1)*(1-f)+_(u+1,d+1)*f)*h}}const Fa=new WeakMap,gx=new qe;function _x(n){if(Fa.has(n))return Fa.get(n);const e=n.index?n.toNonIndexed():n.clone();e.computeVertexNormals(),e.computeBoundingBox();const{min:t,max:i}=e.boundingBox,s=e.attributes.position,r=Float32Array.from({length:s.count},(o,l)=>(s.getY(l)-t.y)/(i.y-t.y||1)),a={p:s.array,n:e.attributes.normal.array,v:r,count:s.count};return Fa.set(n,a),a}class No{size=0;cap=4096;p=new Float32Array(4096*3);n=new Float32Array(4096*3);c=new Float32Array(4096*3);room(e){if(!(this.size+e<=this.cap)){for(;this.size+e>this.cap;)this.cap*=2;for(const t of["p","n","c"]){const i=this[t];this[t]=new Float32Array(this.cap*3),this[t].set(i.subarray(0,this.size*3))}}}add(e,t,i){const{p:s,n:r,v:a,count:o}=_x(e),l=i.elements,c=gx.getNormalMatrix(i).elements,u=typeof t=="function";this.room(o);let d=u?null:t,f=-1;for(let h=0,_=this.size*3;h<o;h++,_+=3){const b=s[h*3],m=s[h*3+1],p=s[h*3+2],v=r[h*3],C=r[h*3+1],x=r[h*3+2];this.p[_]=l[0]*b+l[4]*m+l[8]*p+l[12],this.p[_+1]=l[1]*b+l[5]*m+l[9]*p+l[13],this.p[_+2]=l[2]*b+l[6]*m+l[10]*p+l[14];const N=c[0]*v+c[3]*C+c[6]*x,y=c[1]*v+c[4]*C+c[7]*x,g=c[2]*v+c[5]*C+c[8]*x,M=Math.hypot(N,y,g)||1;this.n[_]=N/M,this.n[_+1]=y/M,this.n[_+2]=g/M,u&&a[h]!==f&&(f=a[h],d=t(f)),this.c[_]=d[0],this.c[_+1]=d[1],this.c[_+2]=d[2]}this.size+=o}raw(e){const t=e.attributes.position.count;this.room(t),this.p.set(e.attributes.position.array,this.size*3),this.n.set(e.attributes.normal.array,this.size*3),this.c.set(e.attributes.color.array,this.size*3),this.size+=t}geometry(){if(!this.size)return null;const e=new Ut;for(const[t,i]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new un(i.slice(0,this.size*3),3));return e}}const Lt=Object.fromEntries(Object.entries({monteA:"#6d675f",monteB:"#a39c90",nieve:"#f2f3f1",pasto:"#56662f",pastoB:"#8a9a45",pastoC:"#6d8636",musgo:"#2b3a1e",musgoB:"#55602f",trigo:"#a87a2c",tierra:"#6b4a2b",arcA:"#8e4025",arcB:"#c56a41",arcC:"#5f2b1c",arcD:"#dc9468",arena:"#d3b27c",arenaB:"#b48f5a"}).map(([n,e])=>[n,rn(e)])),Fc=new Yr(1,1),vx=new ci(.018,.018,.16,5),zc=rn("#2c2622"),xx=rn("#e9e2d2"),Mx=new qr(.05,.44,4,1,!0).translate(0,.22,0),Sx=new hn(.24,.09,.12),Uo=new Yr(1,1),ii=Uo.attributes.position;for(let n=0;n<ii.count;n++){const e=.8+.4*Math.abs(Math.sin(ii.getX(n)*9+ii.getY(n)*7+ii.getZ(n)*5));ii.setXYZ(n,ii.getX(n)*e,ii.getY(n)*e*.7,ii.getZ(n)*e)}const yx=[[.36,.12,.62],[.28,.42,.9],[.18,.74,1.25]].map(([n,e,t])=>{const i=new qr(n,t-e,6,1,!0),s=i.attributes.position;for(let r=0;r<s.count;r++)if(s.getY(r)<0){const a=r%2?1.16:.8;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}return[i.translate(0,(e+t)/2,0),e]});function bx(n,e){const t=s=>xx.map(r=>r*(.55+s*.5)),i=(s,r,...a)=>n.add(s,r,e.clone().multiply(Hn(...a)));for(const s of[[0,.27,0,.17],[.13,.27,.03,.14],[-.13,.28,-.02,.15],[.03,.34,.05,.12],[-.05,.33,-.05,.12]])i(Fc,t,...s);i(Fc,zc,.3,.32,0,.075,0,.09);for(const[s,r]of[[.12,.07],[.12,-.07],[-.12,.07],[-.12,-.07]])i(vx,zc,s,.09,r)}function Ex(n,e,t){const i=Oa(e,7,7),s=Oa(e+1,17,17),r=Oa(e+2,41,41),a=Ci(e+5),o=(I,A,D)=>I((A/Xt+1)/2,(D/Xt+1)/2),l=a()*3,c=Math.cos(l),u=Math.sin(l),d=Xt-.14,f=(I,A)=>{const D=Math.hypot(I,A),w=o(i,I,A),F=o(s,I,A),S=o(r,I,A),B=Zt(.12,1.05,Ua(I,A,d))*(n==="desierto"?Zt(.7,1.9,D):Zt(1.45,2.15,D));if(n==="montana")return B*(1-.62*Zt(-.6,1.6,A))*(.25+2.1*Math.pow((1-Math.abs(2*F-1))*(.55+w*.6),1.7)+(1-Math.abs(2*S-1))*.42)+S*.05;if(n==="arcilla"){const P=(w*.7+F*.55)*4.4,k=Math.floor(P);return B*(k+Zt(.62,1,P-k))*.27+S*.04}if(n==="pradera")return B*(w*.75+F*.16)+S*.05;if(n==="campo")return B*w*.3+(.5+.5*Math.sin((I*c+A*u)*11))*.07;if(n==="desierto"){const P=(I*c+A*u)*2.1+w*5;return B*(.16+.34*Math.pow(.5+.5*Math.sin(P),1.8))+.025*Math.sin(P*7+F*6)}return B*w*.4+S*.06},h=(I,A,D,w)=>{const F=o(i,I,A),S=o(s,I,A),B=o(r,I,A);let P;return n==="montana"?(P=Vt(Lt.monteA,Lt.monteB,S),P=Vt(P,Lt.pasto,(1-Zt(.1,.42,D))*.85),P=Vt(P,Lt.nieve,Zt(.95,1.35,D+B*.5-w*.12))):n==="arcilla"?(P=Vt(Lt.arcA,Lt.arcB,.5+.5*Math.sin(D*34+F*3)),P=Vt(P,Lt.arcC,Zt(1,2.6,w)*.75),P=Vt(P,Lt.arcD,Zt(.6,.9,S)*.5)):n==="pradera"?(P=Vt(Lt.pastoC,Lt.pastoB,S),P=Vt(P,Lt.pasto,Zt(.55,.85,F)*.8)):n==="campo"?P=Vt(Lt.tierra,Lt.trigo,Zt(0,.09,D)*.8):n==="desierto"?P=Vt(Lt.arenaB,Lt.arena,Zt(.1,.6,S)):P=Vt(Lt.musgo,Lt.musgoB,S),P.map(k=>k*(.82+B*.36))},_=(t?24:28)*(n==="montana"||n==="arcilla"?1:n==="campo"?.875:.5),b=[0,f(0,0),0],m=[],p=I=>I?1+3*I*(I-1):0;for(let I=1;I<=_;I++)for(let A=0;A<6*I;A++){const D=Math.floor(A/I),w=A%I/I,F=Math.PI/6+D*Math.PI/3,S=F+Math.PI/3,B=d*I/_,P=B*(Math.cos(F)*(1-w)+Math.cos(S)*w),k=B*(Math.sin(F)*(1-w)+Math.sin(S)*w);b.push(P,I===_?0:f(P,k),k);const Z=p(I),ie=Z+(A+1)%(6*I),ae=D*(I-1)+A%I,J=pe=>I===1?0:p(I-1)+pe%(6*(I-1));m.push(Z+A,J(ae),ie),A%I!==I-1&&m.push(ie,J(ae),J(ae+1))}const v=new Ut;v.setAttribute("position",new dt(b,3)),v.setIndex(m),v.computeVertexNormals();const C=[],x=v.attributes.normal;for(let I=0;I<b.length/3;I++){const A=Math.max(.2,x.getY(I));C.push(...h(b[I*3],b[I*3+2],b[I*3+1],Math.sqrt(1-A*A)/A))}v.setAttribute("color",new dt(C,3));const N=v.toNonIndexed();n==="montana"&&N.computeVertexNormals();const y=new No,g=new No;(n==="montana"||n==="arcilla"?y:g).raw(N);const M=(I,A,D=.42,w=t?2:1.62)=>{const F=[];for(let S=0;S<I*30&&F.length<I;S++){const B=(a()*2-1)*Xt,P=(a()*2-1)*Xt;Ua(B,P)>D&&Math.hypot(B,P)>w&&!F.some(k=>Math.hypot(k[0]-B,k[1]-P)<A)&&F.push([B,P])}return F},L=(I,A)=>M(I,.3,.3).forEach(([D,w])=>{const F=.05+a()*.13;y.add(Uo,rn(A).map(S=>S*(.7+a()*.5)),Hn(D,f(D,w)+F*.2,w,F,a()*6))}),T=(I,A,D)=>{const w=Vt(rn("#1c3a1f"),rn("#4c6b2c"),a()),F=f(I,A),S=a()*6,B=(a()-.5)*.1;for(const[P,k]of yx)y.add(P,Z=>w.map(ie=>ie*(.45+Z*1.05)),Hn(I,F,A,D,S+k*5,D,B,B))},U=(I,A,D,w)=>{const F=rn(w);for(let S=0;S<3;S++)y.add(Uo,B=>F.map(P=>P*(.5+B*.7)),Hn(I+(a()-.5)*D,f(I,A)+D*.4,A+(a()-.5)*D,D*(.6+a()*.4),a()*6))};if(n==="bosque"&&(M(t?62:72,.36).forEach(([I,A])=>T(I,A,(.62+a()*.55)*(1-.3*Zt(0,1.8,A)*Zt(2.6,1.2,Math.abs(I))))),L(8,"#77736a")),n==="montana"&&(M(9,.4,.3).forEach(([I,A])=>f(I,A)<.55&&T(I,A,.4+a()*.2)),L(14,"#8f897f")),n==="pradera"&&(M(6,1.05,.75,1.8).forEach(([I,A])=>{bx(y,Hn(I,f(I,A),A,1.2,a()*6))}),M(12,.6).forEach(([I,A])=>U(I,A,.1+a()*.12,"#46602a")),L(9,"#9b958a")),n==="campo"){const I=mx/11,A=rn("#b98528"),D=rn("#efc869");for(let w=-8;w<=8;w++)for(let F=-4.2;F<4.2;F+=t?.18:.165){const S=w*I+I/4+(a()-.5)*.16,B=F+(a()-.5)*.1,P=S*c-B*u,k=S*u+B*c;if(Ua(P,k)<.42||Math.hypot(P,k)<1.6)continue;const Z=Vt(A,D,a());g.add(Mx,ie=>Z.map(ae=>ae*(.42+ie*.75)),Hn(P,f(P,k),k,1,a()*6,.8+a()*.5,(a()-.5)*.4,(a()-.5)*.4))}}return n==="arcilla"&&(M(2,2,1.1,2.1).forEach(([I,A])=>{const D=Hn(I,f(I,A),A,1.15,a()*3);for(let w=0;w<4;w++)for(let F=0;F<3;F++)for(let S=0;S<2;S++)(w<3||F)&&y.add(Sx,Vt(rn("#a4492c"),rn("#d47a50"),a()),D.clone().multiply(Hn((F-1)*.26,.045+w*.095,(S-.5)*.14,1,(a()-.5)*.12)))}),L(26,"#a5522f"),M(5,.6).forEach(([I,A])=>U(I,A,.08+a()*.06,"#6d6a34"))),n==="desierto"&&(L(20,"#a98a62"),M(6,.8).forEach(([I,A])=>U(I,A,.08+a()*.07,"#7d7a48"))),[y.geometry(),g.geometry()]}function nh(n,e,t,i,s=["#d9b27a","#a9793f"]){const r=Ci(i);n.fillStyle=s[0],n.fillRect(0,0,e,t),n.strokeStyle=s[1];for(let a=0;a<90;a++){const o=r()*t;n.globalAlpha=.05+r()*.2,n.lineWidth=.7+r()*3.4,n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(e*.3,o+(r()-.5)*26,e*.7,o+(r()-.5)*26,e,o+(r()-.5)*20),n.stroke()}n.globalAlpha=1}const wx=(n,e)=>$s(256,256,t=>{nh(t,256,256,n*7),t.fillStyle=n===6||n===8?"#9c1f16":"#2a1a10",t.textAlign="center",t.font=`700 138px ${e}`,t.fillText(n,128,158);const i=es(n);for(let s=0;s<i;s++)t.beginPath(),t.arc(128+(s-(i-1)/2)*20,192,6.5,0,7),t.fill()}),Tx=(n,e)=>$s(256,256,t=>{nh(t,256,256,n.length*5,["#c99d63","#7f5528"]),t.strokeStyle="#4a2c16",t.lineWidth=7,t.beginPath(),t.arc(128,128,112,0,7),t.stroke(),t.fillStyle="#2a1a10",t.textAlign="center",n==="3:1"?(t.font=`700 96px ${e}`,t.fillText("3:1",128,160)):(V_(t,n,128,98,92),t.fillStyle="#2a1a10",t.textAlign="center",t.font=`700 60px ${e}`,t.fillText("2:1",128,208))});async function Ax(n,{parts:{set:e,board:t},small:i,font:s,breathe:r}){const a=Qt({vertexColors:!0}),o=Qt({color:"#b79b6a"}),l=x=>(x.castShadow=x.receiveShadow=!0,x);for(const[x,N]of e.tiles.entries())N.children[0].material=[o,N.children[0].material[1]],Ex(N.userData.tile.type,300+x*13,i).forEach((y,g)=>{if(!y)return;const M=l(new nt(y,a));M.castShadow=!g,M.raycast=()=>{},M.position.y=Oc+.012,N.add(M)}),await r(x/e.tiles.length);const c=Xt*5.5,u=hi("agua"),d=hi("agua-relieve");d.colorSpace=An;for(const x of[u,d])x.repeat.set(1/(2*c),1/(2*c)),x.offset.set(.5,.5);const f=new bi({map:u,bumpMap:d,bumpScale:1.6,roughness:.2}),h=Qt({color:"#7a5a38"});n.children.slice(0,6).forEach(x=>x.material=[f,h]);const _=Qt({color:"#a87a45"}),b={},m=(x,N)=>b[x]??=Qt({map:N()});for(const x of e.tokens){const N=x.userData.info.n;x.material=[_,m(N,()=>wx(N,s)),_]}for(const x of n.children)if(x.userData.info?.kind==="port"){const N=x.userData.info.port;x.material=[_,m(N,()=>Tx(N,s)),_]}const p=new No,v=new hn(.62,.07,.17),C=Ci(9);for(const x of t.ports)for(const N of[x.a,x.b]){const y=N.x-x.x,g=N.z-x.z,M=Math.hypot(y,g),L=Math.atan2(y,g);for(let T=1.1;T<M-.3;T+=.225)p.add(v,Vt(rn("#6b4526"),rn("#a77a48"),C()),Hn(x.x+y*T/M,Oc+.08,x.z+g*T/M,1,L+(C()-.5)*.09))}n.add(l(new nt(p.geometry(),a))),e.pool.forEach(x=>{const N=x.road[0].material,y={};N.color.getHSL(y);const g=new bi({color:new Ze().setHSL(y.h,Math.min(1,y.s*1.15),y.l*.8),roughness:.42,bumpMap:N.bumpMap,bumpScale:.6});for(const M of Object.values(x))for(const L of M)L.material=g}),e.robber.material=new bi({color:"#17181a",roughness:.32,bumpMap:e.robber.material.bumpMap,bumpScale:.5})}function Rx(n,e){const t=new Pn,i=(l,c,u,d,f,h=!0)=>{const _=new nt(l,c);return _.position.set(u,d,f),_.castShadow=h,_.receiveShadow=!0,t.add(_),_},[s,r]=e==="catan"?[31,-19]:[25,-15],a=l=>new Co({transparent:!0,clearcoat:1,...l});i(new ci(3.7,3.7,.22,48),Qt({color:"#8d6a43"}),s,.11,r),i(new ci(2.55,2.3,4.2,40),new bi({color:"#4a1c06",emissive:"#5a1d04",emissiveIntensity:.55,roughness:.12}),s,2.85,r);const o=[[0,0],[2.5,0],[2.62,.2],[2.98,8],[2.84,8.05],[2.46,.7],[0,.6]].map(l=>new ge(...l));i(new Zr(o,48),a({color:"#cfd8d4",roughness:.04,opacity:.13,side:Tn,depthWrite:!1}),s,.22,r,!1);for(const[l,c,u,d]of[[.7,4.75,.4,.4],[-.9,4.9,-.5,1.1],[.2,4.6,-1.2,2]])i(new hn(1.35,1.35,1.35),a({color:"#d9a878",roughness:.1,opacity:.5}),s+l,c,r+u,!1).rotation.set(d,d*2,d/2);if(e==="truco"){const l=$s(512,320,d=>{d.fillStyle="#1d4a45",d.fillRect(0,0,512,320),d.strokeStyle=d.fillStyle="#ecd9ae",d.lineWidth=9,d.strokeRect(22,22,468,276);for(let f=0;f<5;f++)d.save(),d.translate(256+(f-2)*64,160),d.rotate((f-2)*.12),d.fillRect(-7,-58,14,150),d.beginPath(),d.ellipse(0,-72,15,23,0,0,7),d.fill(),d.restore()}),c=Qt({color:"#5a3a26"}),u=Qt({map:l});i(new hn(6.4,1.6,4),[c,c,u,u,c,c],-29,.8,17).rotation.y=.35}n.add(t)}async function Cx(n,e){e.game==="catan"&&await Ax(n,e),Rx(n,e.game)}const Xn=()=>innerWidth<=760&&innerHeight>innerWidth;let Bc=null;const Px=matchMedia("(prefers-reduced-motion: reduce)").matches,Lx={catan:[[-13,25,40],[-1.5,0,3.5]],truco:[[-11,27,42],[0,.8,11.5]]},Dx=26,Ix=1.25,Nx="Titulo";let nn,kc=!0;const $t={play(n){Bc=n},wood:n=>[n?"madera-c":"madera-g"],scene({scene:n,renderer:e,table:t,small:i}){e.toneMappingExposure=1.12,n.background=new Ze("#123a38"),n.environmentIntensity=.44;const[s]=$t.wood(i).map(hi);s.wrapS=s.wrapT=zr,s.repeat.set(3.23,3.23),s.anisotropy=4,t.scale.set(1.9,1,1.9),t.material=new yf({map:s,specular:"#5a4a38",shininess:22}),t.material.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <specularmap_fragment>","float specularStrength = clamp( 0.3 + diffuseColor.g * 1.6, 0.0, 0.75 );")},t.renderOrder=10,nn=new Tf("#ffe6c4",23e3,0,.82,1,2),nn.position.set(-13,66,-15),nn.castShadow=!0,nn.shadow.mapSize.setScalar(1024),nn.shadow.radius=1.3,nn.shadow.bias=-4e-4,nn.shadow.normalBias=.12,Object.assign(nn.shadow.camera,{near:20,far:140}),n.add(nn,nn.target)},shot(n){const e=innerWidth>760;return Xn()&&n.m?n.m:{...n,phi:Math.min(1,(n.phi??.5)+(e?.2:.02)),w:n.w*(e?.8:.96),h:n.h*(e?.8:1)}},lamp:()=>nn.target.position,light(n,e){nn.target.position.set(n,0,e),nn.position.set(n-13,66,e-15)},pieces:(n,e)=>Cx(n,{...e,font:Nx}),ms:n=>{const e=kc;return kc=!1,e?1700:n},enter({camera:n,controls:e}){const[t,i]=Lx[Bc];n.position.set(...t),e.target.set(...i)},zoom({camera:n,tween:e,applyOffset:t}){const i=n.fov,s=Math.tan(Dx*Math.PI/360)*Math.min(1,Ix/(innerWidth/innerHeight)),r=Math.atan(s)*360/Math.PI,a=o=>{const l=o<.5?8*o**4:1-Math.pow(-2*o+2,4)/2;n.fov=r+(i-r)*l,t()};return a(0),()=>e(1700,a,0,!1)}};if(!Px){const n=(e,t)=>new MutationObserver(()=>e.animate([{opacity:0,transform:"translateY(.7em)"},{opacity:1,transform:"none"}],{duration:520,delay:t,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})).observe(e,{childList:!0});n(document.querySelector("#title"),0),n(document.querySelector("#say"),70)}const sn=n=>document.querySelector(n),vs=n=>new Promise(e=>setTimeout(e,n));function ih({game:n,tutorial:e,stage:t,shoot:i,setTags:s,setFree:r}){const{steps:a,stateAt:o}=e,l=n.chapters,c={get:()=>{try{return+localStorage.getItem(n.key)||0}catch{return 0}},set:H=>{try{localStorage.setItem(n.key,H)}catch{}}},u=sn("#lesson"),d=sn("#title"),f=sn("#say"),h=sn("#choices"),_=sn("#next"),b=sn("#back"),m=sn("#chapter"),p=sn("#score"),v=sn("#index"),C=sn("#phase"),x=sn(".track"),N=new Set;let y=-1,g=0,M="home",L=null;const T=(H,K)=>i(L=H,K);function U(H,K=""){f.textContent=H,f.dataset.tone=K}function I(H,K,$){const W=document.createElement("button");W.textContent=H,W.className=$?"main":"option",W.addEventListener("click",()=>K(W)),h.append(W)}function A(H){u.classList.toggle("indexing",H),m.setAttribute("aria-expanded",H)}function D(H){const K=n.score(a[y],H);p.hidden=!K,p.textContent=K}function w(){r(!1),g++,y=-1,M="home",u.hidden=!1,u.className="home",A(!1),d.textContent=n.name,U(n.intro),h.replaceChildren();const H=Math.min(c.get(),a.length-1),K=H>0&&H<a.length-1;K&&I(`Seguir desde “${l[a[H].ch]}”`,()=>fe(H),!0),I(K?"Empezar de nuevo":"Empezar",S,!K),I(n.free.label,B),I("Elegir otro juego",()=>{const $=new URL(location.href);$.searchParams.delete("juego"),location.href=$}),s([]),t.raise(),t.apply(e.showcase()),T(n.home,1500)}const F=H=>Xn()&&H?.show?H.show.at(-1):H?.shot;function S(){N.clear(),fe(0)}function B(){if(n.free.go!==void 0)return fe(n.free.go);g++,u.hidden=!0,M="free",r(!0)}async function P(H,K,{src:$,who:W,ms:se,hold:le=1300}={}){return s([]),L!==t.dice.shot&&(T(t.dice.shot,750),await vs(520),K!==g)||(await t.roll(H,"center",{src:$,ms:se}),K!==g)||(s([t.dice.sum(H,W)]),await vs(le),K!==g)?!1:(s([]),!0)}async function k(H,K,$){let W=[];for(const se of H){if(se.m&&Xn()&&(T(se.m,750),await vs(420),$!==g)||se.roll&&!await P(se.roll,$,{src:se.src,who:se.who,ms:950,hold:850}))return!1;if(se.do?.(K),t.apply(K),se.alone&&(W=[]),se.tag&&W.push(se.tag),D(K),!se.roll&&(s(W),await vs(se.ms||1100),$!==g))return!1}return(H.some(se=>se.roll)||Xn()&&H.some(se=>se.m))&&T(a[y].shot,900),H.some(se=>se.roll)&&s(W),!0}const Z=H=>{H.classList.remove("nope"),H.offsetWidth,H.classList.add("nope")},ie=H=>H.reduce((K,$)=>[...$.alone?[]:K,...$.tag?[$.tag]:[]],[]),ae=H=>s(H.map(K=>({...K,onTap:$=>{if(K.good)return he();Z($),U(K.no,"hint")}})));function J(H){let K=[];const $=()=>s(H.map(W=>{const se=K.indexOf(W);return{...W,mark:se<0?"":`${se+1}`,name:se<0?W.name:`${W.name}, puesta en el lugar ${se+1}. Tocá para sacarla`,onTap:()=>{if(se>=0)return K=K.filter(ue=>ue!==W),U("La sacaste. Elegí de nuevo."),$();if(K.push(W),K.length<H.length)return U(`Van ${K.length} de ${H.length}. Si te equivocaste, tocá la carta otra vez para sacarla.`),$();const le=H.findIndex((ue,_e)=>K[_e]!==ue);if(le<0)return he();K=K.slice(0,le),U(`${le===0?"La primera no es esa":le===1?"La primera está bien, la segunda no":"Las dos primeras están bien, la tercera no"}: hay una más fuerte. Seguí desde ahí.`,"hint"),$()}}}).sort((W,se)=>W.pos.z-se.pos.z||W.pos.x-se.pos.x));$()}function pe(H,K){const $=new Set,W=H.collect.filter(le=>!le.no).length,se=()=>s(H.collect.map(le=>({...le,mark:$.has(le)?"✓":"",onTap:ue=>{if(le.no)return Z(ue),U(le.no,"hint");if($.delete(le))return le.res&&(K.hand.splice(K.hand.lastIndexOf(le.res),1),t.apply(K)),U("La sacaste. Tocá de nuevo para elegirla."),se();if($.add(le),le.res&&(K.hand.push(le.res),t.apply(K,{from:{[le.res]:le.pos}})),$.size===W)return he();U(le.say,"good"),se()}})));se()}function Ee(H,K){const $=H.need&&[...H.need],W=[],se=()=>{const ue=W.pop();$?.push(ue),K.hand.push(ue),t.apply(K),U(W.length?H.more($?$.length:H.count-W.length):a[y].text),le()},le=()=>{h.replaceChildren(),W.length&&I("Devolver la última",se),s(t.handSpots().map(ue=>({pos:ue.pos,name:`Carta de ${n.cardName(ue.res)}`,onTap:_e=>{if($&&!$.includes(ue.res))return Z(_e),U(H.no,"hint");$?.splice($.indexOf(ue.res),1),K.hand.splice(K.hand.indexOf(ue.res),1),W.push(ue.res);const Ie=$?$.length:H.count-W.length;if(Ie)return t.apply(K),U(H.more(Ie),"good"),le();if(H.picked=W,!H.spots)return he();h.replaceChildren(),t.apply(K),T(H.shot),U(H.then,"good"),ae(H.spots)}})))};le()}async function fe(H){const K=++g,$=a[H],W=N.has(H),se=H===y+1;y=H,M="step",c.set(H),u.className="",A(!1),m.querySelector("span").textContent=l[$.ch],sn("#bar").style.scale=`${(H+1)/a.length} 1`,x.setAttribute("aria-valuenow",H+1),d.textContent=$.title,h.replaceChildren(),W&&$.task?U($.task.ok,"good"):U($.text||"Elegí una respuesta.");const le=($.task||$.quiz)&&!W;_.disabled=!1,_.hidden=!!$.end,_.textContent=$.task&&!W?$.task.button||"Mostrame":"Seguir",_.classList.toggle("quiet",!!le&&!$.task?.button),$.quiz?.forEach(([Ie,ye,Be])=>I(Ie,He=>{for(const je of h.children)delete je.dataset.state;He.dataset.state=ye?"right":"wrong",U(Be,ye?"good":"hint"),ye&&(N.add(H),_.classList.remove("quiet"))})),W||$.task?.options?.forEach(([Ie,ye,Be])=>I(Ie,He=>{if(ye)return he();He.dataset.state="wrong",U(Be,"hint")})),$.end&&(I(n.free.label,B,!0),I("Repetir el tutorial",S));const ue=o(H,W);D(ue),s([]);const _e=$.roll&&se;if(_e||T(W&&F($.task)||$.shot),C.hidden=$.phase===void 0,[...C.children].forEach((Ie,ye)=>{const Be=$.phase===ye||$.phase==="all";Ie.classList.toggle("on",Be),$.phase===ye?Ie.setAttribute("aria-current","step"):Ie.removeAttribute("aria-current")}),_e){if(!await P($.roll,K))return;T($.shot)}if($.turns&&se){const Ie=()=>e.beforeTurns?e.beforeTurns(H):o(H-1,!0);if(t.raise(),t.apply(Ie()),n.wait&&await new Promise(ye=>setTimeout(ye,n.wait)),K!==g||!await k($.turns,Ie(),K)||!$.task)return}t.raise($.raise||W&&$.task?.raise||[]),t.apply(ue,{from:$.from}),$.cheer&&setTimeout(()=>K===g&&t.cheer(),1100),$.task?.sequence&&!W?J($.task.sequence):$.task?.collect&&!W?pe($.task,ue):($.task?.need||$.task?.count)&&!W?Ee($.task,ue):$.task?.spots&&!W?ae($.task.spots):$.look?s($.look.map(Ie=>({...Ie,onTap:ye=>{const Be=ye.classList.contains("on");if(document.querySelectorAll(".spot.on").forEach(He=>He.classList.remove("on")),Ie.shot&&T(Be?$.shot:Ie.shot,700),Be)return U($.text);ye.classList.add("on"),U(`${Ie.say}${Ie.shot?" Tocala de nuevo para ver las demás.":""}`)}}))):W&&$.task?.tags?s($.task.tags):W&&$.task?.turns?s(ie($.task.turns)):$.tags?s($.tags):$.turns&&s(ie($.turns))}async function he(){const H=y,K=a[H].task,$=++g;if(N.add(H),s([]),h.replaceChildren(),K.roll){if(_.disabled=!0,!await P(K.roll,$))return;_.disabled=!1}if(K.turns){if(_.disabled=!0,!await k(K.turns,o(H,!1),$))return;_.disabled=!1}const W=o(H,!0),se=Xn()&&K.show;if(t.raise(K.raise||[]),se){if(U(K.ok,"good"),se.length>1&&(T(se[0],800),t.apply({...W,hand:o(H,!1).hand}),_.textContent="Seguir",_.classList.remove("quiet"),await vs(1900),$!==g))return;T(se.at(-1),900)}else{const le=K.shot||K.roll&&a[H].shot;le&&L!==le&&T(le)}t.apply(W,{from:K.from}),K.tags&&s(K.tags),U(K.ok,"good"),D(W),_.textContent="Seguir",_.classList.remove("quiet"),_.focus({preventScroll:!0})}function we(){M!=="step"||_.disabled||(a[y].task&&!N.has(y)?he():y<a.length-1&&fe(y+1))}const ce=()=>y>0?fe(y-1):w();return _.addEventListener("click",we),b.addEventListener("click",ce),sn("#exit").addEventListener("click",w),m.addEventListener("click",()=>A(!u.classList.contains("indexing"))),l.forEach((H,K)=>{const $=document.createElement("button");$.textContent=H,$.addEventListener("click",()=>fe(a.findIndex(W=>W.ch===K))),v.append($)}),x.setAttribute("aria-valuemax",a.length),{home:w,go:fe,forward:we,at:()=>M==="step"?y:-1,reframe:()=>L&&i(L,1),key(H){M!=="step"||H.altKey||H.ctrlKey||H.metaKey||(H.key==="ArrowRight"?we():H.key==="ArrowLeft"?ce():H.key==="Escape"&&A(!1))}}}const Ux={bosque:["Bosque","madera"],arcilla:["Colinas","ladrillos"],pradera:["Pradera","ovejas"],campo:["Campo","trigo"],montana:["Montaña","rocas"]},Gc={madera:"maderas",arcilla:"ladrillos",lana:"ovejas",trigo:"trigos",mineral:"rocas"},za=["turquesa","coral","ciruela","mostaza"],Hc=n=>6-Math.abs(7-n);function Ox(n){switch(n.kind){case"tile":{if(n.type==="desierto")return["Desierto","No da nada y no lleva número. El ladrón empieza la partida acá."];const[e,t]=Ux[n.type];return[e,`Da ${t}. Produce cuando los dados suman ${n.n}.`]}case"token":return[`Número ${n.n}`,`Si los dados suman ${n.n}, este terreno produce. Pasa ${Hc(n.n)} de cada 36 tiradas${Hc(n.n)===1?"":", y los puntitos te lo recuerdan"}.`];case"town":return["Casa",`Vale 1 punto. Se apoya en una esquina y recibe 1 recurso de cada terreno que toca. Esta es del jugador ${za[n.player]}.`];case"city":return["Ciudad",`Vale 2 puntos y recibe 2 recursos en vez de 1. Se construye reemplazando una casa. Esta es del jugador ${za[n.player]}.`];case"road":return["Camino",`Va en el borde entre dos esquinas y te deja llegar a lugares nuevos. Este es del jugador ${za[n.player]}.`];case"robber":return["Ladrón","El terreno donde está parado no produce. Se mueve cuando los dados suman 7."];case"port":return["Puerto",n.port==="3:1"?"Con una casa o ciudad en este puerto, cambiás 3 recursos iguales por 1 a elección.":`Con una casa o ciudad en este puerto, cambiás 2 ${Gc[n.port]} por 1 recurso a elección.`];case"deck":return[`Mazo de ${Gc[n.res]}`,"De acá salen las cartas que dan los terrenos, y acá vuelven cuando construís."];case"dev":return["Cartas de desarrollo","Se compran boca abajo. Cada una cuesta 1 roca, 1 oveja y 1 trigo."];case"cost":return["Tabla de costos","Qué recursos pagás para construir cada cosa. Conviene tenerla siempre a la vista."];case"award":return n.which==="road"?["Camino más largo","Vale 2 puntos. Es de quien tenga la ruta continua más larga, con 5 caminos como mínimo."]:["Ejército más grande","Vale 2 puntos. Es de quien haya jugado más caballeros, con 3 como mínimo."];case"hand":return["Tu mano","Los recursos que juntaste. En la partida real no se los mostrás a nadie."];case"dice":return["Dados","Cada turno empieza tirando los dos. La suma dice qué terrenos producen, para todos los jugadores."]}}const yn=n=>document.querySelector(n),Wi=n=>document.querySelectorAll(n),Vc=n=>new Promise(e=>setTimeout(e,n));function Fx({set:n,stage:e,board:t,camera:i,controls:s,tween:r,shoot:a,canvas:o,flying:l}){const c=new zu,u=new ge,d=new fi,f=yn("#panel");let h=null,_=null,b=!1,m=null,p=null,v=!1,C=-1e3;const x={mesa:()=>({x:0,z:4,w:96,h:84,phi:.67,th:-.16,m:{x:0,z:1,w:43,h:44,phi:.45}}),arriba:()=>({x:0,z:0,w:52,h:48,phi:.02,m:{x:0,z:0,w:41,h:40,phi:.02}}),ras:()=>({x:0,z:1,w:24,h:16,phi:1.4,th:-.35})};function N(A,D){return Wi("[data-view]").forEach(w=>w.setAttribute("aria-pressed",w.dataset.view===A)),a(x[A](),D)}function y(A){u.set(A.clientX/innerWidth*2-1,-(A.clientY/innerHeight)*2+1),c.setFromCamera(u,i);let D=c.intersectObject(n.root,!0).find(w=>w.object.visible)?.object;for(;D&&!D.userData.info;)D=D.parent;return D||null}function g(A,D){A.userData.info.kind==="tile"&&(A=A.parent);const w=A.userData,F=w.liftId=(w.liftId||0)+1;w.baseY??=A.position.y;const S=A.position.y,B=w.baseY+D;r(280,P=>{w.liftId===F&&(A.position.y=S+(B-S)*(1-Math.pow(1-P,4)))})}const M=A=>A&&A.userData.info.kind!=="dice";function L(A){A!==_&&(M(_)&&_!==h&&g(_,0),_=A,M(A)&&A!==h&&g(A,.18),o.style.cursor=A?"pointer":"grab")}function T(){M(h)&&g(h,0),h=null,f.hidden=!0,Wi("[data-piece]").forEach(A=>A.setAttribute("aria-pressed","false"))}function U(A){h!==A&&T(),h=A,M(A)&&g(A,.45);const D=A.userData.info,[w,F]=Ox(D);yn("#panel h2").textContent=w,yn("#panel p").textContent=F,yn("#roll").hidden=D.kind!=="dice",f.hidden=!1,Wi("[data-piece]").forEach(Z=>Z.setAttribute("aria-pressed",Z.dataset.piece.split(" ").includes(D.kind))),Wi("[data-view]").forEach(Z=>Z.setAttribute("aria-pressed","false")),d.setFromObject(A);const S=d.getCenter(new V),B=d.getSize(new V).length(),P=Math.max(12,B*(Xn()?1.5:2.2)),k=!["town","city","road","robber","dice"].includes(D.kind);a({x:S.x,z:S.z+(Xn()?P*.2:0),w:P,h:P,phi:k?.62:.98,th:yi.clamp(s.getAzimuthalAngle(),-.6,.6)})}const I=()=>b&&h?.userData.info.kind==="dice";return o.addEventListener("pointerdown",A=>m={x:A.clientX,y:A.clientY}),o.addEventListener("pointerup",A=>{if(!b||!m||Math.hypot(A.clientX-m.x,A.clientY-m.y)>7||l()||A.timeStamp-C<450)return;C=A.timeStamp;const D=y(A),w=h;if(D&&D!==w)return U(D);T(),w&&N("mesa")}),o.addEventListener("pointermove",A=>{p=b&&A.pointerType==="mouse"&&!A.buttons?A:null}),o.addEventListener("pointerleave",()=>{p=null,L(null)}),yn("#close").addEventListener("click",()=>{T(),N("mesa")}),Wi("[data-view]").forEach(A=>A.addEventListener("click",()=>{T(),N(A.dataset.view)})),Wi("[data-piece]").forEach(A=>A.addEventListener("click",()=>{const D=A.dataset.piece.split(" "),w=n.picks.filter(F=>F.visible&&D.includes(F.userData.info.kind)).sort((F,S)=>!!S.userData.busy-!!F.userData.busy);U(w[(w.indexOf(h)+1)%w.length])})),yn("#roll").addEventListener("click",async()=>{if(v)return;v=!0,yn("#roll").disabled=!0;const A=[0,1].map(()=>1+Math.floor(Math.random()*6)),D=A[0]+A[1];await e.roll(A,"side");const w=t.tiles.filter(F=>F.n===D);I()&&(yn("#panel h2").textContent=`Salió ${D}`,yn("#panel p").textContent=D===7?"Con 7 no produce nadie: se mueve el ladrón.":`${w.length===1?"Produce 1 terreno":`Producen ${w.length} terrenos`} con el número ${D}.`,await Vc(1300),I()&&(await N("arriba"),e.raise(w),await Vc(1800),b&&e.raise())),v=!1,yn("#roll").disabled=!1}),{view:N,on:()=>b,enable(A){T(),L(null),b=A},tick(){p&&!l()&&(L(y(p)),p=null)},reframe(){h||N("mesa",1)},key(A){A.key==="Escape"&&!f.hidden&&(T(),N("mesa"))}}}const zx={madera:"madera",arcilla:"ladrillo",lana:"oveja",trigo:"trigo",mineral:"roca",dev:"desarrollo"},sh=["agua","agua-relieve",...["madera","arcilla","lana","trigo","mineral","dorso","caballero","punto","caminos","abundancia","monopolio"].map(n=>`carta-${n}`),"premio-road","premio-army","costos-0","costos-1","costos-2","costos-3"];function Bx(n){const e=G_(2026);return{board:e,set:ax(e,n)}}function kx({scene:n,tween:e,shoot:t,setTags:i,small:s,shades:r,built:a,...o}){document.title="Catán en 3D · Isla Seis";const{board:l,set:c}=a;n.add(c.root);const u=ux({set:c,tween:e,shades:r,small:s}),d=px(l,s),f=Fx({set:c,stage:u,board:l,tween:e,shoot:t,...o});function h(m){f.enable(m),document.body.classList.toggle("free",m),m&&(i([]),u.raise(),u.apply(d.showcase()),f.view("mesa"))}const b=ih({game:{chapters:fx,key:"isla-seis-paso-3",name:"Catán",intro:"Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.",home:{x:0,z:1,w:52,h:50,phi:.72,th:-.22,m:{x:0,z:0,w:42,h:38,phi:.55,th:-.12}},free:{label:"Explorar la mesa"},cardName:m=>zx[m],score(m,p){const v=d.points(p);return m.points?v===1?"1 punto":`${v} puntos`:""}},tutorial:d,stage:u,shoot:t,setTags:i,setFree:h});return document.querySelector("#learn").addEventListener("click",()=>b.home()),{guide:b,explorer:f,set:c,board:l,tutorial:d}}const Oo=5.6,Wc=Oo*(640/416),Gx=n=>1-Math.pow(1-n,3),Hx=[-6.6,0,6.6],qn={x:-29,z:[6.2,-6.2]};function Vx({tween:n,wake:e,shades:t}){const i=new Pn,s=new Map,r=o("dorso"),a=Qt({color:"#e4dcc6"});function o(ie){const ae=hi(`truco-${ie}`),J=Qt({color:"#f3ead6"});ae.repeat.set(1/Oo,1/Wc),ae.offset.set(.5,.5);const pe=()=>{J.map=ae,J.needsUpdate=!0,e()};return ae.userData.done?pe():ae.userData.ready.then(pe,()=>{}),J}const l=new ks,c=.36,u=Oo/2,d=Wc/2;l.moveTo(u,d-c),l.absarc(u-c,d-c,c,0,Math.PI/2),l.absarc(-u+c,d-c,c,Math.PI/2,Math.PI),l.absarc(-u+c,-d+c,c,Math.PI,Math.PI*1.5),l.absarc(u-c,-d+c,c,Math.PI*1.5,Math.PI*2);const f=new il(l,6),h=.05,_=f.toNonIndexed().rotateX(-Math.PI/2).translate(0,h/2+.004,0),b=f.toNonIndexed().rotateX(-Math.PI/2).rotateZ(Math.PI).translate(0,-h/2-.004,0),m=new as(l,{depth:h,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).translate(0,-h/2,0),p=m.groups[1],v=new Ut;for(const ie of["position","normal","uv"]){const ae=m.attributes[ie];v.setAttribute(ie,new un(ae.array.slice(p.start*ae.itemSize,(p.start+p.count)*ae.itemSize),ae.itemSize))}const C=Io([_,b,v],!0),x={x:24,z:0,ry:.12},N={x:x.x,y:1.2,z:x.z,rx:0,ry:x.ry,rz:Math.PI};function y(ie){if(s.has(ie))return s.get(ie);const ae=new nt(C,[ie[0]==="?"?r:o(ie),r,a]);return ae.castShadow=ae.receiveShadow=!0,ae.rotation.order="YXZ",ae.visible=!1,ae.userData.cur={...N},g(ae,N),i.add(ae),s.set(ie,ae),ae}function g(ie,ae){ie.position.set(ae.x,ae.y,ae.z),ie.rotation.set(ae.rx,ae.ry,ae.rz),ie.userData.cur=ae}const M=["x","y","z","rx","ry","rz"];function L(ie,ae,{ms:J=620,delay:pe=0,arc:Ee=4,hide:fe}={}){const he=ie.userData,we=he.moveId=(he.moveId||0)+1,ce={...he.cur},H=Math.hypot(ae.x-ce.x,ae.z-ce.z),K=Math.abs(ae.rz-ce.rz)>1;if(M.every(W=>Math.abs(ce[W]-ae[W])<.004)){fe&&(ie.visible=!1),t.drop(ie);return}const $=K?Math.max(3.4,Ee):Math.min(Ee,.3+H*.2);t.lift(ie),n(J,W=>{if(he.moveId!==we)return;const se=Gx(W),le={};for(const ue of M)le[ue]=ce[ue]+(ae[ue]-ce[ue])*se;le.y+=Math.sin(se*Math.PI)*$,g(ie,le),W===1&&(fe&&(ie.visible=!1),t.drop(ie))},pe,"light")}const T=new nt(new as(l,{depth:1.1,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2),a),U=new nt(C,[r,r,a]);U.position.y=1.13,U.rotation.z=Math.PI;const I=new Pn;I.add(T,U),I.position.set(x.x,0,x.z),I.rotation.y=x.ry,I.traverse(ie=>ie.castShadow=ie.receiveShadow=!0),i.add(I);const A=(ie,ae)=>{const J=new Ze(ae),pe=ie.attributes.position.count;return ie.setAttribute("color",new un(new Float32Array([...Array(pe)].flatMap(()=>[J.r,J.g,J.b])),3)),ie},D=3.1,w=Io([A(new hn(D,.2,.2),"#e9c78e"),A(new sl(.24,12,8).scale(1.45,1,1).translate(D/2,0,0),"#b92d20")]),F=Qt({vertexColors:!0}),S=[0,1].map(ie=>[...Array(30)].map((ae,J)=>{const pe=Math.floor(J/5),Ee=J%5,fe=D/2+.12,he=qn.x+(pe%3-1)*4.5,we=qn.z[ie]+(pe<3?-2.5:2.5),ce=J*37%11/11-.5,[H,K,$]=[[-fe,0,Math.PI/2],[0,-fe,0],[fe,0,-Math.PI/2],[0,fe,Math.PI],[0,0,Math.PI/4]][Ee],W=new nt(w,F);return W.castShadow=W.receiveShadow=!0,W.visible=!1,W.rotation.order="YXZ",W.userData.to={x:he+H+ce*.12,y:Ee===4?.33:.1,z:we+K,rx:0,ry:$+ce*.07,rz:0},W.userData.off={x:qn.x-11,y:.2,z:qn.z[ie],rx:0,ry:$+1,rz:0},g(W,W.userData.off),i.add(W),W}));let B=[];const P=(ie=[])=>{B=ie};function k(ie){const ae=new Map,J=fe=>((fe.charCodeAt(0)*31+fe.charCodeAt(fe.length-1)*7)%13/13-.5)*.09,pe=(fe,he)=>fe.forEach((we,ce)=>ae.set(we,he(ce-(fe.length-1)/2)));pe(ie.mine,fe=>({x:fe*5.95,y:1.75,z:15.8+Math.abs(fe)*.35,rx:.36,ry:-fe*.07,rz:0})),pe(ie.rival,fe=>ie.open?{x:fe*5.95,y:.05,z:-15.4,rx:0,ry:0,rz:0}:{x:fe*4.4,y:1.8+fe*.2,z:-15.4,rx:.36,ry:fe*.1,rz:Math.PI}),ie.played.forEach(([fe,he,we])=>ae.set(he,{x:Hx[we]+(fe?.5:-.2),y:.04,z:fe?-4.7:4.7,rx:0,ry:J(he),rz:0}));for(const{id:fe,x:he,z:we,down:ce,lift:H=0}of ie.spread)ae.set(fe,{x:he,y:.04+H*.07,z:we,rx:0,ry:ce?J(fe)*2:0,rz:ce?Math.PI:0});for(const fe of B)ae.has(fe)&&(ae.get(fe).y+=1.5);let Ee=0;for(const[fe,he]of ae){const we=y(fe),ce=!we.userData.on;we.userData.on=!0,we.visible=!0,L(we,he,ce?{ms:720,delay:Ee++*110,arc:6}:{ms:560})}for(const[fe,he]of s)!ae.has(fe)&&he.userData.on&&(he.userData.on=!1,L(he,N,{hide:!0,ms:480}));S.forEach((fe,he)=>{let we=0;fe.forEach((ce,H)=>{const K=H<ie.score[he];K!==!!ce.userData.on&&(ce.userData.on=K,K?(ce.visible=!0,L(ce,ce.userData.to,{delay:we++*60,arc:3})):L(ce,ce.userData.off,{hide:!0,ms:400}))})})}function Z(){let ie=0;for(const ae of s.values())if(ae.userData.on){const J=ae.userData,pe=J.moveId,Ee=J.cur.y;t.lift(ae),n(1500,fe=>{fe===1&&J.moveId===pe&&t.drop(ae),J.moveId===pe&&(ae.position.y=Ee+Math.abs(Math.sin(fe*Math.PI*3))*(1-fe)*4)},ie++*90,"light")}}return{root:i,stage:{mesh:y,apply:k,raise:P,cheer:Z,roll:async()=>{}}}}const Wx={e:"espada",b:"basto",o:"oro",c:"copa"},Fo=n=>parseInt(n,10),zo=n=>n.at(-1),Bo=[["1e"],["1b"],["7e"],["7o"],["3e","3b","3o","3c"],["2e","2b","2o","2c"],["1o","1c"],["12e","12b","12o","12c"],["11e","11b","11o","11c"],["10e","10b","10o","10c"],["7b","7c"],["6e","6b","6o","6c"],["5e","5b","5o","5c"],["4e","4b","4o","4c"]],Xc=n=>Bo.length-Bo.findIndex(e=>e.includes(n)),Xx=(n,e)=>Xc(n)-Xc(e),Ur=n=>Fo(n)>=10?0:Fo(n);function qx(n){let e=Math.max(...n.map(Ur));return n.forEach((t,i)=>n.slice(i+1).forEach(s=>{zo(t)===zo(s)&&(e=Math.max(e,20+Ur(t)+Ur(s)))})),e}const Yx=n=>20+n.reduce((e,t)=>e+Ur(t),0);function Zx(n,e="vos"){const t=n.map(([s,r])=>Math.sign(Xx(s,r))),i=s=>s>0?"vos":"rival";return t.length<2?null:t[0]===0?t[1]?i(t[1]):t.length<3?null:t[2]?i(t[2]):e:t[1]===0||t[1]===t[0]?i(t[0]):t.length<3?null:t[2]?i(t[2]):i(t[0])}const $x=(n,e)=>n<15&&e<15?"partido":30-Math.max(n,e);function Xi(n){const e=Fo(n),t=Wx[zo(n)];return`${e===1?t==="espada"||t==="basto"?"ancho":"ancho falso":e} de ${t}`}const Kx=["La idea","Las cartas","La mano","El truco","El envido","Mentir","La flor","De a cuatro","Repaso"],Ct={x:0,z:1,w:25,h:44,phi:.5},xs={x:0,z:15.4,w:20,h:13,phi:.5},Or={x:0,z:0,w:17.5,h:22,phi:.35},Jx={...Or,w:22},Ba={x:qn.x,z:0,w:19,h:27,phi:.35},Ar={x:0,z:0,w:27,h:22,phi:.35},bn=n=>({pos:{x:0,y:.4,z:9.9},text:n,voice:"vos"}),Gn=n=>({pos:{x:0,y:.4,z:-9.8},text:n,voice:"rival"}),bt=(n,e=1300)=>({tag:n,ms:e,alone:!0}),qi=n=>n[0].toUpperCase()+n.slice(1);function Qx(){const n=P=>(k=>P.played.filter(Z=>Z[0]===k).length),e=(P,k)=>({alone:!0,do:Z=>{const ie=P?Z.rival:Z.mine,ae=n(Z)(P);ie.splice(ie.indexOf(k),1),Z.played.push([P,k,ae])}}),t=P=>e(0,P),i=P=>e(1,P),s=(P,k)=>Z=>{Object.assign(Z,{mine:[...P],rival:[...k],played:[],spread:[],open:!1})},r=(P,k)=>Z=>{Z.score[P]+=k},a=(P,k)=>{const Z=P.indexOf(k)-(P.length-1)/2;return{x:Z*5.95,y:.8,z:19.6+Math.abs(Z)*.3}},o=(P,k,Z)=>P.map(ie=>({pos:a(P,ie),name:qi(Xi(ie)),good:ie===k,no:Z[ie]})),l=(P,k,Z=6.3,ie=9.6)=>P.map((ae,J)=>{const pe=Math.floor(J/k),Ee=Math.min(k,P.length-pe*k),fe=Math.ceil(P.length/k);return{id:ae,x:(J%k-(Ee-1)/2)*Z,z:(pe-(fe-1)/2)*ie}}),c=(P,k)=>P.map((Z,ie)=>({pos:{x:Z.x,y:.3,z:Z.z+5.2},text:k[ie]})).filter(Z=>Z.text),u=P=>({x:P.x,y:.3,z:P.z+4.1}),d=P=>k=>{Object.assign(k,{spread:P,mine:[],rival:[],played:[]})},f=["1e","1b","7e","7o"],h=l(f,2,7.2,11.6),_=[2,0,3,1].map((P,k)=>({id:f[P],x:h[k].x,z:h[k].z})),b=l(["3o","2c","1c","12b","11e","10o"],3,7.2,11.6),m=l(["7b","6c","5o","4e"],2,7.2,11.6),p=l(["12b","2c"],2,8.4),v=l(Bo.map(P=>P[P.length>2?2:0]),5,6.4,9.8),C=["El ancho de espada le gana a todas.","El ancho de basto: solo pierde con el de espada.","El 7 de espada: tercero.","El 7 de oro: cuarto, y el último de los fuertes.","Los 3, de cualquier palo.","Los 2, de cualquier palo.","Los anchos falsos: el 1 de oro y el 1 de copa.","Los 12.","Los 11.","Los 10.","Los 7 falsos: el de basto y el de copa.","Los 6.","Los 5.","Los 4: no le ganan a ninguna."],x=l(["1e","1b","7e","7o","3o","2c"],3,7.2,10.6),N=["Ancho de espada: levantás las cejas.","Ancho de basto: guiñás un ojo.","7 de espada: torcés la boca a la derecha.","7 de oro: torcés la boca a la izquierda.","Un 3: te mordés el labio de abajo.","Un 2: tirás un besito."],y=[...l(["?a","?b","?c"],3,2.6).map((P,k)=>({...P,z:-14.5,down:!0,lift:k})),...[-1,1].flatMap(P=>["d","e","f"].map((k,Z)=>({id:`?${k}${P}`,x:P*13,z:(Z-1)*2.6,down:!0,lift:Z})))],g={mine:["2b","7o","5c"],rival:["12c","3e","6o"]},M={mine:["3e","6c","1b"],rival:["2o","7e","12o"]},L={mine:["7o","6o","2b"],rival:["5b","4b","12e"]},T={mine:["7b","4b","5o"],rival:["1o","3c","6e"]},U={mine:["4c","5o","6e"],rival:["12b","11c","2e"]},I={mine:["3c","6c","11c"],rival:["4o","7e","10b"]},A=(...P)=>k=>{Object.assign(k,{mine:[],rival:[],spread:[],played:P.flatMap(([Z,ie],ae)=>[[0,Z,ae],[1,ie,ae]])})},D=[{ch:0,title:"Llegá a 30 puntos",shot:Ba,set:P=>P.score=[7,4],text:"Gana quien llega primero. Se anota con fósforos: cuatro arman un cuadrado y el quinto lo cruza. Cada cuadrado cruzado son 5 puntos.",tags:[{pos:{x:qn.x+4.6,y:.4,z:qn.z[0]+2.4},text:"Vos: 7"},{pos:{x:qn.x+4.6,y:.4,z:qn.z[1]+2.4},text:"Rival: 4"}]},{ch:0,title:"Las malas y las buenas",shot:Ba,set:P=>P.score=[17,9],text:"Los primeros 15 puntos son las malas. De ahí a 30, las buenas. Los tuyos son los de abajo: ¿cuántos tenés?",task:{options:[["12",!1,"Contá de nuevo: cada cuadrado cruzado son 5."],["17",!0],["20",!1,"Casi. El último cuadrado todavía no está completo."]],ok:"Tres cuadrados y 2 sueltos: 17. Ya estás en las buenas. Tu rival, con 9, sigue en las malas."}},{ch:0,title:"Tres cartas para cada uno",shot:Ct,set:P=>P.score=[0,0],text:"Se juega con cartas españolas, sin los 8, los 9 ni los comodines. En cada mano se reparten 3.",task:{button:"Repartir",after:s(g.mine,g.rival),ok:"Las de abajo son tuyas. Quien no repartió es mano: juega primero, y eso le da ventaja en los empates."}},{ch:1,title:"Las cuatro más fuertes",shot:Or,set:d(h),text:"En el truco el número engaña: el 1 de espada le gana a todo. Estas son las cuatro mejores, en orden.",tags:c(h,["1. Ancho de espada","2. Ancho de basto","3. Siete de espada","4. Siete de oro"])},{ch:1,title:"Ahora ordenalas vos",shot:Or,set:d(_),text:"Tocalas de la más fuerte a la más floja. Si te equivocás, tocá la carta otra vez para sacarla.",task:{sequence:f.map(P=>({pos:u(_.find(k=>k.id===P)),name:qi(Xi(P))})),after:d(h),ok:"Eso: espada, basto, 7 de espada y 7 de oro. Son las únicas que hay que saber de memoria.",tags:c(h,["1","2","3","4"])}},{ch:1,title:"Después vienen los 3",shot:Jx,set:d(b),text:"Siguen los 3 y los 2. Después los anchos falsos, que son el 1 de oro y el de copa. Y recién ahí las figuras: 12, 11 y 10.",tags:c(b,["5. Los 3","6. Los 2","7. Ancho falso","8. Los 12","9. Los 11","10. Los 10"])},{ch:1,title:"Y las más flojas",shot:Or,set:d(m),text:"Los 7 de basto y de copa son los 7 falsos: valen poco. Al final quedan los 6, los 5 y los 4.",tags:c(m,["11. Los 7 falsos","12. Los 6","13. Los 5","14. Los 4"])},{ch:1,title:"¿Cuál gana?",shot:{...Ar,h:15,w:20},set:d(p),text:"Un 12 de basto contra un 2 de copa. Tocá la que gana.",task:{spots:p.map(P=>({pos:u(P),name:qi(Xi(P.id)),good:P.id==="2c",no:"Parece, pero no: las figuras están abajo de los 3, los 2 y los 1."})),ok:"El 2 mata al 12. El palo no importa, salvo en los 1 y los 7."}},{ch:1,id:"orden",title:"El orden completo",shot:{x:0,z:0,w:32,h:31,phi:.25},set:d(v),text:"Tocá cualquiera para recordar su lugar. Las que tienen el mismo número empatan, salvo los 1 y los 7.",look:v.map((P,k)=>({pos:u(P),name:qi(Xi(P.id)),say:`${k+1}. ${C[k]}`}))},{ch:2,title:"La primera",shot:Ct,set:P=>{s(g.mine,g.rival)(P),i("12c").do(P)},turns:[i("12c")],before:s(g.mine,g.rival),text:"Cada uno tira una carta por vez, y gana la más fuerte. El rival es mano y tiró un 12 de copa. ¿Con cuál le ganás gastando lo menos posible?",task:{spots:o(g.mine,"2b",{"7o":"Le gana, pero es una de tus mejores cartas. Con menos alcanza.","5c":"El 5 pierde contra el 12."}),turns:[t("2b")],ok:"Ganaste la primera con lo justo. Quien gana tira primero en la que sigue."}},{ch:2,title:"La segunda",shot:Ct,text:"Te quedan un 7 de oro y un 5. Guardate la buena para el final: tirá el 5.",task:{spots:o(["7o","5c"],"5c",{"7o":"También se puede, y es buena jugada. Esta vez guardalo, así ves cómo se define una tercera."}),turns:[t("5c"),i("3e")],ok:"El 3 mata al 5. Ganaron una cada uno, así que se define en la tercera."}},{ch:2,title:"La tercera",shot:Ct,set:P=>i("6o").do(P),turns:[i("6o")],text:"El rival ganó la segunda, así que tira primero: un 6. Te queda una sola carta.",task:{spots:o(["7o"],"7o",{}),turns:[t("7o"),{do:r(0,1)}],ok:"Ganaste dos de tres, y con eso la mano: 1 punto. Un fósforo para vos."}},{ch:2,title:"Si empatan, es parda",shot:Ct,set:A(["3c","3b"],["2o","12e"]),who:"vos",text:"Dos cartas de igual valor empatan. La primera salió parda y en la segunda tiraste un 2 contra un 12. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["El rival",!1,"Fijate en la segunda: el 2 mata al 12."],["Falta la tercera",!1,"No hace falta. Con la primera parda, define la segunda."]],ok:"Con la primera parda, gana quien se lleva la segunda. Ya está: no se juega la tercera."}},{ch:2,title:"La primera vale más",shot:Ct,set:A(["3o","2e"],["6o","6b"]),who:"vos",text:"Ahora ganaste la primera y la segunda salió parda. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["Nadie",!1,"Siempre gana alguien. ¿Quién se llevó la primera?"],["Falta la tercera",!1,"No hace falta: quien ganó la primera ya tiene ventaja."]],ok:"Con cualquier empate después, gana quien se llevó la primera. ¿Y si las tres salen pardas? Gana el mano."}},{ch:3,title:"Cantá truco",shot:Ct,set:s(M.mine,M.rival),text:"Una mano vale 1 punto. Si alguien canta truco y el otro quiere, pasa a valer 2. Tenés ancho de basto, 3 y 6: hay con qué.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Gn("Quiero"))],ok:'Quiso: la mano vale 2. Si te decía "no quiero", se terminaba ahí y te llevabas 1.'}},{ch:3,title:"Te suben la apuesta",shot:Ct,turns:[bt(Gn("¡Quiero retruco!"))],text:"Quien quiso puede subir. Retruco vale 3 y vale cuatro vale 4. Tenés ancho de basto, 3 y 6. ¿Qué le decís?",task:{options:[["Quiero",!0],["No quiero",!1,"Con el ancho de basto y un 3 conviene pelearla. Si no querés, se lleva 2."],["¡Quiero vale cuatro!",!1,"Se puede, y él tendría que contestar. Pero el ancho de espada puede estar del otro lado. Esta vez, con querer alcanza."]],turns:[bt(bn("Quiero"))],ok:'La mano ahora vale 3. Solo puede subir quien dijo el último "quiero": o sea, vos.'}},{ch:3,title:"A jugarla",shot:Ct,text:"Sos mano, así que arrancás. Mirá cómo se define.",task:{button:"Jugar la mano",turns:[t("3e"),i("2o"),t("6c"),i("7e"),i("12o"),t("1b"),{do:r(0,3)}],ok:"El 3 ganó la primera, el 7 de espada la segunda y tu ancho de basto la tercera. Son 3 puntos."}},{ch:3,title:"¿Cuánto se pierde?",shot:Ct,turns:[bt(Gn("¡Truco!"))],set:s(["4e","10c","6b"],["3b","1o","5e"]),text:"Nueva mano, y te cantan truco. Si no querés, ¿cuántos puntos se lleva el rival?",task:{options:[["Ninguno",!1,"Algo se lleva: no querer tiene su precio."],["1 punto",!0],["2 puntos",!1,"Serían 2 si querías y perdías la mano."]],turns:[bt(bn("No quiero")),{do:r(1,1)}],ok:"No querer cuesta lo que valía antes de subir: truco 1, retruco 2, vale cuatro 3."}},{ch:4,title:"El envido va aparte",shot:xs,set:s(L.mine,L.rival),text:"Es otra apuesta: quién suma más con dos cartas del mismo palo. Tocá las dos que son del mismo palo.",task:{collect:L.mine.map(P=>({pos:a(L.mine,P),name:qi(Xi(P)),...P==="2b"?{no:"Esa es de basto. Buscá las dos de oro."}:{say:"Esa es de oro. Falta la otra."}})),raise:["7o","6o"],ok:"Dos del mismo palo valen 20 más sus números: 20 + 7 + 6 son 33. Es el máximo que existe."}},{ch:4,title:"Las figuras valen cero",shot:xs,set:s(["12c","5c","3e"],L.rival),points:25,text:"Para el envido, el 10, el 11 y el 12 valen 0. ¿Cuánto tenés acá?",task:{options:[["37",!1,"El 12 no suma 12: para el envido vale 0."],["25",!0],["28",!1,"El 3 es de espada. Contá solo las dos de copa."]],raise:["12c","5c"],ok:"20 + 0 + 5 son 25."}},{ch:4,title:"Sin dos del mismo palo",shot:xs,set:s(["7e","4c","11b"],L.rival),points:7,text:"Si las tres son de distinto palo, no se suman los 20: vale solo tu carta más alta. ¿Cuánto tenés?",task:{options:[["31",!1,"Los 20 van solo con dos cartas del mismo palo."],["11",!1,"El 11 es figura: vale 0."],["7",!0]],raise:["7e"],ok:"Tenés 7. Con tan poco conviene callarse, o mentir."}},{ch:4,title:"Cantá envido",shot:Ct,set:s(L.mine,L.rival),text:"Se canta en la primera, antes de tirar tu carta. Tenés 33: aprovechalo.",task:{button:"Cantar envido",turns:[bt(bn("¡Envido!")),bt(Gn("Quiero")),bt(bn("Treinta y tres")),bt(Gn("Son buenas")),{do:r(0,2)}],ok:'"Son buenas" quiere decir que perdió: tenía 29. El envido vale 2. Si empatan, gana el mano. Y ahora se juegan las cartas.'}},{ch:4,title:"Se puede subir",shot:Ct,text:"Envido suma 2 y real envido suma 3. Si no se quiere, vale lo que ya estaba cantado, o 1 si recién empezaba. Cantaron envido, real envido y quiero. ¿Cuánto vale?",task:{options:[["3",!1,"Se suman los dos cantos, no solo el último."],["5",!0],["6",!1,"Envido son 2 y real envido son 3."]],ok:"2 + 3 son 5. Si no lo querían, eran 2: los del envido que ya estaba."}},{ch:4,title:"La falta envido",shot:Ba,set:P=>{P.keep=P.score,P.score=[22,18]},falta:[22,18,8],text:"Depende de la mesa: arréglenlo antes. Lo común: con los dos en las malas, va el partido. Si no, vale lo que le falta para 30 al que va ganando. ¿Cuánto vale con 22 a 18?",task:{options:[["12",!1,"Eso le falta a quien va perdiendo."],["8",!0],["30",!1,"No: solo lo que le falta al que va ganando."]],ok:"De 22 a 30 faltan 8. Si la gana quien va adelante, se termina el partido."}},{ch:4,title:"El envido está primero",shot:Ct,set:P=>{P.score=P.keep,s(T.mine,T.rival)(P)},turns:[bt(Gn("¡Truco!"))],text:"Te cantan truco de entrada, pero tenés 31 de envido. ¿Qué le decís?",task:{options:[["¡El envido está primero!",!0],["Quiero",!1,"Si querés el truco, ya no podés cantar envido. Y tenés 31."],["No quiero",!1,"Así perdés 1 punto sin aprovechar tus 31."]],turns:[bt(bn("¡El envido está primero!")),bt(Gn("No quiero")),{do:r(0,1)}],ok:"No quiso: 1 punto para vos. Primero se resuelve el envido y después contestás el truco."}},{ch:5,title:"Acá se miente",shot:Ct,set:s(U.mine,U.rival),text:"Un 4, un 5 y un 6: no le ganás a nadie. Pero el rival no lo sabe. Cantá igual.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Gn("No quiero")),{do:r(0,1)}],ok:"Se achicó y ganaste 1 punto con las peores cartas. Y no tenés que mostrarlas."}},{ch:5,title:"A veces no te creen",shot:Ct,set:s(["4e","6o","5b"],["1e","3c","2b"]),turns:[bt(bn("¡Truco!")),bt(Gn("¡Quiero retruco!"))],text:"Probaste de nuevo y esta vez te subió. Tenés un 4, un 6 y un 5. ¿Qué hacés?",task:{options:[["Quiero",!1,"Valiente, pero con estas cartas perderías 3."],["No quiero",!0]],turns:[bt(bn("No quiero")),{do:r(1,2)}],ok:'Perdiste 2 en vez de 3. También podés "irte al mazo": dejás la mano y el rival cobra lo que estaba en juego.'}},{ch:6,title:"La flor",shot:xs,set:s(I.mine,I.rival),text:"En general no se usa, así que arréglenlo antes de empezar. Es tener las tres cartas del mismo palo, como estas de copa.",task:{button:"Cantar flor",shot:Ct,turns:[bt(bn("¡Flor!")),{do:r(0,3)}],ok:"Vale 3 puntos, y en esa mano no se juega el envido. Si juegan sin flor, contás el envido con tus dos mejores."}},{ch:6,title:"Flor contra flor",shot:xs,flor:29,text:"Si los dos tienen, gana la más alta: 20 más las tres cartas. ¿Cuánto vale la tuya?",task:{options:[["40",!1,"El 11 es figura: vale 0."],["26",!1,"Te faltó sumar una carta."],["29",!0]],raise:I.mine,ok:"20 + 3 + 6 + 0 son 29. También se puede subir, con contraflor y contraflor al resto. Cuánto valen cambia según la mesa."}},{ch:7,title:"De a cuatro, en parejas",shot:{x:0,z:0,w:34,h:42,phi:.45},set:P=>{s(["3b","7c","12o"],[])(P),P.spread=y},text:"Tu compañero se sienta enfrente y los puntos son de los dos. En cada vuelta tiran los cuatro y gana la carta más alta. En el envido cuenta el mejor de cada pareja.",tags:[{pos:{x:0,y:.4,z:-8.6},text:"Tu compañero"},{pos:{x:-13,y:.4,z:7.6},text:"Rival"},{pos:{x:13,y:.4,z:7.6},text:"Rival"},{pos:{x:0,y:.4,z:9.9},text:"Vos"}]},{ch:7,title:"Las señas",shot:Ar,set:d(x),text:"Con tu compañero se avisan las cartas con gestos, sin que los vean. Tocá cada una. Pueden cambiar un poco según dónde juegues.",look:x.map((P,k)=>({pos:u(P),name:qi(Xi(P.id)),say:N[k]}))},{ch:8,title:"¿Cuál es la más fuerte?",shot:{...Ar,h:15},set:d(l(["1c","3b","7c"],3,7.6)),quiz:[["El 1 de copa",!1,"Es un ancho falso: pierde contra los 3 y los 2."],["El 3 de basto",!0,"Bien. El 1 de copa y el 7 de copa son falsos."],["El 7 de copa",!1,"Es un 7 falso. Los buenos son el de espada y el de oro."]]},{ch:8,title:"Los dos tienen 27 de envido y vos sos mano. ¿Quién gana?",shot:Ct,set:s(["5e","2e","10b"],["4o","3o","11c"]),quiz:[["Yo",!0,"Eso: en el envido, el empate es del mano."],["El rival",!1,"El empate tiene dueño: el que juega primero."],["Nadie",!1,"Siempre lo gana alguien."]]},{ch:8,title:"Cantaste truco, te dicen retruco y querés. ¿Cuánto vale la mano?",shot:Ct,quiz:[["2 puntos",!1,"Eso vale el truco solo."],["3 puntos",!0,"Bien: truco 2, retruco 3, vale cuatro 4."],["4 puntos",!1,"Eso es el vale cuatro."]]},{ch:8,title:"Ya sabés jugar al truco",shot:Ar,set:d(h),end:!0,cheer:!0,text:"Lo que falta se aprende jugando: cuándo cantar, cuándo callarse y cuándo mentir. Si te trabás con las cartas, volvé a mirar el orden."}],w=P=>k=>P?.forEach(Z=>Z.do?.(k)),F=()=>({mine:[],rival:[],played:[],spread:[],score:[0,0],open:!1});function S(P,k){const Z=F();for(let ie=0;ie<=P;ie++){const ae=D[ie];ae.set?.(Z),ae.task&&(ie<P||k)&&(w(ae.task.turns)(Z),ae.task.after?.(Z))}return Z}function B(P){const k=S(P-1,!0),Z=D[P];return Z.before?Z.before(k):Z.turns.some(ie=>ie.do)||Z.set?.(k),k}return{steps:D,stateAt:S,beforeTurns:B,check:{envido:qx,falta:$x,flor:Yx,winner:Zx},showcase:()=>({...F(),mine:["1b","1e","7o"],rival:["?a","?b","?c"],played:[[1,"12c",0],[0,"3o",0]],score:[7,4]})}}const rh=["dorso","1b","1e","7o","12c","3o","2b","5c","7e"].map(n=>`truco-${n}`);function jx({scene:n,tapCards:e,tween:t,wake:i,shades:s,shoot:r,setTags:a}){document.body.classList.add("truco"),document.title="Truco en 3D · Isla Seis",document.querySelector("#scene").setAttribute("aria-label","Mesa en 3D con cartas españolas y fósforos para anotar.");const{root:o,stage:l}=Vx({tween:t,wake:i,shades:s}),c=Qx();n.add(o),e({w:5.8,h:8.8});const u={chapters:Kx,key:"truco-paso-1",name:"Truco",wait:900,intro:"Aprendé truco argentino jugando: qué carta gana, cuándo cantar y cómo mentir. Mano a mano, paso por paso.",home:{x:0,z:1,w:27,h:42,phi:.62,th:-.16},free:{label:"Ver el orden de las cartas",go:c.steps.findIndex(d=>d.id==="orden")},score:(d,f)=>d.ch<2||d.ch>6?"":`Vos ${f.score[0]} · Rival ${f.score[1]}`};return{guide:ih({game:u,tutorial:c,stage:l,shoot:r,setTags:a,setFree:()=>{}}),tutorial:c,stage:l,root:o,ahead:[...new Set(c.steps.flatMap((d,f)=>{const h=c.stateAt(f,!0);return[...h.mine,...h.rival,...h.played.map(_=>_[1]),...h.spread.map(_=>_.id)]}))].filter(d=>d[0]!=="?").map(d=>({ready:()=>hi(`truco-${d}`).userData.ready,make:()=>l.mesh(d)}))}}const ka=90,eM=Xt*5.5*Math.cos(Math.PI/6),tM=(n,e)=>Math.max(Math.abs(e),Math.abs(n*.866+e/2),Math.abs(n*.866-e/2))<eM;function nM(n,e){const t=new Ys(1,1).rotateX(-Math.PI/2),i=new wo(new Float32Array(ka),1);t.setAttribute("dark",i);const s=new ui({transparent:!0,depthWrite:!1,vertexShader:"attribute float dark; varying float k; varying vec2 p; void main() { k = dark; p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying float k; varying vec2 p; void main() { vec2 q = p * p; float d = 1.0 - smoothstep( 0.1, 1.0, sqrt( q.x * q.x + q.y * q.y ) ); gl_FragColor = vec4( 0.05, 0.025, 0.01, d * k ); }"}),r=new Su(t,s,ka);r.frustumCulled=!1,r.renderOrder=20,r.count=0,n.add(r);const a=new Set,o=new Set,l=new V,c=new ct,u=new on,d=new V,f=new V(0,1,0);let h=!1,_=0;const b=()=>{for(const m of o)m.castShadow=!0,a.delete(m);o.clear(),h=!1};return{lift(m){o.delete(m),!a.has(m)&&(a.add(m),m.castShadow=!1,h=!0)},drop(m){a.has(m)&&o.add(m)},settle:b,tick(m){let p=h;o.size&&(o.size===a.size||m-_>260)&&(p=!0),p&&(b(),_=m);let v=0;for(const C of a){if(!C.visible||v>=ka)continue;C.geometry.boundingBox||C.geometry.computeBoundingBox();const x=C.geometry.boundingBox;C.getWorldPosition(l);const N=e&&tM(l.x,l.z)?e:0,y=Math.max(0,l.y-N),g=1.25+y*.05;d.set((x.max.x-x.min.x)*C.scale.x*g,1,(x.max.z-x.min.z)*C.scale.z*g),l.set(l.x+y*.2,N+.03,l.z+y*.23),r.setMatrixAt(v,c.compose(l,u.setFromAxisAngle(f,C.rotation.y),d)),i.array[v++]=.62*(1-Math.min(.72,y/11))}return(r.count||v)&&(r.count=v,r.instanceMatrix.needsUpdate=i.needsUpdate=!0),p}}}const bs=n=>document.querySelector(n),kt=matchMedia("(max-width: 760px), (pointer: coarse)").matches,Rr=matchMedia("(prefers-reduced-motion: reduce)").matches,Yi=(n,e,t)=>new V(n,e,t),ah={catan:[kx,sh],truco:[jx,rh]};let qc=performance.now();const Gt=async()=>{performance.now()-qc<24||(await new Promise(n=>{const e=setTimeout(n,40);requestAnimationFrame(()=>{clearTimeout(e),setTimeout(n)})}),qc=performance.now())},oM=async()=>{if(await Ls($t.wood(kt)),await ol(),!navigator.connection?.saveData){for(const[,n]of Object.values(ah))await Ls(n);await sM(),Is!=="catan"&&await Ls(tx("truco-"))}},iM=["Titulo",'"Instrument Sans Variable"'],oh=()=>Promise.all(iM.map(n=>document.fonts.load(`400 40px ${n}`,"Aá8")));let Is=null,$i=null;const lh=(n=()=>{})=>($i??={tell:n,done:(async()=>{await oh(),await Gt();const e=Bx(kt);return await Gt(),await $t.pieces(e.set.root,{parts:e,small:kt,game:"catan",breathe:t=>($i.tell(t),Gt())}),e})()},$i.tell=n,$i.done);async function sM(){const{renderer:n,scene:e}=await ol();if(Is)return;const{root:t}=(await lh()).set,i=new Jt(32,1,4,500);i.position.set(0,90,60),i.lookAt(0,0,0);for(const r of[...sh,...rh]){if(await Gt(),Is)return;n.initTexture(hi(r))}await n.compileAsync(t,i,e);const s=[...t.children];for(let r=0;r<s.length;r+=6){if(await Gt(),Is)return;const a=[],o=new Set(s.slice(r,r+6));for(const l of s)a.push([l,"visible",l.visible]),l.visible=o.has(l);for(const l of o)l.traverse(c=>{a.push([c,"frustumCulled",c.frustumCulled]),c.frustumCulled=!1});e.add(t),n.setPixelRatio(1),n.setSize(64,64,!1),n.shadowMap.needsUpdate=!0,n.render(e,i),e.remove(t);for(const[l,c,u]of a)l[c]=u}}function rM(){$i?.done.then(({set:n})=>n.root.traverse(e=>{e.geometry?.dispose();for(const t of[e.material].flat())t?.map?.dispose()}),()=>{}),$i=null}let aM=null;const ol=()=>aM??=(async()=>{await Gt();const n=new w_({canvas:bs("#scene"),antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Es,n.shadowMap.autoUpdate=!1,n.toneMapping=ko;const e=new _u;await Gt();const t=new Ws(n);e.environment=t.fromScene(new k_,.04).texture,await Gt();const i=new nt(new Xs(112,4,92,4,1.4),void 0);return i.position.y=-2,i.receiveShadow=!0,e.add(i),$t.scene({scene:e,renderer:n,table:i,small:kt}),await Gt(),await Ls($t.wood(kt)),n.initTexture(i.material.map),await Gt(),{renderer:n,scene:e}})();async function lM(n,e,t){const[i,s]=ah[n];Is=n,n!=="catan"&&rM();let r=0;const a=G=>e(r=Math.max(r,G)),o=Ls([...$t.wood(kt),...s],G=>a(.05+G*.35));o.catch(()=>{}),await oh();const{renderer:l,scene:c}=await ol(),u=n==="catan"?await lh(G=>a(.4+G*.35)):null;$t.play(n);const d=nM(c,n==="catan"?Rn:0),f=new Jt(32,1,4,500),h=new A_(f,l.domElement);Object.assign(h,{enableDamping:!Rr,minDistance:11,maxDistance:230,maxPolarAngle:kt?1.2:1.45,zoomToCursor:!0,rotateSpeed:kt?.45:.7}),h.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN};const _=kt?.24:.12,b=()=>Math.min(devicePixelRatio,kt?2:1.5),m=kt?.5:.85;let p=1,v=0,C=0,x=0,N=0,y=!1,g=!1,M=24,L=null,T=0;function U(G){Math.abs(G-v)<.01||(v=G,l.setPixelRatio(G),l.setSize(innerWidth,innerHeight,!1),k())}function I(G){const Y=G-C;if(C=G,!(Y>250)){if(L){if(++L.n>4&&(L.sum+=Y),L.n<16)return;const oe=L.sum/12;oe>L.was*.85&&(p=L.level,M=oe*1.5),L=null,x=N=0;return}Y>M?(x+=1,N=0,T+=Y):(N++,x=Math.max(0,x-.5),x||(T=0)),x>=10&&p>m&&(L={n:0,sum:0,was:Math.min(T/10,60),level:p},p=Math.max(m,p*.82),x=N=T=0),N>1500&&p<1&&(p=Math.min(1,p*1.12),N=0)}}let A=4;const D=(G=4)=>A=Math.max(A,G),w=new Set,F=G=>G<.5?8*G**4:1-Math.pow(-2*G+2,4)/2,S=(G,Y,oe=0,z=!0)=>new Promise(te=>{w.add({t0:performance.now()+(Rr?0:oe),ms:Rr?1:G,fn:Y,done:te,moves:z})});h.addEventListener("change",()=>D());const B=bs("#lesson");let P=0;function k(){l.setScissorTest(P>0),l.setScissor(0,P,innerWidth,innerHeight-P)}new ResizeObserver(()=>{P=B.hidden||B.classList.contains("indexing")?0:Math.max(0,B.offsetHeight-11*parseFloat(getComputedStyle(document.documentElement).fontSize)-8),k(),D()}).observe(B);let Z=null,ie=!1;const ae={x:0,y:0};function J(){const G=innerWidth,Y=innerHeight;if(B.hidden)return{x:0,y:0,w:G,h:Y};const oe=B.getBoundingClientRect();return Xn()?{x:0,y:46,w:G,h:Math.max(140,oe.top-18)}:oe.width>G*.7?{x:0,y:0,w:G,h:Math.max(120,oe.top)}:{x:oe.right,y:0,w:G-oe.right,h:Y}}const pe=()=>f.setViewOffset(innerWidth,innerHeight,-ae.x,-ae.y,innerWidth,innerHeight);function Ee(G,Y){const oe=J(),z=Math.tan(f.fov*Math.PI/360);return Math.max(Y/2/z*(innerHeight/oe.h),G/2/(z*f.aspect)*(innerWidth/oe.w))}function fe(G,Y,oe=1100){const z=f.position.clone(),te=h.target.clone(),Q=$t.lamp().clone(),xe=Z={},me=new Ps().setFromVector3(z.clone().sub(te)),ve=new Ps().setFromVector3(G.clone().sub(Y)),Ne=Math.atan2(Math.sin(ve.theta-me.theta),Math.cos(ve.theta-me.theta)),Xe=J(),Se={...ae},ke={x:Xe.x+Xe.w/2-innerWidth/2,y:Xe.y+Xe.h/2-innerHeight/2};return S(oe,Ye=>{if(Z!==xe)return;const Ae=F(Ye);ae.x=Se.x+(ke.x-Se.x)*Ae,ae.y=Se.y+(ke.y-Se.y)*Ae,pe(),Q.distanceTo(Y)>.5&&(ie=Ye===1,$t.light(Q.x+(Y.x-Q.x)*Ae,Q.z+(Y.z-Q.z)*Ae)),h.target.lerpVectors(te,Y,Ae),f.position.setFromSpherical(new Ps(me.radius+(ve.radius-me.radius)*Ae,me.phi+(ve.phi-me.phi)*Ae,me.theta+Ne*Ae)).add(h.target),Ye===1&&(Z=null)},0,!1)}const he=l.domElement;let we=null;he.addEventListener("pointerdown",G=>{we=[G.clientX,G.clientY],g=!0}),he.addEventListener("pointermove",G=>{we&&Math.hypot(G.clientX-we[0],G.clientY-we[1])>8&&(Z=null)});for(const G of["pointerup","pointercancel"])addEventListener(G,()=>{we=null,g=!1});he.addEventListener("wheel",()=>Z=null,{passive:!0});let ce=null,H=null;function K(G,Y){ce=G;const{x:oe,z,w:te,h:Q,phi:xe=.5,th:me=0}=$t.shot(G),ve=Yi(oe,0,z),Ne=Xn()&&G.m?Ee(te,Q*Math.cos(xe)+3):Ee(te*1.06,(Q*Math.cos(xe)+3)*1.1);return $(),H={pos:Yi(0,0,0).setFromSphericalCoords(Ne,xe,me).add(ve),t:ve,d:Ne,th:me},fe(H.pos,ve,$t.ms(Y))}function $(){Object.assign(h,{minDistance:6,maxDistance:230,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0})}function W(){if(!H||Z||ft?.on())return;Object.assign(h,{minDistance:H.d*.4,maxDistance:H.d*1.5,minAzimuthAngle:H.th-.9,maxAzimuthAngle:H.th+.9});const G=h.target,Y=H.d*.32,oe=yi.clamp(G.x,H.t.x-Y,H.t.x+Y)-G.x,z=yi.clamp(G.z,H.t.z-Y,H.t.z+Y)-G.z;(oe||z)&&(G.x+=oe,G.z+=z,f.position.x+=oe,f.position.z+=z)}const se=bs("#center");let le=!1;se.addEventListener("click",()=>K(ce,700));function ue(){const G=!!H&&!Z&&(f.position.distanceTo(H.pos)>H.d*.07||h.target.distanceTo(H.t)>H.d*.05);G!==le&&(le=G,se.classList.toggle("on",G),se.tabIndex=G?0:-1,G&&(se.style.top=`${(B.hidden?bs(".dock").getBoundingClientRect().top+40:J().h)-30}px`))}const _e=bs("#tags"),Ie=Yi(0,0,0);let ye=[];function Be(G){_e.replaceChildren(),ye=G.map(Y=>{const oe=document.createElement(Y.onTap?"button":"span");return oe.className=Y.onTap?"spot":Y.voice?`voice ${Y.voice}`:Y.no?"tag no":Y.sum?"tag sum":Y.big?"tag big":"tag",Y.mark&&(oe.classList.add("mark"),oe.textContent=Y.mark),Y.onTap?(oe.setAttribute("aria-label",Y.name),oe.addEventListener("click",()=>Y.onTap(oe))):oe.textContent=Y.text,_e.append(oe),{el:oe,pos:Yi(Y.pos.x,Y.pos.y,Y.pos.z),tap:!!Y.onTap,label:!Y.onTap&&!Y.voice&&!Y.no}});for(const Y of ye)Y.label&&(Y.w=Y.el.offsetWidth,Y.h=Y.el.offsetHeight);He(),D()}function He(){const G=[];for(const Y of ye){Ie.copy(Y.pos).project(f);let oe=(Ie.x+1)/2*innerWidth,z=(1-Ie.y)/2*innerHeight;if(Y.label){const te=Y.w/2+6;oe>0&&oe<innerWidth&&(oe=Math.max(te,Math.min(innerWidth-te,oe)));for(const Q of G)Math.abs(Q.x-oe)<(Q.w+Y.w)/2+4&&Math.abs(Q.y-z)<(Q.h+Y.h)/2+3&&(z=Q.y+(Q.h+Y.h)/2+3);G.push({x:oe,y:z,w:Y.w,h:Y.h})}Y.el.style.translate=`${oe}px ${z}px`}}function je({w:G,h:Y}){const oe=l.domElement,z=new zu,te=new En(Yi(0,1,0),-.6),Q=Yi(0,0,0);let xe=null;oe.addEventListener("pointerdown",me=>xe=[me.clientX,me.clientY]),oe.addEventListener("pointerup",me=>{!xe||Math.hypot(me.clientX-xe[0],me.clientY-xe[1])>8||(z.setFromCamera(new ge(me.clientX/innerWidth*2-1,1-me.clientY/innerHeight*2),f),z.ray.intersectPlane(te,Q)&&ye.find(ve=>ve.tap&&Math.abs(Q.x-ve.pos.x)<G/2&&Q.z<ve.pos.z+1&&Q.z>ve.pos.z-Y)?.el.click())})}const{guide:X,explorer:ft,ahead:Ke=[],...at}=i({built:u,tapCards:je,scene:c,small:kt,tween:S,shades:d,wake:D,shoot:K,setTags:Be,camera:f,controls:h,canvas:l.domElement,flying:()=>Z});addEventListener("keydown",G=>ft?.on()?ft.key(G):X.key(G)),await Gt(),u||await $t.pieces(at.root||at.set.root,{parts:at,small:kt,game:n,breathe:G=>(a(.4+G*.35),Gt())}),await o,a(.78);function Te(){f.aspect=innerWidth/innerHeight,pe(),v=0,U(b()*p),k(),D()}let mt=[innerWidth,innerHeight];addEventListener("resize",()=>{Te(),le=!1,se.classList.remove("on"),!(innerWidth===mt[0]&&Math.abs(innerHeight-mt[1])<90)&&(mt=[innerWidth,innerHeight],ft?.on()?ft.reframe():X.reframe())}),Te(),h.target.set(0,0,4),f.position.set(-30,130,90),h.update(),l.shadowMap.needsUpdate=!0;let Ge=0,Ve=0;const O=G=>{h.dampingFactor=1-Math.pow(1-_,Math.min(G-Ge,50)/16.7),Ge=G,ft?.tick();let Y=!1,oe=!1;for(const te of[...w]){if(G<te.t0)continue;const Q=Math.min(1,(G-te.t0)/te.ms);te.fn(Q),te.moves===!0&&(Y=!0,oe||=Q===1),Q===1&&(w.delete(te),te.done())}(d.tick(G)||oe||ie||Y&&G-Ve>(kt?32:24))&&(l.shadowMap.needsUpdate=!0,Ve=G,ie=!1),w.size&&D(),W(),h.update();const z=h.target;if(z.set(yi.clamp(z.x,-48,48),yi.clamp(z.y,0,4),yi.clamp(z.z,-40,40)),A>0)A--,y=!1,I(G),U(b()*p);else if(!y&&!g&&G-C>(kt?450:160)){if(y=!0,p===1||b()*p>=.99)return;U(b())}else return;l.render(c,f),He(),ue()},E="volver-al-paso";he.addEventListener("webglcontextlost",()=>{try{sessionStorage.setItem(E,X.at())}catch{}}),he.addEventListener("webglcontextrestored",()=>location.reload());async function j(){const G=[],Y=[],oe=new Set;c.traverse(te=>{if(!te.isLight&&(te.visible||(G.push(te),te.visible=!0),!!te.material)){te.frustumCulled&&(Y.push(te),te.frustumCulled=!1);for(const Q of[te.material].flat())for(const xe in Q)Q[xe]?.isTexture&&Q[xe].image&&oe.add(Q[xe])}});let z=0;for(const te of oe)l.initTexture(te),a(.78+.12*(++z/oe.size)),await Gt();await l.compileAsync(c,f),a(.95),await Gt(),l.shadowMap.needsUpdate=!0,l.render(c,f);for(const te of G)te.visible=!1;for(const te of Y)te.frustumCulled=!0;l.shadowMap.needsUpdate=!0}async function Me(){const G=l.getContext(),Y=new Uint8Array(4),oe=async me=>{U(b()*me);let ve=1/0;for(let Ne=0;Ne<4;Ne++){await Gt();const Xe=performance.now();l.render(c,f),G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,Y),Ne&&(ve=Math.min(ve,performance.now()-Xe))}return ve},z=await oe(.5),te=await oe(1),Q=7.5,xe=te<=Q?1:Math.sqrt(Math.max(0,.25+.75*(Q-z)/Math.max(.1,te-z)));p=Math.min(1,Math.max(kt?1.4/b():m,xe)),p>.93&&(p=1),U(b()*p)}$t.enter({camera:f,controls:h}),X.home();for(const G of[...w])G.moves&&(w.delete(G),G.fn(1),G.done());const de=$t.zoom({camera:f,tween:S,applyOffset:pe});d.settle(),await j(),await Me(),a(1),l.shadowMap.needsUpdate=!0,l.render(c,f),await t,await Gt(),document.body.classList.add("ready"),await new Promise(G=>setTimeout(G,Rr?0:420));for(const G of w)G.t0=Math.max(G.t0,performance.now());de(),l.setAnimationLoop(O);let be=-1;try{be=+(sessionStorage.getItem(E)??-1),sessionStorage.removeItem(E)}catch{}be>=0&&X.go(be);for(const G of Ke)G.ready().then(()=>{G.done=!0},()=>{});const Re=setInterval(()=>{if(!Ke.length)return clearInterval(Re);if(A>0||w.size||g)return;const G=Ke.findIndex(oe=>oe.done);if(G<0)return;const Y=Ke.splice(G,1)[0].make();for(const oe of[Y.material].flat())oe.map?.image&&l.initTexture(oe.map)},60)}export{oM as preload,lM as start};
