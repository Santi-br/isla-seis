const Ki={ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fh=0,bl=1,ph=2,Es=1,mh=2,Ms=3,Ei=0,qt=1,Tn=2,Ji=0,ws=1,El=2,wl=3,Tl=4,gh=5,Zi=100,_h=101,vh=102,xh=103,Mh=104,Sh=200,yh=201,bh=202,Eh=203,Yc=204,Zc=205,wh=206,Th=207,Ah=208,Rh=209,Ch=210,Ph=211,Lh=212,Dh=213,Ih=214,Ga=0,Ha=1,Va=2,Ds=3,Wa=4,Xa=5,qa=6,Ya=7,Xr=0,Nh=1,Uh=2,Yn=0,$c=1,Kc=2,Jc=3,ko=4,Qc=5,jc=6,eu=7,tu=300,ts=301,Is=302,jr=303,ea=304,Or=1e3,Vn=1001,Fr=1002,Dt=1003,Oh=1004,Ks=1005,jt=1006,ta=1007,ai=1008,an=1009,nu=1010,iu=1011,Ns=1012,Go=1013,Dn=1014,_n=1015,In=1016,Ho=1017,Vo=1018,ns=1020,su=35902,ru=35899,au=1021,ou=1022,Cn=1023,li=1026,oi=1027,Wo=1028,Xo=1029,wi=1030,qo=1031,Yo=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Za=35840,$a=35841,Ka=35842,Ja=35843,Qa=36196,ja=37492,eo=37496,to=37488,no=37489,zr=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,uo=37814,ho=37815,fo=37816,po=37817,mo=37818,go=37819,_o=37820,vo=37821,xo=36492,Mo=36494,So=36495,yo=36283,bo=36284,Br=36285,Eo=36286,Fh=3200,Us=0,zh=1,An="",Kt="srgb",kr="srgb-linear",Gr="linear",ht="srgb",na=7680,Bh=519,kh=512,Gh=513,Hh=514,lu=515,Vh=516,Wh=517,cu=518,uu=519,Xh=35044,Al="300 es",vn=2e3,Os=2001;function qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=Hr("canvas");return i.style.display="block",i}const Rl={};function Cl(...i){const e="THREE."+i.shift();console.log(e,...i)}function hu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=hu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=hu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qi(...i){const e=i.join(" ");e in Rl||(Rl[e]=!0,We(...i))}function Zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const $h={[Ga]:Ga,[Va]:qa,[Wa]:Wa,[Ds]:Xa,[Ha]:Ha,[qa]:Va,[Ya]:Ya,[Xa]:Ds};class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const Ts=Math.PI/180,is=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function Kh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jh(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function Qh(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function jh(i,e=1){return e-Math.abs(Zo(i,e*2)-e)}function ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function td(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function id(i,e){return i+Math.random()*(e-i)}function sd(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(Pl=i);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ad(i){return i*Ts}function od(i){return i*is}function ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ud(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,e){if(e.constructor===Float32Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pu(i,e){if(e.constructor===Float32Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const yi={DEG2RAD:Ts,RAD2DEG:is,generateUUID:Ai,clamp:$e,euclideanModulo:Zo,mapLinear:Kh,inverseLerp:Jh,lerp:As,damp:Qh,pingpong:jh,smoothstep:ed,smootherstep:td,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:ad,radToDeg:od,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:du,setQuaternionFromProperEuler:ud,normalize:pu,denormalize:fu},ll=class ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;let me=ll;class on{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(h!==y||l!==d||c!==f||u!==_){let p=l*d+c*f+u*_+h*y;p<0&&(d=-d,f=-f,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),C=Math.sin(v);m=Math.sin(m*v)/C,o=Math.sin(o*v)/C,l=l*m+d*o,c=c*m+f*o,u=u*m+_*o,h=h*m+y*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+_*o,h=h*m+y*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-o*f,e[t+2]=c*_+u*f+o*d-l*h,e[t+3]=u*_-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let H=cl;const ia=new H,Ll=new on,ul=class ul{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],y=s[0],p=s[3],m=s[6],v=s[1],C=s[4],M=s[7],N=s[2],b=s[5],g=s[8];return r[0]=a*y+o*v+l*N,r[3]=a*p+o*C+l*b,r[6]=a*m+o*M+l*g,r[1]=c*y+u*v+h*N,r[4]=c*p+u*C+h*b,r[7]=c*m+u*M+h*g,r[2]=d*y+f*v+_*N,r[5]=d*p+f*C+_*b,r[8]=d*m+f*M+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,_=t*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sa.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ul.prototype.isMatrix3=!0;let Xe=ul;const sa=new Xe,Dl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){const i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const it=hd();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Pi;class dd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pi===void 0&&(Pi=Hr("canvas")),Pi.width=e.width,Pi.height=e.height;const s=Pi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fd=0;class Ko{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let pd=0;const aa=new H;class It extends di{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=Vn,s=Vn,r=jt,a=ai,o=Cn,l=an,c=It.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ai(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=tu;It.DEFAULT_ANISOTROPY=1;const hl=class hl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,M=(f+1)/2,N=(m+1)/2,b=(u+d)/4,g=(h+y)/4,x=(_+p)/4;return C>M&&C>N?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=g/n):M>N?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=x/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=g/r,s=x/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;let vt=hl;class md extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ko(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends md{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mu extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Wr=class Wr{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,_,y,p)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,_,y,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,y=c*h;t[0]=d+y*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,y=c*h;t[0]=d-y*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-y*h}else if(e.order==="XZY"){const d=a*l,f=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_d,e,vd)}lookAt(e,t,n){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Jn.crossVectors(n,en),Jn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Jn.crossVectors(n,en)),Jn.normalize(),Js.crossVectors(en,Jn),s[0]=Jn.x,s[4]=Js.x,s[8]=en.x,s[1]=Jn.y,s[5]=Js.y,s[9]=en.y,s[2]=Jn.z,s[6]=Js.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],y=n[6],p=n[10],m=n[14],v=n[3],C=n[7],M=n[11],N=n[15],b=s[0],g=s[4],x=s[8],D=s[12],T=s[1],U=s[5],L=s[9],A=s[13],I=s[2],w=s[6],F=s[10],S=s[14],B=s[3],P=s[7],k=s[11],G=s[15];return r[0]=a*b+o*T+l*I+c*B,r[4]=a*g+o*U+l*w+c*P,r[8]=a*x+o*L+l*F+c*k,r[12]=a*D+o*A+l*S+c*G,r[1]=u*b+h*T+d*I+f*B,r[5]=u*g+h*U+d*w+f*P,r[9]=u*x+h*L+d*F+f*k,r[13]=u*D+h*A+d*S+f*G,r[2]=_*b+y*T+p*I+m*B,r[6]=_*g+y*U+p*w+m*P,r[10]=_*x+y*L+p*F+m*k,r[14]=_*D+y*A+p*S+m*G,r[3]=v*b+C*T+M*I+N*B,r[7]=v*g+C*U+M*w+N*P,r[11]=v*x+C*L+M*F+N*k,r[15]=v*D+C*A+M*S+N*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],y=e[7],p=e[11],m=e[15],v=l*f-c*d,C=o*f-c*h,M=o*d-l*h,N=a*f-c*u,b=a*d-l*u,g=a*h-o*u;return t*(y*v-p*C+m*M)-n*(_*v-p*N+m*b)+s*(_*C-y*N+m*g)-r*(_*M-y*b+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],y=e[13],p=e[14],m=e[15],v=t*o-n*a,C=t*l-s*a,M=t*c-r*a,N=n*l-s*o,b=n*c-r*o,g=s*c-r*l,x=u*y-h*_,D=u*p-d*_,T=u*m-f*_,U=h*p-d*y,L=h*m-f*y,A=d*m-f*p,I=v*A-C*L+M*U+N*T-b*D+g*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/I;return e[0]=(o*A-l*L+c*U)*w,e[1]=(s*L-n*A-r*U)*w,e[2]=(y*g-p*b+m*N)*w,e[3]=(d*b-h*g-f*N)*w,e[4]=(l*T-a*A-c*D)*w,e[5]=(t*A-s*T+r*D)*w,e[6]=(p*M-_*g-m*C)*w,e[7]=(u*g-d*M+f*C)*w,e[8]=(a*L-o*T+c*x)*w,e[9]=(n*T-t*L-r*x)*w,e[10]=(_*b-y*M+m*v)*w,e[11]=(h*M-u*b-f*v)*w,e[12]=(o*D-a*U-l*x)*w,e[13]=(t*U-n*D+s*x)*w,e[14]=(y*C-_*N-p*v)*w,e[15]=(u*N-h*C+d*v)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,_=r*h,y=a*u,p=a*h,m=o*h,v=l*c,C=l*u,M=l*h,N=n.x,b=n.y,g=n.z;return s[0]=(1-(y+m))*N,s[1]=(f+M)*N,s[2]=(_-C)*N,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(_+C)*g,s[9]=(p-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);const c=1/a,u=1/o,h=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let _,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===vn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Os)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let _,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===vn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Os)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wr.prototype.isMatrix4=!0;let ct=Wr;const Li=new H,fn=new ct,_d=new H(0,0,0),vd=new H(1,1,1),Jn=new H,Js=new H,en=new H,Nl=new ct,Ul=new on;class xn{constructor(e=0,t=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xd=0;const Ol=new H,Di=new on,On=new ct,Qs=new H,us=new H,Md=new H,Sd=new on,Fl=new H(1,0,0),zl=new H(0,1,0),Bl=new H(0,0,1),kl={type:"added"},yd={type:"removed"},Ii={type:"childadded",child:null},oa={type:"childremoved",child:null};class Nt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new H,t=new xn,n=new on,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(us,Qs,this.up):On.lookAt(Qs,us,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(On),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new H(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Zo(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ca(a,r,e+1/3),this.g=ca(a,r,e),this.b=ca(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return it.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Kt){it.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(js);const n=As(Qn.h,js.h,t),s=As(Qn.s,js.s,t),r=As(Qn.l,js.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new qe;qe.NAMES=gu;class _u extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new H,Fn=new H,ua=new H,zn=new H,Ni=new H,Ui=new H,Gl=new H,ha=new H,da=new H,fa=new H,pa=new vt,ma=new vt,ga=new vt;class gn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Fn.subVectors(n,t),ua.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Fn),l=pn.dot(ua),c=Fn.dot(Fn),u=Fn.dot(ua),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Fn.subVectors(e,t),pn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,n),Ui.subVectors(r,n),ha.subVectors(e,n);const l=Ni.dot(ha),c=Ui.dot(ha);if(l<=0&&c<=0)return t.copy(n);da.subVectors(e,s);const u=Ni.dot(da),h=Ui.dot(da);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ni,a);fa.subVectors(e,r);const f=Ni.dot(fa),_=Ui.dot(fa);if(_>=0&&f<=_)return t.copy(r);const y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ui,o);const p=u*_-f*h;if(p<=0&&h-u>=0&&f-_>=0)return Gl.subVectors(r,s),o=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(Gl,o);const m=1/(p+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),tr.subVectors(this.max,hs),Oi.subVectors(e.a,hs),Fi.subVectors(e.b,hs),zi.subVectors(e.c,hs),jn.subVectors(Fi,Oi),ei.subVectors(zi,Fi),_i.subVectors(Oi,zi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-_i.z,_i.y,jn.z,0,-jn.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!_a(t,Oi,Fi,zi,tr)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,Oi,Fi,zi,tr))?!1:(nr.crossVectors(jn,ei),t=[nr.x,nr.y,nr.z],_a(t,Oi,Fi,zi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new H,new H,new H,new H,new H,new H,new H,new H],mn=new H,er=new fi,Oi=new H,Fi=new H,zi=new H,jn=new H,ei=new H,_i=new H,hs=new H,tr=new H,nr=new H,vi=new H;function _a(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const St=new H,ir=new me;let Ed=0;class un extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}}class vu extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xu extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}const wd=new fi,ds=new H,va=new H;class Ws{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(va)),this.expandByPoint(ds.copy(e.center).sub(va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Td=0;const ln=new ct,xa=new Nt,Bi=new H,tn=new fi,fs=new fi,Rt=new H;class Ut extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?xu:vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return xa.lookAt(e),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(tn.min,fs.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,fs.max),tn.expandByPoint(Rt)):(tn.expandByPoint(fs.min),tn.expandByPoint(fs.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Rt.add(Bi)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new H,l[D]=new H;const u=new H,h=new H,d=new H,f=new me,_=new me,y=new me,p=new H,m=new H;function v(D,T,U){c[D]=c[T]=c[U]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,T),y.fromBufferAttribute(r,U),h.sub(u),d.sub(u),_.sub(f),y.sub(f);const L=1/(_.x*y.y-y.x*_.y);isFinite(L)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(L),m.copy(d).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(L),o[D].add(p),o[T].add(p),o[U].add(p),l[D].add(m),l[T].add(m),l[U].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,T=C.length;D<T;++D){const U=C[D],L=U.start,A=U.count;for(let I=L,w=L+A;I<w;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new H,N=new H,b=new H,g=new H;function x(D){b.fromBufferAttribute(s,D),g.copy(b);const T=o[D];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),N.crossVectors(g,T);const L=N.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,L)}for(let D=0,T=n.count;D<T;++D)c[D]&&x(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)d[_++]=c[f++]}return new un(d,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ma=new H,Ad=new H,Rd=new Xe;class En{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ma.subVectors(n,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ma),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cd=0;class Ri extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=ws,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const kn=new H,Sa=new H,sr=new H,rr=new H;class Qo{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sa.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(Sa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),l=-rr.dot(sr),c=rr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,_;if(u>0)if(h=a*l-o,d=a*o-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sa).addScaledVector(sr,d),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,C=n.z-a.z,M=Math.abs(l),N=Math.abs(c),b=Math.abs(u);let g,x,D,T,U,L,A,I,w,F,S,B;if(M>=N&&M>=b?(D=l,L=h,w=_,B=m,l>=0?(g=c,x=u,T=d,U=f,A=y,I=p,F=v,S=C):(g=u,x=c,T=f,U=d,A=p,I=y,F=C,S=v)):N>=b?(D=c,L=d,w=y,B=v,c>=0?(g=u,x=l,T=f,U=h,A=p,I=_,F=C,S=m):(g=l,x=u,T=h,U=f,A=_,I=p,F=m,S=C)):(D=u,L=f,w=p,B=C,u>=0?(g=l,x=c,T=h,U=d,A=_,I=y,F=m,S=v):(g=c,x=l,T=d,U=h,A=y,I=_,F=v,S=m)),D===0)return null;const P=g/D,k=x/D,G=1/D,ee=T-P*L,ge=U-k*L,J=A-P*w,xe=I-k*w,he=F-P*B,Se=S-k*B,pe=he*xe-Se*J,ve=ee*Se-ge*he,de=J*ge-xe*ee;if(s){if(pe<0||ve<0||de<0)return null}else if((pe<0||ve<0||de<0)&&(pe>0||ve>0||de>0))return null;const X=pe+ve+de;if(X===0)return null;const K=G*(pe*L+ve*w+de*B);return(X>0?K<0:K>0)?null:this.at(K/X,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pd extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hl=new ct,xi=new Qo,ar=new Ws,Vl=new H,or=new H,lr=new H,cr=new H,ya=new H,ur=new H,Wl=new H,hr=new H;class nt extends Nt{constructor(e=new Ut,t=new Pd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(ya.fromBufferAttribute(h,e),a?ur.addScaledVector(ya,u):ur.addScaledVector(ya.sub(t),u))}t.add(ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(ar.containsPoint(xi.origin)===!1&&(xi.intersectSphere(ar,Vl)===null||xi.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Hl.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const p=d[_],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,N=C;M<N;M+=3){const b=o.getX(M),g=o.getX(M+1),x=o.getX(M+2);s=dr(this,m,e,n,c,u,h,b,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){const v=o.getX(p),C=o.getX(p+1),M=o.getX(p+2);s=dr(this,a,e,n,c,u,h,v,C,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const p=d[_],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,N=C;M<N;M+=3){const b=M,g=M+1,x=M+2;s=dr(this,m,e,n,c,u,h,b,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){const v=p,C=p+1,M=p+2;s=dr(this,a,e,n,c,u,h,v,C,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ld(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:i}}function dr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,or),i.getVertexPosition(l,lr),i.getVertexPosition(c,cr);const u=Ld(i,e,t,n,or,lr,cr,Wl);if(u){const h=new H;gn.getBarycoord(Wl,or,lr,cr,h),s&&(u.uv=gn.getInterpolatedAttribute(s,o,l,c,h,new me)),r&&(u.uv1=gn.getInterpolatedAttribute(r,o,l,c,h,new me)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new H,materialIndex:0};gn.getNormal(or,lr,cr,d.normal),u.face=d,u.barycoord=h}return u}class Mu extends It{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,u=Dt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wo extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ki=new ct,Xl=new ct,fr=[],ql=new fi,Dd=new ct,ps=new nt,ms=new Ws;class Su extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),ql.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),ms.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),e.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),Xl.multiplyMatrices(n,ki),ps.matrixWorld=Xl,ps.raycast(e,fr);for(let a=0,o=fr.length;a<o;a++){const l=fr[a];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mu(new Float32Array(s*this.count),s,this.count,Wo,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mi=new Ws,Id=new me(.5,.5),pr=new H;class Fs{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],y=r[9],p=r[10],m=r[11],v=r[12],C=r[13],M=r[14],N=r[15];if(s[0].setComponents(c-a,f-u,m-_,N-v).normalize(),s[1].setComponents(c+a,f+u,m+_,N+v).normalize(),s[2].setComponents(c+o,f+h,m+y,N+C).normalize(),s[3].setComponents(c-o,f-h,m-y,N-C).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,N-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,N-M).normalize(),t===vn)s[5].setComponents(c+l,f+d,m+p,N+M).normalize();else if(t===Os)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Id.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yl=new ct;class jo{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(Yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new jo().copy(this)}}class yu extends It{constructor(e=[],t=ts,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nd extends It{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss extends It{constructor(e,t,n=Dn,s,r,a,o=Dt,l=Dt,c,u=li,h=1){if(u!==li&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bu extends ss{constructor(e,t=Dn,n=ts,s,r,a=Dt,o=Dt,l,c=li){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eu extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function _(y,p,m,v,C,M,N,b,g,x,D){const T=M/g,U=N/x,L=M/2,A=N/2,I=b/2,w=g+1,F=x+1;let S=0,B=0;const P=new H;for(let k=0;k<F;k++){const G=k*U-A;for(let ee=0;ee<w;ee++){const ge=ee*T-L;P[y]=ge*v,P[p]=G*C,P[m]=I,c.push(P.x,P.y,P.z),P[y]=0,P[p]=0,P[m]=b>0?1:-1,u.push(P.x,P.y,P.z),h.push(ee/g),h.push(1-k/x),S+=1}}for(let k=0;k<x;k++)for(let G=0;G<g;G++){const ee=d+G+w*k,ge=d+G+w*(k+1),J=d+(G+1)+w*(k+1),xe=d+(G+1)+w*k;l.push(ee,ge,xe),l.push(ge,J,xe),B+=6}o.addGroup(f,B,D),f+=B,d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ci extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let _=0;const y=[],p=n/2;let m=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){const M=new H,N=new H;let b=0;const g=(t-e)/n;for(let x=0;x<=r;x++){const D=[],T=x/r,U=T*(t-e)+e;for(let L=0;L<=s;L++){const A=L/s,I=A*l+o,w=Math.sin(I),F=Math.cos(I);N.x=U*w,N.y=-T*n+p,N.z=U*F,h.push(N.x,N.y,N.z),M.set(w,g,F).normalize(),d.push(M.x,M.y,M.z),f.push(A,1-T),D.push(_++)}y.push(D)}for(let x=0;x<s;x++)for(let D=0;D<r;D++){const T=y[D][x],U=y[D+1][x],L=y[D+1][x+1],A=y[D][x+1];(e>0||D!==0)&&(u.push(T,U,A),b+=3),(t>0||D!==r-1)&&(u.push(U,L,A),b+=3)}c.addGroup(m,b,0),m+=b}function C(M){const N=_,b=new me,g=new H;let x=0;const D=M===!0?e:t,T=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),_++;const U=_;for(let L=0;L<=s;L++){const I=L/s*l+o,w=Math.cos(I),F=Math.sin(I);g.x=D*F,g.y=p*T,g.z=D*w,h.push(g.x,g.y,g.z),d.push(0,T,0),b.x=w*.5+.5,b.y=F*.5*T+.5,f.push(b.x,b.y),_++}for(let L=0;L<s;L++){const A=N+L,I=U+L;M===!0?u.push(I,I+1,A):u.push(I+1,I,A),x+=3}c.addGroup(m,x,M===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends ci{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const C=new H,M=new H,N=new H;for(let b=0;b<t.length;b+=3)f(t[b+0],C),f(t[b+1],M),f(t[b+2],N),l(C,M,N,v)}function l(v,C,M,N){const b=N+1,g=[];for(let x=0;x<=b;x++){g[x]=[];const D=v.clone().lerp(M,x/b),T=C.clone().lerp(M,x/b),U=b-x;for(let L=0;L<=U;L++)L===0&&x===b?g[x][L]=D:g[x][L]=D.clone().lerp(T,L/U)}for(let x=0;x<b;x++)for(let D=0;D<2*(b-x)-1;D++){const T=Math.floor(D/2);D%2===0?(d(g[x][T+1]),d(g[x+1][T]),d(g[x][T])):(d(g[x][T+1]),d(g[x+1][T+1]),d(g[x+1][T]))}}function c(v){const C=new H;for(let M=0;M<r.length;M+=3)C.x=r[M+0],C.y=r[M+1],C.z=r[M+2],C.normalize().multiplyScalar(v),r[M+0]=C.x,r[M+1]=C.y,r[M+2]=C.z}function u(){const v=new H;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];const M=p(v)/2/Math.PI+.5,N=m(v)/Math.PI+.5;a.push(M,1-N)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){const C=a[v+0],M=a[v+2],N=a[v+4],b=Math.max(C,M,N),g=Math.min(C,M,N);b>.9&&g<.1&&(C<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),N<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,C){const M=v*3;C.x=e[M+0],C.y=e[M+1],C.z=e[M+2]}function _(){const v=new H,C=new H,M=new H,N=new H,b=new me,g=new me,x=new me;for(let D=0,T=0;D<r.length;D+=9,T+=6){v.set(r[D+0],r[D+1],r[D+2]),C.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),b.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),N.copy(v).add(C).add(M).divideScalar(3);const U=p(N);y(b,T+0,v,U),y(g,T+2,C,U),y(x,T+4,M,U)}}function y(v,C,M,N){N<0&&v.x===1&&(a[C]=v.x-1),M.x===0&&M.z===0&&(a[C]=N/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.vertices,e.indices,e.radius,e.detail)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],a=[],o=new H,l=new ct;for(let f=0;f<=e;f++){const _=f/e;s[f]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class tl extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ud extends tl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Zl=new H,$l=new H,ba=new nl,Ea=new nl,wa=new nl;class Od extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($l.subVectors(s[0],s[1]).add(s[0]),c=$l);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),ba.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,y,p),Ea.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,y,p),wa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,y,p)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ea.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),wa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ba.calc(l),Ea.calc(l),wa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Fd(i,e){const t=1-i;return t*t*e}function zd(i,e){return 2*(1-i)*i*e}function Bd(i,e){return i*i*e}function Rs(i,e,t,n){return Fd(i,e)+zd(i,t)+Bd(i,n)}function kd(i,e){const t=1-i;return t*t*t*e}function Gd(i,e){const t=1-i;return 3*t*t*i*e}function Hd(i,e){return 3*(1-i)*i*i*e}function Vd(i,e){return i*i*i*e}function Cs(i,e,t,n,s){return kd(i,e)+Gd(i,t)+Hd(i,n)+Vd(i,s)}class wu extends Nn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,s.x,r.x,a.x,o.x),Cs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wd extends Nn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,s.x,r.x,a.x,o.x),Cs(e,s.y,r.y,a.y,o.y),Cs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tu extends Nn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xd extends Nn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends Nn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qd extends Nn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rs(e,s.x,r.x,a.x),Rs(e,s.y,r.y,a.y),Rs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Kl(o,l.x,c.x,u.x,h.x),Kl(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:Ud,CatmullRomCurve3:Od,CubicBezierCurve:wu,CubicBezierCurve3:Wd,EllipseCurve:tl,LineCurve:Tu,LineCurve3:Xd,QuadraticBezierCurve:Au,QuadraticBezierCurve3:qd,SplineCurve:Ru});class Yd extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new To[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Jl extends Yd{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Tu(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Au(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new wu(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new tl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class zs extends Jl{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Jl().fromJSON(s))}return this}}function Zd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Cu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){const f=i[d],_=i[d+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>h&&(h=_)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Bs(r,a,t,o,l,c,0),a}function Cu(i,e,t,n,s){let r;if(s===hf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ql(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ql(a/n|0,i[a],i[a+1],r);return r&&rs(r,r.next)&&(Gs(r),r=r.next),r}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rs(t,t.next)||xt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Kd(i,n,s,r):$d(i)){e.push(l.i,i.i,c.i),Gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jd(Ti(i),e),Bs(i,e,t,n,s,r,2)):a===2&&Qd(i,e,t,n,s,r):Bs(Ti(i),e,t,n,s,r,1);break}}}function $d(i){const e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=f&&Ss(s,o,r,l,a,c,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Kd(i,e,t,n){const s=i.prev,r=i,a=i.next;if(xt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(u,h,d),y=Math.max(o,l,c),p=Math.max(u,h,d),m=Ao(f,_,e,t,n),v=Ao(y,p,e,t,n);let C=i.prevZ,M=i.nextZ;for(;C&&C.z>=m&&M&&M.z<=v;){if(C.x>=f&&C.x<=y&&C.y>=_&&C.y<=p&&C!==s&&C!==a&&Ss(o,u,l,h,c,d,C.x,C.y)&&xt(C.prev,C,C.next)>=0||(C=C.prevZ,M.x>=f&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&Ss(o,u,l,h,c,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=y&&C.y>=_&&C.y<=p&&C!==s&&C!==a&&Ss(o,u,l,h,c,d,C.x,C.y)&&xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&Ss(o,u,l,h,c,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!rs(n,s)&&Lu(n,t,t.next,s)&&ks(n,s)&&ks(s,n)&&(e.push(n.i,t.i,s.i),Gs(t),Gs(t.next),t=i=s),t=t.next}while(t!==i);return Ti(t)}function Qd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=Du(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Bs(a,e,t,n,s,r,0),Bs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Cu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(of(c))}s.sort(ef);for(let r=0;r<s.length;r++)t=tf(s[r],t);return t}function ef(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tf(i,e){const t=nf(i,e);if(!t)return e;const n=Du(t,i);return Ti(n,n.next),Ti(t,t.next)}function nf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);ks(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&sf(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function sf(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function rf(i,e,t,n){let s=i;do s.z===0&&(s.z=Ao(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ao(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function of(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ss(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pu(i,e,t,n,s,r,a,o)}function lf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cf(i,e)&&(ks(i,e)&&ks(e,i)&&uf(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||rs(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){const s=gr(xt(i,e,t)),r=gr(xt(i,e,n)),a=gr(xt(t,n,i)),o=gr(xt(t,n,e));return!!(s!==r&&a!==o||s===0&&mr(i,t,e)||r===0&&mr(i,n,e)||a===0&&mr(t,i,n)||o===0&&mr(t,e,n))}function mr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gr(i){return i>0?1:i<0?-1:0}function cf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ks(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function uf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Du(i,e){const t=Ro(i.i,i.x,i.y),n=Ro(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ql(i,e,t,n){const s=Ro(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ro(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class df{static triangulate(e,t,n=2){return Zd(e,t,n)}}class Wn{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Wn.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];jl(e),ec(n,e);let a=e.length;t.forEach(jl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ec(n,t[l]);const o=df.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function jl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ec(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class as extends Ut{constructor(e=new zs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ff;let C,M=!1,N,b,g,x;if(m){C=m.getSpacedPoints(u),M=!0,d=!1;const Y=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(u,Y),b=new H,g=new H,x=new H}d||(p=0,f=0,_=0,y=0);const D=o.extractPoints(c);let T=D.shape;const U=D.holes;if(!Wn.isClockWise(T)){T=T.reverse();for(let Y=0,re=U.length;Y<re;Y++){const le=U[Y];Wn.isClockWise(le)&&(U[Y]=le.reverse())}}function A(Y){const le=10000000000000001e-36;let ce=Y[0];for(let _e=1;_e<=Y.length;_e++){const Ie=_e%Y.length,Te=Y[Ie],ke=Te.x-ce.x,He=Te.y-ce.y,Ke=ke*ke+He*He,W=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ce.x),Math.abs(ce.y)),gt=le*W*W;if(Ke<=gt){Y.splice(Ie,1),_e--;continue}ce=Te}}A(T),U.forEach(A);const I=U.length,w=T;for(let Y=0;Y<I;Y++){const re=U[Y];T=T.concat(re)}function F(Y,re,le){return re||rt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(re,le)}const S=T.length;function B(Y,re,le){let ce,_e,Ie;const Te=Y.x-re.x,ke=Y.y-re.y,He=le.x-Y.x,Ke=le.y-Y.y,W=Te*Te+ke*ke,gt=Te*Ke-ke*He;if(Math.abs(gt)>Number.EPSILON){const Je=Math.sqrt(W),at=Math.sqrt(He*He+Ke*Ke),Ae=re.x-ke/Je,mt=re.y+Te/Je,Ge=le.x-Ke/at,Ve=le.y+He/at,O=((Ge-Ae)*Ke-(Ve-mt)*He)/(Te*Ke-ke*He);ce=Ae+Te*O-Y.x,_e=mt+ke*O-Y.y;const E=ce*ce+_e*_e;if(E<=2)return new me(ce,_e);Ie=Math.sqrt(E/2)}else{let Je=!1;Te>Number.EPSILON?He>Number.EPSILON&&(Je=!0):Te<-Number.EPSILON?He<-Number.EPSILON&&(Je=!0):Math.sign(ke)===Math.sign(Ke)&&(Je=!0),Je?(ce=-ke,_e=Te,Ie=Math.sqrt(W)):(ce=Te,_e=ke,Ie=Math.sqrt(W/2))}return new me(ce/Ie,_e/Ie)}const P=[];for(let Y=0,re=w.length,le=re-1,ce=Y+1;Y<re;Y++,le++,ce++)le===re&&(le=0),ce===re&&(ce=0),P[Y]=B(w[Y],w[le],w[ce]);const k=[];let G,ee=P.concat();for(let Y=0,re=I;Y<re;Y++){const le=U[Y];G=[];for(let ce=0,_e=le.length,Ie=_e-1,Te=ce+1;ce<_e;ce++,Ie++,Te++)Ie===_e&&(Ie=0),Te===_e&&(Te=0),G[ce]=B(le[ce],le[Ie],le[Te]);k.push(G),ee=ee.concat(G)}let ge;if(p===0)ge=Wn.triangulateShape(w,U);else{const Y=[],re=[];for(let le=0;le<p;le++){const ce=le/p,_e=f*Math.cos(ce*Math.PI/2),Ie=_*Math.sin(ce*Math.PI/2)+y;for(let Te=0,ke=w.length;Te<ke;Te++){const He=F(w[Te],P[Te],Ie);ve(He.x,He.y,-_e),ce===0&&Y.push(He)}for(let Te=0,ke=I;Te<ke;Te++){const He=U[Te];G=k[Te];const Ke=[];for(let W=0,gt=He.length;W<gt;W++){const Je=F(He[W],G[W],Ie);ve(Je.x,Je.y,-_e),ce===0&&Ke.push(Je)}ce===0&&re.push(Ke)}}ge=Wn.triangulateShape(Y,re)}const J=ge.length,xe=_+y;for(let Y=0;Y<S;Y++){const re=d?F(T[Y],ee[Y],xe):T[Y];M?(g.copy(N.normals[0]).multiplyScalar(re.x),b.copy(N.binormals[0]).multiplyScalar(re.y),x.copy(C[0]).add(g).add(b),ve(x.x,x.y,x.z)):ve(re.x,re.y,0)}for(let Y=1;Y<=u;Y++)for(let re=0;re<S;re++){const le=d?F(T[re],ee[re],xe):T[re];M?(g.copy(N.normals[Y]).multiplyScalar(le.x),b.copy(N.binormals[Y]).multiplyScalar(le.y),x.copy(C[Y]).add(g).add(b),ve(x.x,x.y,x.z)):ve(le.x,le.y,h/u*Y)}for(let Y=p-1;Y>=0;Y--){const re=Y/p,le=f*Math.cos(re*Math.PI/2),ce=_*Math.sin(re*Math.PI/2)+y;for(let _e=0,Ie=w.length;_e<Ie;_e++){const Te=F(w[_e],P[_e],ce);ve(Te.x,Te.y,h+le)}for(let _e=0,Ie=U.length;_e<Ie;_e++){const Te=U[_e];G=k[_e];for(let ke=0,He=Te.length;ke<He;ke++){const Ke=F(Te[ke],G[ke],ce);M?ve(Ke.x,Ke.y+C[u-1].y,C[u-1].x+le):ve(Ke.x,Ke.y,h+le)}}}he(),Se();function he(){const Y=s.length/3;if(d){let re=0,le=S*re;for(let ce=0;ce<J;ce++){const _e=ge[ce];de(_e[2]+le,_e[1]+le,_e[0]+le)}re=u+p*2,le=S*re;for(let ce=0;ce<J;ce++){const _e=ge[ce];de(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let re=0;re<J;re++){const le=ge[re];de(le[2],le[1],le[0])}for(let re=0;re<J;re++){const le=ge[re];de(le[0]+S*u,le[1]+S*u,le[2]+S*u)}}n.addGroup(Y,s.length/3-Y,0)}function Se(){const Y=s.length/3;let re=0;pe(w,re),re+=w.length;for(let le=0,ce=U.length;le<ce;le++){const _e=U[le];pe(_e,re),re+=_e.length}n.addGroup(Y,s.length/3-Y,1)}function pe(Y,re){let le=Y.length;for(;--le>=0;){const ce=le;let _e=le-1;_e<0&&(_e=Y.length-1);for(let Ie=0,Te=u+p*2;Ie<Te;Ie++){const ke=S*Ie,He=S*(Ie+1),Ke=re+ce+ke,W=re+_e+ke,gt=re+_e+He,Je=re+ce+He;X(Ke,W,gt,Je)}}}function ve(Y,re,le){l.push(Y),l.push(re),l.push(le)}function de(Y,re,le){K(Y),K(re),K(le);const ce=s.length/3,_e=v.generateTopUV(n,s,ce-3,ce-2,ce-1);q(_e[0]),q(_e[1]),q(_e[2])}function X(Y,re,le,ce){K(Y),K(re),K(ce),K(re),K(le),K(ce);const _e=s.length/3,Ie=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);q(Ie[0]),q(Ie[1]),q(Ie[3]),q(Ie[1]),q(Ie[2]),q(Ie[3])}function K(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function q(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new To[s.type]().fromJSON(s)),new as(n,e.options)}}const ff={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-h),new me(d,1-_),new me(y,1-m)]:[new me(o,1-l),new me(u,1-h),new me(f,1-_),new me(p,1-m)]}};function pf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Yr extends el{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yr(e.radius,e.detail)}}class Zr extends Ut{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new H,d=new me,f=new H,_=new H,y=new H;let p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(_)}for(let v=0;v<=t;v++){const C=n+v*u*s,M=Math.sin(C),N=Math.cos(C);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*M,h.y=e[b].y,h.z=e[b].x*N,a.push(h.x,h.y,h.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);const g=l[3*b+0]*M,x=l[3*b+1],D=l[3*b+0]*N;c.push(g,x,D)}}for(let v=0;v<t;v++)for(let C=0;C<e.length-1;C++){const M=C+v*e.length,N=M,b=M+e.length,g=M+e.length+1,x=M+1;r.push(N,b,x),r.push(g,x,b)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.points,e.segments,e.phiStart,e.phiLength)}}class Xs extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],_=[],y=[],p=[];for(let m=0;m<u;m++){const v=m*d-a;for(let C=0;C<c;C++){const M=C*h-r;_.push(M,-v,0),y.push(0,0,1),p.push(C/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const C=v+c*m,M=v+c*(m+1),N=v+1+c*(m+1),b=v+1+c*m;f.push(C,M,b),f.push(M,N,b)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.widthSegments,e.heightSegments)}}class il extends Ut{constructor(e=new zs([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const _=d.holes;Wn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=_.length;p<m;p++){const v=_[p];Wn.isClockWise(v)===!0&&(_[p]=v.reverse())}const y=Wn.triangulateShape(f,_);for(let p=0,m=_.length;p<m;p++){const v=_[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){const v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=y.length;p<m;p++){const v=y[p],C=v[0]+h,M=v[1]+h,N=v[2]+h;n.push(C,M,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return mf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new il(n,e.curveSegments)}}function mf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class sl extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new H,d=new H,f=[],_=[],y=[],p=[];for(let m=0;m<=n;m++){const v=[],C=m/n,M=a+C*o,N=e*Math.cos(M),b=Math.sqrt(e*e-N*N);let g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let x=0;x<=t;x++){const D=x/t,T=s+D*r;h.x=-b*Math.cos(T),h.y=N,h.z=b*Math.sin(T),_.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(D+g,1-C),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const C=u[m][v+1],M=u[m][v],N=u[m+1][v],b=u[m+1][v+1];(m!==0||a>0)&&f.push(C,M,b),(m!==n-1||l<Math.PI)&&f.push(M,N,b)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function os(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(tc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vt(i){const e={};for(let t=0;t<i.length;t++){const n=os(i[t]);for(const s in n)e[s]=n[s]}return e}function tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Iu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const _f={clone:os,merge:Vt};var vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Mf extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bi extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Co extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sf extends Ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nu extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yf extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bf extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uu extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ta=new ct,nc=new H,ic=new H;class Ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(nc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _r=new H,vr=new on,Mn=new H;class Fu extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_r,vr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,vr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_r,vr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,vr,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ti=new H,sc=new me,rc=new me;class Jt extends Fu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,sc,rc),t.subVectors(rc,sc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ef extends Ou{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wf extends Uu{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tf extends Ou{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}}class Af extends Uu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Rf extends Fu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gi=-90,Hi=1;class Po extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Gi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Gi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Cf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ac=new ct;class zu{constructor(e,t,n=0,s=1/0){this.ray=new Qo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(e,t=!0,n=[]){return Lo(e,this,n,t),n.sort(oc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lo(e[s],this,n,t);return n.sort(oc),n}}function oc(i,e){return i.distance-e.distance}function Lo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],e,t,!0)}}class Ps{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pf extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function lc(i,e,t,n){const s=Lf(n);switch(t){case au:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case ja:case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case zr:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xo:case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case an:case nu:return{byteLength:1,components:1};case Ns:case iu:case In:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Dn:case Go:case _n:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Df(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],y=h[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Lp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:If,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Of,alphatest_fragment:Ff,alphatest_pars_fragment:zf,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Jf,color_fragment:Qf,color_pars_fragment:jf,color_pars_vertex:ep,color_vertex:tp,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:up,envmap_common_pars_fragment:hp,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Ep,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:_p,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:yp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Ip,lightprobes_pars_fragment:Np,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:zp,map_fragment:Bp,map_pars_fragment:kp,map_particle_fragment:Gp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Zp,morphtarget_vertex:$p,normal_fragment_begin:Kp,normal_fragment_maps:Jp,normal_pars_fragment:Qp,normal_pars_vertex:jp,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:um,dithering_pars_fragment:hm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:_m,skinbase_vertex:vm,skinning_pars_vertex:xm,skinning_vertex:Mm,skinnormal_vertex:Sm,specularmap_fragment:ym,specularmap_pars_fragment:bm,tonemapping_fragment:Em,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Lm,background_vert:Dm,background_frag:Im,backgroundCube_vert:Nm,backgroundCube_frag:Um,cube_vert:Om,cube_frag:Fm,depth_vert:zm,depth_frag:Bm,distance_vert:km,distance_frag:Gm,equirect_vert:Hm,equirect_frag:Vm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:$m,meshmatcap_vert:Km,meshmatcap_frag:Jm,meshnormal_vert:Qm,meshnormal_frag:jm,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:u0,sprite_frag:h0},Le={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},wn={basic:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([Le.points,Le.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([Le.common,Le.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([Le.sprite,Le.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Vt([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Vt([Le.lights,Le.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};wn.physical={uniforms:Vt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const xr={r:0,b:0,g:0},d0=new ct,ku=new Xe;ku.set(-1,0,0,0,1,0,0,0,1);function f0(i,e,t,n,s,r){const a=new qe(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){const M=v.backgroundBlurriness>0;C=e.get(C,M)}return C}function _(v){let C=!1;const M=f(v);M===null?p(a,o):M&&M.isColor&&(p(M,1),C=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,C){const M=f(C);M&&M.isCubeTexture?(c===void 0&&(c=new nt(new hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:os(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=it.getTransfer(M.colorSpace)!==ht,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new Xs(2,2),new ui({name:"BackgroundMaterial",uniforms:os(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,C){v.getRGB(xr,Iu(i)),t.buffers.color.setClear(xr.r,xr.g,xr.b,C,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:y,dispose:m}}function p0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(U,L,A,I,w){let F=!1;const S=h(U,I,A,L);r!==S&&(r=S,c(r.object)),F=f(U,I,A,w),F&&_(U,I,A,w),w!==null&&e.update(w,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(U,L,A,I),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,L,A,I){const w=I.wireframe===!0;let F=n[L.id];F===void 0&&(F={},n[L.id]=F);const S=U.isInstancedMesh===!0?U.id:0;let B=F[S];B===void 0&&(B={},F[S]=B);let P=B[A.id];P===void 0&&(P={},B[A.id]=P);let k=P[w];return k===void 0&&(k=d(l()),P[w]=k),k}function d(U){const L=[],A=[],I=[];for(let w=0;w<t;w++)L[w]=0,A[w]=0,I[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:A,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,L,A,I){const w=r.attributes,F=L.attributes;let S=0;const B=A.getAttributes();for(const P in B)if(B[P].location>=0){const G=w[P];let ee=F[P];if(ee===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),G===void 0||G.attribute!==ee||ee&&G.data!==ee.data)return!0;S++}return r.attributesNum!==S||r.index!==I}function _(U,L,A,I){const w={},F=L.attributes;let S=0;const B=A.getAttributes();for(const P in B)if(B[P].location>=0){let G=F[P];G===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(G=U.instanceColor));const ee={};ee.attribute=G,G&&G.data&&(ee.data=G.data),w[P]=ee,S++}r.attributes=w,r.attributesNum=S,r.index=I}function y(){const U=r.newAttributes;for(let L=0,A=U.length;L<A;L++)U[L]=0}function p(U){m(U,0)}function m(U,L){const A=r.newAttributes,I=r.enabledAttributes,w=r.attributeDivisors;A[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),w[U]!==L&&(i.vertexAttribDivisor(U,L),w[U]=L)}function v(){const U=r.newAttributes,L=r.enabledAttributes;for(let A=0,I=L.length;A<I;A++)L[A]!==U[A]&&(i.disableVertexAttribArray(A),L[A]=0)}function C(U,L,A,I,w,F,S){S===!0?i.vertexAttribIPointer(U,L,A,w,F):i.vertexAttribPointer(U,L,A,I,w,F)}function M(U,L,A,I){y();const w=I.attributes,F=A.getAttributes(),S=L.defaultAttributeValues;for(const B in F){const P=F[B];if(P.location>=0){let k=w[B];if(k===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){const G=k.normalized,ee=k.itemSize,ge=e.get(k);if(ge===void 0)continue;const J=ge.buffer,xe=ge.type,he=ge.bytesPerElement,Se=xe===i.INT||xe===i.UNSIGNED_INT||k.gpuType===Go;if(k.isInterleavedBufferAttribute){const pe=k.data,ve=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,de=k.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let X=0;X<P.locationSize;X++)m(P.location+X,pe.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let X=0;X<P.locationSize;X++)p(P.location+X);i.bindBuffer(i.ARRAY_BUFFER,J);for(let X=0;X<P.locationSize;X++)C(P.location+X,ee/P.locationSize,xe,G,ve*he,(de+ee/P.locationSize*X)*he,Se)}else{if(k.isInstancedBufferAttribute){for(let pe=0;pe<P.locationSize;pe++)m(P.location+pe,k.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let pe=0;pe<P.locationSize;pe++)p(P.location+pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pe=0;pe<P.locationSize;pe++)C(P.location+pe,ee/P.locationSize,xe,G,ee*he,ee/P.locationSize*pe*he,Se)}}else if(S!==void 0){const G=S[B];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(P.location,G);break;case 3:i.vertexAttrib3fv(P.location,G);break;case 4:i.vertexAttrib4fv(P.location,G);break;default:i.vertexAttrib1fv(P.location,G)}}}}v()}function N(){D();for(const U in n){const L=n[U];for(const A in L){const I=L[A];for(const w in I){const F=I[w];for(const S in F)u(F[S].object),delete F[S];delete I[w]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const L=n[U.id];for(const A in L){const I=L[A];for(const w in I){const F=I[w];for(const S in F)u(F[S].object),delete F[S];delete I[w]}}delete n[U.id]}function g(U){for(const L in n){const A=n[L];for(const I in A){const w=A[I];if(w[U.id]===void 0)continue;const F=w[U.id];for(const S in F)u(F[S].object),delete F[S];delete w[U.id]}}}function x(U){for(const L in n){const A=n[L],I=U.isInstancedMesh===!0?U.id:0,w=A[I];if(w!==void 0){for(const F in w){const S=w[F];for(const B in S)u(S[B].object),delete S[B];delete w[F]}delete A[I],Object.keys(A).length===0&&delete n[L]}}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function m0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const x=g===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==an&&g!==_n&&!x&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:M,maxSamples:N,samples:b}}function _0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new En,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const v=r?0:n,C=v*4;let M=m.clippingState||null;l.value=M,M=u(_,d,C,f);for(let N=0;N!==C;++N)M[N]=t[N];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=l.value,_!==!0||p===null){const m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let C=0,M=f;C!==y;++C,M+=4)a.copy(h[C]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}class rl extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Ji});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=jt),new Po(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const cc=256,v0=3,x0=20,Gu=256,Hu=16,M0=3,S0=new H,y0=new qe;class Hs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Po(1,10,null),this._boxMesh=new nt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=S0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(y0));const p=new Po(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cc,du(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Is?this._setSize(e.image.length===0?cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=uc(e,!1,!1),n=Math.log2(e)-v0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=E0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hu);for(let a=0;a<=n;a++){const o=Hs.lodToRoughness(a,n);if(a>n-M0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function uc(i,e,t){return new rl(i,{minFilter:ai,generateMipmaps:e,type:In,colorSpace:kr,depthBuffer:t})}function qs(i,e,t){return new ui({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:qt,blending:Ji,depthTest:!1,depthWrite:!1})}function b0(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function E0(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function w0(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function hc(){return qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dc(){return qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===jr||f===ea)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const y=new rl(_.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,_=f===jr||f===ea,y=f===ts||f===Is;if(_||y){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Hs(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Hs(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===jr?d.mapping=ts:f===ea&&(d.mapping=Is),d}function l(d){let f=0;const _=6;for(let y=0;y<_;y++)d[y]!==void 0&&f++;return f===_}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function A0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Qi("WebGLRenderer: "+n+" extension not supported."),s}}}function R0(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(_){const y=_.attributes;for(const p in y)e.update(y[p],i.ARRAY_BUFFER)}function h(_){const y=_.index,p=_.attributes.position;let m=0;if(p===void 0)return;const v=y!==null?y.array.length:p.array.length/3-1,C=p.count>=65535?xu:vu,M=new C(Math.ceil(v/3)*6,1),N=M.array;if(y!==null){const g=y.array;m=y.version;for(let x=0,D=0;x<v;x+=3){const T=g[x+0],U=g[x+1],L=g[x+2];N[D++]=T,N[D++]=U,N[D++]=U,N[D++]=L,N[D++]=L,N[D++]=T}}else{m=p.version;for(let g=0,x=0;g<v;g+=3){const D=g+0,T=g+1,U=g+2;N[x++]=D,N[x++]=T,N[x++]=T,N[x++]=U,N[x++]=U,N[x++]=D}}M.version=m;const b=r.get(_);b&&e.remove(b),r.set(_,M)}function d(_){const y=r.get(_);if(y){const p=_.index;p!==null&&y.version<p.version&&h(_)}else h(_);return r.get(_)}function f(){for(const _ in s){const y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function C0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function P0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,e,t){const n=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let C=0;f===!0&&(C=1),_===!0&&(C=2),y===!0&&(C=3);let M=o.attributes.position.count*C,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*N*4*h),g=new mu(b,M,N,h);g.type=_n,g.needsUpdate=!0;const x=C*4;for(let T=0;T<h;T++){const U=p[T],L=m[T],A=v[T],I=M*N*4*T;for(let w=0;w<U.count;w++){const F=w*x;f===!0&&(s.fromBufferAttribute(U,w),b[I+F+0]=s.x,b[I+F+1]=s.y,b[I+F+2]=s.z,b[I+F+3]=0),_===!0&&(s.fromBufferAttribute(L,w),b[I+F+4]=s.x,b[I+F+5]=s.y,b[I+F+6]=s.z,b[I+F+7]=0),y===!0&&(s.fromBufferAttribute(A,w),b[I+F+8]=s.x,b[I+F+9]=s.y,b[I+F+10]=s.z,b[I+F+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new me(M,N)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D0(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const I0={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function N0(i,e,t,n,s,r){const a=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ut;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));const h=new Mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,h),f=new Rf(-1,1,1,-1,0,1);let _=null,y=null,p=!1,m,v=null,C=[],M=!1;this.setSize=function(N,b){a.setSize(N,b),o!==null&&o.setSize(N,b),l!==null&&l.setSize(N,b);for(let g=0;g<C.length;g++){const x=C[g];x.setSize&&x.setSize(N,b)}},this.setEffects=function(N){C=N,M=C.length>0&&C[0].isRenderPass===!0;const b=a.width,g=a.height;C.length>0&&o===null&&(o=new Ln(b,g,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(b,g,{type:In,depthBuffer:!1,stencilBuffer:!1}));const x=s===!0&&C.some(D=>D.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new ss(b,g),r===!0&&(c.format=oi,c.type=ns)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let D=0;D<C.length;D++){const T=C[D];T.setSize&&T.setSize(b,g),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(N,b){if(p||N.toneMapping===Yn&&C.length===0)return!1;if(v=b,b!==null){const g=b.width,x=b.height;(a.width!==g||a.height!==x)&&this.setSize(g,x)}return M===!1&&N.setRenderTarget(a),m=N.toneMapping,N.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(N,b){N.toneMapping=m,p=!0;let g=a,x=o;for(let D=0;D<C.length;D++){const T=C[D];T.enabled!==!1&&(T.render(N,x,g,b),T.needsSwap!==!1&&(g=x,x=x===o?l:o))}if(_!==N.outputColorSpace||y!==N.toneMapping){_=N.outputColorSpace,y=N.toneMapping,h.defines={},it.getTransfer(_)===ht&&(h.defines.SRGB_TRANSFER="");const D=I0[y];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,N.setRenderTarget(v),N.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Vu=new It,Wu=new ss(1,1),Xu=new bu(1),qu=new mu,Yu=new gd,Zu=new yu,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $r(i,e){let t=pc[e];t===void 0&&(t=new Int32Array(e),pc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function B0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;_c.set(n),i.uniformMatrix2fv(this.addr,!1,_c),wt(t,n)}}function k0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;gc.set(n),i.uniformMatrix3fv(this.addr,!1,gc),wt(t,n)}}function G0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),wt(t,n)}}function H0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function q0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Kr(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kr(Wu):r=Vu,t.setTexture2D(e||r,s)}function J0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yu,s)}function Q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kr(Xu):r=Zu,t.setTextureCube(e||r,s)}function j0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qu,s)}function eg(i){switch(i){case 5126:return U0;case 35664:return O0;case 35665:return F0;case 35666:return z0;case 35674:return B0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return H0;case 35667:case 35671:return V0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}function tg(i,e){i.uniform1fv(this.addr,e)}function ng(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function ig(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function sg(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ag(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lg(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function ug(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function dg(i,e){i.uniform1uiv(this.addr,e)}function fg(i,e){i.uniform2uiv(this.addr,e)}function pg(i,e){i.uniform3uiv(this.addr,e)}function mg(i,e){i.uniform4uiv(this.addr,e)}function gg(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kr(Wu):a=Vu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _g(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yu,r[a])}function vg(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kr(Xu):a=Zu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xg(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,r[a])}function Mg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class Sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}}class yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mg(t.type)}}class bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function vc(i,e){i.seq.push(e),i.map[e.id]=e}function Eg(i,e,t){const n=i.name,s=n.length;for(Aa.lastIndex=0;;){const r=Aa.exec(n),a=Aa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vc(t,c===void 0?new Sg(o,i,e):new yg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new bg(o),vc(t,h)),t=h}}}class Lr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Eg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function xc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const wg=37297;let Tg=0;function Ag(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Mc=new Xe;function Rg(i){it._getMatrix(Mc,it.workingColorSpace,i);const e=`mat3( ${Mc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(e),o)}else return r}function Cg(i,e){const t=Rg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Pg={[$c]:"Linear",[Kc]:"Reinhard",[Jc]:"Cineon",[ko]:"ACESFilmic",[jc]:"AgX",[eu]:"Neutral",[Qc]:"Custom"};function Lg(i,e){const t=Pg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mr=new H;function Dg(){it.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),e=Mr.y.toFixed(4),t=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Ng(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ug(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ys(i){return i!==""}function yc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(Og,Fg)}function Fg(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Do(t)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(i){return i.replace(zg,Bg)}function Bg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kg={[Es]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Gg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hg={[Is]:"ENVMAP_MODE_REFRACTION"};function Vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wg={[Xr]:"ENVMAP_BLENDING_MULTIPLY",[Nh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function Xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[i.combine]||"ENVMAP_BLENDING_NONE"}function qg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Gg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vg(t),h=Xg(t),d=Ig(t),f=Ng(r),_=s.createProgram();let y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ys).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(y=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?je.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=Do(a),a=yc(a,t),a=bc(a,t),o=Do(o),o=yc(o,t),o=bc(o,t),a=Ec(a),o=Ec(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=m+y+a,C=m+p+o,M=xc(s,s.VERTEX_SHADER,v),N=xc(s,s.FRAGMENT_SHADER,C);s.attachShader(_,M),s.attachShader(_,N),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(T){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(N)||"",I=U.trim(),w=L.trim(),F=A.trim();let S=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(S=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,N);else{const P=Sc(s,M,"vertex"),k=Sc(s,N,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+P+`
`+k)}else I!==""?We("WebGLProgram: Program Info Log:",I):(w===""||F==="")&&(B=!1);B&&(T.diagnostics={runnable:S,programLog:I,vertexShader:{log:w,prefix:y},fragmentShader:{log:F,prefix:p}})}s.deleteShader(M),s.deleteShader(N),g=new Lr(s,_),x=Ug(s,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,wg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=N,this}let Yg=0;class Zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $g(e),t.set(e,n)),n}}class $g{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function Kg(i){return i===wi||i===zr||i===Br}function Jg(i,e,t,n,s,r){const a=new Jo,o=new Zg,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,x,D,T,U,L){const A=T.fog,I=U.geometry,w=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,S=e.get(g.envMap||w,F),B=d[g.type];let P=n.precision;g.precision!==null&&(P=n.getMaxPrecision(g.precision),P!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));const k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=k!==void 0?k.length:0;let ee=0;I.morphAttributes.position!==void 0&&(ee=1),I.morphAttributes.normal!==void 0&&(ee=2),I.morphAttributes.color!==void 0&&(ee=3);let ge,J,xe,he;if(B){const Pe=wn[B];ge=Pe.vertexShader,J=Pe.fragmentShader}else{ge=g.vertexShader,J=g.fragmentShader;const Pe=o.getVertexShaderStage(g),ut=o.getFragmentShaderStage(g);o.update(g,Pe,ut),xe=Pe.id,he=ut.id}const Se=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),ve=U.isInstancedMesh===!0,de=U.isBatchedMesh===!0,X=!!g.map,K=!!g.matcap,q=!!S,Y=q&&S.isPMREMTexture===!0,re=!!g.aoMap,le=!!g.lightMap,ce=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,Ie=!!g.displacementMap,Te=!!g.emissiveMap,ke=!!g.metalnessMap,He=!!g.roughnessMap,Ke=g.anisotropy>0,W=g.clearcoat>0,gt=g.diffuseRoughness>0,Je=g.dispersion>0,at=g.retroreflectivity>0,Ae=g.iridescence>0,mt=g.sheen>0,Ge=g.transmission>0,Ve=Ke&&!!g.anisotropyMap,O=W&&!!g.clearcoatMap,E=W&&!!g.clearcoatNormalMap,Q=W&&!!g.clearcoatRoughnessMap,ye=gt&&!!g.diffuseRoughnessMap,fe=Ae&&!!g.iridescenceMap,Z=Ae&&!!g.iridescenceThicknessMap,ne=mt&&!!g.sheenColorMap,$=mt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,ue=!!g.specularColorMap,z=!!g.specularIntensityMap,oe=Ge&&!!g.transmissionMap,se=Ge&&!!g.thicknessMap,Me=!!g.gradientMap,be=!!g.alphaMap,we=g.alphaTest>0,ze=!!g.alphaHash,Ze=!!g.extensions;let Ee=Yn;g.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Ue=Y?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Qe={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:ge,fragmentShader:J,defines:g.defines,customVertexShaderID:xe,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:de,batchingColor:de&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:X,matcap:K,envMap:q,envMapMode:q&&S.mapping,envMapPMREM:Y,envMapMaxLod:Y?Ue.length-1:null,envMapSize:Y?Ue[0].width:null,aoMap:re,lightMap:le,bumpMap:ce,normalMap:_e,displacementMap:Ie,emissiveMap:Te,normalMapObjectSpace:_e&&g.normalMapType===zh,normalMapTangentSpace:_e&&g.normalMapType===Us,packedNormalMap:_e&&g.normalMapType===Us&&Kg(g.normalMap.format),metalnessMap:ke,roughnessMap:He,anisotropy:Ke,anisotropyMap:Ve,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:gt,diffuseRoughnessMap:ye,dispersion:Je,retroreflection:at,iridescence:Ae,iridescenceMap:fe,iridescenceThicknessMap:Z,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:$,specularMap:ie,specularColorMap:ue,specularIntensityMap:z,transmission:Ge,transmissionMap:oe,thicknessMap:se,gradientMap:Me,opaque:g.transparent===!1&&g.blending===ws&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:we,alphaHash:ze,combine:g.combine,mapUv:X&&f(g.map.channel),aoMapUv:re&&f(g.aoMap.channel),lightMapUv:le&&f(g.lightMap.channel),bumpMapUv:ce&&f(g.bumpMap.channel),normalMapUv:_e&&f(g.normalMap.channel),displacementMapUv:Ie&&f(g.displacementMap.channel),emissiveMapUv:Te&&f(g.emissiveMap.channel),metalnessMapUv:ke&&f(g.metalnessMap.channel),roughnessMapUv:He&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:O&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(g.sheenRoughnessMap.channel),specularMapUv:ie&&f(g.specularMap.channel),specularColorMapUv:ue&&f(g.specularColorMap.channel),specularIntensityMapUv:z&&f(g.specularIntensityMap.channel),transmissionMapUv:oe&&f(g.transmissionMap.channel),thicknessMapUv:se&&f(g.thicknessMap.channel),alphaMapUv:be&&f(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_e||Ke),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(X||be),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ee,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:X&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:Te&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Tn,flipSided:g.side===qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&g.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function y(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)x.push(D),x.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(x,g),m(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function p(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function m(g,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const x=d[g.type];let D;if(x){const T=wn[x];D=_f.clone(T.uniforms)}else D=g.uniforms;return D}function C(g,x){let D=u.get(x);return D!==void 0?++D.usedTimes:(D=new qg(i,x,g,s),c.push(D),u.set(x,D)),D}function M(g){if(--g.usedTimes===0){const x=c.indexOf(g);c[x]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function N(g){o.remove(g)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:C,releaseProgram:M,releaseShaderCache:N,programs:c,dispose:b}}function Qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,y,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=_,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,_,y,p,m,v){v.reversedDepth===!0&&(p=-p);const C=o(d,f,_,y,p,m);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(d,f,_,y,p,m){const v=o(d,f,_,y,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||jg),n.length>1&&n.sort(f||Tc),s.length>1&&s.sort(f||Tc)}function h(){for(let d=e,f=i.length;d<f;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function e_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ac,i.set(n,[a])):s>=r.length?(a=new Ac,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new qe};break;case"SpotLight":t={position:new H,direction:new H,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function n_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){const e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new ct,a=new ct;function o(c){let u=0,h=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,_=0,y=0,p=0,m=0,v=0,C=0,M=0,N=0,b=0,g=0,x=0,D=0,T=0;c.sort(s_);for(let L=0,A=c.length;L<A;L++){const I=c[L],w=I.color,F=I.intensity,S=I.distance;let B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===wi?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=w.r*F,h+=w.g*F,d+=w.b*F;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],F);T++}else if(I.isSunLight){const P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,G=t.get(I);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[_]=G,n.sunShadowMap[_]=B;const ee=k.getViewportCount();for(let ge=0;ge<ee;ge++)n.sunShadowMatrix[y+ge]=k.getMatrix(ge),n.sunShadowCascade[y+ge]=k._cascadeData[ge];y+=ee,_++}n.sun[f]=P,f++}else if(I.isDirectionalLight){const P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,G=t.get(I);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=I.shadow.matrix,N++}n.directional[p]=P,p++}else if(I.isSpotLight){const P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(w).multiplyScalar(F),P.distance=S,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[v]=P;const k=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,k.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[v]=k.matrix,I.castShadow){const G=t.get(I);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=B,g++}v++}else if(I.isRectAreaLight){const P=e.get(I);P.color.copy(w).multiplyScalar(F),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=P,C++}else if(I.isPointLight){const P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){const k=I.shadow,G=t.get(I);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=P,m++}else if(I.isHemisphereLight){const P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(F),P.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[M]=P,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==C||U.hemiLength!==M||U.numSunShadows!==_||U.numDirectionalShadows!==N||U.numPointShadows!==b||U.numSpotShadows!==g||U.numSpotMaps!==x||U.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=C,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+x-D,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=T,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=C,U.hemiLength=M,U.numSunShadows=_,U.numDirectionalShadows=N,U.numPointShadows=b,U.numSpotShadows=g,U.numSpotMaps=x,U.numLightProbes=T,n.version=i_++)}function l(c,u){let h=0,d=0,f=0,_=0,y=0,p=0;const m=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){const M=c[v];if(M.isSunLight){const N=n.sun[h];N.direction.setFromMatrixPosition(M.matrixWorld),N.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const N=n.directional[d];N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),d++}else if(M.isSpotLight){const N=n.spot[_];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),_++}else if(M.isRectAreaLight){const N=n.rectArea[y];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){const N=n.point[f];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const N=n.hemi[p];N.direction.setFromMatrixPosition(M.matrixWorld),N.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Rc(i){const e=new r_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Rc(i),e.set(s,[o])):r>=a.length?(o=new Rc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cc=new ct,gs=new H,Ra=new H;function h_(i,e,t){let n=new Fs;const s=new me,r=new me,a=new vt,o=new yf,l=new bf,c={},u=t.maxTextureSize,h={[Ei]:qt,[qt]:Ei,[Tn]:Tn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new nt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(b,g,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===mh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);const D=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ji),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const A=m!==this.type;A&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(w=>w.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,w=b.length;I<w;I++){const F=b[I],S=F.shadow;if(S===void 0){We("WebGLShadowMap:",F,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);const B=S.getFrameExtents();s.multiply(B),r.copy(S.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,S.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,S.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(S.camera._reversedDepth=P,S.map===null||A===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===Ms){if(F.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new Ln(s.x,s.y,{format:wi,type:In,minFilter:jt,magFilter:jt,generateMipmaps:!1}),S.map.texture.name=F.name+".shadowMap",S.map.depthTexture=new ss(s.x,s.y,_n),S.map.depthTexture.name=F.name+".shadowMapDepth",S.map.depthTexture.format=li,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Dt,S.map.depthTexture.magFilter=Dt}else F.isPointLight?(S.map=new rl(s.x),S.map.depthTexture=new bu(s.x,Dn)):(S.map=new Ln(s.x,s.y),S.map.depthTexture=new ss(s.x,s.y,Dn)),S.map.depthTexture.name=F.name+".shadowMap",S.map.depthTexture.format=li,this.type===Es?(S.map.depthTexture.compareFunction=P?cu:lu,S.map.depthTexture.minFilter=jt,S.map.depthTexture.magFilter=jt):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Dt,S.map.depthTexture.magFilter=Dt);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==s.x||S.map.height!==s.y)&&S.map.setSize(s.x,s.y);const k=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();F.isPointLight!==!0&&S.updateMatrices(F,x);const G=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:x.layers;for(let ee=0;ee<k;ee++){const ge=S.getCamera(ee);if(F.isPointLight){const J=S.camera,xe=S.matrix,he=F.distance||J.far;he!==J.far&&(J.far=he,J.updateProjectionMatrix()),gs.setFromMatrixPosition(F.matrixWorld),J.position.copy(gs),Ra.copy(J.position),Ra.add(c_[ee]),J.up.copy(u_[ee]),J.lookAt(Ra),J.updateMatrixWorld(),xe.makeTranslation(-gs.x,-gs.y,-gs.z),Cc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),S._frustum.setFromProjectionMatrix(Cc,J.coordinateSystem,J.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)i.setRenderTarget(S.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(S.map),i.clear());const J=S.getViewport(ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(a)}n=S.getFrustum(ee),M(g,x,ge,F,G,this.type)}S.isPointLightShadow!==!0&&this.type===Ms&&v(S,x),S.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,T,U)};function v(b,g){const x=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ln(s.x,s.y,{format:wi,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,x,d,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,x,f,y,null)}function C(b,g,x,D){let T=null;const U=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)T=U;else if(T=x.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=T.uuid,A=g.uuid;let I=c[L];I===void 0&&(I={},c[L]=I);let w=I[A];w===void 0&&(w=T.clone(),I[A]=w,g.addEventListener("dispose",N)),T=w}if(T.visible=g.visible,T.wireframe=g.wireframe,D===Ms?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=i.properties.get(T);L.light=x}return T}function M(b,g,x,D,T,U){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Ms)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const I=e.update(b),w=b.material;if(Array.isArray(w)){const F=I.groups;for(let S=0,B=F.length;S<B;S++){const P=F[S],k=w[P.materialIndex];if(k&&k.visible){const G=C(b,k,D,U);b.onBeforeShadow(i,b,g,x,I,G,P),i.renderBufferDirect(x,null,I,G,b,P),b.onAfterShadow(i,b,g,x,I,G,P)}}}else if(w.visible){const F=C(b,w,D,U);b.onBeforeShadow(i,b,g,x,I,F,null),i.renderBufferDirect(x,null,I,F,b,null),b.onAfterShadow(i,b,g,x,I,F,null)}}const A=b.children;for(let I=0,w=A.length;I<w;I++)M(A[I],g,x,D,T,U)}function N(b){b.target.removeEventListener("dispose",N);for(const x in c){const D=c[x],T=b.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function d_(i,e){function t(){let z=!1;const oe=new vt;let se=null;const Me=new vt(0,0,0,0);return{setMask:function(be){se!==be&&!z&&(i.colorMask(be,be,be,be),se=be)},setLocked:function(be){z=be},setClear:function(be,we,ze,Ze,Ee){Ee===!0&&(be*=Ze,we*=Ze,ze*=Ze),oe.set(be,we,ze,Ze),Me.equals(oe)===!1&&(i.clearColor(be,we,ze,Ze),Me.copy(oe))},reset:function(){z=!1,se=null,Me.set(-1,0,0,0)}}}function n(){let z=!1,oe=!1,se=null,Me=null,be=null;return{setReversed:function(we){if(oe!==we){const ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),oe=we;const Ze=be;be=null,this.setClear(Ze)}},getReversed:function(){return oe},setTest:function(we){we?pe(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(we){se!==we&&!z&&(i.depthMask(we),se=we)},setFunc:function(we){if(oe&&(we=$h[we]),Me!==we){switch(we){case Ga:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=we}},setLocked:function(we){z=we},setClear:function(we){be!==we&&(be=we,oe&&(we=1-we),i.clearDepth(we))},reset:function(){z=!1,se=null,Me=null,be=null,oe=!1}}}function s(){let z=!1,oe=null,se=null,Me=null,be=null,we=null,ze=null,Ze=null,Ee=null;return{setTest:function(Ue){z||(Ue?pe(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ue){oe!==Ue&&!z&&(i.stencilMask(Ue),oe=Ue)},setFunc:function(Ue,Qe,Pe){(se!==Ue||Me!==Qe||be!==Pe)&&(i.stencilFunc(Ue,Qe,Pe),se=Ue,Me=Qe,be=Pe)},setOp:function(Ue,Qe,Pe){(we!==Ue||ze!==Qe||Ze!==Pe)&&(i.stencilOp(Ue,Qe,Pe),we=Ue,ze=Qe,Ze=Pe)},setLocked:function(Ue){z=Ue},setClear:function(Ue){Ee!==Ue&&(i.clearStencil(Ue),Ee=Ue)},reset:function(){z=!1,oe=null,se=null,Me=null,be=null,we=null,ze=null,Ze=null,Ee=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,_=[],y=null,p=!1,m=null,v=null,C=null,M=null,N=null,b=null,g=null,x=new qe(0,0,0),D=0,T=!1,U=null,L=null,A=null,I=null,w=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let S=!1,B=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(P)[1]),S=B>=1):P.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),S=B>=2);let k=null,G={};const ee=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),J=new vt().fromArray(ee),xe=new vt().fromArray(ge);function he(z,oe,se,Me){const be=new Uint8Array(4),we=i.createTexture();i.bindTexture(z,we),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<se;ze++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(oe+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return we}const Se={};Se[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ds),ce(!1),_e(bl),pe(i.CULL_FACE),re(Ji);function pe(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function ve(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function de(z,oe){return d[z]!==oe?(i.bindFramebuffer(z,oe),d[z]=oe,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=oe),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function X(z,oe){let se=_,Me=!1;if(z){se=f.get(oe),se===void 0&&(se=[],f.set(oe,se));const be=z.textures;if(se.length!==be.length||se[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ze=be.length;we<ze;we++)se[we]=i.COLOR_ATTACHMENT0+we;se.length=be.length,Me=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Me=!0);Me&&i.drawBuffers(se)}function K(z){return y!==z?(i.useProgram(z),y=z,!0):!1}const q={[Zi]:i.FUNC_ADD,[_h]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};q[xh]=i.MIN,q[Mh]=i.MAX;const Y={[Sh]:i.ZERO,[yh]:i.ONE,[bh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[wh]:i.DST_ALPHA,[Eh]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Th]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Dh]:i.CONSTANT_ALPHA,[Ih]:i.ONE_MINUS_CONSTANT_ALPHA};function re(z,oe,se,Me,be,we,ze,Ze,Ee,Ue){if(z===Ji){p===!0&&(ve(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),z!==gh){if(z!==m||Ue!==T){if((v!==Zi||N!==Zi)&&(i.blendEquation(i.FUNC_ADD),v=Zi,N=Zi),Ue)switch(z){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",z);break}else switch(z){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",z);break}C=null,M=null,b=null,g=null,x.set(0,0,0),D=0,m=z,T=Ue}return}be=be||oe,we=we||se,ze=ze||Me,(oe!==v||be!==N)&&(i.blendEquationSeparate(q[oe],q[be]),v=oe,N=be),(se!==C||Me!==M||we!==b||ze!==g)&&(i.blendFuncSeparate(Y[se],Y[Me],Y[we],Y[ze]),C=se,M=Me,b=we,g=ze),(Ze.equals(x)===!1||Ee!==D)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Ee),x.copy(Ze),D=Ee),m=z,T=!1}function le(z,oe){z.side===Tn?ve(i.CULL_FACE):pe(i.CULL_FACE);let se=z.side===qt;oe&&(se=!se),ce(se),z.blending===ws&&z.transparent===!1?re(Ji):re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Me=z.stencilWrite;o.setTest(Me),Me&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){U!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),U=z)}function _e(z){z!==fh?(pe(i.CULL_FACE),z!==L&&(z===bl?i.cullFace(i.BACK):z===ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),L=z}function Ie(z){z!==A&&(S&&i.lineWidth(z),A=z)}function Te(z,oe,se){z?(pe(i.POLYGON_OFFSET_FILL),(I!==oe||w!==se)&&(I=oe,w=se,a.getReversed()&&(oe=-oe,se=-se),i.polygonOffset(oe,se))):ve(i.POLYGON_OFFSET_FILL)}function ke(z){z?pe(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function He(z){z===void 0&&(z=i.TEXTURE0+F-1),k!==z&&(i.activeTexture(z),k=z)}function Ke(z,oe,se){se===void 0&&(k===null?se=i.TEXTURE0+F-1:se=k);let Me=G[se];Me===void 0&&(Me={type:void 0,texture:void 0},G[se]=Me),(Me.type!==z||Me.texture!==oe)&&(k!==se&&(i.activeTexture(se),k=se),i.bindTexture(z,oe||Se[z]),Me.type=z,Me.texture=oe)}function W(){const z=G[k];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Je(){try{i.compressedTexImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function at(){try{i.texSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Ve(){try{i.texStorage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function O(){try{i.texStorage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function E(){try{i.texImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function Q(){try{i.texImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function ye(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function fe(z,oe){h[z]!==oe&&(i.pixelStorei(z,oe),h[z]=oe)}function Z(z){J.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function ne(z){xe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),xe.copy(z))}function $(z,oe){let se=c.get(oe);se===void 0&&(se=new WeakMap,c.set(oe,se));let Me=se.get(z);Me===void 0&&(Me=i.getUniformBlockIndex(oe,z.name),i.uniformBlockBinding(oe,Me,Me),se.set(z,Me))}function ie(z,oe,se){const be=c.get(oe).get(z);l[be]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,se),l[be]=se)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,G={},d={},l={},f=new WeakMap,_=[],y=null,p=!1,m=null,v=null,C=null,M=null,N=null,b=null,g=null,x=new qe(0,0,0),D=0,T=!1,U=null,L=null,A=null,I=null,w=null,J.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:ve,bindFramebuffer:de,drawBuffers:X,useProgram:K,setBlending:re,setMaterial:le,setFlipSided:ce,setCullFace:_e,setLineWidth:Ie,setPolygonOffset:Te,setScissorTest:ke,activeTexture:He,bindTexture:Ke,unbindTexture:W,compressedTexImage2D:gt,compressedTexImage3D:Je,texImage2D:E,texImage3D:Q,pixelStorei:fe,getParameter:ye,updateUBOMapping:$,uniformBlockBinding:ie,texStorage2D:Ve,texStorage3D:O,texSubImage2D:at,texSubImage3D:Ae,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ge,scissor:Z,viewport:ne,reset:ue}}function f_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,h=new Set;let d;const f=new WeakMap,_=new Set,y=new FinalizationRegistry(O=>_.delete(O));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,E){return p?new OffscreenCanvas(O,E):Hr("canvas")}function v(O,E,Q){let ye=1;const fe=Ve(O);if((fe.width>Q||fe.height>Q)&&(ye=Q/Math.max(fe.width,fe.height)),ye<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Z=Math.floor(ye*fe.width),ne=Math.floor(ye*fe.height);d===void 0&&(d=m(Z,ne));const $=E?m(Z,ne):d;return $.width=Z,$.height=ne,$.getContext("2d").drawImage(O,0,0,Z,ne),We("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Z+"x"+ne+")."),$}else return"data"in O&&We("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),O;return O}function C(O){return O.generateMipmaps}function M(O){i.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(O,E,Q,ye,fe,Z=!1){if(O!==null){if(i[O]!==void 0)return i[O];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ne;ye&&(ne=e.get("EXT_texture_norm16"),ne||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===i.RED&&(Q===i.FLOAT&&($=i.R32F),Q===i.HALF_FLOAT&&($=i.R16F),Q===i.UNSIGNED_BYTE&&($=i.R8),Q===i.UNSIGNED_SHORT&&ne&&($=ne.R16_EXT),Q===i.SHORT&&ne&&($=ne.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&($=i.R8UI),Q===i.UNSIGNED_SHORT&&($=i.R16UI),Q===i.UNSIGNED_INT&&($=i.R32UI),Q===i.BYTE&&($=i.R8I),Q===i.SHORT&&($=i.R16I),Q===i.INT&&($=i.R32I)),E===i.RG&&(Q===i.FLOAT&&($=i.RG32F),Q===i.HALF_FLOAT&&($=i.RG16F),Q===i.UNSIGNED_BYTE&&($=i.RG8),Q===i.UNSIGNED_SHORT&&ne&&($=ne.RG16_EXT),Q===i.SHORT&&ne&&($=ne.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&($=i.RG8UI),Q===i.UNSIGNED_SHORT&&($=i.RG16UI),Q===i.UNSIGNED_INT&&($=i.RG32UI),Q===i.BYTE&&($=i.RG8I),Q===i.SHORT&&($=i.RG16I),Q===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&($=i.RGB8UI),Q===i.UNSIGNED_SHORT&&($=i.RGB16UI),Q===i.UNSIGNED_INT&&($=i.RGB32UI),Q===i.BYTE&&($=i.RGB8I),Q===i.SHORT&&($=i.RGB16I),Q===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&($=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&($=i.RGBA16UI),Q===i.UNSIGNED_INT&&($=i.RGBA32UI),Q===i.BYTE&&($=i.RGBA8I),Q===i.SHORT&&($=i.RGBA16I),Q===i.INT&&($=i.RGBA32I)),E===i.RGB&&(Q===i.UNSIGNED_SHORT&&ne&&($=ne.RGB16_EXT),Q===i.SHORT&&ne&&($=ne.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){const ie=Z?Gr:it.getTransfer(fe);Q===i.FLOAT&&($=i.RGBA32F),Q===i.HALF_FLOAT&&($=i.RGBA16F),Q===i.UNSIGNED_BYTE&&($=ie===ht?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ne&&($=ne.RGBA16_EXT),Q===i.SHORT&&ne&&($=ne.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(O,E){let Q;return O?E===null||E===Dn||E===ns?Q=i.DEPTH24_STENCIL8:E===_n?Q=i.DEPTH32F_STENCIL8:E===Ns&&(Q=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Dn||E===ns?Q=i.DEPTH_COMPONENT24:E===_n?Q=i.DEPTH_COMPONENT32F:E===Ns&&(Q=i.DEPTH_COMPONENT16),Q}function x(O,E){return C(O)===!0||O.isFramebufferTexture&&O.minFilter!==Dt&&O.minFilter!==jt?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function D(O){const E=new WeakRef(O);n.get(O).__ref=E,_.add(E),y.register(O,E,E)}function T(O){const E=n.get(O).__ref;E!==void 0&&(_.delete(E),y.unregister(E))}function U(O){A(O.target)}function L(O){I(O.target)}function A(O){O.removeEventListener("dispose",U),T(O),F(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&h.delete(O)}function I(O){O.removeEventListener("dispose",L),T(O),B(O)}function w(){for(const O of _){const E=O.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):A(E))}_.clear(),h.clear()}function F(O){const E=n.get(O);if(E.__webglInit===void 0)return;const Q=O.source,ye=f.get(Q);if(ye){const fe=ye[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(O),Object.keys(ye).length===0&&f.delete(Q)}n.remove(O)}function S(O){const E=n.get(O);i.deleteTexture(E.__webglTexture);const Q=O.source,ye=f.get(Q);delete ye[E.__cacheKey],a.memory.textures--}function B(O){const E=n.get(O);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Q=O.depthTexture;if(Q&&Q.renderTarget===O&&A(Q),O.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let Z=0;Z<E.__webglFramebuffer[fe].length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[fe][Z]);else i.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)i.deleteFramebuffer(E.__webglFramebuffer[fe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ye=O.textures;for(let fe=0,Z=ye.length;fe<Z;fe++){const ne=n.get(ye[fe]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(ye[fe])}n.remove(O)}let P=0;function k(){P=0}function G(){return P}function ee(O){P=O}function ge(){const O=P;return O>=s.maxTextures&&We("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,O}function J(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.mipmapsAutoUpdate),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function xe(O,E){const Q=n.get(O);if(O.isVideoTexture&&mt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Q.__version!==O.version){const ye=O.image;if(ye===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(Q,O,E);return}}else O.isExternalTexture&&(Q.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function he(O,E){const Q=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){le(Q,O,E);return}else O.isExternalTexture&&(Q.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function Se(O,E){const Q=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){le(Q,O,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function pe(O,E){const Q=n.get(O);if(O.version>0&&Q.__version!==O.version){ce(Q,O,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}const ve={[Or]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},de={[Dt]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},X={[kh]:i.NEVER,[uu]:i.ALWAYS,[Gh]:i.LESS,[lu]:i.LEQUAL,[Hh]:i.EQUAL,[cu]:i.GEQUAL,[Vh]:i.GREATER,[Wh]:i.NOTEQUAL};function K(O,E){if(E.type===_n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===jt||E.magFilter===ta||E.magFilter===Ks||E.magFilter===ai||E.minFilter===jt||E.minFilter===ta||E.minFilter===Ks||E.minFilter===ai)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,ve[E.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,ve[E.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,ve[E.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,de[E.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dt||E.minFilter!==Ks&&E.minFilter!==ai||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function q(O,E){let Q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",U),D(E));const ye=E.source;let fe=f.get(ye);fe===void 0&&(fe={},f.set(ye,fe));const Z=J(E);if(Z!==O.__cacheKey){fe[Z]===void 0&&(fe[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),fe[Z].usedTimes++;const ne=fe[O.__cacheKey];ne!==void 0&&(fe[O.__cacheKey].usedTimes--,ne.usedTimes===0&&S(E)),O.__cacheKey=Z,O.__webglTexture=fe[Z].texture}return Q}function Y(O,E,Q){return Math.floor(Math.floor(O/Q)/E)}function re(O,E,Q,ye){const Z=O.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Q,ye,E.data);else{Z.sort((z,oe)=>z.start-oe.start);let ne=0;for(let z=1;z<Z.length;z++){const oe=Z[ne],se=Z[z],Me=oe.start+oe.count,be=Y(se.start,E.width,4),we=Y(oe.start,E.width,4);se.start<=Me+1&&be===we&&Y(se.start+se.count-1,E.width,4)===be?oe.count=Math.max(oe.count,se.start+se.count-oe.start):(++ne,Z[ne]=se)}Z.length=ne+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let z=0,oe=Z.length;z<oe;z++){const se=Z[z],Me=Math.floor(se.start/4),be=Math.ceil(se.count/4),we=Me%E.width,ze=Math.floor(Me/E.width),Ze=be,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,we,ze,Ze,Ee,Q,ye,E.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function le(O,E,Q){let ye=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ye=i.TEXTURE_3D);const fe=q(O,E),Z=E.source;t.bindTexture(ye,O.__webglTexture,i.TEXTURE0+Q);const ne=n.get(Z);if(Z.version!==ne.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Ee=it.getPrimaries(it.workingColorSpace),Ue=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Qe=E.colorSpace===An||Ee===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ie=v(E.image,!1,s.maxTextureSize);ie=Ge(E,ie);const ue=r.convert(E.format,E.colorSpace),z=r.convert(E.type);let oe=b(E.internalFormat,ue,z,E.normalized,E.colorSpace,E.isVideoTexture);K(ye,E);let se;const Me=E.mipmaps,be=E.isVideoTexture!==!0,we=ne.__version===void 0||fe===!0,ze=Z.dataReady,Ze=x(E,ie);if(E.isDepthTexture)oe=g(E.format===oi,E.type),we&&(be?t.texStorage2D(i.TEXTURE_2D,1,oe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,ue,z,null));else if(E.isDataTexture)if(Me.length>0){be&&we&&t.texStorage2D(i.TEXTURE_2D,Ze,oe,Me[0].width,Me[0].height);for(let Ee=0,Ue=Me.length;Ee<Ue;Ee++)se=Me[Ee],be?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,se.width,se.height,ue,z,se.data):t.texImage2D(i.TEXTURE_2D,Ee,oe,se.width,se.height,0,ue,z,se.data);E.generateMipmaps=!1}else be?(we&&t.texStorage2D(i.TEXTURE_2D,Ze,oe,ie.width,ie.height),ze&&re(E,ie,ue,z)):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,ue,z,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,oe,Me[0].width,Me[0].height,ie.depth);for(let Ee=0,Ue=Me.length;Ee<Ue;Ee++)if(se=Me[Ee],E.format!==Cn)if(ue!==null)if(be){if(ze)if(E.layerUpdates.size>0){const Qe=lc(se.width,se.height,E.format,E.type);for(const Pe of E.layerUpdates){const ut=se.data.subarray(Pe*Qe/se.data.BYTES_PER_ELEMENT,(Pe+1)*Qe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Pe,se.width,se.height,1,ue,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,se.width,se.height,ie.depth,ue,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,oe,se.width,se.height,ie.depth,0,se.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,se.width,se.height,ie.depth,ue,z,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,oe,se.width,se.height,ie.depth,0,ue,z,se.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{be&&we&&t.texStorage2D(i.TEXTURE_2D,Ze,oe,Me[0].width,Me[0].height);for(let Ee=0,Ue=Me.length;Ee<Ue;Ee++)se=Me[Ee],E.format!==Cn?ue!==null?be?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,se.width,se.height,ue,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,oe,se.width,se.height,0,se.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,se.width,se.height,ue,z,se.data):t.texImage2D(i.TEXTURE_2D,Ee,oe,se.width,se.height,0,ue,z,se.data)}else if(E.isDataArrayTexture)if(be){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,oe,ie.width,ie.height,ie.depth),ze)if(E.layerUpdates.size>0){const Ee=lc(ie.width,ie.height,E.format,E.type);for(const Ue of E.layerUpdates){const Qe=ie.data.subarray(Ue*Ee/ie.data.BYTES_PER_ELEMENT,(Ue+1)*Ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,ie.width,ie.height,1,ue,z,Qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,z,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ie.width,ie.height,ie.depth,0,ue,z,ie.data);else if(E.isData3DTexture)be?(we&&t.texStorage3D(i.TEXTURE_3D,Ze,oe,ie.width,ie.height,ie.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,z,ie.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ie.width,ie.height,ie.depth,0,ue,z,ie.data);else if(E.isFramebufferTexture){if(we)if(be)t.texStorage2D(i.TEXTURE_2D,Ze,oe,ie.width,ie.height);else{let Ee=ie.width,Ue=ie.height;for(let Qe=0;Qe<Ze;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,oe,Ee,Ue,0,ue,z,null),Ee>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ie.parentNode!==Ee){Ee.appendChild(ie),h.add(E),Ee.onpaint=Ue=>{const Qe=Ue.changedElements;for(const Pe of h)Qe.includes(Pe.image)&&(Pe.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const Qe=i.RGBA,Pe=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Pe,ut,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(be&&we){const Ee=Ve(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ze,oe,Ee.width,Ee.height)}for(let Ee=0,Ue=Me.length;Ee<Ue;Ee++)se=Me[Ee],be?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ue,z,se):t.texImage2D(i.TEXTURE_2D,Ee,oe,ue,z,se);E.generateMipmaps=!1}else if(be){if(we){const Ee=Ve(ie);t.texStorage2D(i.TEXTURE_2D,Ze,oe,Ee.width,Ee.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,z,ie)}else t.texImage2D(i.TEXTURE_2D,0,oe,ue,z,ie);C(E)&&E.mipmapsAutoUpdate===!0&&M(ye),ne.__version=Z.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function ce(O,E,Q){if(E.image.length!==6)return;const ye=q(O,E),fe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+Q);const Z=n.get(fe);if(fe.version!==Z.__version||ye===!0){t.activeTexture(i.TEXTURE0+Q);const ne=it.getPrimaries(it.workingColorSpace),$=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),ie=E.colorSpace===An||ne===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ue=E.isCompressedTexture||E.image[0].isCompressedTexture,z=E.image[0]&&E.image[0].isDataTexture,oe=[];for(let Pe=0;Pe<6;Pe++)!ue&&!z?oe[Pe]=v(E.image[Pe],!0,s.maxCubemapSize):oe[Pe]=z?E.image[Pe].image:E.image[Pe],oe[Pe]=Ge(E,oe[Pe]);const se=oe[0],Me=r.convert(E.format,E.colorSpace),be=r.convert(E.type);let we=b(E.internalFormat,Me,be,E.normalized,E.colorSpace);const ze=E.isVideoTexture!==!0,Ze=Z.__version===void 0||ye===!0,Ee=fe.dataReady;let Ue=x(E,se);K(i.TEXTURE_CUBE_MAP,E);let Qe;if(E.isDepthTexture){if(we=g(E.format===oi,E.type),Ze)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,se.width,se.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,se.width,se.height,0,Me,be,null)}else if(ue){ze&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,we,se.width,se.height);for(let Pe=0;Pe<6;Pe++){Qe=oe[Pe].mipmaps;for(let ut=0;ut<Qe.length;ut++){const Tt=Qe[ut];E.format!==Cn?Me!==null?ze?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,Tt.width,Tt.height,Me,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,we,Tt.width,Tt.height,0,Tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,0,0,Tt.width,Tt.height,Me,be,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut,we,Tt.width,Tt.height,0,Me,be,Tt.data)}}}else{if(Qe=E.mipmaps,ze&&Ze){Qe.length>0&&Ue++;const Pe=Ve(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,we,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(z){ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,oe[Pe].width,oe[Pe].height,Me,be,oe[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,oe[Pe].width,oe[Pe].height,0,Me,be,oe[Pe].data);for(let ut=0;ut<Qe.length;ut++){const $n=Qe[ut].image[Pe].image;ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,$n.width,$n.height,Me,be,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,we,$n.width,$n.height,0,Me,be,$n.data)}}else{ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Me,be,oe[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,Me,be,oe[Pe]);for(let ut=0;ut<Qe.length;ut++){const Tt=Qe[ut];ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,0,0,Me,be,Tt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ut+1,we,Me,be,Tt.image[Pe])}}}C(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Z.__version=fe.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function _e(O,E,Q,ye,fe,Z){const ne=r.convert(Q.format,Q.colorSpace),$=r.convert(Q.type),ie=b(Q.internalFormat,ne,$,Q.normalized,Q.colorSpace),ue=n.get(E),z=n.get(Q);if(z.__renderTarget=E,!ue.__hasExternalTextures){const oe=Math.max(1,E.width>>Z),se=Math.max(1,E.height>>Z);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Z,ie,oe,se,E.depth,0,ne,$,null):t.texImage2D(fe,Z,ie,oe,se,0,ne,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,z.__webglTexture,0,at(E)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,z.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(O,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,O),E.depthBuffer){const ye=E.depthTexture,fe=ye&&ye.isDepthTexture?ye.type:null,Z=g(E.stencilBuffer,fe),ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(E),Z,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(E),Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,O)}else{const ye=E.textures;for(let fe=0;fe<ye.length;fe++){const Z=ye[fe],ne=r.convert(Z.format,Z.colorSpace),$=r.convert(Z.type),ie=b(Z.internalFormat,ne,$,Z.normalized,Z.colorSpace);Ae(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(E),ie,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(E),ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(O,E,Q){const ye=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=n.get(E.depthTexture);fe.__renderTarget=E;const Z=ye?E.depthTexture.image[0]:E.depthTexture.image;(!fe.__webglTexture||Z.width!==E.width||Z.height!==E.height)&&(Z.width=E.width,Z.height=E.height,E.depthTexture.needsUpdate=!0),ye?pe(E.depthTexture,0):xe(E.depthTexture,0);const ne=fe.__webglTexture,$=at(E),ie=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,ue=E.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)Ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ie,ne,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ie,ne,0);else if(E.depthTexture.format===oi)Ae(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ie,ne,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ie,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(O){const E=n.get(O),Q=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const ye=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ye){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ye.removeEventListener("dispose",fe)};ye.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=ye}if(O.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let ye=0;ye<6;ye++)Te(E.__webglFramebuffer[ye],O,ye);else O.texture.mipmaps.length>0?Te(E.__webglFramebuffer[0],O,0):Te(E.__webglFramebuffer,O,0);else if(Q){E.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ye]),E.__webglDepthbuffer[ye]===void 0)E.__webglDepthbuffer[ye]=i.createRenderbuffer(),Ie(E.__webglDepthbuffer[ye],O,!1);else{const fe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Z)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ie(E.__webglDepthbuffer,O,!1);else{const fe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(O,E,Q){const ye=n.get(O);E!==void 0&&_e(ye.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ke(O)}function Ke(O){const E=O.texture,Q=n.get(O),ye=n.get(E);O.addEventListener("dispose",L),D(O);const fe=O.textures,Z=O.isWebGLCubeRenderTarget===!0,ne=fe.length>1;if(ne||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=E.version,a.memory.textures++),Z){Q.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){Q.__webglFramebuffer[$]=[];for(let ie=0;ie<E.mipmaps.length;ie++)Q.__webglFramebuffer[$][ie]=i.createFramebuffer()}else Q.__webglFramebuffer[$]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)Q.__webglFramebuffer[$]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ne)for(let $=0,ie=fe.length;$<ie;$++){const ue=n.get(fe[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&Ae(O)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let $=0;$<fe.length;$++){const ie=fe[$];Q.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[$]);const ue=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),oe=b(ie.internalFormat,ue,z,ie.normalized,ie.colorSpace,O.isXRRenderTarget===!0),se=at(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,oe,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,Q.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Q.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),K(i.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)_e(Q.__webglFramebuffer[$][ie],O,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ie);else _e(Q.__webglFramebuffer[$],O,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let $=0,ie=fe.length;$<ie;$++){const ue=fe[$],z=n.get(ue);let oe=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(oe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,z.__webglTexture),K(oe,ue),_e(Q.__webglFramebuffer,O,ue,i.COLOR_ATTACHMENT0+$,oe,0),C(ue)&&M(oe)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&($=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ye.__webglTexture),K($,E),E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)_e(Q.__webglFramebuffer[ie],O,E,i.COLOR_ATTACHMENT0,$,ie);else _e(Q.__webglFramebuffer,O,E,i.COLOR_ATTACHMENT0,$,0);C(E)?M($):E.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&ke(O)}function W(O){const E=O.textures;for(let Q=0,ye=E.length;Q<ye;Q++){const fe=E[Q];if(C(fe)&&fe.mipmapsAutoUpdate===!0){const Z=N(O),ne=n.get(fe).__webglTexture;t.bindTexture(Z,ne),M(Z),t.unbindTexture()}}}const gt=[];function Je(O){if(O.samples>0){if(Ae(O)===!1){const E=O.textures,Q=O.width,ye=O.height;let fe=i.COLOR_BUFFER_BIT;const Z=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(O),$=E.length>1;if($)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);const z=n.get(E[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,Q,ye,0,0,Q,ye,fe,i.NEAREST),l===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+ue),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&gt.push(Z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);const z=n.get(E[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const E=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(O){return Math.min(s.maxSamples,O.samples)}function Ae(O){const E=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(O){const E=a.render.frame;u.get(O)!==E&&(u.set(O,E),O.update())}function Ge(O,E){const Q=O.colorSpace,ye=O.format,fe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Q!==kr&&Q!==An&&(it.getTransfer(Q)===ht?(ye!==Cn||fe!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Q)),E}function Ve(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=k,this.getTextureUnits=G,this.setTextureUnits=ee,this.setTexture2D=xe,this.setTexture2DArray=he,this.setTexture3D=Se,this.setTextureCube=pe,this.rebindTextures=He,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ae,this.dispose=w}function p_(i,e){function t(n,s=An){let r;const a=it.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===Cn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===$a||n===Ka||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===eo||n===to||n===no||n===zr||n===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===ja)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===to)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===Mo||n===So)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===bo||n===Br||n===Eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ui({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends di{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const y=typeof XRWebGLBinding<"u",p=new __,m={},v=t.getContextAttributes();let C=null,M=null;const N=[],b=[],g=new me;let x=null,D=null;const T=new Jt;T.viewport=new vt;const U=new Jt;U.viewport=new vt;const L=[T,U],A=new Cf;let I=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=N[J];return xe===void 0&&(xe=new la,N[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=N[J];return xe===void 0&&(xe=new la,N[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=N[J];return xe===void 0&&(xe=new la,N[J]=xe),xe.getHandSpace()};function F(J){const xe=b.indexOf(J.inputSource);if(xe===-1)return;const he=N[xe];he!==void 0&&(he.update(J.inputSource,J.frame,c||a),he.dispatchEvent({type:J.type,data:J.inputSource}))}function S(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",B);for(let J=0;J<N.length;J++){const xe=b[J];xe!==null&&(b[J]=null,N[J].disconnect(xe))}I=null,w=null,p.reset();for(const J in m)delete m[J];if(e.setRenderTarget(C),f=null,d=null,h=null,s=null,M=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),D!==null){const J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",S),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Se=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?oi:li,Se=v.stencil?ns:Dn);const ve={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:Cn,type:an,depthTexture:new ss(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(J){for(let xe=0;xe<J.removed.length;xe++){const he=J.removed[xe],Se=b.indexOf(he);Se>=0&&(b[Se]=null,N[Se].disconnect(he))}for(let xe=0;xe<J.added.length;xe++){const he=J.added[xe];let Se=b.indexOf(he);if(Se===-1){for(let ve=0;ve<N.length;ve++)if(ve>=b.length){b.push(he),Se=ve;break}else if(b[ve]===null){b[ve]=he,Se=ve;break}if(Se===-1)break}const pe=N[Se];pe&&pe.connect(he)}}function P(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xe=J.near,he=J.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(he=p.depthFar)),A.near=U.near=T.near=xe,A.far=U.far=T.far=he,(I!==A.near||w!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,w=A.far),A.layers.mask=J.layers.mask|6,T.layers.mask=A.layers.mask&-5,U.layers.mask=A.layers.mask&-3;const Se=J.parent,pe=A.cameras;P(A,Se);for(let ve=0;ve<pe.length;ve++)P(pe[ve],Se);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),k(J,A,Se)};function k(J,xe,he){he===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(he.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(J){return m[J]};let G=null;function ee(J,xe){if(u=xe.getViewerPose(c||a),_=xe,u!==null){const he=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Se=!1;he.length!==A.cameras.length&&(A.cameras.length=0,Se=!0);for(let X=0;X<he.length;X++){const K=he[X];let q=null;if(f!==null)q=f.getViewport(K);else{const re=h.getViewSubImage(d,K);q=re.viewport,X===0&&(e.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(M))}let Y=L[X];Y===void 0&&(Y=new Jt,Y.layers.enable(X),Y.viewport=new vt,L[X]=Y),Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(K.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(q.x,q.y,q.width,q.height),X===0&&(A.matrix.copy(Y.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Se===!0&&A.cameras.push(Y)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const X=h.getDepthInformation(he[0]);X&&X.isValid&&X.texture&&p.init(X,s.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let X=0;X<he.length;X++){const K=he[X].camera;if(K){let q=m[K];q||(q=new Eu,m[K]=q);const Y=h.getCameraImage(K);q.sourceTexture=Y}}}}for(let he=0;he<N.length;he++){const Se=b[he],pe=N[he];Se!==null&&pe!==void 0&&pe.update(Se,xe,c||a)}G&&G(J,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),_=null}const ge=new Bu;ge.setAnimationLoop(ee),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}}const x_=new ct,$u=new Xe;$u.set(-1,0,0,0,1,0,0,0,1);function M_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Iu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,C,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,C):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),C=v.envMap,M=v.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($u),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,C){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=C*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={};function a(v,C){const M=C.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,C){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));const N=C.program;n.updateUBOMapping(v,N);const b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const C=i.createBuffer(),M=v.__size,N=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,M,N),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(v){const C=s[v.id],M=v.uniforms,N=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,g=M.length;b<g;b++){const x=M[b];if(Array.isArray(x))for(let D=0,T=x.length;D<T;D++)u(x[D],b,D,N);else u(x,b,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,C,M,N){if(d(v,C,M,N)===!0){const b=v.__offset,g=v.value;if(Array.isArray(g)){let x=0;for(let D=0;D<g.length;D++){const T=g[D],U=y(T,!0);h(T,v.__data,x),x+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function h(v,C,M){typeof v=="number"||typeof v=="boolean"?C[M]=v:v.isMatrix3?(C[M]=v.elements[0],C[M+1]=v.elements[1],C[M+2]=v.elements[2],C[M+3]=0,C[M+4]=v.elements[3],C[M+5]=v.elements[4],C[M+6]=v.elements[5],C[M+7]=0,C[M+8]=v.elements[6],C[M+9]=v.elements[7],C[M+10]=v.elements[8],C[M+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-M),M):v.toArray(C,M)}function d(v,C,M,N){const b=v.value,g=C+"_"+M;if(Array.isArray(b)){N[g]===void 0&&(N[g]=[]);const x=N[g];let D=!1;for(let T=0;T<b.length;T++)f(b[T],x,T)===!0&&(D=!0);return D}return f(b,N,g)}function f(v,C,M){if(C[M]===void 0)return typeof v=="number"||typeof v=="boolean"?C[M]=v:ArrayBuffer.isView(v)?C[M]=v.slice():C[M]=v.clone(),!0;{const N=C[M];if(typeof v=="number"||typeof v=="boolean"){if(N!==v)return C[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(N.equals(v)===!1)return N.copy(v),!0}}return!1}function _(v){const C=v.uniforms;let M=0;const N=16;for(let g=0,x=C.length;g<x;g++){const D=Array.isArray(C[g])?C[g]:[C[g]];for(let T=0,U=D.length;T<U;T++){const L=D[T],A=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(C[g])||Array.isArray(L.value);let w=M;for(let S=0,B=A.length;S<B;S++){const P=A[S],k=y(P,I),G=M%N,ee=G%k.boundary,ge=G+ee;M+=ee,ge!==0&&N-ge<k.storage&&(M+=N-ge),S===0&&(w=M),M+=k.storage}const F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((M-w)/Float32Array.BYTES_PER_ELEMENT),L.__offset=w}}const b=M%N;return b>0&&(M+=N-b),v.__size=M,v.__cache={},this}function y(v,C){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){const C=v.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function b_(){return Sn===null&&(Sn=new Mu(y_,16,16,wi,In),Sn.name="DFG_LUT",Sn.minFilter=jt,Sn.magFilter=jt,Sn.wrapS=Vn,Sn.wrapT=Vn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class E_{constructor(e={}){const{canvas:t=Yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const y=f,p=new Set([Yo,qo,Xo]),m=new Set([an,Dn,Ns,ns,Ho,Vo]),v=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let N=null,b=null;const g=[],x=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let U=!1,L=null,A=null,I=null,w=null;this._outputColorSpace=Kt;let F=0,S=0,B=null,P=-1,k=null;const G=new vt,ee=new vt;let ge=null;const J=new qe(0);let xe=0,he=t.width,Se=t.height,pe=1,ve=null,de=null;const X=new vt(0,0,he,Se),K=new vt(0,0,he,Se);let q=!1;const Y=new Fs,re=new jo;let le=!1,ce=!1;const _e=new ct,Ie=new H,Te=new vt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function Ke(){return B===null?pe:1}let W=n;function gt(R,V){return t.getContext(R,V)}let Je,at,Ae,mt,Ge,Ve,O,E,Q,ye,fe,Z,ne,$,ie,ue,z,oe,se,Me,be,we,ze;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){const V="webgl2";if(W=gt(V,R),W===null)throw gt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),rt("WebGLRenderer: "+R.message),R}function Ze(){Je=new A0(W),Je.init(),be=new p_(W,Je),at=new g0(W,Je,e,be),Ae=new d_(W,Je),at.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),A=W.createFramebuffer(),I=W.createFramebuffer(),w=W.createFramebuffer(),mt=new P0(W),Ge=new Qg,Ve=new f_(W,Je,Ae,Ge,at,be,mt),O=new T0(T),E=new Df(W),we=new p0(W,E),Q=new R0(W,E,mt,we),ye=new D0(W,Q,E,we,mt),oe=new L0(W,at,Ve),ie=new _0(Ge),fe=new Jg(T,O,Je,at,we,ie),Z=new M_(T,Ge),ne=new e_,$=new a_(Je),z=new f0(T,O,Ae,ye,_,l),ue=new h_(T,ye,at),ze=new S_(W,mt,at,Ae),se=new m0(W,Je,mt),Me=new C0(W,Je,mt),mt.programs=fe.programs,T.capabilities=at,T.extensions=Je,T.properties=Ge,T.renderLists=ne,T.shadowMap=ue,T.state=Ae,T.info=mt}y!==an&&(D=new N0(y,t.width,t.height,o,s,r));const Ee=new v_(T,W);this.xr=Ee,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(he,Se,!1))},this.getSize=function(R){return R.set(he,Se)},this.setSize=function(R,V,ae=!0){if(Ee.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}he=R,Se=V,t.width=Math.floor(R*pe),t.height=Math.floor(V*pe),ae===!0&&(t.style.width=R+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(he*pe,Se*pe).floor()},this.setDrawingBufferSize=function(R,V,ae){he=R,Se=V,pe=ae,t.width=Math.floor(R*ae),t.height=Math.floor(V*ae),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(y===an){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,V,ae,j){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,V,ae,j),Ae.viewport(G.copy(X).multiplyScalar(Ke()).round())},this.getScissor=function(R){return R.copy(K)},this.setScissor=function(R,V,ae,j){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,V,ae,j),Ae.scissor(ee.copy(K).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(R){Ae.setScissorTest(q=R)},this.setOpaqueSort=function(R){ve=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ae=!0){let j=0;if(R){let te=!1;if(B!==null){const Ce=B.texture.format;te=p.has(Ce)}if(te){const Ce=B.texture.type,Ne=m.has(Ce),Re=z.getClearColor(),De=z.getClearAlpha(),Be=Re.r,Ye=Re.g,et=Re.b;Ne?(v[0]=Be,v[1]=Ye,v[2]=et,v[3]=De,W.clearBufferuiv(W.COLOR,0,v)):(C[0]=Be,C[1]=Ye,C[2]=et,C[3]=De,W.clearBufferiv(W.COLOR,0,C))}else j|=W.COLOR_BUFFER_BIT}V&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),z.dispose(),ne.dispose(),$.dispose(),Ve.dispose(),Ge.dispose(),O.dispose(),ye.dispose(),Q.dispose(),we.dispose(),ze.dispose(),fe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",fl),Ee.removeEventListener("sessionend",pl),pi.stop()};function Ue(R){R.preventDefault(),Cl("WebGLRenderer: Context Lost."),U=!0}function Qe(){Cl("WebGLRenderer: Context Restored."),U=!1;const R=mt.autoReset,V=ue.enabled,ae=ue.autoUpdate,j=ue.needsUpdate,te=ue.type;Ze(),mt.autoReset=R,ue.enabled=V,ue.autoUpdate=ae,ue.needsUpdate=j,ue.type=te}function Pe(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const V=R.target;V.removeEventListener("dispose",ut),Tt(V)}function Tt(R){$n(R),Ge.remove(R)}function $n(R){const V=Ge.get(R).programs;V!==void 0&&(V.forEach(function(ae){fe.releaseProgram(ae)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ae,j,te,Ce){V===null&&(V=ke);const Ne=te.isMesh&&te.matrixWorld.determinantAffine()<0,Re=uh(R,V,ae,j,te);Ae.setMaterial(j,Ne);let De=ae.index,Be=1;if(j.wireframe===!0){if(De=Q.getWireframeAttribute(ae),De===void 0)return;Be=2}const Ye=ae.drawRange,et=ae.attributes.position;let Oe=Ye.start*Be,tt=(Ye.start+Ye.count)*Be;Ce!==null&&(Oe=Math.max(Oe,Ce.start*Be),tt=Math.min(tt,(Ce.start+Ce.count)*Be)),De!==null?(Oe=Math.max(Oe,0),tt=Math.min(tt,De.count)):et!=null&&(Oe=Math.max(Oe,0),tt=Math.min(tt,et.count));const Mt=tt-Oe;if(Mt<0||Mt===1/0)return;we.setup(te,j,Re,ae,De);let pt,ft=se;if(De!==null&&(pt=E.get(De),ft=Me,ft.setIndex(pt)),te.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*Ke()),ft.setMode(W.LINES)):ft.setMode(W.TRIANGLES);else if(te.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),Ae.setLineWidth(Ot*Ke()),te.isLineSegments?ft.setMode(W.LINES):te.isLineLoop?ft.setMode(W.LINE_LOOP):ft.setMode(W.LINE_STRIP)}else te.isPoints?ft.setMode(W.POINTS):te.isSprite&&ft.setMode(W.TRIANGLES);if(te.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))ft.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Ot=te._multiDrawStarts,Fe=te._multiDrawCounts,Gt=te._multiDrawCount,ot=De?E.get(De).bytesPerElement:1,mi=Ge.get(j).currentProgram.getUniforms();for(let Ft=0;Ft<Gt;Ft++)mi.setValue(W,"_gl_DrawID",Ft),ft.render(Ot[Ft]/ot,Fe[Ft])}else if(te.isInstancedMesh)ft.renderInstances(Oe,Mt,te.count);else if(ae.isInstancedBufferGeometry){const Ot=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Fe=Math.min(ae.instanceCount,Ot);ft.renderInstances(Oe,Mt,Fe)}else ft.render(Oe,Mt)};function dl(R,V,ae,j){L!==null&&R.isNodeMaterial&&L.setObject(j,R),le===!0&&ie.setState(R,ae,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,cs(R,V,j),R.side=Ei,R.needsUpdate=!0,cs(R,V,j),R.side=Tn):cs(R,V,j)}this.compile=function(R,V,ae=null){ae===null&&(ae=R),L!==null&&L.renderStart(R,V,ae),b=$.get(ae),b.init(V),x.push(b),ae.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),R!==ae&&R.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),ce=this.localClippingEnabled,le=ie.init(this.clippingPlanes,ce),le===!0&&ie.setGlobalState(this.clippingPlanes,V),L!==null&&ue.render(b.state.shadowsArray,ae,V);const j=new Set;return R.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){const Re=Ce[Ne];dl(Re,ae,V,te),j.add(Re)}else dl(Ce,ae,V,te),j.add(Ce)}),b=x.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(R,V,ae=null){const j=this.compile(R,V,ae);return new Promise(te=>{function Ce(){if(j.forEach(function(Ne){const De=Ge.get(Ne).currentProgram;(De===void 0||De.isReady())&&j.delete(Ne)}),j.size===0){te(R);return}setTimeout(Ce,10)}Je.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Jr=null;function lh(R){Jr&&Jr(R)}function fl(){pi.stop()}function pl(){pi.start()}const pi=new Bu;pi.setAnimationLoop(lh),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(R){Jr=R,Ee.setAnimationLoop(R),R===null?pi.stop():pi.start()},Ee.addEventListener("sessionstart",fl),Ee.addEventListener("sessionend",pl),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(R,V);const ae=Ee.enabled===!0&&Ee.isPresenting===!0,j=D!==null&&(B===null||ae)&&D.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(V),V=Ee.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,V,B),b=$.get(R,x.length),b.init(V),b.state.textureUnits=Ve.getTextureUnits(),x.push(b),_e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?re.setFromArrayCamera(V):Y.setFromProjectionMatrix(_e,vn,V.reversedDepth),ce=this.localClippingEnabled,le=ie.init(this.clippingPlanes,ce),N=ne.get(R,g.length),N.init(),g.push(N),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const Ne=T.xr.getDepthSensingMesh();Ne!==null&&Qr(Ne,V,-1/0,T.sortObjects)}Qr(R,V,0,T.sortObjects),N.finish(),L!==null&&L.updateLights(b.state.lightsArray),T.sortObjects===!0&&N.sort(ve,de),He=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,He&&z.addToRenderList(N,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&ie.beginShadows();const te=b.state.shadowsArray;if(ue.render(te,R,V),le===!0&&ie.endShadows(),(j&&D.hasRenderPass())===!1){const Ne=N.opaque,Re=N.transmissive;if(b.setupLights(),V.isArrayCamera){const De=V.cameras;if(Re.length>0)for(let Be=0,Ye=De.length;Be<Ye;Be++){const et=De[Be];gl(Ne,Re,R,et)}He&&z.render(R);for(let Be=0,Ye=De.length;Be<Ye;Be++){const et=De[Be];ml(N,R,et,et.viewport)}}else Re.length>0&&gl(Ne,Re,R,V),He&&z.render(R),ml(N,R,V)}B!==null&&S===0&&(Ve.updateMultisampleRenderTarget(B),Ve.updateRenderTargetMipmap(B)),j&&D.end(T),R.isScene===!0&&R.onAfterRender(T,R,V),we.resetDefaultState(),P=-1,k=null,x.pop(),x.length>0?(b=x[x.length-1],Ve.setTextureUnits(b.state.textureUnits),le===!0&&ie.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?N=g[g.length-1]:N=null,L!==null&&L.renderEnd()};function Qr(R,V,ae,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){const Ne=V.isArrayCamera?re:Y;if(!R.frustumCulled||R.intersectsFrustum(Ne)){j&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const Re=ye.update(R),De=R.material;De.visible&&N.push(R,Re,De,ae,Te.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const Ne=V.isArrayCamera?re:Y;if(!R.frustumCulled||R.intersectsFrustum(Ne)){const Re=ye.update(R),De=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Te.copy(Re.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(De)){const Be=Re.groups;for(let Ye=0,et=Be.length;Ye<et;Ye++){const Oe=Be[Ye],tt=De[Oe.materialIndex];tt&&tt.visible&&N.push(R,Re,tt,ae,Te.z,Oe,V)}}else De.visible&&N.push(R,Re,De,ae,Te.z,null,V)}}}const Ce=R.children;for(let Ne=0,Re=Ce.length;Ne<Re;Ne++)Qr(Ce[Ne],V,ae,j)}function ml(R,V,ae,j){const{opaque:te,transmissive:Ce,transparent:Ne}=R;b.setupLightsView(ae),le===!0&&ie.setGlobalState(T.clippingPlanes,ae),j&&Ae.viewport(G.copy(j)),te.length>0&&Zs(te,V,ae),Ce.length>0&&Zs(Ce,V,ae),Ne.length>0&&Zs(Ne,V,ae),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function gl(R,V,ae,j){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){const Oe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Ln(1,1,{generateMipmaps:!0,type:Oe?In:an,minFilter:ai,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Ce=b.state.transmissionRenderTarget[j.id],Ne=j.viewport||G;Ce.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);const Re=T.getRenderTarget(),De=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(Ce),T.getClearColor(J),xe=T.getClearAlpha(),xe<1&&T.setClearColor(16777215,.5),T.clear(),He&&z.render(ae);const Ye=T.toneMapping;T.toneMapping=Yn;const et=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),le===!0&&ie.setGlobalState(T.clippingPlanes,j),Zs(R,ae,j),Ve.updateMultisampleRenderTarget(Ce),Ve.updateRenderTargetMipmap(Ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let tt=0,Mt=V.length;tt<Mt;tt++){const pt=V[tt],{object:ft,geometry:Ot,material:Fe,group:Gt}=pt;if(Fe.side===Tn&&ft.layers.test(j.layers)){const ot=Fe.side;Fe.side=qt,Fe.needsUpdate=!0,_l(ft,ae,j,Ot,Fe,Gt),Fe.side=ot,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ve.updateMultisampleRenderTarget(Ce),Ve.updateRenderTargetMipmap(Ce))}T.setRenderTarget(Re,De,Be),T.setClearColor(J,xe),et!==void 0&&(j.viewport=et),T.toneMapping=Ye}function Zs(R,V,ae){const j=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Ce=R.length;te<Ce;te++){const Ne=R[te],{object:Re,geometry:De,group:Be}=Ne;let Ye=Ne.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),Re.layers.test(ae.layers)&&_l(Re,V,ae,De,Ye,Be)}}function _l(R,V,ae,j,te,Ce){L!==null&&te.isNodeMaterial&&L.setObject(R,te),R.onBeforeRender(T,V,ae,j,te,Ce),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(T,V,ae,j,R,Ce),te.transparent===!0&&te.side===Tn&&te.forceSinglePass===!1?(te.side=qt,te.needsUpdate=!0,T.renderBufferDirect(ae,V,j,te,R,Ce),te.side=Ei,te.needsUpdate=!0,T.renderBufferDirect(ae,V,j,te,R,Ce),te.side=Tn):T.renderBufferDirect(ae,V,j,te,R,Ce),R.onAfterRender(T,V,ae,j,te,Ce)}function vl(R){let V=0;for(const ae of R)ae.texture!==null&&V++;return V}function cs(R,V,ae){V.isScene!==!0&&(V=ke);const j=Ge.get(R),te=b.state.lights,Ce=b.state.shadowsArray,Ne=te.state.version,Re=fe.getParameters(R,te.state,Ce,V,ae,b.state.lightProbeGridArray),De=fe.getProgramCacheKey(Re);let Be=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;const Ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=O.get(R.envMap||j.environment,Ye),j.envMapRotation=j.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",ut),Be=new Map,j.programs=Be,j.programVariants=new Map);let et=Be.get(De);if(et!==void 0){if(j.currentProgram===et&&j.lightsStateVersion===Ne)return Ml(R,Re),et}else Re.uniforms=fe.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,ae,Re),R.onBeforeCompile(Re,T),et=fe.acquireProgram(Re,De),Be.set(De,et),j.uniforms=Re.uniforms;const Oe=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=ie.uniform),Ml(R,Re),j.needsLights=dh(R),j.lightsStateVersion=Ne,j.needsLights&&(Oe.ambientLightColor.value=te.state.ambient,Oe.lightProbe.value=te.state.probe,Oe.sunLights.value=te.state.sun,Oe.sunLightShadows.value=te.state.sunShadow,Oe.directionalLights.value=te.state.directional,Oe.directionalLightShadows.value=te.state.directionalShadow,Oe.spotLights.value=te.state.spot,Oe.spotLightShadows.value=te.state.spotShadow,Oe.rectAreaLights.value=te.state.rectArea,Oe.ltc_1.value=te.state.rectAreaLTC1,Oe.ltc_2.value=te.state.rectAreaLTC2,Oe.pointLights.value=te.state.point,Oe.pointLightShadows.value=te.state.pointShadow,Oe.hemisphereLights.value=te.state.hemi,Oe.sunShadowMatrix.value=te.state.sunShadowMatrix,Oe.sunShadowCascade.value=te.state.sunShadowCascade,Oe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Oe.spotLightMatrix.value=te.state.spotLightMatrix,Oe.spotLightMap.value=te.state.spotLightMap,Oe.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=vl(b.state.lightProbeGridArray),j.currentProgram=et,j.uniformsList=null,et}function ch(R,V,ae,j,te){const Ce=Ge.get(R),Ne=Ce.currentProgram.id+","+j+","+te;let Re=Ce.programVariants.get(Ne);return Re===void 0?(Re=cs(R,V,ae),Ce.programVariants.set(Ne,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=j,Ce.toneMapping=te),Re}function xl(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ml(R,V){const ae=Ge.get(R);ae.outputColorSpace=V.outputColorSpace,ae.batching=V.batching,ae.batchingColor=V.batchingColor,ae.instancing=V.instancing,ae.instancingColor=V.instancingColor,ae.instancingMorph=V.instancingMorph,ae.skinning=V.skinning,ae.morphTargets=V.morphTargets,ae.morphNormals=V.morphNormals,ae.morphColors=V.morphColors,ae.morphTargetsCount=V.morphTargetsCount,ae.numClippingPlanes=V.numClippingPlanes,ae.numIntersection=V.numClipIntersection,ae.vertexAlphas=V.vertexAlphas,ae.vertexTangents=V.vertexTangents,ae.toneMapping=V.toneMapping}function uh(R,V,ae,j,te){V.isScene!==!0&&(V=ke),Ve.resetTextureUnits();const Ce=V.fog,Ne=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Re=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:it.workingColorSpace,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Be=O.get(j.envMap||Ne,De),Ye=j.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,et=!!ae.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!ae.morphAttributes.position,tt=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color;let pt=Yn;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pt=T.toneMapping);const ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ot=ft!==void 0?ft.length:0,Fe=Ge.get(j),Gt=b.state.lights;if(le===!0&&(ce===!0||R!==k)){const _t=R===k&&j.id===P;ie.setState(j,R,_t)}let ot=!1,mi=!1;j.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Gt.state.version||te.isBatchedMesh&&Fe.batching===!1||!te.isBatchedMesh&&Fe.batching===!0||te.isBatchedMesh&&Fe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Fe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Fe.instancing===!1||!te.isInstancedMesh&&Fe.instancing===!0||te.isSkinnedMesh&&Fe.skinning===!1||!te.isSkinnedMesh&&Fe.skinning===!0||te.isInstancedMesh&&Fe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Fe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Fe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Fe.instancingMorph===!1&&te.morphTexture!==null||Fe.envMap!==Be||j.fog===!0&&Fe.fog!==Ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ie.numPlanes||Fe.numIntersection!==ie.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==et||Fe.morphTargets!==Oe||Fe.morphNormals!==tt||Fe.morphColors!==Mt||Fe.morphTargetsCount!==Ot||Fe.numLightProbeGrids!==vl(b.state.lightProbeGridArray)?ot=!0:(Fe.outputColorSpace!==Re||Fe.toneMapping!==pt)&&(mi=!0):(ot=!0,Fe.__version=j.version);let Ft=Fe.currentProgram;(ot===!0||mi===!0)&&(Ft=mi===!0?ch(j,V,te,Re,pt):cs(j,V,te),L&&j.isNodeMaterial&&L.onUpdateProgram(j,Ft,Fe));let $s=!1,Kn=!1,gi=!1;const st=Ft.getUniforms(),Pt=Fe.uniforms;if(Ae.useProgram(Ft.program)&&($s=!0,Kn=!0,gi=!0),j.id!==P&&(P=j.id,Kn=!0),$s||k!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(W,"projectionMatrix",R.projectionMatrix),st.setValue(W,"viewMatrix",R.matrixWorldInverse);const At=st.map.cameraPosition;At!==void 0&&At.setValue(W,Ie.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&st.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&st.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,Kn=!0,gi=!0)}if(Fe.needsLights&&(Gt.state.sunShadowMap.length>0&&st.setValue(W,"sunShadowMap",Gt.state.sunShadowMap,Ve),Gt.state.directionalShadowMap.length>0&&st.setValue(W,"directionalShadowMap",Gt.state.directionalShadowMap,Ve),Gt.state.spotShadowMap.length>0&&st.setValue(W,"spotShadowMap",Gt.state.spotShadowMap,Ve),Gt.state.pointShadowMap.length>0&&st.setValue(W,"pointShadowMap",Gt.state.pointShadowMap,Ve)),te.isSkinnedMesh){st.setOptional(W,te,"bindMatrix"),st.setOptional(W,te,"bindMatrixInverse");const _t=te.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(W,"boneTexture",_t.boneTexture,Ve))}te.isBatchedMesh&&(st.setOptional(W,te,"batchingTexture"),st.setValue(W,"batchingTexture",te._matricesTexture,Ve),st.setOptional(W,te,"batchingIdTexture"),st.setValue(W,"batchingIdTexture",te._indirectTexture,Ve),st.setOptional(W,te,"batchingColorTexture"),te._colorsTexture!==null&&st.setValue(W,"batchingColorTexture",te._colorsTexture,Ve));const dn=ae.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&oe.update(te,ae,Ft),(Kn||Fe.receiveShadow!==te.receiveShadow)&&(Fe.receiveShadow=te.receiveShadow,st.setValue(W,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(Pt.envMapIntensity.value=V.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=b_()),Kn){if(st.setValue(W,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&hh(Pt,gi),Ce&&j.fog===!0&&Z.refreshFogUniforms(Pt,Ce),Z.refreshMaterialUniforms(Pt,j,pe,Se,b.state.transmissionRenderTarget[R.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const _t=M;let At=0;for(const Un of b.state.lightProbeGridArray)Un.texture!==null&&(_t.textures[At]=Un.texture,_t.min[At]=Un.boundingBox.min,_t.max[At]=Un.boundingBox.max,_t.resolution[At]=Un.resolution,At++);for(const Un in _t)_t[Un].length=At;Pt.probesSH.value=_t.textures,Pt.probesMin.value=_t.min,Pt.probesMax.value=_t.max,Pt.probesResolution.value=_t.resolution}Lr.upload(W,xl(Fe),Pt,Ve)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Lr.upload(W,xl(Fe),Pt,Ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&st.setValue(W,"center",te.center),st.setValue(W,"modelViewMatrix",te.modelViewMatrix),st.setValue(W,"normalMatrix",te.normalMatrix),st.setValue(W,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){const _t=j.uniformsGroups;for(let At=0,Un=_t.length;At<Un;At++){const yl=_t[At];ze.update(yl,Ft),ze.bind(yl,Ft)}}return Ft}function hh(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function dh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,V,ae){const j=Ge.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=V,Ge.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ae,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ae=Ge.get(R);ae.__webglFramebuffer=V,ae.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ae=0){B=R,F=V,S=ae;let j=null,te=!1,Ce=!1;if(R){const Re=Ge.get(R);if(Re.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(W.FRAMEBUFFER,Re.__webglFramebuffer),G.copy(R.viewport),ee.copy(R.scissor),ge=R.scissorTest,Ae.viewport(G),Ae.scissor(ee),Ae.setScissorTest(ge),P=-1;return}else if(Re.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Re.__hasExternalTextures)Ve.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ye=R.depthTexture;if(Re.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const Be=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?j=Be[V][ae]:j=Be[V],te=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?j=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?j=Be[ae]:j=Be,G.copy(R.viewport),ee.copy(R.scissor),ge=R.scissorTest}else G.copy(X).multiplyScalar(pe).floor(),ee.copy(K).multiplyScalar(pe).floor(),ge=q;if(ae!==0&&(j=A),Ae.bindFramebuffer(W.FRAMEBUFFER,j)&&Ae.drawBuffers(R,j),Ae.viewport(G),Ae.scissor(ee),Ae.setScissorTest(ge),te){const Re=Ge.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,ae)}else if(Ce){const Re=V;for(let De=0;De<R.textures.length;De++){const Be=Ge.get(R.textures[De]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+De,Be.__webglTexture,ae,Re)}}else if(R!==null&&ae!==0){const Re=Ge.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Re.__webglTexture,ae)}P=-1};function Sl(R){const V=Ge.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=at.textureFormatReadable(R.format),V.__typeReadable=at.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ae,j,te,Ce,Ne,Re=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne],Array.isArray(De)&&(De=De[0])),De){Ae.bindFramebuffer(W.FRAMEBUFFER,De);try{const Be=R.textures[Re],Ye=Be.format,et=Be.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);const Oe=Sl(Be);if(Oe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&ae>=0&&ae<=R.height-te&&W.readPixels(V,ae,j,te,be.convert(Ye),be.convert(et),Ce)}finally{const Be=B!==null?Ge.get(B).__webglFramebuffer:null;Ae.bindFramebuffer(W.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,V,ae,j,te,Ce,Ne,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne],Array.isArray(De)&&(De=De[0])),De)if(V>=0&&V<=R.width-j&&ae>=0&&ae<=R.height-te){Ae.bindFramebuffer(W.FRAMEBUFFER,De);const Be=R.textures[Re],Ye=Be.format,et=Be.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);const Oe=Sl(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,tt),W.bufferData(W.PIXEL_PACK_BUFFER,Ce.byteLength,W.STREAM_READ),W.readPixels(V,ae,j,te,be.convert(Ye),be.convert(et),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Mt=B!==null?Ge.get(B).__webglFramebuffer:null;Ae.bindFramebuffer(W.FRAMEBUFFER,Mt);const pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Zh(W,pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,tt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(tt),W.deleteSync(pt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ae=0){const j=Math.pow(2,-ae),te=Math.floor(R.image.width*j),Ce=Math.floor(R.image.height*j),Ne=V!==null?V.x:0,Re=V!==null?V.y:0;Ve.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,Ne,Re,te,Ce),Ae.unbindTexture()},this.copyTextureToTexture=function(R,V,ae=null,j=null,te=0,Ce=0){let Ne,Re,De,Be,Ye,et,Oe,tt,Mt;const pt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(ae!==null)Ne=ae.max.x-ae.min.x,Re=ae.max.y-ae.min.y,De=ae.isBox3?ae.max.z-ae.min.z:1,Be=ae.min.x,Ye=ae.min.y,et=ae.isBox3?ae.min.z:0;else{const st=Math.pow(2,-te);Ne=Math.floor(pt.width*st),Re=Math.floor(pt.height*st),R.isDataArrayTexture?De=pt.depth:R.isData3DTexture?De=Math.floor(pt.depth*st):De=1,Be=0,Ye=0,et=0}j!==null?(Oe=j.x,tt=j.y,Mt=j.z):(Oe=0,tt=0,Mt=0);const ft=be.convert(V.format),Ot=be.convert(V.type);let Fe;V.isData3DTexture?(Ve.setTexture3D(V,0),Fe=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Fe=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Fe=W.TEXTURE_2D),Ae.activeTexture(W.TEXTURE0),Ae.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),Ae.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ae.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);const Gt=Ae.getParameter(W.UNPACK_ROW_LENGTH),ot=Ae.getParameter(W.UNPACK_IMAGE_HEIGHT),mi=Ae.getParameter(W.UNPACK_SKIP_PIXELS),Ft=Ae.getParameter(W.UNPACK_SKIP_ROWS),$s=Ae.getParameter(W.UNPACK_SKIP_IMAGES);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,pt.width),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pt.height),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,Be),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,Ye),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,et);const Kn=R.isDataArrayTexture||R.isData3DTexture,gi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const st=Ge.get(R),Pt=Ge.get(V),dn=Ge.get(st.__renderTarget),_t=Ge.get(Pt.__renderTarget);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<De;At++)Kn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,te,et+At),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,Ce,Mt+At)),W.blitFramebuffer(Be,Ye,Be+Ne,Ye+Re,Oe,tt,Oe+Ne,tt+Re,W.DEPTH_BUFFER_BIT,W.NEAREST);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(te!==0||R.isRenderTargetTexture||Ge.has(R)){const st=Ge.get(R),Pt=Ge.get(V);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,I),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,w);for(let dn=0;dn<De;dn++)Kn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.__webglTexture,te,et+dn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,st.__webglTexture,te),gi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pt.__webglTexture,Ce,Mt+dn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pt.__webglTexture,Ce),te!==0?W.blitFramebuffer(Be,Ye,Be+Ne,Ye+Re,Oe,tt,Oe+Ne,tt+Re,W.COLOR_BUFFER_BIT,W.NEAREST):gi?W.copyTexSubImage3D(Fe,Ce,Oe,tt,Mt+dn,Be,Ye,Ne,Re):W.copyTexSubImage2D(Fe,Ce,Oe,tt,Be,Ye,Ne,Re);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Fe,Ce,Oe,tt,Mt,Ne,Re,De,ft,Ot,pt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Fe,Ce,Oe,tt,Mt,Ne,Re,De,ft,pt.data):W.texSubImage3D(Fe,Ce,Oe,tt,Mt,Ne,Re,De,ft,Ot,pt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ce,Oe,tt,Ne,Re,ft,Ot,pt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ce,Oe,tt,pt.width,pt.height,ft,pt.data):W.texSubImage2D(W.TEXTURE_2D,Ce,Oe,tt,Ne,Re,ft,Ot,pt);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,Gt),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ot),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,mi),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,Ft),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,$s),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Fe),Ae.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){F=0,S=0,B=null,Ae.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Pc={type:"change"},al={type:"start"},Ku={type:"end"},Sr=new Qo,Lc=new En,w_=Math.cos(70*yi.DEG2RAD),yt=new H,Yt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ca=1e-6;class T_ extends Pf{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new on,this._lastTargetPosition=new H,this._quat=new on().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new H,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new H,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R_.bind(this),this._onPointerDown=A_.bind(this),this._onPointerUp=C_.bind(this),this._onContextMenu=O_.bind(this),this._onMouseWheel=D_.bind(this),this._onKeyDown=I_.bind(this),this._onTouchStart=N_.bind(this),this._onTouchMove=U_.bind(this),this._onMouseDown=P_.bind(this),this._onMouseMove=L_.bind(this),this._interceptControlDown=F_.bind(this),this._interceptControlUp=z_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pc),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yt:n>Math.PI&&(n-=Yt),s<-Math.PI?s+=Yt:s>Math.PI&&(s-=Yt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sr.origin.copy(this.object.position),Sr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sr.direction))<w_?this.object.lookAt(this.target):(Lc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sr.intersectPlane(Lc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ca||this._lastTargetPosition.distanceToSquared(this.target)>Ca?(this.dispatchEvent(Pc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function A_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function R_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function C_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ku),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function P_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=lt.DOLLY;break;case Ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}break;case Ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(al)}function L_(i){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function D_(i){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(i.preventDefault(),this.dispatchEvent(al),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ku))}function I_(i){this.enabled!==!1&&this._handleKeyDown(i)}function N_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(i),this.state=lt.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(i),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=lt.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(al)}function U_(i){switch(this._trackPointer(i),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=lt.NONE}}function O_(i){this.enabled!==!1&&i.preventDefault()}function F_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class B_ extends _u{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new hn;e.deleteAttribute("uv");const t=new bi({side:qt}),n=new bi,s=new Af(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Su(e,n,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new nt(e,Vi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new nt(e,Vi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new nt(e,Vi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new nt(e,Vi(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new nt(e,Vi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new nt(e,Vi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Vi(i){return new Nu({color:0,emissive:16777215,emissiveIntensity:i})}const _s=new H;function cn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;_s.copy(e),_s[n]=0,_s.normalize();const c=.5*a/(a+o),u=1-_s.angleTo(i)/l;return Math.sign(_s[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Vs extends hn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=h.length/6,y=new H,p=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/_)){case 0:y.set(1,0,0),f[v+0]=cn(y,c,"z","y",r,n),f[v+1]=1-cn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-cn(y,c,"z","y",r,n),f[v+1]=1-cn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-cn(y,c,"x","z",r,e),f[v+1]=cn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-cn(y,c,"x","z",r,e),f[v+1]=1-cn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-cn(y,c,"x","y",r,e),f[v+1]=1-cn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=cn(y,c,"x","y",r,e),f[v+1]=1-cn(y,c,"y","x",r,t);break}}static fromJSON(e){return new Vs(e.width,e.height,e.depth,e.segments,e.radius)}}const Xt=4.5;function Ci(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yr(i,e){const t=[...i];for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}const es=i=>6-Math.abs(7-i);function k_(i){const e=Ci(i),t=[],n=new Map,s=new Map;for(let b=-2;b<=2;b++)for(let g=-2;g<=2;g++)Math.abs(g+b)<=2&&t.push({q:g,r:b,x:Math.sqrt(3)*Xt*(g+b/2),z:1.5*Xt*b});const r=yr(["bosque","bosque","bosque","bosque","campo","campo","campo","campo","pradera","pradera","pradera","pradera","arcilla","arcilla","arcilla","montana","montana","montana","desierto"],e);t.forEach((b,g)=>b.type=r[g]);const a=t.filter(b=>b.type!=="desierto"),o=(b,g)=>b!==g&&Math.hypot(b.x-g.x,b.z-g.z)<Xt*1.8,l=[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12],c=b=>b.n===6||b.n===8;for(let b=0;b<5e3;b++){const g=yr(l,e);if(a.forEach((x,D)=>x.n=g[D]),!a.some(x=>c(x)&&a.some(D=>c(D)&&o(x,D))))break}for(const b of t){const g=[];for(let x=0;x<6;x++){const D=Math.PI/6+x*Math.PI/3,T=b.x+Xt*Math.cos(D),U=b.z+Xt*Math.sin(D),L=`${Math.round(T*20)},${Math.round(U*20)}`;n.has(L)||n.set(L,{key:L,x:T,z:U,tiles:[],edges:[]});const A=n.get(L);A.tiles.push(b),g.push(A)}for(let x=0;x<6;x++){const D=g[x],T=g[(x+1)%6],U=[D.key,T.key].sort().join("|");if(!s.has(U)){const L={a:D,b:T,count:0};s.set(U,L),D.edges.push(L),T.edges.push(L)}s.get(U).count++}}const u=[...n.values()],h=[...s.values()],d=h.filter(b=>b.count===1),f=[...new Set(d.flatMap(b=>[b.a,b.b]))].sort((b,g)=>Math.atan2(b.z,b.x)-Math.atan2(g.z,g.x)),_=yr(["3:1","3:1","3:1","3:1","madera","arcilla","lana","trigo","mineral"],e),y=[0,3,7,10,13,17,20,23,27].map((b,g)=>{const x=f[b],D=f[(b+1)%30],T=(x.x+D.x)/2,U=(x.z+D.z)/2,L=d.find(w=>w.a===x&&w.b===D||w.a===D&&w.b===x),A=x.tiles.find(w=>D.tiles.includes(w)),I=Math.hypot(T-A.x,U-A.z);return{kind:_[g],a:x,b:D,e:L,x:T+(T-A.x)/I*2.05,z:U+(U-A.z)/I*2.05}}),p=(b,g)=>b.a===g?b.b:b.a,m=[],v=[],C=b=>b.tiles.reduce((g,x)=>g+(x.n?es(x.n):0),0)+e()*5,M=u.map(b=>[C(b),b]).sort((b,g)=>g[0]-b[0]).map(b=>b[1]),N=b=>m.find(g=>g.v===b);for(const b of[0,1,2,3,3,2,1,0]){const g=M.find(x=>!N(x)&&!x.edges.some(D=>N(p(D,x))));m.push({v:g,player:b,city:!1})}for(const b of m){let g=b.v;for(let x=0,D=1+Math.floor(e()*2);x<D;x++){const T=yr(g.edges,e).find(U=>!v.some(L=>L.e===U)&&!N(p(U,g)));if(!T)break;v.push({e:T,player:b.player}),g=p(T,g)}}return m[0].city=!0,m[5].city=!0,{tiles:t,coast:f,ports:y,buildings:m,roads:v,vertices:u,edges:h}}function Io(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in h.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(h.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in h.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(h.morphAttributes[_]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Dc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][d]);const _=Dc(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Dc(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new un(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,f=u.count;d<f;d++)for(let _=0;_<t;_++){const y=u.getComponent(d,_);o.setComponent(d+h,_,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const G_={madera:"#2f6b4a",arcilla:"#c4573a",lana:"#8fb84a",trigo:"#e6ad2e",mineral:"#6d7f96"};function Ys(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Nd(n);return s.colorSpace=Kt,s.anisotropy=8,s}function br(i,e,t){i.beginPath(),e.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=t,i.fill()}function si(i,e,t,n,s){i.beginPath(),i.arc(e,t,n,0,7),i.fillStyle=s,i.fill()}function H_(i,e,t,n,s){if(i.save(),i.translate(t,n),i.scale(s/100,s/100),i.lineJoin=i.lineCap="round",e==="madera")for(const[r,a]of[[-6,22],[6,-16]])i.fillStyle="#8a5633",i.beginPath(),i.roundRect(r-42,a-17,84,34,17),i.fill(),i.fillStyle="#6b3f25",i.fillRect(r-26,a+5,46,4),i.fillRect(r-16,a-6,30,4),si(i,r+27,a,17,"#e9bf85"),si(i,r+27,a,10,"#c78f55"),si(i,r+27,a,4.5,"#e9bf85");else if(e==="arcilla")for(const[r,a]of[[-46,8],[2,8],[-22,-24]])i.fillStyle="#8f3523",i.beginPath(),i.roundRect(r,a,44,28,5),i.fill(),i.fillStyle="#d9694a",i.beginPath(),i.roundRect(r,a,44,21,5),i.fill(),i.fillStyle="#f0977a",i.fillRect(r+6,a+4,24,4);else if(e==="lana"){const r="#2b3336",a=[[-26,2,17],[-20,-15,16],[-2,-22,17],[16,-14,15],[20,4,15],[6,13,16],[-14,14,16],[-3,-3,22]];i.strokeStyle=r,i.lineWidth=9,i.lineCap="round";for(const o of[-22,-9,5,17])i.beginPath(),i.moveTo(o,20),i.lineTo(o,42),i.stroke();for(const[o,l,c]of a)si(i,o,l,c+4.5,r);for(const[o,l,c]of a)si(i,o,l,c,"#fffdf6");i.fillStyle=r;for(const[o,l,c]of[[18,-21,-.5],[47,-20,.5]])i.beginPath(),i.ellipse(o,l,10,5.5,c,0,7),i.fill();i.beginPath(),i.ellipse(33,-9,13,18,-.2,0,7),i.fill(),si(i,28,-13,3,"#fffdf6"),si(i,38,-14,3,"#fffdf6")}else if(e==="trigo"){for(const r of[-.42,0,.42]){i.save(),i.translate(0,42),i.rotate(r),i.strokeStyle="#a06a12",i.lineWidth=4,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-62),i.stroke();for(let a=0;a<4;a++)for(const o of[-1,1])i.beginPath(),i.ellipse(o*7,-42-a*12,5.5,9,o*.5,0,7),i.fillStyle=o>0?"#e0a01f":"#f9d565",i.fill();i.restore()}i.fillStyle="#b8452f",i.fillRect(-11,18,22,8)}else br(i,[[-44,24],[-34,-12],[-6,-36],[28,-26],[46,8],[34,30],[-20,36]],"#6a7b92"),br(i,[[-34,-12],[-6,-36],[4,-6],[-14,12]],"#c3cedb"),br(i,[[-6,-36],[28,-26],[4,-6]],"#93a3b8"),br(i,[[4,-6],[28,-26],[46,8],[34,30],[8,16]],"#4b5b72");i.restore()}const V_=(i,e,t)=>Ys(128,128,n=>{n.fillStyle=e,n.fillRect(0,0,128,128);const s=34,r=64,a=94;({1:[[r,r]],2:[[s,s],[a,a]],3:[[s,s],[r,r],[a,a]],4:[[s,s],[a,s],[s,a],[a,a]],5:[[s,s],[a,s],[r,r],[s,a],[a,a]],6:[[s,s],[a,s],[s,r],[a,r],[s,a],[a,a]]})[i].forEach(([l,c])=>si(n,l,c,12,t))}),W_=()=>{const i=Ys(256,256,e=>{const t=Ci(9);e.fillStyle="#888",e.fillRect(0,0,256,256);for(let n=0;n<260;n++)e.fillStyle=t()>.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.fillRect(t()*256-60,t()*256,60+t()*200,1+t()*1.5)});return i.colorSpace=An,i.wrapS=i.wrapT=Or,i.repeat.set(.4,.4),i},X_=""+new URL("agua-relieve-U0oc2ZHq.webp",import.meta.url).href,q_=""+new URL("agua-CSphSDov.webp",import.meta.url).href,Y_=""+new URL("carta-abundancia-Hx5WddMu.webp",import.meta.url).href,Z_=""+new URL("carta-arcilla-PngoZqO0.webp",import.meta.url).href,$_=""+new URL("carta-caballero-DBtFxG8a.webp",import.meta.url).href,K_=""+new URL("carta-caminos-DaPxu2de.webp",import.meta.url).href,J_=""+new URL("carta-dorso-shM8tRdC.webp",import.meta.url).href,Q_=""+new URL("carta-lana-D7IkoXtL.webp",import.meta.url).href,j_=""+new URL("carta-madera-CtiB5wQ3.webp",import.meta.url).href,ev=""+new URL("carta-mineral-C6UBDG68.webp",import.meta.url).href,tv=""+new URL("carta-monopolio-Deax6oxD.webp",import.meta.url).href,nv=""+new URL("carta-punto-DElF1JM6.webp",import.meta.url).href,iv=""+new URL("carta-trigo-eLQ49JBT.webp",import.meta.url).href,sv=""+new URL("costos-0-3RU2LXJZ.webp",import.meta.url).href,rv=""+new URL("costos-1-BFC2d45P.webp",import.meta.url).href,av=""+new URL("costos-2-Chs7UZTb.webp",import.meta.url).href,ov=""+new URL("costos-3-BXinvfRj.webp",import.meta.url).href,lv=""+new URL("madera-c-DsjLrV6M.webp",import.meta.url).href,cv=""+new URL("madera-g-BJ7AtrWF.webp",import.meta.url).href,uv=""+new URL("premio-army-Lbnw1O_r.webp",import.meta.url).href,hv=""+new URL("premio-road-CdHScYK0.webp",import.meta.url).href,dv=""+new URL("truco-10b-By2AFT35.webp",import.meta.url).href,fv=""+new URL("truco-10c-DYP-O3Jg.webp",import.meta.url).href,pv=""+new URL("truco-10e-BJ5JaKWR.webp",import.meta.url).href,mv=""+new URL("truco-10o-hJUACXgt.webp",import.meta.url).href,gv=""+new URL("truco-11b-BvGhV2oZ.webp",import.meta.url).href,_v=""+new URL("truco-11c-AXy0zMtG.webp",import.meta.url).href,vv=""+new URL("truco-11e-T9eryzjA.webp",import.meta.url).href,xv=""+new URL("truco-11o-Chks3szY.webp",import.meta.url).href,Mv=""+new URL("truco-12b-Cl-N53Ph.webp",import.meta.url).href,Sv=""+new URL("truco-12c-BDfTBTcB.webp",import.meta.url).href,yv=""+new URL("truco-12e-Uo4tucDK.webp",import.meta.url).href,bv=""+new URL("truco-12o-D7W3eEhd.webp",import.meta.url).href,Ev=""+new URL("truco-1b-CvmBuJhP.webp",import.meta.url).href,wv=""+new URL("truco-1c-BQQL4sxv.webp",import.meta.url).href,Tv=""+new URL("truco-1e-DEC0XnYW.webp",import.meta.url).href,Av=""+new URL("truco-1o-ChoTvS68.webp",import.meta.url).href,Rv=""+new URL("truco-2b-DDR4bV3y.webp",import.meta.url).href,Cv=""+new URL("truco-2c-hcNfQmm1.webp",import.meta.url).href,Pv=""+new URL("truco-2e-Bd7gZ-U1.webp",import.meta.url).href,Lv=""+new URL("truco-2o-DQu0U32H.webp",import.meta.url).href,Dv=""+new URL("truco-3b-B3pa5eiz.webp",import.meta.url).href,Iv=""+new URL("truco-3c-DlTjjJNr.webp",import.meta.url).href,Nv=""+new URL("truco-3e-Df_AS_Jv.webp",import.meta.url).href,Uv=""+new URL("truco-3o-Cxonhz_R.webp",import.meta.url).href,Ov=""+new URL("truco-4b-DnXcoY3b.webp",import.meta.url).href,Fv=""+new URL("truco-4c-BFhcJknt.webp",import.meta.url).href,zv=""+new URL("truco-4e-D-oZKSmq.webp",import.meta.url).href,Bv=""+new URL("truco-4o-aIegRunQ.webp",import.meta.url).href,kv=""+new URL("truco-5b-rV2ZbKb_.webp",import.meta.url).href,Gv=""+new URL("truco-5c-DUPufICr.webp",import.meta.url).href,Hv=""+new URL("truco-5e-nkZ9s8eA.webp",import.meta.url).href,Vv=""+new URL("truco-5o-DJtGJAUY.webp",import.meta.url).href,Wv=""+new URL("truco-6b-Cp6dqVH7.webp",import.meta.url).href,Xv=""+new URL("truco-6c-CkYcw5SY.webp",import.meta.url).href,qv=""+new URL("truco-6e-xc7TVQb7.webp",import.meta.url).href,Yv=""+new URL("truco-6o-BbMoMw5N.webp",import.meta.url).href,Zv=""+new URL("truco-7b-Cfm3IKqg.webp",import.meta.url).href,$v=""+new URL("truco-7c-DIHnr8JU.webp",import.meta.url).href,Kv=""+new URL("truco-7e-1beCJsMn.webp",import.meta.url).href,Jv=""+new URL("truco-7o-o6hLeRUb.webp",import.meta.url).href,Qv=""+new URL("truco-dorso-4B1idc5P.webp",import.meta.url).href,jv=Object.assign({"./baked/agua-relieve.webp":X_,"./baked/agua.webp":q_,"./baked/carta-abundancia.webp":Y_,"./baked/carta-arcilla.webp":Z_,"./baked/carta-caballero.webp":$_,"./baked/carta-caminos.webp":K_,"./baked/carta-dorso.webp":J_,"./baked/carta-lana.webp":Q_,"./baked/carta-madera.webp":j_,"./baked/carta-mineral.webp":ev,"./baked/carta-monopolio.webp":tv,"./baked/carta-punto.webp":nv,"./baked/carta-trigo.webp":iv,"./baked/costos-0.webp":sv,"./baked/costos-1.webp":rv,"./baked/costos-2.webp":av,"./baked/costos-3.webp":ov,"./baked/madera-c.webp":lv,"./baked/madera-g.webp":cv,"./baked/premio-army.webp":uv,"./baked/premio-road.webp":hv,"./baked/truco-10b.webp":dv,"./baked/truco-10c.webp":fv,"./baked/truco-10e.webp":pv,"./baked/truco-10o.webp":mv,"./baked/truco-11b.webp":gv,"./baked/truco-11c.webp":_v,"./baked/truco-11e.webp":vv,"./baked/truco-11o.webp":xv,"./baked/truco-12b.webp":Mv,"./baked/truco-12c.webp":Sv,"./baked/truco-12e.webp":yv,"./baked/truco-12o.webp":bv,"./baked/truco-1b.webp":Ev,"./baked/truco-1c.webp":wv,"./baked/truco-1e.webp":Tv,"./baked/truco-1o.webp":Av,"./baked/truco-2b.webp":Rv,"./baked/truco-2c.webp":Cv,"./baked/truco-2e.webp":Pv,"./baked/truco-2o.webp":Lv,"./baked/truco-3b.webp":Dv,"./baked/truco-3c.webp":Iv,"./baked/truco-3e.webp":Nv,"./baked/truco-3o.webp":Uv,"./baked/truco-4b.webp":Ov,"./baked/truco-4c.webp":Fv,"./baked/truco-4e.webp":zv,"./baked/truco-4o.webp":Bv,"./baked/truco-5b.webp":kv,"./baked/truco-5c.webp":Gv,"./baked/truco-5e.webp":Hv,"./baked/truco-5o.webp":Vv,"./baked/truco-6b.webp":Wv,"./baked/truco-6c.webp":Xv,"./baked/truco-6e.webp":qv,"./baked/truco-6o.webp":Yv,"./baked/truco-7b.webp":Zv,"./baked/truco-7c.webp":$v,"./baked/truco-7e.webp":Kv,"./baked/truco-7o.webp":Jv,"./baked/truco-dorso.webp":Qv}),Pa={},ex=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)||/iP(hone|ad|od)/.test(navigator.userAgent),Ju=!ex&&typeof createImageBitmap=="function",Qu=async(i,e=2)=>{if(Ju)try{return await createImageBitmap(await(await fetch(i)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}const t=new Image;t.decoding="async",t.src=i;try{return await t.decode(),t}catch(n){if(!e)throw n;return await new Promise(s=>setTimeout(s,500)),Qu(i,e-1)}};function hi(i){if(Pa[i])return Pa[i];const e=Pa[i]=new It;return e.colorSpace=Kt,e.anisotropy=8,e.userData.ready=Qu(jv[`./baked/${i}.webp`]).then(t=>{e.image=t,e.flipY=!(Ju&&t instanceof ImageBitmap),e.needsUpdate=!0,e.userData.done=!0}),e.userData.ready.catch(()=>{}),e}function Vr(i,e=()=>{}){let t=0;return Promise.all(i.map(n=>hi(n).userData.ready.then(()=>e(++t/i.length))))}const tx=`#include <lights_fragment_begin>
  vec3 side = transformDirectionByInverseViewMatrix( geometryNormal, viewMatrix ), part = side * side;
  irradiance += part.x * ( side.x > 0.0 ? 0.95 : 0.78 ) + part.y * ( side.y > 0.0 ? 1.7 : 0.55 ) + part.z * ( side.z > 0.0 ? 1.76 : 0.7 );`,nx=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",tx)};function Qt(i){const e=new Nu(i);return e.onBeforeCompile=nx,e}const Ls=je,ix="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",Dr=Ls.shadowmap_pars_fragment.indexOf(ix),Ic=Ls.shadowmap_pars_fragment.indexOf(") * 0.2;",Dr);if(Dr>0&&Ic>Dr){const i=(e,t)=>`texture( shadowMap, vec3( shadowCoord.xy + vec2( ${e}, ${t} ) * radius, shadowCoord.z ) )`;Ls.shadowmap_pars_fragment=`${Ls.shadowmap_pars_fragment.slice(0,Dr)}shadow = ( ${i("-1.0","-1.0")} + ${i("1.0","-1.0")} + ${i("-1.0","1.0")} + ${i("1.0","1.0")} ) * 0.25;${Ls.shadowmap_pars_fragment.slice(Ic+8)}`}else console.warn("Cambió el sombreado de three: revisar src/matte.js");const sx=["#0f8f8a","#ee6a4d","#6f3b72","#e2a51f"],Rn=.24,ni={w:5.4,h:8};function rx(i,e){const t=e?1.2:1,n=e?1.3:1,s=new Pn,r=[],a=[],o=[],l=[],c=Qt({color:"#b9ab92"}),u=Qt({color:"#e6e3d6"}),h=W_(),d=de=>new Co({color:de,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,bumpMap:h,bumpScale:.22}),f=sx.map(d),_=(de,X,K)=>{const q=hi(de);return q.repeat.set(1/X,1/K),q.offset.set(.5,.5),Qt({map:q,color:"#d3c9b6"})};function y(de,X,K=s){return de.traverse(q=>{q.isMesh&&(q.castShadow=q.receiveShadow=!0)}),X&&(de.userData.info=X,r.push(de)),K.add(de),de}const p=de=>(de.userData.home={x:de.position.x,y:de.position.y,z:de.position.z,ry:de.rotation.y},de);function m(de,X,K=.045){const q=new as(new zs(de),{depth:X-K*2,bevelSize:K,bevelThickness:K,bevelOffset:-K,bevelSegments:2});return q.translate(0,0,K),q.rotateX(-Math.PI/2),q}const v=de=>[...Array(6)].map((X,K)=>{const q=Math.PI/6+K*Math.PI/3;return new me(de*Math.cos(q),de*Math.sin(q))}),C=Xt*5.5,M=C*Math.cos(Math.PI/6),N=i.coast.map(de=>({a:(Math.atan2(-de.z,de.x)+Math.PI*2)%(Math.PI*2),p:new me(de.x,-de.z)}));for(let de=0;de<6;de++){const X=Math.PI/6+de*Math.PI/3,K=X+Math.PI/3,q=(X+K)/2,Y=(ce,_e)=>new me(ce*Math.cos(_e),ce*Math.sin(_e)),re=N.map(ce=>({p:ce.p,a:ce.a<X-.001?ce.a+Math.PI*2:ce.a})).filter(ce=>ce.a<=K+.001).sort((ce,_e)=>_e.a-ce.a).map(ce=>ce.p),le=new nt(m([Y(M,X),Y(C,q),Y(M,K),...re],Rn),[c,c]);y(le).renderOrder=6}const b=new ci(1.05,1.05,.12,48);b.rotateY(Math.PI/2);for(const de of i.ports){const X=new nt(b,c);X.position.set(de.x,Rn+.06,de.z),y(X,{kind:"port",port:de.kind})}const g=m(v(Xt-.035),Rn),x=new ci(1.32,1.32,.22,6);x.rotateY(Math.PI/2);for(const de of i.tiles){const X=new Pn;if(X.position.set(de.x,0,de.z),X.userData.tile=de,y(new nt(g,[c,c]),{kind:"tile",type:de.type,n:de.n},X).renderOrder=5,de.n){const K=new nt(x,c);K.position.y=Rn+(e?.3:.11),K.scale.setScalar(n),y(K,{kind:"token",n:de.n},X),o.push(K)}s.add(X),a.push(X)}const D=(de,X)=>{const K=new as(new zs(de.map(q=>new me(...q))),{depth:X-.12,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:3});return K.translate(0,0,-(X-.12)/2),K},T=D([[-.72,0],[.72,0],[.72,.78],[.42,.98],[.42,1.36],[.12,1.36],[.12,1.18],[-.3,1.46],[-.72,.98]],1.1),U=D([[-1.2,0],[1.2,0],[1.2,.95],[.66,1.4],[.02,.98],[.02,1.95],[-.32,1.95],[-.32,1.72],[-.86,1.72],[-.86,1.95],[-1.2,1.95]],1.15),L=new Vs(2.85,.52,.56,4,.14),A=(de,X,K,q,Y,re,le)=>{const ce=new nt(de,f[X]);return ce.position.set(q,Y,re),ce.rotation.y=le,ce.scale.setScalar(t),y(ce,{kind:K,player:X})},I=Ci(31),w=new nt(new Zr([[0,0],[.82,0],[.86,.1],[.8,.24],[.56,.6],[.42,1.25],[.4,1.5],[.98,1.6],[1.02,1.68],[.96,1.75],[.52,1.82],[.46,2.25],[.34,2.4],[0,2.44]].map(de=>new me(...de)),56),d("#2b2f33"));w.scale.setScalar(t),y(w,{kind:"robber"});const F=(de,X,K=.35)=>{const q=[];for(const[Y,re,le]of[[de/2-K,X/2-K,0],[-de/2+K,X/2-K,1],[-de/2+K,-X/2+K,2],[de/2-K,-X/2+K,3]])for(let ce=0;ce<=6;ce++){const _e=(le+ce/6)*Math.PI/2;q.push(new me(Y+K*Math.cos(_e),re+K*Math.sin(_e)))}return q},S=m(F(ni.w,ni.h),.05,.008),B=Object.fromEntries(Object.keys(G_).map(de=>[de,_(`carta-${de}`,ni.w,ni.h)])),P={};function k(de,X,K,q,Y){P[Y.res||"dev"]={x:K,y:X*.056+.03,z:q,ry:0};const re=new Pn,le=[];for(let ce=0;ce<X;ce++){const _e=new nt(S,[de,u]);_e.position.set((I()-.5)*.14,ce*.056,(I()-.5)*.14),_e.rotation.y=(I()-.5)*.03,ce===X-1?re.add(_e):(_e.updateMatrix(),le.push(S.clone().applyMatrix4(_e.matrix)))}return re.add(new nt(Io(le),u)),re.position.set(K,0,q),y(re,Y)}Object.keys(B).forEach((de,X)=>k(B[de],14,-40+X%2*6.6,-12+Math.floor(X/2)*9.4,{kind:"deck",res:de}));const G=_("carta-dorso",ni.w,ni.h);k(G,18,40,-12,{kind:"dev"});const ee={},ge=m(F(6.6,8),.12,.02);for(const[de,X]of[["road",-3.4],["army",5.2]]){const K=new nt(ge,[_(`premio-${de}`,6.6,8),c]);K.position.set(40,0,X),K.rotation.y=(I()-.5)*.08,y(K,{kind:"award",which:de}),ee[de]=p(K)}const J=(de,X,K)=>{const q=y(new nt(S,[de,u]),K),Y=P[X];return q.position.set(Y.x,Y.y,Y.z),q.visible=!1,p(q)},xe={},he={};for(const de of Object.keys(B))xe[de]=[...Array(5)].map(()=>J(B[de],de,{kind:"hand"}));xe.dev=[J(G,"dev",{kind:"dev"})];for(const[de,X]of[["caballero",3],["punto",1],["caminos",1],["abundancia",1],["monopolio",1]]){const K=_(`carta-${de}`,ni.w,ni.h);he[de]=[...Array(X)].map(()=>J(K,"dev",{kind:"dev"}))}const Se=[],pe=m(F(6.4,8),.1,.02);[[-26,30,0],[26,30,0],[26,-30,Math.PI],[-26,-30,Math.PI]].forEach(([de,X,K],q)=>{const Y=(Te,ke)=>K?[de-Te,X-ke]:[de+Te,X+ke],re=()=>(I()-.5)*.1,le=Se[q]={road:[],town:[],city:[]};for(let Te=0;Te<15;Te++){const[ke,He]=Y(-1.6+Te*.86,3.4);le.road.push(p(A(L,q,"road",ke,.26,He,Math.PI/2+re())))}for(let Te=0;Te<5;Te++){const[ke,He]=Y(-1.2+Te*2.1,-.6);le.town.push(p(A(T,q,"town",ke,0,He,K+re())))}for(let Te=0;Te<4;Te++){const[ke,He]=Y(-.8+Te*3,-3.4);le.city.push(p(A(U,q,"city",ke,0,He,K+re())))}const ce=new nt(pe,[_(`costos-${q}`,6.4,8),c]),[_e,Ie]=Y(-7,.6);ce.position.set(_e,0,Ie),ce.rotation.y=K+re()*.6,y(ce,{kind:"cost"})});const ve=new Vs(1.7,1.7,1.7,5,.24);return[["#f4efe0",ax],["#c93c2b","#fff4e2"]].forEach(([de,X],K)=>{const q=new nt(ve,[3,4,1,6,2,5].map(re=>new Co({map:V_(re,de,X),roughness:.6,specularIntensity:.25}))),Y=e?1.5:1.4;q.position.set(38.6+K*3.4,.85*Y,12.5+K*1.1),q.rotation.y=.3+K*.7,q.scale.setScalar(Y),l.push(y(q,{kind:"dice"}))}),{root:s,picks:r,tiles:a,tokens:o,dice:l,robber:w,pool:Se,cards:xe,devs:he,awards:ee,deckTop:P,tokenScale:n}}const ax="#1d2b2a",Er=new H(1,0,0),Nc=new H(0,0,1),ox={1:[Er,0],6:[Er,Math.PI],3:[Nc,Math.PI/2],4:[Nc,-Math.PI/2],2:[Er,-Math.PI/2],5:[Er,Math.PI/2]};function Uc(i,e){return new on().setFromAxisAngle(new H(0,1,0),e).multiply(new on().setFromAxisAngle(...ox[i]))}const La=["madera","arcilla","lana","trigo","mineral","dev"],lx=.21,Da=i=>1-Math.pow(1-i,3),ju={wide:{hand:59.5,dice:{x:-1.8,z:25.2,gap:3.6,dz:0},diceShot:{x:0,z:25.4,w:25,h:12,phi:.42},road:{x:-11.9,z:27.2},roadShow:{x:-11.9,z:27.2},army:{x:11.9,z:27.2},armyShow:{x:11.9,z:27.2}},small:{hand:53.5,dice:{x:13.7,z:21.6,gap:2.4,dz:-2.6},diceShot:{x:14.6,z:20.4,w:15,h:12,phi:.38,m:{x:14.6,z:20.4,w:15,h:12,phi:.38}},road:{x:-18.8,z:18.6},roadShow:{x:0,z:26.6},army:{x:18.8,z:-18.6},armyShow:{x:0,z:36.4}}},eh=(i,e,t)=>{if(!t)return{x:(i-(e-1)/2)*6.1,z:33.5};const n=Math.floor(i/3),s=Math.min(3,e-n*3);return{x:(i%3-(s-1)/2)*6.1,z:27.5+n*8.8}};function cx({set:i,tween:e,shades:t,small:n}){const s=ju[n?"small":"wide"],r=new Map,a=[];let o=[],l=[];function c(D,T,{ms:U=620,delay:L=0,arc:A=3.2,hide:I=!1,quat:w=null}={}){const F=D.userData,S=F.moveId=(F.moveId||0)+1;F.liftId=(F.liftId||0)+1,F.baseY=T.y;const B=D.position.clone(),P=D.rotation.y,k=Math.hypot(T.x-B.x,T.z-B.z);if(k<.02&&Math.abs(T.y-B.y)<.02&&!w)return D.rotation.y=T.ry,I&&(D.visible=!1),t.drop(D),Promise.resolve();t.lift(D);const G=Math.atan2(Math.sin(T.ry-P),Math.cos(T.ry-P)),ee=Math.min(A,.5+k*.25);return e(U,ge=>{if(F.moveId!==S)return;const J=Da(ge);D.position.set(B.x+(T.x-B.x)*J,B.y+(T.y-B.y)*J+Math.sin(J*Math.PI)*ee,B.z+(T.z-B.z)*J),w||(D.rotation.y=P+G*J),ge===1&&(I&&(D.visible=!1),t.drop(D))},L,"light")}function u(D,T,U,{ms:L=900,delay:A=0,out:I=!1}={}){const w=D.userData,F=w.moveId=(w.moveId||0)+1;w.liftId=(w.liftId||0)+1,w.baseY=(I?U:T).y;const S={x:T.x-Math.sin(-T.ry)*20,z:T.z+Math.cos(T.ry)*20};return t.lift(D),e(L,B=>{if(w.moveId!==F)return;const P=I?1-(B<.5?2*B*B:1-2*(1-B)**2):1-(1-B)**2.4,k=1-P,G=Math.min(1,P/.7);D.position.set(k*k*U.x+2*P*k*S.x+P*P*T.x,U.y+(T.y-U.y)*G+Math.sin(G*Math.PI)*6,k*k*U.z+2*P*k*S.z+P*P*T.z),D.rotation.y=U.ry+(T.ry-U.ry)*G,B===1&&(I&&(D.visible=!1),t.drop(D))},A,"light")}function h(D,T){const U=D.userData,L=U.moveId=(U.moveId||0)+1,A=D.position.clone(),I=D.rotation.y,w=T.y<A.y;if(U.liftId=(U.liftId||0)+1,U.baseY=T.y,Math.hypot(T.x-A.x,T.z-A.z)<.02&&Math.abs(T.y-A.y)<.002){D.rotation.y=T.ry,t.drop(D);return}t.lift(D),e(850,F=>{if(U.moveId!==L)return;const S=Da(Math.min(1,F/.6)),B=w?Math.max(0,(F-.6)/.4):Math.min(1,F/.25);D.position.set(A.x+(T.x-A.x)*S,A.y+(T.y-A.y)*B,A.z+(T.z-A.z)*S),D.rotation.y=I+(T.ry-I)*S,F===1&&t.drop(D)},0,"light")}const d=D=>{let T=7;for(const U of D)T=T*31+U.charCodeAt(0)|0;return(T&255)/255-.5};function f(D){const T=new Map;for(const[L,A,I]of D.builds){const w=I?"city":"town",F=`${w}${L}:${A.key}`;T.set(F,{player:L,kind:w,to:{x:A.x,y:Rn,z:A.z,ry:d(F)*.7}})}for(const[L,A]of D.roads){const I=`road${L}:${A.a.key}|${A.b.key}`;T.set(I,{player:L,kind:"road",to:{x:(A.a.x+A.b.x)/2,y:Rn+.26,z:(A.a.z+A.b.z)/2,ry:-Math.atan2(A.b.z-A.a.z,A.b.x-A.a.x)+d(I)*.05}})}for(const[L,A]of r)T.has(L)||(c(A,A.userData.home),A.userData.busy=!1,r.delete(L));let U=0;for(const[L,A]of T){if(r.has(L))continue;const I=i.pool[A.player][A.kind].findLast(w=>!w.userData.busy);I&&(I.userData.busy=!0,r.set(L,I),c(I,A.to,{delay:U++*90}))}}function _(D,T){const U={};for(const w of D)U[w]=(U[w]||0)+1;let L=0;for(const w of[...a]){if(U[w.res]>0){U[w.res]--;continue}a.splice(a.indexOf(w),1),w.mesh.userData.busy=!1,u(w.mesh,{x:w.mesh.position.x,y:w.mesh.position.y,z:w.mesh.position.z,ry:w.mesh.rotation.y},w.mesh.userData.home,{out:!0,delay:L++*90})}const A=new Set;for(const w of La)for(let F=U[w]||0;F>0;F--){const S=i.cards[w].find(k=>!k.userData.busy);if(!S)continue;const B=T?.[w]||S.userData.home;S.userData.busy=!0,S.visible=!0,S.userData.moveId=(S.userData.moveId||0)+1,S.position.set(B.x,Math.max(B.y??0,.6),B.z);const P={res:w,mesh:S,away:{x:B.x,y:S.position.y,z:B.z,ry:0}};a.push(P),A.add(P)}a.sort((w,F)=>La.indexOf(w.res)-La.indexOf(F.res));let I=0;a.forEach((w,F)=>{const S=(F-(a.length-1)/2)*Math.min(.13,.8/a.length),B={x:Math.sin(S)*26,y:.02+F*.058,z:s.hand-Math.cos(S)*26,ry:-S};A.has(w)?u(w.mesh,B,w.away,{delay:I++*170}):h(w.mesh,B)})}function y(D){const T=[],U=D.length;D.forEach((L,A)=>{const I=i.devs[L].find(w=>!T.includes(w));T.push(I),I.visible=!0,c(I,{...eh(A,U,n),y:.03,ry:0},{delay:A*110,ms:750,arc:6})});for(const L of o)T.includes(L)||c(L,L.userData.home,{hide:!0,arc:5});o=T}const p=D=>({center:{x:s.dice.x+D*s.dice.gap,z:s.dice.z+D*s.dice.dz},side:{x:38.6+D*3.4,z:12.5+D}}),m=.85*i.dice[0].scale.x;function v({at:D,vals:T}){i.dice.forEach((U,L)=>{const A=p(L)[D];U.userData.at!==D&&(U.userData.at=D,c(U,{...A,y:m,ry:0},{quat:!0})),U.quaternion.copy(Uc(T[L],.35+L*.6))})}function C(D,T,{ms:U=1250,src:L}={}){const A={x:(p(0)[T].x+p(1)[T].x)/2,z:(p(0)[T].z+p(1)[T].z)/2},I=L||{x:A.x-6,z:A.z+9},w=Math.hypot(I.x-A.x,I.z-A.z)||1,F=(I.x-A.x)/w,S=(I.z-A.z)/w;return Promise.all(i.dice.map((B,P)=>{const k=B.userData,G=k.moveId=(k.moveId||0)+1,ee=p(P)[T],ge={x:ee.x+F*9,z:ee.z+S*9};k.at=T,t.lift(B);const J=Uc(D[P],.35+P*.6),xe=new on,he=new H(.7+Math.random()*.4,Math.random()*.3,-.6+Math.random()*.4).normalize();return e(U,Se=>{if(k.moveId!==G)return;const pe=1-Math.pow(1-Se,2.4),ve=Math.abs(Math.sin(Math.pow(Se,.75)*Math.PI*2.5))*Math.pow(1-Se,1.4)*6;B.position.set(ge.x+(ee.x-ge.x)*pe,m+ve+(1-pe)*2.5+Math.sin(Math.min(1,(1-pe)*1.2)*Math.PI)*.6,ge.z+(ee.z-ge.z)*pe),B.quaternion.copy(xe.setFromAxisAngle(he,(1-pe)*14)).multiply(J),Se===1&&(B.quaternion.copy(J),t.drop(B))},P*70,"light")}))}function M(D=[]){const T=i.tiles.filter(U=>D.includes(U.userData.tile)&&U.children[1]).map(U=>U.children[1]);for(const[U,L]of[[l.filter(A=>!T.includes(A)),0],[T.filter(A=>!l.includes(A)),1]])for(const A of U){const I=A.userData,w=I.moveId=(I.moveId||0)+1,F=A.position.y,S=A.scale.x,B=i.tokenScale*(1+L*(n?.35:.55));t.lift(A),e(420,P=>{if(I.moveId===w){const k=Da(P);A.position.y=F+(Rn+(n?.3:.11)+L*1.5-F)*k,A.scale.setScalar(S+(B-S)*k),P===1&&t.drop(A)}},0,"light")}l=T}function N(D,{from:T}={}){f(D),_(D.hand,T),y(D.shown),v(D.dice);const U=D.robber;c(i.robber,{x:U.x,y:Rn+(U.n?lx*i.tokenScale+(n?.19:0):0),z:U.z,ry:0},{arc:6,ms:800});for(const[L,A]of Object.entries(i.awards))c(A,D.awards[L]?{...s[D.awards[L]==="show"?`${L}Show`:L],y:0,ry:0}:A.userData.home,{arc:5,ms:800})}const b=()=>a.map((D,T)=>{const U=(T-(a.length-1)/2)*Math.min(.13,.8/a.length),L=26+(T%2?-1.8:1.8);return{res:D.res,pos:{x:Math.sin(U)*L,y:.5,z:s.hand-Math.cos(U)*L}}});function g(){let D=0;for(const[T,U]of r)if(/^(town|city)0/.test(T)){const L=U.userData.moveId;t.lift(U),e(1500,A=>{A===1&&t.drop(U),U.userData.moveId===L&&(U.position.y=Rn+Math.abs(Math.sin(A*Math.PI*3))*(1-A)*4.5)},D++*140,"light")}}const x={shot:s.diceShot,sum:(D,T)=>({pos:{x:(p(0).center.x+p(1).center.x)/2,y:1,z:Math.min(p(0).center.z,p(1).center.z)-4},text:`${T?`${T}: `:""}${D[0]} + ${D[1]} = ${D[0]+D[1]}`,sum:!0})};return{apply:N,dice:x,roll:C,raise:M,move:c,handSpots:b,cheer:g}}const Si=(i,e)=>i.a===e?i.b:i.a,Ia=(i,e)=>i.edges.find(t=>Si(t,i)===e),ux=(i,...e)=>e.every(t=>i.tiles.some(n=>n.type===t));function hx(i){const e=i.buildings.filter(w=>w.player===0).map(w=>w.v),t=e.find(w=>ux(w,"bosque","campo","pradera")),n=e.find(w=>w!==t),s=i.ports.find(w=>w.kind==="arcilla"),r=[s.a,s.b].find(w=>Ia(t,w)),a=r===s.a?s.b:s.a,o=w=>i.roads.find(F=>F.e.a===w||F.e.b===w).e,l=i.buildings.filter(w=>w.player!==0).map(w=>({player:w.player,v:w.v,e:o(w.v)})),c=[3,2,1].map(w=>l.slice(0,3).find(F=>F.player===w)),u=[1,2,3].map(w=>l.slice(3).find(F=>F.player===w)),h=new Set([...l.map(w=>w.v),t,n,a]),d=new Set(l.map(w=>w.e)),f=w=>!h.has(w)&&!w.edges.some(F=>h.has(Si(F,w)));let _=null;(function w(F,S){if(!_){if(S.length===3){f(F)&&(_=S);return}for(const B of F.edges){const P=Si(B,F);S.includes(B)||d.has(B)||h.has(P)||P===r||w(P,[...S,B])}}})(t,[]);let y=t;_?.forEach(w=>y=Si(w,y));const p=w=>w.tiles.reduce((F,S)=>F+(S.n?es(S.n):0),0),m=(w,F,S)=>F.every(B=>Math.hypot(B.x-w.x,B.z-w.z)>S),v=c.flatMap(w=>w.v.edges.map(F=>Si(F,w.v))).find(w=>m(w,[t],12)),C=new Set(c.map(w=>w.v)),M=i.vertices.filter(w=>!C.has(w)&&!w.edges.some(F=>C.has(Si(F,w)))&&m(w,[t,v],12)).sort((w,F)=>p(w)-p(F))[0],N=(w,F)=>F.some(S=>S.tiles.includes(w)),b=[t,n,a],g=l.map(w=>w.v),x=i.tiles.filter(w=>w.n),D=x.filter(w=>N(w,g)&&!N(w,b)).sort((w,F)=>es(F.n)-es(w.n))[0],T=l.find(w=>w.v.tiles.includes(D)).player,U=x.find(w=>!N(w,g)&&!N(w,b)),L=i.vertices.filter(w=>w!==t&&w.tiles.length===3&&w.tiles.every(F=>F.n)&&new Set(w.tiles.map(F=>F.type)).size===3&&new Set(w.tiles.map(F=>F.n)).size===3).sort((w,F)=>Math.hypot(w.x,w.z)-Math.hypot(F.x,F.z))[0],A=[...new Set(c.flatMap(w=>w.v.edges.map(F=>Si(F,w.v))))],I=t.tiles.find(w=>w.n===8)||t.tiles[0];return{A:t,B:n,P:a,D:y,step:r,port:s,trail:_,demo:L,banned:A,near:v,poor:M,target:D,victim:T,lonely:U,selfish:I,round1:c,round2:u,rivals:l,desert:i.tiles.find(w=>!w.n),eA:Ia(t,r),eP:Ia(r,a),eB:o(n)}}const dx=["Objetivo","La isla","Preparación","Tu turno","Comercio","Construir","El ladrón","Cartas especiales","Ganar","Repaso"];function fx(i,e){const t=ju[e?"small":"wide"],n=hx(i),s=i.tiles.filter(S=>S.n===8),r=i.tiles.filter(S=>S.n===8||S.n===6),a=S=>i.tiles.filter(B=>B.type===S).sort((B,P)=>P.z-B.z)[0],o=(S,B=1.6)=>({x:S.x,y:B,z:S.z}),l=S=>({x:(S.a.x+S.b.x)/2,y:1,z:(S.a.z+S.b.z)/2}),c=(S,B)=>({...o(S.tiles.find(P=>P.type===B)),y:1.5}),u=(S,...B)=>{for(const P of B)S.hand.splice(S.hand.indexOf(P),1)},h=(S,...B)=>S.hand.push(...B),d={x:0,z:.6,w:40,h:36,phi:.4},f=(S=18,B=11.5)=>({x:0,z:27.6,w:S,h:B,phi:.35}),_=(S,B=21,P=18)=>({x:Math.max(-11,Math.min(11,S.x)),z:Math.max(-9,Math.min(10,S.z)),w:B,h:P,phi:.5}),y={x:0,z:0,w:45,h:43,m:d},p={x:0,z:10.5,w:46,h:61,phi:.6,m:d},m={x:(n.A.x+n.P.x)/2,z:(n.A.z+n.P.z)/2,w:17,h:15,phi:.7,m:{x:(n.A.x+n.P.x)/2,z:(n.A.z+n.P.z)/2,w:15,h:12.5,phi:.6}},v={x:0,z:30,w:27,h:20,phi:.5,m:f(21,12)},C={x:0,z:3,w:47,h:56,phi:.5,m:{...d,w:42}},M=e?[{x:-13,z:17},{x:13,z:12},{x:13,z:-15},{x:-13,z:-15}]:[{x:-15,z:24},{x:15,z:24},{x:15,z:-23},{x:-15,z:-23}],N=["Vos","Coral","Ciruela","Mostaza"],b=[[0,4,2],[3,6,5],[2,3,2],[1,5,4]].map(([S,B,P])=>({roll:[B,P],who:N[S],src:{x:M[S].x,z:M[S].z},do:k=>{k.dice.vals=[B,P]},tag:{pos:{...M[S],y:1},text:`${N[S]}: ${B+P}`,big:S===3}})),g=S=>S.map((B,P)=>({m:_(B.v),ms:e?1500:1100,do:k=>{k.builds.push([B.player,B.v]),k.roads.push([B.player,B.e])},tag:{pos:{x:B.v.x,y:2.6,z:B.v.z-1},text:`${P+1}. ${N[B.player]}`}})),x=g(n.round1),D=g(n.round2),T=n.demo.tiles.find(S=>S.type==="arcilla")||n.demo.tiles[0],U={count:4,more:S=>S===1?"Falta 1.":`Faltan ${S}.`,after:S=>u(S,...U.picked||["madera","arcilla","lana","trigo"]),ok:"Descartaste 4. Por eso no conviene guardar demasiadas cartas."},L=[{ch:0,title:"Llegá a 10 puntos",shot:{x:-23,z:29,w:21,h:17,phi:.75,m:{x:-21.7,z:30,w:14.5,h:11.5,phi:.6}},text:"Gana quien llega primero, en su turno. Una casa vale 1 punto y una ciudad, 2. Estas son tus piezas.",tags:[{pos:{x:-23,y:2.4,z:29.4},text:"Casa, 1 punto"},{pos:{x:-21.5,y:3,z:26.4},text:"Ciudad, 2 puntos"},{pos:{x:-21,y:1.4,z:34},text:"Caminos"}]},{ch:1,title:"Cada terreno da un recurso",shot:{...p,m:{x:-1.6,z:11.4,w:31,h:29,phi:.35}},text:"Tocá los seis puntos y mirá qué carta sale de cada terreno.",task:{collect:[["bosque","madera","El bosque da madera."],["arcilla","arcilla","Las colinas dan ladrillo."],["pradera","lana","La pradera da ovejas."],["campo","trigo","El campo da trigo."],["montana","mineral","La montaña da roca."],["desierto",null,"El desierto es el único que no da nada."]].map(([S,B,P])=>({pos:{x:a(S).x,y:.4,z:a(S).z+2.2},name:`Terreno: ${S==="montana"?"montaña":S==="arcilla"?"colinas":S}`,res:B,say:P})),after:S=>h(S,"madera","arcilla","lana","trigo","mineral"),show:[f(22)],ok:"Estos son los 5 recursos. Con ellos se construye todo. El desierto no da nada."}},{ch:1,title:"Los dados dicen qué produce",shot:p,set:S=>S.hand=[],text:"Cada terreno tiene un número. Tirá los dos dados y mirá cuáles se encienden.",task:{button:"Tirar los dados",roll:[5,3],raise:s,after:()=>{},ok:"5 y 3 suman 8: esta vez producen solo los terrenos con un 8."}},{ch:1,title:"El 6 y el 8 son los mejores",shot:y,raise:r,text:"Son los que más salen. Los puntitos te lo muestran: más puntitos, más chances. El 2 y el 12 casi no salen."},{ch:1,title:"Una casa cobra de lo que toca",shot:{...p,m:_(n.demo,20,17)},raise:n.demo.tiles,roll:[3,2],set:S=>{S.builds.push([0,n.demo]),S.dice.vals=[3,2]},text:`Las casas van en las esquinas y tocan hasta 3 terrenos. Los dados suman ${T.n}. ¿Qué terreno le paga a esta casa? Tocalo.`,task:{spots:n.demo.tiles.map(S=>({pos:{x:S.x,y:.4,z:S.z+2.4},good:S===T,name:`Terreno con el número ${S.n}`,no:`Ese tiene el ${S.n}. Paga solo cuando sale su número.`})),after:S=>h(S,"arcilla"),show:[f(14)],from:{arcilla:{x:T.x,y:1,z:T.z}},raise:[T],ok:"Eso es: te da 1 ladrillo. Por eso conviene tocar 3 terrenos distintos, con números buenos."}},{ch:2,title:"¿Quién empieza?",shot:C,set:S=>{S.builds=[],S.hand=[]},text:"El tablero arranca vacío. Cada jugador tira los dos dados, y empieza quien saca más.",task:{button:"Tirar los dados",turns:b,after:S=>b.forEach(B=>B.do(S)),ok:"Mostaza sacó 11 y empieza. Se sigue en el sentido de las agujas del reloj, así que vas último."}},{ch:2,title:"Primera ronda: una casa y un camino",shot:y,turns:x,set:S=>x.forEach(B=>B.do(S)),text:"En el sentido de las agujas del reloj, cada uno pone 1 casa y 1 camino, gratis: mostaza, ciruela, coral y después vos."},{ch:2,title:"Las casas no van pegadas",shot:y,points:!0,text:"Entre dos casas tiene que haber al menos dos bordes. Por eso, las esquinas con una cruz ya no se pueden usar.",tags:n.banned.map(S=>({pos:o(S,.3),text:"✕",no:!0}))},{ch:2,title:"Elegí tu primera esquina",shot:y,points:!0,text:"Te toca: en esta ronda ponés último. Buscá una esquina con 3 terrenos distintos y números que salgan seguido.",task:{spots:[{pos:o(n.A),good:!0,name:"Esquina con oveja 12, madera 8 y trigo 5"},{pos:o(n.near),name:"Esquina al lado de un rival",no:"Muy cerca de un rival. Entre dos casas tiene que haber al menos dos bordes."},{pos:o(n.poor),name:"Esquina de la costa",no:`Se puede, pero ahí solo tocás ${n.poor.tiles.length===1?"un terreno":`${n.poor.tiles.length} terrenos`}. Buscá una con tres.`}],after:S=>S.builds.push([0,n.A]),ok:"Muy buena: oveja, madera y trigo, y con un 8."}},{ch:2,title:"Sumale un camino",shot:m,points:!0,text:"Sale de la casa hacia donde quieras crecer. Acá conviene ir a la costa, donde hay un puerto.",task:{spots:n.A.edges.map(S=>({pos:l(S),good:S===n.eA,name:S===n.eA?"Camino hacia la costa":"Camino hacia el interior",no:"Es válido, pero por ahí te alejás del puerto. Probá hacia la costa."})),after:S=>S.roads.push([0,n.eA]),ok:"Listo. Más adelante vas a llegar al puerto por ahí."}},{ch:2,title:"Sos el último: ponés dos veces",shot:p,points:!0,text:"Ahora empieza la segunda ronda, y arranca quien puso último. Poné tu segunda casa con su camino. Puede estar lejos de la primera.",task:{spots:[{pos:o(n.B),good:!0,name:"Esquina con oveja y ladrillo"},{pos:o(n.step),name:"Esquina al lado de tu casa",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],show:[_(n.B),f(16)],after:S=>{S.builds.push([0,n.B]),S.roads.push([0,n.eB]),h(S,"lana","arcilla","arcilla")},from:{lana:c(n.B,"pradera"),arcilla:c(n.B,"arcilla")},ok:"La segunda casa ya te da cartas: 1 por cada terreno que toca. Cobrás 1 oveja y 2 ladrillos."}},{ch:2,title:"Y se vuelve al revés",shot:y,points:!0,turns:D,set:S=>D.forEach(B=>B.do(S)),text:"En contra de las agujas del reloj: coral, ciruela y, al final, mostaza. Cada uno pone su segunda casa con su camino y cobra sus cartas."},{ch:3,title:"Así es un turno",shot:p,points:!0,phase:"all",text:"Abre mostaza, que puso primero, y se sigue como el reloj. Cada turno tiene tres partes: tirás los dados, cambiás cartas si querés y construís si te alcanza."},{ch:3,title:"Te toca: tirá los dados",shot:p,points:!0,phase:0,text:"Ya jugaron los rivales. Todo turno empieza con los dados, y cobran todos los que toquen ese número.",task:{button:"Tirar los dados",roll:[5,3],raise:s,show:[d,f(19)],after:S=>h(S,"madera","lana"),from:{madera:c(n.A,"bosque"),lana:c(n.B,"pradera")},ok:"Salió 8 y tus dos casas tocan un 8: cobrás 1 madera y 1 oveja."}},{ch:4,title:"Cambiá con otros jugadores",shot:{...v,x:7,w:44,h:22,m:f(20)},points:!0,phase:1,text:"Te sobra una oveja y te falta trigo. En tu turno podés proponer cualquier cambio. Los demás solo pueden comerciar con vos.",task:{button:"Ofrecer 1 oveja por 1 trigo",after:S=>{u(S,"lana"),h(S,"trigo")},from:{trigo:{x:24,y:1,z:28}},ok:"Coral aceptó. Los dos ganaron algo."}},{ch:4,title:"O cambiá con el banco",shot:{x:-13,z:14,w:62,h:58,phi:.5,m:f(24)},points:!0,phase:1,set:S=>h(S,"lana","lana","lana"),text:"Pasaron unos turnos y juntaste 4 ovejas. Si nadie quiere cambiar, el banco siempre acepta: 4 cartas iguales por 1 a elección.",task:{button:"Dar 4 ovejas por 1 madera",after:S=>{u(S,"lana","lana","lana","lana"),h(S,"madera")},ok:"Hecho. Es caro, pero nunca falla."}},{ch:5,title:"Todo tiene un costo",shot:{x:-33,z:30.6,w:12,h:11,phi:.3,m:{x:-33,z:30.6,w:8.2,h:9,phi:.2}},points:!0,phase:2,set:S=>{h(S,"lana"),S.dice.vals=[6,6]},from:{lana:c(n.A,"pradera")},text:"Salió 12 y cobraste 1 oveja más. Esta tabla, que tiene cada jugador, dice qué cartas entregás por cada cosa."},{ch:5,title:"Pagá un camino",shot:v,points:!0,phase:2,text:"Un camino cuesta 1 madera y 1 ladrillo. Tocá esas dos cartas para pagarlo.",task:{need:["madera","arcilla"],no:"Esa no hace falta. El camino lleva 1 madera y 1 ladrillo.",more:()=>"Bien. Falta una.",then:"¡Pagado! Ahora tocá el borde que lleva al puerto. Siempre tiene que seguir desde una pieza tuya.",shot:m,spots:[{pos:l(n.eP),good:!0,name:"Borde que lleva al puerto"}],after:S=>{u(S,"madera","arcilla"),S.roads.push([0,n.eP])},ok:"Listo: tu camino ya llega al puerto."}},{ch:5,title:"Construí una casa",shot:m,points:!0,phase:2,text:"Cuesta 1 madera, 1 ladrillo, 1 oveja y 1 trigo, y justo los tenés. Va en una esquina a la que lleguen tus caminos.",task:{spots:[{pos:o(n.P),good:!0,name:"Esquina del puerto"},{pos:o(n.step),name:"Esquina intermedia",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],after:S=>{u(S,"madera","arcilla","lana","trigo"),S.builds.push([0,n.P])},ok:"¡Ya tenés 3 puntos!"}},{ch:5,title:"Aprovechá el puerto",shot:{x:n.port.x+5,z:27,w:30,h:24,phi:.5,m:{x:n.port.x/2,z:22.6,w:21,h:19,phi:.45}},points:!0,phase:1,set:S=>h(S,"arcilla","arcilla"),text:"Unos turnos después tenés 2 ladrillos. Tu casa toca el puerto de ladrillo, y ahí los cambiás por 1 carta a elección. En los puertos 3:1 son 3 iguales de cualquier recurso.",task:{button:"Dar 2 ladrillos por 1 roca",after:S=>{u(S,"arcilla","arcilla"),h(S,"mineral")},ok:"¡Mucho más barato que las 4 del banco!"}},{ch:5,title:"Convertila en ciudad",shot:{...m,x:n.A.x,z:n.A.z+1,m:{...m.m,x:n.A.x,z:n.A.z}},points:!0,phase:2,set:S=>h(S,"trigo","trigo","mineral","mineral"),text:"Unos turnos después tenés 2 trigos y 3 rocas: lo que cuesta una ciudad. Tocá tu casa para reemplazarla.",task:{spots:[{pos:o(n.A,2.2),good:!0,name:"Tu casa"}],after:S=>{u(S,"trigo","trigo","mineral","mineral","mineral"),S.builds.find(B=>B[1]===n.A)[2]=!0},ok:"Vale 2 puntos y ahora cobra 2 cartas en vez de 1."}},{ch:6,title:"¡Salió 7!",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:f(27,13)},points:!0,roll:[4,3],set:S=>{S.dice.vals=[4,3],S.hand=["madera","madera","arcilla","arcilla","lana","lana","trigo","trigo","mineral"]},text:"Con un 7 no cobra nadie. Y quien tiene más de 7 cartas descarta la mitad, redondeando para abajo. Tenés 9: tocá 4 para devolverlas.",task:U},{ch:6,title:"Mové el ladrón",shot:y,points:!0,text:"Quien sacó el 7 lo lleva a otro terreno, que deja de producir. Elegí uno que moleste a un rival.",task:{spots:[{pos:o(n.target),good:!0,name:`Bosque ${n.target.n}, con un rival`},{pos:o(n.selfish),name:`Bosque ${n.selfish.n}, con tu ciudad`,no:"Ahí está tu propia ciudad: te bloquearías a vos."},{pos:o(n.lonely),name:`Campo ${n.lonely.n}, sin nadie`,no:"Ahí no hay nadie a quien molestar ni robarle."}],show:[_(n.target),f(28,13)],after:S=>{S.robber=n.target,h(S,"mineral")},from:{mineral:{x:n.target.x,y:2,z:n.target.z}},ok:`Tapa el ${n.target.n}: ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.`}},{ch:7,title:"Comprá una carta de desarrollo",shot:{x:18,z:12,w:58,h:56,phi:.55,m:f(18)},points:!0,set:S=>S.hand=["lana","trigo","mineral"],text:"Cuesta 1 roca, 1 oveja y 1 trigo. Se compra boca abajo: solo vos sabés cuál te tocó.",task:{button:"Comprar una carta",after:S=>{u(S,"mineral","lana","trigo"),h(S,"dev")},ok:"Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno."}},{ch:7,title:"Hay cinco tipos",shot:{x:0,z:35,w:31,h:15,phi:.3,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.hand=[],S.shown=["caballero","punto","caminos","abundancia","monopolio"]},text:"Tocá cada carta para ver qué hace.",look:[["Caballero","Caballero: movés el ladrón y robás 1 carta, como si hubiera salido 7."],["Biblioteca","Punto: hay varias, como la Biblioteca o el Mercado, y cada una vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar."],["Dos caminos","Dos caminos: los ponés gratis."],["Abundancia","Abundancia: tomás 2 recursos a elección del banco."],["Monopolio","Monopolio: nombrás un recurso y todos te dan los que tengan."]].map(([S,B],P)=>{const k=eh(P,5,e);return{pos:{x:k.x,y:.2,z:k.z+(e?3.4:5.5)},name:S,say:B,shot:{x:k.x,z:k.z,w:9,h:9.6,phi:.12}}})},{ch:7,title:"El camino más largo",shot:{x:-1,z:14,w:32,h:32,phi:.6,m:{x:-1.5,z:19.2,w:24,h:23,phi:.3}},points:!0,set:S=>{S.shown=[],n.trail.forEach(B=>S.roads.push([0,B])),S.awards.road="show"},text:"Con 5 caminos seguidos ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca."},{ch:7,title:"El ejército más grande",shot:{x:2,z:30,w:34,h:17,phi:.5,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:S=>{S.shown=["caballero","caballero","caballero"],S.awards.road=!0,S.awards.army="show"},text:"Con 3 caballeros jugados te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos."},{ch:8,title:"¡Ganaste!",cheer:!0,shot:{x:0,z:5,w:46,h:52,phi:.6,m:{...d,w:44}},points:!0,set:S=>{S.shown=[],S.awards.army=!0,S.builds.find(B=>B[1]===n.B)[2]=!0,S.builds.push([0,n.D])},text:"Dos ciudades, dos casas y las dos cartas especiales: 10 puntos en tu turno. Se termina la partida.",tags:[[n.A,2],[n.B,2],[n.P,1],[n.D,1],[t.road,2],[t.army,2]].map(([S,B])=>({pos:o(S,2),text:`+${B}`,big:!0}))},{ch:9,title:"Sale un 8 en el turno de un rival. ¿Cobrás?",shot:p,points:!0,raise:s,set:S=>S.dice.vals=[5,3],quiz:[["Sí, si toco un 8",!0,"Exacto. Los dados son para todos, sin importar de quién sea el turno."],["No, solo en mi turno",!1,"En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada."]]},{ch:9,title:"Tenés 7 cartas y sale un 7. ¿Cuántas descartás?",shot:{...p,m:f(24)},points:!0,set:S=>{S.hand=["madera","madera","arcilla","lana","lana","trigo","mineral"],S.dice.vals=[4,3]},quiz:[["3",!1,"Ninguna: solo se descarta si tenés más de 7."],["Ninguna",!0,"Bien. Con 7 zafás: se descarta desde 8."]]},{ch:9,title:"¿Qué te falta para una casa?",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:f(27,13)},points:!0,set:S=>S.hand=["madera","arcilla","trigo"],quiz:[["Una roca",!1,"La roca es para ciudades y cartas de desarrollo. Pensá en la pradera."],["Una oveja",!0,"Eso es: madera, ladrillo, oveja y trigo, uno de cada uno."]]},{ch:9,title:"¿Dónde podés construir una casa?",shot:{...m,w:20,h:18,m:{...m.m,w:18,h:15}},points:!0,quiz:[["En cualquier esquina libre",!1,"Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta la casa más cercana."],["Donde llegue mi camino, a dos bordes de otra",!0,"Eso es. Ya sabés lo que más se olvida en la mesa."]]},{ch:9,title:"Ya sabés jugar",shot:{x:0,z:5,w:60,h:58,phi:.7,m:{...d,w:44}},end:!0,text:"En cada turno: tirás los dados, comerciás y construís. Si en plena partida te queda una duda, tocá esa pieza en la mesa."}],A=()=>({builds:[],roads:[],hand:[],shown:[],awards:{},robber:n.desert,dice:{at:"center",vals:[2,4]}});function I(S,B){const P=A();for(let k=0;k<=S;k++){const G=L[k];G.set?.(P),G.task&&(k<S||B)&&(G.task.after(P),G.task.roll&&(P.dice.vals=G.task.roll))}return P}return{steps:L,stateAt:I,points:S=>S.builds.filter(B=>B[0]===0).reduce((B,P)=>B+(P[2]?2:1),0)+(S.awards.road?2:0)+(S.awards.army?2:0),showcase:()=>({...A(),builds:i.buildings.map(S=>[S.player,S.v,S.city]),roads:i.roads.map(S=>[S.player,S.e]),hand:["madera","arcilla","trigo","trigo","mineral"],dice:{at:"side",vals:[1,1]}}),pips:es}}const Oc=.24,Na=Math.cos(Math.PI/6),px=Math.PI*2,Zt=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ht=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),rn=i=>new qe(i).toArray(),Ua=(i,e,t=Xt)=>t*Na-Math.max(Math.abs(i),Math.abs(i/2+e*Na),Math.abs(i/2-e*Na)),Hn=(i,e,t,n=1,s=0,r=n,a=0,o=0)=>new ct().compose(new H(i,e,t),new on().setFromEuler(new xn(a,s,o)),new H(n,r,n));function Oa(i,e,t){const n=Ci(i),s=Float32Array.from({length:e*t},n),r=a=>a*a*(3-2*a);return(a,o)=>{const l=a*e,c=o*t,u=Math.floor(l),h=Math.floor(c),d=r(l-u),f=r(c-h),_=(y,p)=>s[(p%t+t)%t*e+(y%e+e)%e];return(_(u,h)*(1-d)+_(u+1,h)*d)*(1-f)+(_(u,h+1)*(1-d)+_(u+1,h+1)*d)*f}}const Fa=new WeakMap,mx=new Xe;function gx(i){if(Fa.has(i))return Fa.get(i);const e=i.index?i.toNonIndexed():i.clone();e.computeVertexNormals(),e.computeBoundingBox();const{min:t,max:n}=e.boundingBox,s=e.attributes.position,r=Float32Array.from({length:s.count},(o,l)=>(s.getY(l)-t.y)/(n.y-t.y||1)),a={p:s.array,n:e.attributes.normal.array,v:r,count:s.count};return Fa.set(i,a),a}class No{size=0;cap=4096;p=new Float32Array(4096*3);n=new Float32Array(4096*3);c=new Float32Array(4096*3);room(e){if(!(this.size+e<=this.cap)){for(;this.size+e>this.cap;)this.cap*=2;for(const t of["p","n","c"]){const n=this[t];this[t]=new Float32Array(this.cap*3),this[t].set(n.subarray(0,this.size*3))}}}add(e,t,n){const{p:s,n:r,v:a,count:o}=gx(e),l=n.elements,c=mx.getNormalMatrix(n).elements,u=typeof t=="function";this.room(o);let h=u?null:t,d=-1;for(let f=0,_=this.size*3;f<o;f++,_+=3){const y=s[f*3],p=s[f*3+1],m=s[f*3+2],v=r[f*3],C=r[f*3+1],M=r[f*3+2];this.p[_]=l[0]*y+l[4]*p+l[8]*m+l[12],this.p[_+1]=l[1]*y+l[5]*p+l[9]*m+l[13],this.p[_+2]=l[2]*y+l[6]*p+l[10]*m+l[14];const N=c[0]*v+c[3]*C+c[6]*M,b=c[1]*v+c[4]*C+c[7]*M,g=c[2]*v+c[5]*C+c[8]*M,x=Math.hypot(N,b,g)||1;this.n[_]=N/x,this.n[_+1]=b/x,this.n[_+2]=g/x,u&&a[f]!==d&&(d=a[f],h=t(d)),this.c[_]=h[0],this.c[_+1]=h[1],this.c[_+2]=h[2]}this.size+=o}raw(e){const t=e.attributes.position.count;this.room(t),this.p.set(e.attributes.position.array,this.size*3),this.n.set(e.attributes.normal.array,this.size*3),this.c.set(e.attributes.color.array,this.size*3),this.size+=t}geometry(){if(!this.size)return null;const e=new Ut;for(const[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new un(n.slice(0,this.size*3),3));return e}}const Lt=Object.fromEntries(Object.entries({monteA:"#6d675f",monteB:"#a39c90",nieve:"#f2f3f1",pasto:"#56662f",pastoB:"#8a9a45",pastoC:"#6d8636",musgo:"#2b3a1e",musgoB:"#55602f",trigo:"#a87a2c",tierra:"#6b4a2b",arcA:"#8e4025",arcB:"#c56a41",arcC:"#5f2b1c",arcD:"#dc9468",arena:"#d3b27c",arenaB:"#b48f5a"}).map(([i,e])=>[i,rn(e)])),Fc=new Yr(1,1),_x=new ci(.018,.018,.16,5),zc=rn("#2c2622"),vx=rn("#e9e2d2"),xx=new qr(.05,.44,4,1,!0).translate(0,.22,0),Mx=new hn(.24,.09,.12),Uo=new Yr(1,1),ii=Uo.attributes.position;for(let i=0;i<ii.count;i++){const e=.8+.4*Math.abs(Math.sin(ii.getX(i)*9+ii.getY(i)*7+ii.getZ(i)*5));ii.setXYZ(i,ii.getX(i)*e,ii.getY(i)*e*.7,ii.getZ(i)*e)}const Sx=[[.36,.12,.62],[.28,.42,.9],[.18,.74,1.25]].map(([i,e,t])=>{const n=new qr(i,t-e,6,1,!0),s=n.attributes.position;for(let r=0;r<s.count;r++)if(s.getY(r)<0){const a=r%2?1.16:.8;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}return[n.translate(0,(e+t)/2,0),e]});function yx(i,e){const t=s=>vx.map(r=>r*(.55+s*.5)),n=(s,r,...a)=>i.add(s,r,e.clone().multiply(Hn(...a)));for(const s of[[0,.27,0,.17],[.13,.27,.03,.14],[-.13,.28,-.02,.15],[.03,.34,.05,.12],[-.05,.33,-.05,.12]])n(Fc,t,...s);n(Fc,zc,.3,.32,0,.075,0,.09);for(const[s,r]of[[.12,.07],[.12,-.07],[-.12,.07],[-.12,-.07]])n(_x,zc,s,.09,r)}function bx(i,e,t){const n=Oa(e,7,7),s=Oa(e+1,17,17),r=Oa(e+2,41,41),a=Ci(e+5),o=(L,A,I)=>L((A/Xt+1)/2,(I/Xt+1)/2),l=a()*3,c=Math.cos(l),u=Math.sin(l),h=Xt-.14,d=(L,A)=>{const I=Math.hypot(L,A),w=o(n,L,A),F=o(s,L,A),S=o(r,L,A),B=Zt(.12,1.05,Ua(L,A,h))*(i==="desierto"?Zt(.7,1.9,I):Zt(1.45,2.15,I));if(i==="montana")return B*(1-.62*Zt(-.6,1.6,A))*(.25+2.1*Math.pow((1-Math.abs(2*F-1))*(.55+w*.6),1.7)+(1-Math.abs(2*S-1))*.42)+S*.05;if(i==="arcilla"){const P=(w*.7+F*.55)*4.4,k=Math.floor(P);return B*(k+Zt(.62,1,P-k))*.27+S*.04}if(i==="pradera")return B*(w*.75+F*.16)+S*.05;if(i==="campo")return B*w*.3+(.5+.5*Math.sin((L*c+A*u)*11))*.07;if(i==="desierto"){const P=(L*c+A*u)*2.1+w*5;return B*(.16+.34*Math.pow(.5+.5*Math.sin(P),1.8))+.025*Math.sin(P*7+F*6)}return B*w*.4+S*.06},f=(L,A,I,w)=>{const F=o(n,L,A),S=o(s,L,A),B=o(r,L,A);let P;return i==="montana"?(P=Ht(Lt.monteA,Lt.monteB,S),P=Ht(P,Lt.pasto,(1-Zt(.1,.42,I))*.85),P=Ht(P,Lt.nieve,Zt(.95,1.35,I+B*.5-w*.12))):i==="arcilla"?(P=Ht(Lt.arcA,Lt.arcB,.5+.5*Math.sin(I*34+F*3)),P=Ht(P,Lt.arcC,Zt(1,2.6,w)*.75),P=Ht(P,Lt.arcD,Zt(.6,.9,S)*.5)):i==="pradera"?(P=Ht(Lt.pastoC,Lt.pastoB,S),P=Ht(P,Lt.pasto,Zt(.55,.85,F)*.8)):i==="campo"?P=Ht(Lt.tierra,Lt.trigo,Zt(0,.09,I)*.8):i==="desierto"?P=Ht(Lt.arenaB,Lt.arena,Zt(.1,.6,S)):P=Ht(Lt.musgo,Lt.musgoB,S),P.map(k=>k*(.82+B*.36))},_=(t?24:28)*(i==="montana"||i==="arcilla"?1:i==="campo"?.875:.5),y=[0,d(0,0),0],p=[],m=L=>L?1+3*L*(L-1):0;for(let L=1;L<=_;L++)for(let A=0;A<6*L;A++){const I=Math.floor(A/L),w=A%L/L,F=Math.PI/6+I*Math.PI/3,S=F+Math.PI/3,B=h*L/_,P=B*(Math.cos(F)*(1-w)+Math.cos(S)*w),k=B*(Math.sin(F)*(1-w)+Math.sin(S)*w);y.push(P,L===_?0:d(P,k),k);const G=m(L),ee=G+(A+1)%(6*L),ge=I*(L-1)+A%L,J=xe=>L===1?0:m(L-1)+xe%(6*(L-1));p.push(G+A,J(ge),ee),A%L!==L-1&&p.push(ee,J(ge),J(ge+1))}const v=new Ut;v.setAttribute("position",new dt(y,3)),v.setIndex(p),v.computeVertexNormals();const C=[],M=v.attributes.normal;for(let L=0;L<y.length/3;L++){const A=Math.max(.2,M.getY(L));C.push(...f(y[L*3],y[L*3+2],y[L*3+1],Math.sqrt(1-A*A)/A))}v.setAttribute("color",new dt(C,3));const N=v.toNonIndexed();i==="montana"&&N.computeVertexNormals();const b=new No,g=new No;(i==="montana"||i==="arcilla"?b:g).raw(N);const x=(L,A,I=.42,w=t?2:1.62)=>{const F=[];for(let S=0;S<L*30&&F.length<L;S++){const B=(a()*2-1)*Xt,P=(a()*2-1)*Xt;Ua(B,P)>I&&Math.hypot(B,P)>w&&!F.some(k=>Math.hypot(k[0]-B,k[1]-P)<A)&&F.push([B,P])}return F},D=(L,A)=>x(L,.3,.3).forEach(([I,w])=>{const F=.05+a()*.13;b.add(Uo,rn(A).map(S=>S*(.7+a()*.5)),Hn(I,d(I,w)+F*.2,w,F,a()*6))}),T=(L,A,I)=>{const w=Ht(rn("#1c3a1f"),rn("#4c6b2c"),a()),F=d(L,A),S=a()*6,B=(a()-.5)*.1;for(const[P,k]of Sx)b.add(P,G=>w.map(ee=>ee*(.45+G*1.05)),Hn(L,F,A,I,S+k*5,I,B,B))},U=(L,A,I,w)=>{const F=rn(w);for(let S=0;S<3;S++)b.add(Uo,B=>F.map(P=>P*(.5+B*.7)),Hn(L+(a()-.5)*I,d(L,A)+I*.4,A+(a()-.5)*I,I*(.6+a()*.4),a()*6))};if(i==="bosque"&&(x(t?62:72,.36).forEach(([L,A])=>T(L,A,(.62+a()*.55)*(1-.3*Zt(0,1.8,A)*Zt(2.6,1.2,Math.abs(L))))),D(8,"#77736a")),i==="montana"&&(x(9,.4,.3).forEach(([L,A])=>d(L,A)<.55&&T(L,A,.4+a()*.2)),D(14,"#8f897f")),i==="pradera"&&(x(6,1.05,.75,1.8).forEach(([L,A])=>{yx(b,Hn(L,d(L,A),A,1.2,a()*6))}),x(12,.6).forEach(([L,A])=>U(L,A,.1+a()*.12,"#46602a")),D(9,"#9b958a")),i==="campo"){const L=px/11,A=rn("#b98528"),I=rn("#efc869");for(let w=-8;w<=8;w++)for(let F=-4.2;F<4.2;F+=t?.18:.165){const S=w*L+L/4+(a()-.5)*.16,B=F+(a()-.5)*.1,P=S*c-B*u,k=S*u+B*c;if(Ua(P,k)<.42||Math.hypot(P,k)<1.6)continue;const G=Ht(A,I,a());g.add(xx,ee=>G.map(ge=>ge*(.42+ee*.75)),Hn(P,d(P,k),k,1,a()*6,.8+a()*.5,(a()-.5)*.4,(a()-.5)*.4))}}return i==="arcilla"&&(x(2,2,1.1,2.1).forEach(([L,A])=>{const I=Hn(L,d(L,A),A,1.15,a()*3);for(let w=0;w<4;w++)for(let F=0;F<3;F++)for(let S=0;S<2;S++)(w<3||F)&&b.add(Mx,Ht(rn("#a4492c"),rn("#d47a50"),a()),I.clone().multiply(Hn((F-1)*.26,.045+w*.095,(S-.5)*.14,1,(a()-.5)*.12)))}),D(26,"#a5522f"),x(5,.6).forEach(([L,A])=>U(L,A,.08+a()*.06,"#6d6a34"))),i==="desierto"&&(D(20,"#a98a62"),x(6,.8).forEach(([L,A])=>U(L,A,.08+a()*.07,"#7d7a48"))),[b.geometry(),g.geometry()]}function th(i,e,t,n,s=["#d9b27a","#a9793f"]){const r=Ci(n);i.fillStyle=s[0],i.fillRect(0,0,e,t),i.strokeStyle=s[1];for(let a=0;a<90;a++){const o=r()*t;i.globalAlpha=.05+r()*.2,i.lineWidth=.7+r()*3.4,i.beginPath(),i.moveTo(0,o),i.bezierCurveTo(e*.3,o+(r()-.5)*26,e*.7,o+(r()-.5)*26,e,o+(r()-.5)*20),i.stroke()}i.globalAlpha=1}const Ex=(i,e)=>Ys(256,256,t=>{th(t,256,256,i*7),t.fillStyle=i===6||i===8?"#9c1f16":"#2a1a10",t.textAlign="center",t.font=`700 138px ${e}`,t.fillText(i,128,158);const n=es(i);for(let s=0;s<n;s++)t.beginPath(),t.arc(128+(s-(n-1)/2)*20,192,6.5,0,7),t.fill()}),wx=(i,e)=>Ys(256,256,t=>{th(t,256,256,i.length*5,["#c99d63","#7f5528"]),t.strokeStyle="#4a2c16",t.lineWidth=7,t.beginPath(),t.arc(128,128,112,0,7),t.stroke(),t.fillStyle="#2a1a10",t.textAlign="center",i==="3:1"?(t.font=`700 96px ${e}`,t.fillText("3:1",128,160)):(H_(t,i,128,98,92),t.fillStyle="#2a1a10",t.textAlign="center",t.font=`700 60px ${e}`,t.fillText("2:1",128,208))});async function Tx(i,{parts:{set:e,board:t},small:n,font:s,breathe:r}){const a=Qt({vertexColors:!0}),o=Qt({color:"#b79b6a"}),l=M=>(M.castShadow=M.receiveShadow=!0,M);for(const[M,N]of e.tiles.entries())N.children[0].material=[o,N.children[0].material[1]],bx(N.userData.tile.type,300+M*13,n).forEach((b,g)=>{if(!b)return;const x=l(new nt(b,a));x.castShadow=!g,x.raycast=()=>{},x.position.y=Oc+.012,N.add(x)}),await r(M/e.tiles.length);const c=Xt*5.5,u=hi("agua"),h=hi("agua-relieve");h.colorSpace=An;for(const M of[u,h])M.repeat.set(1/(2*c),1/(2*c)),M.offset.set(.5,.5);const d=new bi({map:u,bumpMap:h,bumpScale:1.6,roughness:.2}),f=Qt({color:"#7a5a38"});i.children.slice(0,6).forEach(M=>M.material=[d,f]);const _=Qt({color:"#a87a45"}),y={},p=(M,N)=>y[M]??=Qt({map:N()});for(const M of e.tokens){const N=M.userData.info.n;M.material=[_,p(N,()=>Ex(N,s)),_]}for(const M of i.children)if(M.userData.info?.kind==="port"){const N=M.userData.info.port;M.material=[_,p(N,()=>wx(N,s)),_]}const m=new No,v=new hn(.62,.07,.17),C=Ci(9);for(const M of t.ports)for(const N of[M.a,M.b]){const b=N.x-M.x,g=N.z-M.z,x=Math.hypot(b,g),D=Math.atan2(b,g);for(let T=1.1;T<x-.3;T+=.225)m.add(v,Ht(rn("#6b4526"),rn("#a77a48"),C()),Hn(M.x+b*T/x,Oc+.08,M.z+g*T/x,1,D+(C()-.5)*.09))}i.add(l(new nt(m.geometry(),a))),e.pool.forEach(M=>{const N=M.road[0].material,b={};N.color.getHSL(b);const g=new bi({color:new qe().setHSL(b.h,Math.min(1,b.s*1.15),b.l*.8),roughness:.42,bumpMap:N.bumpMap,bumpScale:.6});for(const x of Object.values(M))for(const D of x)D.material=g}),e.robber.material=new bi({color:"#17181a",roughness:.32,bumpMap:e.robber.material.bumpMap,bumpScale:.5})}function Ax(i,e){const t=new Pn,n=(l,c,u,h,d,f=!0)=>{const _=new nt(l,c);return _.position.set(u,h,d),_.castShadow=f,_.receiveShadow=!0,t.add(_),_},[s,r]=e==="catan"?[31,-19]:[25,-15],a=l=>new Co({transparent:!0,clearcoat:1,...l});n(new ci(3.7,3.7,.22,48),Qt({color:"#8d6a43"}),s,.11,r),n(new ci(2.55,2.3,4.2,40),new bi({color:"#4a1c06",emissive:"#5a1d04",emissiveIntensity:.55,roughness:.12}),s,2.85,r);const o=[[0,0],[2.5,0],[2.62,.2],[2.98,8],[2.84,8.05],[2.46,.7],[0,.6]].map(l=>new me(...l));n(new Zr(o,48),a({color:"#cfd8d4",roughness:.04,opacity:.13,side:Tn,depthWrite:!1}),s,.22,r,!1);for(const[l,c,u,h]of[[.7,4.75,.4,.4],[-.9,4.9,-.5,1.1],[.2,4.6,-1.2,2]])n(new hn(1.35,1.35,1.35),a({color:"#d9a878",roughness:.1,opacity:.5}),s+l,c,r+u,!1).rotation.set(h,h*2,h/2);if(e==="truco"){const l=Ys(512,320,h=>{h.fillStyle="#1d4a45",h.fillRect(0,0,512,320),h.strokeStyle=h.fillStyle="#ecd9ae",h.lineWidth=9,h.strokeRect(22,22,468,276);for(let d=0;d<5;d++)h.save(),h.translate(256+(d-2)*64,160),h.rotate((d-2)*.12),h.fillRect(-7,-58,14,150),h.beginPath(),h.ellipse(0,-72,15,23,0,0,7),h.fill(),h.restore()}),c=Qt({color:"#5a3a26"}),u=Qt({map:l});n(new hn(6.4,1.6,4),[c,c,u,u,c,c],-29,.8,17).rotation.y=.35}i.add(t)}async function Rx(i,e){e.game==="catan"&&await Tx(i,e),Ax(i,e.game)}const Xn=()=>innerWidth<=760&&innerHeight>innerWidth;let Bc=null;const Cx=matchMedia("(prefers-reduced-motion: reduce)").matches,Px={catan:[[-13,25,40],[-1.5,0,3.5]],truco:[[-11,27,42],[0,.8,11.5]]},Lx=26,Dx=1.25,Ix="Titulo";let nn,kc=!0;const $t={play(i){Bc=i},wood:i=>[i?"madera-c":"madera-g"],scene({scene:i,renderer:e,table:t,small:n}){e.toneMappingExposure=1.12,i.background=new qe("#123a38"),i.environmentIntensity=.44;const[s]=$t.wood(n).map(hi);s.wrapS=s.wrapT=Fr,s.repeat.set(3.23,3.23),s.anisotropy=4,t.scale.set(1.9,1,1.9),t.material=new Sf({map:s,specular:"#5a4a38",shininess:22}),t.material.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <specularmap_fragment>","float specularStrength = clamp( 0.3 + diffuseColor.g * 1.6, 0.0, 0.75 );")},t.renderOrder=10,nn=new wf("#ffe6c4",23e3,0,.82,1,2),nn.position.set(-13,66,-15),nn.castShadow=!0,nn.shadow.mapSize.setScalar(1024),nn.shadow.radius=1.3,nn.shadow.bias=-4e-4,nn.shadow.normalBias=.12,Object.assign(nn.shadow.camera,{near:20,far:140}),i.add(nn,nn.target)},shot(i){const e=innerWidth>760;return Xn()&&i.m?i.m:{...i,phi:Math.min(1,(i.phi??.5)+(e?.2:.02)),w:i.w*(e?.8:.96),h:i.h*(e?.8:1)}},lamp:()=>nn.target.position,light(i,e){nn.target.position.set(i,0,e),nn.position.set(i-13,66,e-15)},pieces:(i,e)=>Rx(i,{...e,font:Ix}),ms:i=>{const e=kc;return kc=!1,e?1700:i},enter({camera:i,controls:e}){const[t,n]=Px[Bc];i.position.set(...t),e.target.set(...n)},zoom({camera:i,tween:e,applyOffset:t}){const n=i.fov,s=Math.tan(Lx*Math.PI/360)*Math.min(1,Dx/(innerWidth/innerHeight)),r=Math.atan(s)*360/Math.PI,a=o=>{const l=o<.5?8*o**4:1-Math.pow(-2*o+2,4)/2;i.fov=r+(n-r)*l,t()};return a(0),()=>e(1700,a,0,!1)}};if(!Cx){const i=(e,t)=>new MutationObserver(()=>e.animate([{opacity:0,transform:"translateY(.7em)"},{opacity:1,transform:"none"}],{duration:520,delay:t,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})).observe(e,{childList:!0});i(document.querySelector("#title"),0),i(document.querySelector("#say"),70)}const sn=i=>document.querySelector(i),vs=i=>new Promise(e=>setTimeout(e,i));function nh({game:i,tutorial:e,stage:t,shoot:n,setTags:s,setFree:r}){const{steps:a,stateAt:o}=e,l=i.chapters,c={get:()=>{try{return+localStorage.getItem(i.key)||0}catch{return 0}},set:X=>{try{localStorage.setItem(i.key,X)}catch{}}},u=sn("#lesson"),h=sn("#title"),d=sn("#say"),f=sn("#choices"),_=sn("#next"),y=sn("#back"),p=sn("#chapter"),m=sn("#score"),v=sn("#index"),C=sn("#phase"),M=sn(".track"),N=new Set;let b=-1,g=0,x="home",D=null;const T=(X,K)=>n(D=X,K);function U(X,K=""){d.textContent=X,d.dataset.tone=K}function L(X,K,q){const Y=document.createElement("button");Y.textContent=X,Y.className=q?"main":"option",Y.addEventListener("click",()=>K(Y)),f.append(Y)}function A(X){u.classList.toggle("indexing",X),p.setAttribute("aria-expanded",X)}function I(X){const K=i.score(a[b],X);m.hidden=!K,m.textContent=K}function w(){r(!1),g++,b=-1,x="home",u.hidden=!1,u.className="home",A(!1),h.textContent=i.name,U(i.intro),f.replaceChildren();const X=Math.min(c.get(),a.length-1),K=X>0&&X<a.length-1;K&&L(`Seguir desde “${l[a[X].ch]}”`,()=>Se(X),!0),L(K?"Empezar de nuevo":"Empezar",S,!K),L(i.free.label,B),L("Elegir otro juego",()=>{const q=new URL(location.href);q.searchParams.delete("juego"),location.href=q}),s([]),t.raise(),t.apply(e.showcase()),T(i.home,1500)}const F=X=>Xn()&&X?.show?X.show.at(-1):X?.shot;function S(){N.clear(),Se(0)}function B(){if(i.free.go!==void 0)return Se(i.free.go);g++,u.hidden=!0,x="free",r(!0)}async function P(X,K,{src:q,who:Y,ms:re,hold:le=1300}={}){return s([]),D!==t.dice.shot&&(T(t.dice.shot,750),await vs(520),K!==g)||(await t.roll(X,"center",{src:q,ms:re}),K!==g)||(s([t.dice.sum(X,Y)]),await vs(le),K!==g)?!1:(s([]),!0)}async function k(X,K,q){let Y=[];for(const re of X){if(re.m&&Xn()&&(T(re.m,750),await vs(420),q!==g)||re.roll&&!await P(re.roll,q,{src:re.src,who:re.who,ms:950,hold:850}))return!1;if(re.do?.(K),t.apply(K),re.alone&&(Y=[]),re.tag&&Y.push(re.tag),I(K),!re.roll&&(s(Y),await vs(re.ms||1100),q!==g))return!1}return(X.some(re=>re.roll)||Xn()&&X.some(re=>re.m))&&T(a[b].shot,900),X.some(re=>re.roll)&&s(Y),!0}const G=X=>{X.classList.remove("nope"),X.offsetWidth,X.classList.add("nope")},ee=X=>X.reduce((K,q)=>[...q.alone?[]:K,...q.tag?[q.tag]:[]],[]),ge=X=>s(X.map(K=>({...K,onTap:q=>{if(K.good)return pe();G(q),U(K.no,"hint")}})));function J(X){let K=[];const q=()=>s(X.map(Y=>{const re=K.indexOf(Y);return{...Y,mark:re<0?"":`${re+1}`,name:re<0?Y.name:`${Y.name}, puesta en el lugar ${re+1}. Tocá para sacarla`,onTap:()=>{if(re>=0)return K=K.filter(ce=>ce!==Y),U("La sacaste. Elegí de nuevo."),q();if(K.push(Y),K.length<X.length)return U(`Van ${K.length} de ${X.length}. Si te equivocaste, tocá la carta otra vez para sacarla.`),q();const le=X.findIndex((ce,_e)=>K[_e]!==ce);if(le<0)return pe();K=K.slice(0,le),U(`${le===0?"La primera no es esa":le===1?"La primera está bien, la segunda no":"Las dos primeras están bien, la tercera no"}: hay una más fuerte. Seguí desde ahí.`,"hint"),q()}}}).sort((Y,re)=>Y.pos.z-re.pos.z||Y.pos.x-re.pos.x));q()}function xe(X,K){const q=new Set,Y=X.collect.filter(le=>!le.no).length,re=()=>s(X.collect.map(le=>({...le,mark:q.has(le)?"✓":"",onTap:ce=>{if(le.no)return G(ce),U(le.no,"hint");if(q.delete(le))return le.res&&(K.hand.splice(K.hand.lastIndexOf(le.res),1),t.apply(K)),U("La sacaste. Tocá de nuevo para elegirla."),re();if(q.add(le),le.res&&(K.hand.push(le.res),t.apply(K,{from:{[le.res]:le.pos}})),q.size===Y)return pe();U(le.say,"good"),re()}})));re()}function he(X,K){const q=X.need&&[...X.need],Y=[],re=()=>{const ce=Y.pop();q?.push(ce),K.hand.push(ce),t.apply(K),U(Y.length?X.more(q?q.length:X.count-Y.length):a[b].text),le()},le=()=>{f.replaceChildren(),Y.length&&L("Devolver la última",re),s(t.handSpots().map(ce=>({pos:ce.pos,name:`Carta de ${i.cardName(ce.res)}`,onTap:_e=>{if(q&&!q.includes(ce.res))return G(_e),U(X.no,"hint");q?.splice(q.indexOf(ce.res),1),K.hand.splice(K.hand.indexOf(ce.res),1),Y.push(ce.res);const Ie=q?q.length:X.count-Y.length;if(Ie)return t.apply(K),U(X.more(Ie),"good"),le();if(X.picked=Y,!X.spots)return pe();f.replaceChildren(),t.apply(K),T(X.shot),U(X.then,"good"),ge(X.spots)}})))};le()}async function Se(X){const K=++g,q=a[X],Y=N.has(X),re=X===b+1;b=X,x="step",c.set(X),u.className="",A(!1),p.querySelector("span").textContent=l[q.ch],sn("#bar").style.scale=`${(X+1)/a.length} 1`,M.setAttribute("aria-valuenow",X+1),h.textContent=q.title,f.replaceChildren(),Y&&q.task?U(q.task.ok,"good"):U(q.text||"Elegí una respuesta.");const le=(q.task||q.quiz)&&!Y;_.disabled=!1,_.hidden=!!q.end,_.textContent=q.task&&!Y?q.task.button||"Mostrame":"Seguir",_.classList.toggle("quiet",!!le&&!q.task?.button),q.quiz?.forEach(([Ie,Te,ke])=>L(Ie,He=>{for(const Ke of f.children)delete Ke.dataset.state;He.dataset.state=Te?"right":"wrong",U(ke,Te?"good":"hint"),Te&&(N.add(X),_.classList.remove("quiet"))})),Y||q.task?.options?.forEach(([Ie,Te,ke])=>L(Ie,He=>{if(Te)return pe();He.dataset.state="wrong",U(ke,"hint")})),q.end&&(L(i.free.label,B,!0),L("Repetir el tutorial",S));const ce=o(X,Y);I(ce),s([]);const _e=q.roll&&re;if(_e||T(Y&&F(q.task)||q.shot),C.hidden=q.phase===void 0,[...C.children].forEach((Ie,Te)=>{const ke=q.phase===Te||q.phase==="all";Ie.classList.toggle("on",ke),q.phase===Te?Ie.setAttribute("aria-current","step"):Ie.removeAttribute("aria-current")}),_e){if(!await P(q.roll,K))return;T(q.shot)}if(q.turns&&re){const Ie=()=>e.beforeTurns?e.beforeTurns(X):o(X-1,!0);if(t.raise(),t.apply(Ie()),i.wait&&await new Promise(Te=>setTimeout(Te,i.wait)),K!==g||!await k(q.turns,Ie(),K)||!q.task)return}t.raise(q.raise||Y&&q.task?.raise||[]),t.apply(ce,{from:q.from}),q.cheer&&setTimeout(()=>K===g&&t.cheer(),1100),q.task?.sequence&&!Y?J(q.task.sequence):q.task?.collect&&!Y?xe(q.task,ce):(q.task?.need||q.task?.count)&&!Y?he(q.task,ce):q.task?.spots&&!Y?ge(q.task.spots):q.look?s(q.look.map(Ie=>({...Ie,onTap:Te=>{const ke=Te.classList.contains("on");if(document.querySelectorAll(".spot.on").forEach(He=>He.classList.remove("on")),Ie.shot&&T(ke?q.shot:Ie.shot,700),ke)return U(q.text);Te.classList.add("on"),U(`${Ie.say}${Ie.shot?" Tocala de nuevo para ver las demás.":""}`)}}))):Y&&q.task?.tags?s(q.task.tags):Y&&q.task?.turns?s(ee(q.task.turns)):q.tags?s(q.tags):q.turns&&s(ee(q.turns))}async function pe(){const X=b,K=a[X].task,q=++g;if(N.add(X),s([]),f.replaceChildren(),K.roll){if(_.disabled=!0,!await P(K.roll,q))return;_.disabled=!1}if(K.turns){if(_.disabled=!0,!await k(K.turns,o(X,!1),q))return;_.disabled=!1}const Y=o(X,!0),re=Xn()&&K.show;if(t.raise(K.raise||[]),re){if(U(K.ok,"good"),re.length>1&&(T(re[0],800),t.apply({...Y,hand:o(X,!1).hand}),_.textContent="Seguir",_.classList.remove("quiet"),await vs(1900),q!==g))return;T(re.at(-1),900)}else{const le=K.shot||K.roll&&a[X].shot;le&&D!==le&&T(le)}t.apply(Y,{from:K.from}),K.tags&&s(K.tags),U(K.ok,"good"),I(Y),_.textContent="Seguir",_.classList.remove("quiet"),_.focus({preventScroll:!0})}function ve(){x!=="step"||_.disabled||(a[b].task&&!N.has(b)?pe():b<a.length-1&&Se(b+1))}const de=()=>b>0?Se(b-1):w();return _.addEventListener("click",ve),y.addEventListener("click",de),sn("#exit").addEventListener("click",w),p.addEventListener("click",()=>A(!u.classList.contains("indexing"))),l.forEach((X,K)=>{const q=document.createElement("button");q.textContent=X,q.addEventListener("click",()=>Se(a.findIndex(Y=>Y.ch===K))),v.append(q)}),M.setAttribute("aria-valuemax",a.length),{home:w,go:Se,forward:ve,at:()=>x==="step"?b:-1,reframe:()=>D&&n(D,1),key(X){x!=="step"||X.altKey||X.ctrlKey||X.metaKey||(X.key==="ArrowRight"?ve():X.key==="ArrowLeft"?de():X.key==="Escape"&&A(!1))}}}const Nx={bosque:["Bosque","madera"],arcilla:["Colinas","ladrillos"],pradera:["Pradera","ovejas"],campo:["Campo","trigo"],montana:["Montaña","rocas"]},Gc={madera:"maderas",arcilla:"ladrillos",lana:"ovejas",trigo:"trigos",mineral:"rocas"},za=["turquesa","coral","ciruela","mostaza"],Hc=i=>6-Math.abs(7-i);function Ux(i){switch(i.kind){case"tile":{if(i.type==="desierto")return["Desierto","No da nada y no lleva número. El ladrón empieza la partida acá."];const[e,t]=Nx[i.type];return[e,`Da ${t}. Produce cuando los dados suman ${i.n}.`]}case"token":return[`Número ${i.n}`,`Si los dados suman ${i.n}, este terreno produce. Pasa ${Hc(i.n)} de cada 36 tiradas${Hc(i.n)===1?"":", y los puntitos te lo recuerdan"}.`];case"town":return["Casa",`Vale 1 punto. Se apoya en una esquina y recibe 1 recurso de cada terreno que toca. Esta es del jugador ${za[i.player]}.`];case"city":return["Ciudad",`Vale 2 puntos y recibe 2 recursos en vez de 1. Se construye reemplazando una casa. Esta es del jugador ${za[i.player]}.`];case"road":return["Camino",`Va en el borde entre dos esquinas y te deja llegar a lugares nuevos. Este es del jugador ${za[i.player]}.`];case"robber":return["Ladrón","El terreno donde está parado no produce. Se mueve cuando los dados suman 7."];case"port":return["Puerto",i.port==="3:1"?"Con una casa o ciudad en este puerto, cambiás 3 recursos iguales por 1 a elección.":`Con una casa o ciudad en este puerto, cambiás 2 ${Gc[i.port]} por 1 recurso a elección.`];case"deck":return[`Mazo de ${Gc[i.res]}`,"De acá salen las cartas que dan los terrenos, y acá vuelven cuando construís."];case"dev":return["Cartas de desarrollo","Se compran boca abajo. Cada una cuesta 1 roca, 1 oveja y 1 trigo."];case"cost":return["Tabla de costos","Qué recursos pagás para construir cada cosa. Conviene tenerla siempre a la vista."];case"award":return i.which==="road"?["Camino más largo","Vale 2 puntos. Es de quien tenga la ruta continua más larga, con 5 caminos como mínimo."]:["Ejército más grande","Vale 2 puntos. Es de quien haya jugado más caballeros, con 3 como mínimo."];case"hand":return["Tu mano","Los recursos que juntaste. En la partida real no se los mostrás a nadie."];case"dice":return["Dados","Cada turno empieza tirando los dos. La suma dice qué terrenos producen, para todos los jugadores."]}}const yn=i=>document.querySelector(i),Wi=i=>document.querySelectorAll(i),Vc=i=>new Promise(e=>setTimeout(e,i));function Ox({set:i,stage:e,board:t,camera:n,controls:s,tween:r,shoot:a,canvas:o,flying:l}){const c=new zu,u=new me,h=new fi,d=yn("#panel");let f=null,_=null,y=!1,p=null,m=null,v=!1,C=-1e3;const M={mesa:()=>({x:0,z:4,w:96,h:84,phi:.67,th:-.16,m:{x:0,z:1,w:43,h:44,phi:.45}}),arriba:()=>({x:0,z:0,w:52,h:48,phi:.02,m:{x:0,z:0,w:41,h:40,phi:.02}}),ras:()=>({x:0,z:1,w:24,h:16,phi:1.4,th:-.35})};function N(A,I){return Wi("[data-view]").forEach(w=>w.setAttribute("aria-pressed",w.dataset.view===A)),a(M[A](),I)}function b(A){u.set(A.clientX/innerWidth*2-1,-(A.clientY/innerHeight)*2+1),c.setFromCamera(u,n);let I=c.intersectObject(i.root,!0).find(w=>w.object.visible)?.object;for(;I&&!I.userData.info;)I=I.parent;return I||null}function g(A,I){A.userData.info.kind==="tile"&&(A=A.parent);const w=A.userData,F=w.liftId=(w.liftId||0)+1;w.baseY??=A.position.y;const S=A.position.y,B=w.baseY+I;r(280,P=>{w.liftId===F&&(A.position.y=S+(B-S)*(1-Math.pow(1-P,4)))})}const x=A=>A&&A.userData.info.kind!=="dice";function D(A){A!==_&&(x(_)&&_!==f&&g(_,0),_=A,x(A)&&A!==f&&g(A,.18),o.style.cursor=A?"pointer":"grab")}function T(){x(f)&&g(f,0),f=null,d.hidden=!0,Wi("[data-piece]").forEach(A=>A.setAttribute("aria-pressed","false"))}function U(A){f!==A&&T(),f=A,x(A)&&g(A,.45);const I=A.userData.info,[w,F]=Ux(I);yn("#panel h2").textContent=w,yn("#panel p").textContent=F,yn("#roll").hidden=I.kind!=="dice",d.hidden=!1,Wi("[data-piece]").forEach(G=>G.setAttribute("aria-pressed",G.dataset.piece.split(" ").includes(I.kind))),Wi("[data-view]").forEach(G=>G.setAttribute("aria-pressed","false")),h.setFromObject(A);const S=h.getCenter(new H),B=h.getSize(new H).length(),P=Math.max(12,B*(Xn()?1.5:2.2)),k=!["town","city","road","robber","dice"].includes(I.kind);a({x:S.x,z:S.z+(Xn()?P*.2:0),w:P,h:P,phi:k?.62:.98,th:yi.clamp(s.getAzimuthalAngle(),-.6,.6)})}const L=()=>y&&f?.userData.info.kind==="dice";return o.addEventListener("pointerdown",A=>p={x:A.clientX,y:A.clientY}),o.addEventListener("pointerup",A=>{if(!y||!p||Math.hypot(A.clientX-p.x,A.clientY-p.y)>7||l()||A.timeStamp-C<450)return;C=A.timeStamp;const I=b(A),w=f;if(I&&I!==w)return U(I);T(),w&&N("mesa")}),o.addEventListener("pointermove",A=>{m=y&&A.pointerType==="mouse"&&!A.buttons?A:null}),o.addEventListener("pointerleave",()=>{m=null,D(null)}),yn("#close").addEventListener("click",()=>{T(),N("mesa")}),Wi("[data-view]").forEach(A=>A.addEventListener("click",()=>{T(),N(A.dataset.view)})),Wi("[data-piece]").forEach(A=>A.addEventListener("click",()=>{const I=A.dataset.piece.split(" "),w=i.picks.filter(F=>F.visible&&I.includes(F.userData.info.kind)).sort((F,S)=>!!S.userData.busy-!!F.userData.busy);U(w[(w.indexOf(f)+1)%w.length])})),yn("#roll").addEventListener("click",async()=>{if(v)return;v=!0,yn("#roll").disabled=!0;const A=[0,1].map(()=>1+Math.floor(Math.random()*6)),I=A[0]+A[1];await e.roll(A,"side");const w=t.tiles.filter(F=>F.n===I);L()&&(yn("#panel h2").textContent=`Salió ${I}`,yn("#panel p").textContent=I===7?"Con 7 no produce nadie: se mueve el ladrón.":`${w.length===1?"Produce 1 terreno":`Producen ${w.length} terrenos`} con el número ${I}.`,await Vc(1300),L()&&(await N("arriba"),e.raise(w),await Vc(1800),y&&e.raise())),v=!1,yn("#roll").disabled=!1}),{view:N,on:()=>y,enable(A){T(),D(null),y=A},tick(){m&&!l()&&(D(b(m)),m=null)},reframe(){f||N("mesa",1)},key(A){A.key==="Escape"&&!d.hidden&&(T(),N("mesa"))}}}const Fx={madera:"madera",arcilla:"ladrillo",lana:"oveja",trigo:"trigo",mineral:"roca",dev:"desarrollo"},ih=["agua","agua-relieve",...["madera","arcilla","lana","trigo","mineral","dorso","caballero","punto","caminos","abundancia","monopolio"].map(i=>`carta-${i}`),"premio-road","premio-army","costos-0","costos-1","costos-2","costos-3"];function zx(i){const e=k_(2026);return{board:e,set:rx(e,i)}}function Bx({scene:i,tween:e,shoot:t,setTags:n,small:s,shades:r,built:a,...o}){document.title="Catán en 3D · Isla Seis";const{board:l,set:c}=a;i.add(c.root);const u=cx({set:c,tween:e,shades:r,small:s}),h=fx(l,s),d=Ox({set:c,stage:u,board:l,tween:e,shoot:t,...o});function f(p){d.enable(p),document.body.classList.toggle("free",p),p&&(n([]),u.raise(),u.apply(h.showcase()),d.view("mesa"))}const y=nh({game:{chapters:dx,key:"isla-seis-paso-3",name:"Catán",intro:"Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.",home:{x:0,z:1,w:52,h:50,phi:.72,th:-.22,m:{x:0,z:0,w:42,h:38,phi:.55,th:-.12}},free:{label:"Explorar la mesa"},cardName:p=>Fx[p],score(p,m){const v=h.points(m);return p.points?v===1?"1 punto":`${v} puntos`:""}},tutorial:h,stage:u,shoot:t,setTags:n,setFree:f});return document.querySelector("#learn").addEventListener("click",()=>y.home()),{guide:y,explorer:d,set:c,board:l,tutorial:h}}const Oo=5.6,Wc=Oo*(640/416),kx=i=>1-Math.pow(1-i,3),Gx=[-6.6,0,6.6],qn={x:-29,z:[6.2,-6.2]};function Hx({tween:i,wake:e}){const t=new Pn,n=new Map,s=a("dorso"),r=Qt({color:"#e4dcc6"});function a(G){const ee=hi(`truco-${G}`),ge=Qt({color:"#f3ead6"});ee.repeat.set(1/Oo,1/Wc),ee.offset.set(.5,.5);const J=()=>{ge.map=ee,ge.needsUpdate=!0,e()};return ee.userData.done?J():ee.userData.ready.then(J,()=>{}),ge}const o=new zs,l=.36,c=Oo/2,u=Wc/2;o.moveTo(c,u-l),o.absarc(c-l,u-l,l,0,Math.PI/2),o.absarc(-c+l,u-l,l,Math.PI/2,Math.PI),o.absarc(-c+l,-u+l,l,Math.PI,Math.PI*1.5),o.absarc(c-l,-u+l,l,Math.PI*1.5,Math.PI*2);const h=new il(o,6),d=.05,f=h.toNonIndexed().rotateX(-Math.PI/2).translate(0,d/2+.004,0),_=h.toNonIndexed().rotateX(-Math.PI/2).rotateZ(Math.PI).translate(0,-d/2-.004,0),y=new as(o,{depth:d,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).translate(0,-d/2,0),p=y.groups[1],m=new Ut;for(const G of["position","normal","uv"]){const ee=y.attributes[G];m.setAttribute(G,new un(ee.array.slice(p.start*ee.itemSize,(p.start+p.count)*ee.itemSize),ee.itemSize))}const v=Io([f,_,m],!0),C={x:24,z:0,ry:.12},M={x:C.x,y:1.2,z:C.z,rx:0,ry:C.ry,rz:Math.PI};function N(G){if(n.has(G))return n.get(G);const ee=new nt(v,[G[0]==="?"?s:a(G),s,r]);return ee.castShadow=ee.receiveShadow=!0,ee.rotation.order="YXZ",ee.visible=!1,ee.userData.cur={...M},b(ee,M),t.add(ee),n.set(G,ee),ee}function b(G,ee){G.position.set(ee.x,ee.y,ee.z),G.rotation.set(ee.rx,ee.ry,ee.rz),G.userData.cur=ee}const g=["x","y","z","rx","ry","rz"];function x(G,ee,{ms:ge=620,delay:J=0,arc:xe=4,hide:he}={}){const Se=G.userData,pe=Se.moveId=(Se.moveId||0)+1,ve={...Se.cur},de=Math.hypot(ee.x-ve.x,ee.z-ve.z),X=Math.abs(ee.rz-ve.rz)>1;if(g.every(q=>Math.abs(ve[q]-ee[q])<.004)){he&&(G.visible=!1);return}const K=X?Math.max(3.4,xe):Math.min(xe,.3+de*.2);i(ge,q=>{if(Se.moveId!==pe)return;const Y=kx(q),re={};for(const le of g)re[le]=ve[le]+(ee[le]-ve[le])*Y;re.y+=Math.sin(Y*Math.PI)*K,b(G,re),q===1&&he&&(G.visible=!1)},J)}const D=new nt(new as(o,{depth:1.1,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2),r),T=new nt(v,[s,s,r]);T.position.y=1.13,T.rotation.z=Math.PI;const U=new Pn;U.add(D,T),U.position.set(C.x,0,C.z),U.rotation.y=C.ry,U.traverse(G=>G.castShadow=G.receiveShadow=!0),t.add(U);const L=(G,ee)=>{const ge=new qe(ee),J=G.attributes.position.count;return G.setAttribute("color",new un(new Float32Array([...Array(J)].flatMap(()=>[ge.r,ge.g,ge.b])),3)),G},A=3.1,I=Io([L(new hn(A,.2,.2),"#e9c78e"),L(new sl(.24,12,8).scale(1.45,1,1).translate(A/2,0,0),"#b92d20")]),w=Qt({vertexColors:!0}),F=[0,1].map(G=>[...Array(30)].map((ee,ge)=>{const J=Math.floor(ge/5),xe=ge%5,he=A/2+.12,Se=qn.x+(J%3-1)*4.5,pe=qn.z[G]+(J<3?-2.5:2.5),ve=ge*37%11/11-.5,[de,X,K]=[[-he,0,Math.PI/2],[0,-he,0],[he,0,-Math.PI/2],[0,he,Math.PI],[0,0,Math.PI/4]][xe],q=new nt(I,w);return q.castShadow=q.receiveShadow=!0,q.visible=!1,q.rotation.order="YXZ",q.userData.to={x:Se+de+ve*.12,y:xe===4?.33:.1,z:pe+X,rx:0,ry:K+ve*.07,rz:0},q.userData.off={x:qn.x-11,y:.2,z:qn.z[G],rx:0,ry:K+1,rz:0},b(q,q.userData.off),t.add(q),q}));let S=[];const B=(G=[])=>{S=G};function P(G){const ee=new Map,ge=he=>((he.charCodeAt(0)*31+he.charCodeAt(he.length-1)*7)%13/13-.5)*.09,J=(he,Se)=>he.forEach((pe,ve)=>ee.set(pe,Se(ve-(he.length-1)/2)));J(G.mine,he=>({x:he*5.95,y:1.75,z:15.8+Math.abs(he)*.35,rx:.36,ry:-he*.07,rz:0})),J(G.rival,he=>G.open?{x:he*5.95,y:.05,z:-15.4,rx:0,ry:0,rz:0}:{x:he*4.4,y:1.8+he*.2,z:-15.4,rx:.36,ry:he*.1,rz:Math.PI}),G.played.forEach(([he,Se,pe])=>ee.set(Se,{x:Gx[pe]+(he?.5:-.2),y:.04,z:he?-4.7:4.7,rx:0,ry:ge(Se),rz:0}));for(const{id:he,x:Se,z:pe,down:ve,lift:de=0}of G.spread)ee.set(he,{x:Se,y:.04+de*.07,z:pe,rx:0,ry:ve?ge(he)*2:0,rz:ve?Math.PI:0});for(const he of S)ee.has(he)&&(ee.get(he).y+=1.5);let xe=0;for(const[he,Se]of ee){const pe=N(he),ve=!pe.userData.on;pe.userData.on=!0,pe.visible=!0,x(pe,Se,ve?{ms:720,delay:xe++*110,arc:6}:{ms:560})}for(const[he,Se]of n)!ee.has(he)&&Se.userData.on&&(Se.userData.on=!1,x(Se,M,{hide:!0,ms:480}));F.forEach((he,Se)=>{let pe=0;he.forEach((ve,de)=>{const X=de<G.score[Se];X!==!!ve.userData.on&&(ve.userData.on=X,X?(ve.visible=!0,x(ve,ve.userData.to,{delay:pe++*60,arc:3})):x(ve,ve.userData.off,{hide:!0,ms:400}))})})}function k(){let G=0;for(const ee of n.values())if(ee.userData.on){const ge=ee.userData,J=ge.moveId,xe=ge.cur.y;i(1500,he=>{ge.moveId===J&&(ee.position.y=xe+Math.abs(Math.sin(he*Math.PI*3))*(1-he)*4)},G++*90)}}return{root:t,stage:{mesh:N,apply:P,raise:B,cheer:k,roll:async()=>{}}}}const Vx={e:"espada",b:"basto",o:"oro",c:"copa"},Fo=i=>parseInt(i,10),zo=i=>i.at(-1),Bo=[["1e"],["1b"],["7e"],["7o"],["3e","3b","3o","3c"],["2e","2b","2o","2c"],["1o","1c"],["12e","12b","12o","12c"],["11e","11b","11o","11c"],["10e","10b","10o","10c"],["7b","7c"],["6e","6b","6o","6c"],["5e","5b","5o","5c"],["4e","4b","4o","4c"]],Xc=i=>Bo.length-Bo.findIndex(e=>e.includes(i)),Wx=(i,e)=>Xc(i)-Xc(e),Ir=i=>Fo(i)>=10?0:Fo(i);function Xx(i){let e=Math.max(...i.map(Ir));return i.forEach((t,n)=>i.slice(n+1).forEach(s=>{zo(t)===zo(s)&&(e=Math.max(e,20+Ir(t)+Ir(s)))})),e}const qx=i=>20+i.reduce((e,t)=>e+Ir(t),0);function Yx(i,e="vos"){const t=i.map(([s,r])=>Math.sign(Wx(s,r))),n=s=>s>0?"vos":"rival";return t.length<2?null:t[0]===0?t[1]?n(t[1]):t.length<3?null:t[2]?n(t[2]):e:t[1]===0||t[1]===t[0]?n(t[0]):t.length<3?null:t[2]?n(t[2]):n(t[0])}const Zx=(i,e)=>i<15&&e<15?"partido":30-Math.max(i,e);function Xi(i){const e=Fo(i),t=Vx[zo(i)];return`${e===1?t==="espada"||t==="basto"?"ancho":"ancho falso":e} de ${t}`}const $x=["La idea","Las cartas","La mano","El truco","El envido","Mentir","La flor","De a cuatro","Repaso"],Ct={x:0,z:1,w:25,h:44,phi:.5},xs={x:0,z:15.4,w:20,h:13,phi:.5},Nr={x:0,z:0,w:17.5,h:22,phi:.35},Kx={...Nr,w:22},Ba={x:qn.x,z:0,w:19,h:27,phi:.35},wr={x:0,z:0,w:27,h:22,phi:.35},bn=i=>({pos:{x:0,y:.4,z:9.9},text:i,voice:"vos"}),Gn=i=>({pos:{x:0,y:.4,z:-9.8},text:i,voice:"rival"}),bt=(i,e=1300)=>({tag:i,ms:e,alone:!0}),qi=i=>i[0].toUpperCase()+i.slice(1);function Jx(){const i=P=>(k=>P.played.filter(G=>G[0]===k).length),e=(P,k)=>({alone:!0,do:G=>{const ee=P?G.rival:G.mine,ge=i(G)(P);ee.splice(ee.indexOf(k),1),G.played.push([P,k,ge])}}),t=P=>e(0,P),n=P=>e(1,P),s=(P,k)=>G=>{Object.assign(G,{mine:[...P],rival:[...k],played:[],spread:[],open:!1})},r=(P,k)=>G=>{G.score[P]+=k},a=(P,k)=>{const G=P.indexOf(k)-(P.length-1)/2;return{x:G*5.95,y:.8,z:19.6+Math.abs(G)*.3}},o=(P,k,G)=>P.map(ee=>({pos:a(P,ee),name:qi(Xi(ee)),good:ee===k,no:G[ee]})),l=(P,k,G=6.3,ee=9.6)=>P.map((ge,J)=>{const xe=Math.floor(J/k),he=Math.min(k,P.length-xe*k),Se=Math.ceil(P.length/k);return{id:ge,x:(J%k-(he-1)/2)*G,z:(xe-(Se-1)/2)*ee}}),c=(P,k)=>P.map((G,ee)=>({pos:{x:G.x,y:.3,z:G.z+5.2},text:k[ee]})).filter(G=>G.text),u=P=>({x:P.x,y:.3,z:P.z+4.1}),h=P=>k=>{Object.assign(k,{spread:P,mine:[],rival:[],played:[]})},d=["1e","1b","7e","7o"],f=l(d,2,7.2,11.6),_=[2,0,3,1].map((P,k)=>({id:d[P],x:f[k].x,z:f[k].z})),y=l(["3o","2c","1c","12b","11e","10o"],3,7.2,11.6),p=l(["7b","6c","5o","4e"],2,7.2,11.6),m=l(["12b","2c"],2,8.4),v=l(Bo.map(P=>P[P.length>2?2:0]),5,6.4,9.8),C=["El ancho de espada le gana a todas.","El ancho de basto: solo pierde con el de espada.","El 7 de espada: tercero.","El 7 de oro: cuarto, y el último de los fuertes.","Los 3, de cualquier palo.","Los 2, de cualquier palo.","Los anchos falsos: el 1 de oro y el 1 de copa.","Los 12.","Los 11.","Los 10.","Los 7 falsos: el de basto y el de copa.","Los 6.","Los 5.","Los 4: no le ganan a ninguna."],M=l(["1e","1b","7e","7o","3o","2c"],3,7.2,10.6),N=["Ancho de espada: levantás las cejas.","Ancho de basto: guiñás un ojo.","7 de espada: torcés la boca a la derecha.","7 de oro: torcés la boca a la izquierda.","Un 3: te mordés el labio de abajo.","Un 2: tirás un besito."],b=[...l(["?a","?b","?c"],3,2.6).map((P,k)=>({...P,z:-14.5,down:!0,lift:k})),...[-1,1].flatMap(P=>["d","e","f"].map((k,G)=>({id:`?${k}${P}`,x:P*13,z:(G-1)*2.6,down:!0,lift:G})))],g={mine:["2b","7o","5c"],rival:["12c","3e","6o"]},x={mine:["3e","6c","1b"],rival:["2o","7e","12o"]},D={mine:["7o","6o","2b"],rival:["5b","4b","12e"]},T={mine:["7b","4b","5o"],rival:["1o","3c","6e"]},U={mine:["4c","5o","6e"],rival:["12b","11c","2e"]},L={mine:["3c","6c","11c"],rival:["4o","7e","10b"]},A=(...P)=>k=>{Object.assign(k,{mine:[],rival:[],spread:[],played:P.flatMap(([G,ee],ge)=>[[0,G,ge],[1,ee,ge]])})},I=[{ch:0,title:"Llegá a 30 puntos",shot:Ba,set:P=>P.score=[7,4],text:"Gana quien llega primero. Se anota con fósforos: cuatro arman un cuadrado y el quinto lo cruza. Cada cuadrado cruzado son 5 puntos.",tags:[{pos:{x:qn.x+4.6,y:.4,z:qn.z[0]+2.4},text:"Vos: 7"},{pos:{x:qn.x+4.6,y:.4,z:qn.z[1]+2.4},text:"Rival: 4"}]},{ch:0,title:"Las malas y las buenas",shot:Ba,set:P=>P.score=[17,9],text:"Los primeros 15 puntos son las malas. De ahí a 30, las buenas. Los tuyos son los de abajo: ¿cuántos tenés?",task:{options:[["12",!1,"Contá de nuevo: cada cuadrado cruzado son 5."],["17",!0],["20",!1,"Casi. El último cuadrado todavía no está completo."]],ok:"Tres cuadrados y 2 sueltos: 17. Ya estás en las buenas. Tu rival, con 9, sigue en las malas."}},{ch:0,title:"Tres cartas para cada uno",shot:Ct,set:P=>P.score=[0,0],text:"Se juega con cartas españolas, sin los 8, los 9 ni los comodines. En cada mano se reparten 3.",task:{button:"Repartir",after:s(g.mine,g.rival),ok:"Las de abajo son tuyas. Quien no repartió es mano: juega primero, y eso le da ventaja en los empates."}},{ch:1,title:"Las cuatro más fuertes",shot:Nr,set:h(f),text:"En el truco el número engaña: el 1 de espada le gana a todo. Estas son las cuatro mejores, en orden.",tags:c(f,["1. Ancho de espada","2. Ancho de basto","3. Siete de espada","4. Siete de oro"])},{ch:1,title:"Ahora ordenalas vos",shot:Nr,set:h(_),text:"Tocalas de la más fuerte a la más floja. Si te equivocás, tocá la carta otra vez para sacarla.",task:{sequence:d.map(P=>({pos:u(_.find(k=>k.id===P)),name:qi(Xi(P))})),after:h(f),ok:"Eso: espada, basto, 7 de espada y 7 de oro. Son las únicas que hay que saber de memoria.",tags:c(f,["1","2","3","4"])}},{ch:1,title:"Después vienen los 3",shot:Kx,set:h(y),text:"Siguen los 3 y los 2. Después los anchos falsos, que son el 1 de oro y el de copa. Y recién ahí las figuras: 12, 11 y 10.",tags:c(y,["5. Los 3","6. Los 2","7. Ancho falso","8. Los 12","9. Los 11","10. Los 10"])},{ch:1,title:"Y las más flojas",shot:Nr,set:h(p),text:"Los 7 de basto y de copa son los 7 falsos: valen poco. Al final quedan los 6, los 5 y los 4.",tags:c(p,["11. Los 7 falsos","12. Los 6","13. Los 5","14. Los 4"])},{ch:1,title:"¿Cuál gana?",shot:{...wr,h:15,w:20},set:h(m),text:"Un 12 de basto contra un 2 de copa. Tocá la que gana.",task:{spots:m.map(P=>({pos:u(P),name:qi(Xi(P.id)),good:P.id==="2c",no:"Parece, pero no: las figuras están abajo de los 3, los 2 y los 1."})),ok:"El 2 mata al 12. El palo no importa, salvo en los 1 y los 7."}},{ch:1,id:"orden",title:"El orden completo",shot:{x:0,z:0,w:32,h:31,phi:.25},set:h(v),text:"Tocá cualquiera para recordar su lugar. Las que tienen el mismo número empatan, salvo los 1 y los 7.",look:v.map((P,k)=>({pos:u(P),name:qi(Xi(P.id)),say:`${k+1}. ${C[k]}`}))},{ch:2,title:"La primera",shot:Ct,set:P=>{s(g.mine,g.rival)(P),n("12c").do(P)},turns:[n("12c")],before:s(g.mine,g.rival),text:"Cada uno tira una carta por vez, y gana la más fuerte. El rival es mano y tiró un 12 de copa. ¿Con cuál le ganás gastando lo menos posible?",task:{spots:o(g.mine,"2b",{"7o":"Le gana, pero es una de tus mejores cartas. Con menos alcanza.","5c":"El 5 pierde contra el 12."}),turns:[t("2b")],ok:"Ganaste la primera con lo justo. Quien gana tira primero en la que sigue."}},{ch:2,title:"La segunda",shot:Ct,text:"Te quedan un 7 de oro y un 5. Guardate la buena para el final: tirá el 5.",task:{spots:o(["7o","5c"],"5c",{"7o":"También se puede, y es buena jugada. Esta vez guardalo, así ves cómo se define una tercera."}),turns:[t("5c"),n("3e")],ok:"El 3 mata al 5. Ganaron una cada uno, así que se define en la tercera."}},{ch:2,title:"La tercera",shot:Ct,set:P=>n("6o").do(P),turns:[n("6o")],text:"El rival ganó la segunda, así que tira primero: un 6. Te queda una sola carta.",task:{spots:o(["7o"],"7o",{}),turns:[t("7o"),{do:r(0,1)}],ok:"Ganaste dos de tres, y con eso la mano: 1 punto. Un fósforo para vos."}},{ch:2,title:"Si empatan, es parda",shot:Ct,set:A(["3c","3b"],["2o","12e"]),who:"vos",text:"Dos cartas de igual valor empatan. La primera salió parda y en la segunda tiraste un 2 contra un 12. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["El rival",!1,"Fijate en la segunda: el 2 mata al 12."],["Falta la tercera",!1,"No hace falta. Con la primera parda, define la segunda."]],ok:"Con la primera parda, gana quien se lleva la segunda. Ya está: no se juega la tercera."}},{ch:2,title:"La primera vale más",shot:Ct,set:A(["3o","2e"],["6o","6b"]),who:"vos",text:"Ahora ganaste la primera y la segunda salió parda. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["Nadie",!1,"Siempre gana alguien. ¿Quién se llevó la primera?"],["Falta la tercera",!1,"No hace falta: quien ganó la primera ya tiene ventaja."]],ok:"Con cualquier empate después, gana quien se llevó la primera. ¿Y si las tres salen pardas? Gana el mano."}},{ch:3,title:"Cantá truco",shot:Ct,set:s(x.mine,x.rival),text:"Una mano vale 1 punto. Si alguien canta truco y el otro quiere, pasa a valer 2. Tenés ancho de basto, 3 y 6: hay con qué.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Gn("Quiero"))],ok:'Quiso: la mano vale 2. Si te decía "no quiero", se terminaba ahí y te llevabas 1.'}},{ch:3,title:"Te suben la apuesta",shot:Ct,turns:[bt(Gn("¡Quiero retruco!"))],text:"Quien quiso puede subir. Retruco vale 3 y vale cuatro vale 4. Tenés ancho de basto, 3 y 6. ¿Qué le decís?",task:{options:[["Quiero",!0],["No quiero",!1,"Con el ancho de basto y un 3 conviene pelearla. Si no querés, se lleva 2."],["¡Quiero vale cuatro!",!1,"Se puede, y él tendría que contestar. Pero el ancho de espada puede estar del otro lado. Esta vez, con querer alcanza."]],turns:[bt(bn("Quiero"))],ok:'La mano ahora vale 3. Solo puede subir quien dijo el último "quiero": o sea, vos.'}},{ch:3,title:"A jugarla",shot:Ct,text:"Sos mano, así que arrancás. Mirá cómo se define.",task:{button:"Jugar la mano",turns:[t("3e"),n("2o"),t("6c"),n("7e"),n("12o"),t("1b"),{do:r(0,3)}],ok:"El 3 ganó la primera, el 7 de espada la segunda y tu ancho de basto la tercera. Son 3 puntos."}},{ch:3,title:"¿Cuánto se pierde?",shot:Ct,turns:[bt(Gn("¡Truco!"))],set:s(["4e","10c","6b"],["3b","1o","5e"]),text:"Nueva mano, y te cantan truco. Si no querés, ¿cuántos puntos se lleva el rival?",task:{options:[["Ninguno",!1,"Algo se lleva: no querer tiene su precio."],["1 punto",!0],["2 puntos",!1,"Serían 2 si querías y perdías la mano."]],turns:[bt(bn("No quiero")),{do:r(1,1)}],ok:"No querer cuesta lo que valía antes de subir: truco 1, retruco 2, vale cuatro 3."}},{ch:4,title:"El envido va aparte",shot:xs,set:s(D.mine,D.rival),text:"Es otra apuesta: quién suma más con dos cartas del mismo palo. Tocá las dos que son del mismo palo.",task:{collect:D.mine.map(P=>({pos:a(D.mine,P),name:qi(Xi(P)),...P==="2b"?{no:"Esa es de basto. Buscá las dos de oro."}:{say:"Esa es de oro. Falta la otra."}})),raise:["7o","6o"],ok:"Dos del mismo palo valen 20 más sus números: 20 + 7 + 6 son 33. Es el máximo que existe."}},{ch:4,title:"Las figuras valen cero",shot:xs,set:s(["12c","5c","3e"],D.rival),points:25,text:"Para el envido, el 10, el 11 y el 12 valen 0. ¿Cuánto tenés acá?",task:{options:[["37",!1,"El 12 no suma 12: para el envido vale 0."],["25",!0],["28",!1,"El 3 es de espada. Contá solo las dos de copa."]],raise:["12c","5c"],ok:"20 + 0 + 5 son 25."}},{ch:4,title:"Sin dos del mismo palo",shot:xs,set:s(["7e","4c","11b"],D.rival),points:7,text:"Si las tres son de distinto palo, no se suman los 20: vale solo tu carta más alta. ¿Cuánto tenés?",task:{options:[["31",!1,"Los 20 van solo con dos cartas del mismo palo."],["11",!1,"El 11 es figura: vale 0."],["7",!0]],raise:["7e"],ok:"Tenés 7. Con tan poco conviene callarse, o mentir."}},{ch:4,title:"Cantá envido",shot:Ct,set:s(D.mine,D.rival),text:"Se canta en la primera, antes de tirar tu carta. Tenés 33: aprovechalo.",task:{button:"Cantar envido",turns:[bt(bn("¡Envido!")),bt(Gn("Quiero")),bt(bn("Treinta y tres")),bt(Gn("Son buenas")),{do:r(0,2)}],ok:'"Son buenas" quiere decir que perdió: tenía 29. El envido vale 2. Si empatan, gana el mano. Y ahora se juegan las cartas.'}},{ch:4,title:"Se puede subir",shot:Ct,text:"Envido suma 2 y real envido suma 3. Si no se quiere, vale lo que ya estaba cantado, o 1 si recién empezaba. Cantaron envido, real envido y quiero. ¿Cuánto vale?",task:{options:[["3",!1,"Se suman los dos cantos, no solo el último."],["5",!0],["6",!1,"Envido son 2 y real envido son 3."]],ok:"2 + 3 son 5. Si no lo querían, eran 2: los del envido que ya estaba."}},{ch:4,title:"La falta envido",shot:Ba,set:P=>{P.keep=P.score,P.score=[22,18]},falta:[22,18,8],text:"Depende de la mesa: arréglenlo antes. Lo común: con los dos en las malas, va el partido. Si no, vale lo que le falta para 30 al que va ganando. ¿Cuánto vale con 22 a 18?",task:{options:[["12",!1,"Eso le falta a quien va perdiendo."],["8",!0],["30",!1,"No: solo lo que le falta al que va ganando."]],ok:"De 22 a 30 faltan 8. Si la gana quien va adelante, se termina el partido."}},{ch:4,title:"El envido está primero",shot:Ct,set:P=>{P.score=P.keep,s(T.mine,T.rival)(P)},turns:[bt(Gn("¡Truco!"))],text:"Te cantan truco de entrada, pero tenés 31 de envido. ¿Qué le decís?",task:{options:[["¡El envido está primero!",!0],["Quiero",!1,"Si querés el truco, ya no podés cantar envido. Y tenés 31."],["No quiero",!1,"Así perdés 1 punto sin aprovechar tus 31."]],turns:[bt(bn("¡El envido está primero!")),bt(Gn("No quiero")),{do:r(0,1)}],ok:"No quiso: 1 punto para vos. Primero se resuelve el envido y después contestás el truco."}},{ch:5,title:"Acá se miente",shot:Ct,set:s(U.mine,U.rival),text:"Un 4, un 5 y un 6: no le ganás a nadie. Pero el rival no lo sabe. Cantá igual.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Gn("No quiero")),{do:r(0,1)}],ok:"Se achicó y ganaste 1 punto con las peores cartas. Y no tenés que mostrarlas."}},{ch:5,title:"A veces no te creen",shot:Ct,set:s(["4e","6o","5b"],["1e","3c","2b"]),turns:[bt(bn("¡Truco!")),bt(Gn("¡Quiero retruco!"))],text:"Probaste de nuevo y esta vez te subió. Tenés un 4, un 6 y un 5. ¿Qué hacés?",task:{options:[["Quiero",!1,"Valiente, pero con estas cartas perderías 3."],["No quiero",!0]],turns:[bt(bn("No quiero")),{do:r(1,2)}],ok:'Perdiste 2 en vez de 3. También podés "irte al mazo": dejás la mano y el rival cobra lo que estaba en juego.'}},{ch:6,title:"La flor",shot:xs,set:s(L.mine,L.rival),text:"En general no se usa, así que arréglenlo antes de empezar. Es tener las tres cartas del mismo palo, como estas de copa.",task:{button:"Cantar flor",shot:Ct,turns:[bt(bn("¡Flor!")),{do:r(0,3)}],ok:"Vale 3 puntos, y en esa mano no se juega el envido. Si juegan sin flor, contás el envido con tus dos mejores."}},{ch:6,title:"Flor contra flor",shot:xs,flor:29,text:"Si los dos tienen, gana la más alta: 20 más las tres cartas. ¿Cuánto vale la tuya?",task:{options:[["40",!1,"El 11 es figura: vale 0."],["26",!1,"Te faltó sumar una carta."],["29",!0]],raise:L.mine,ok:"20 + 3 + 6 + 0 son 29. También se puede subir, con contraflor y contraflor al resto. Cuánto valen cambia según la mesa."}},{ch:7,title:"De a cuatro, en parejas",shot:{x:0,z:0,w:34,h:42,phi:.45},set:P=>{s(["3b","7c","12o"],[])(P),P.spread=b},text:"Tu compañero se sienta enfrente y los puntos son de los dos. En cada vuelta tiran los cuatro y gana la carta más alta. En el envido cuenta el mejor de cada pareja.",tags:[{pos:{x:0,y:.4,z:-8.6},text:"Tu compañero"},{pos:{x:-13,y:.4,z:7.6},text:"Rival"},{pos:{x:13,y:.4,z:7.6},text:"Rival"},{pos:{x:0,y:.4,z:9.9},text:"Vos"}]},{ch:7,title:"Las señas",shot:wr,set:h(M),text:"Con tu compañero se avisan las cartas con gestos, sin que los vean. Tocá cada una. Pueden cambiar un poco según dónde juegues.",look:M.map((P,k)=>({pos:u(P),name:qi(Xi(P.id)),say:N[k]}))},{ch:8,title:"¿Cuál es la más fuerte?",shot:{...wr,h:15},set:h(l(["1c","3b","7c"],3,7.6)),quiz:[["El 1 de copa",!1,"Es un ancho falso: pierde contra los 3 y los 2."],["El 3 de basto",!0,"Bien. El 1 de copa y el 7 de copa son falsos."],["El 7 de copa",!1,"Es un 7 falso. Los buenos son el de espada y el de oro."]]},{ch:8,title:"Los dos tienen 27 de envido y vos sos mano. ¿Quién gana?",shot:Ct,set:s(["5e","2e","10b"],["4o","3o","11c"]),quiz:[["Yo",!0,"Eso: en el envido, el empate es del mano."],["El rival",!1,"El empate tiene dueño: el que juega primero."],["Nadie",!1,"Siempre lo gana alguien."]]},{ch:8,title:"Cantaste truco, te dicen retruco y querés. ¿Cuánto vale la mano?",shot:Ct,quiz:[["2 puntos",!1,"Eso vale el truco solo."],["3 puntos",!0,"Bien: truco 2, retruco 3, vale cuatro 4."],["4 puntos",!1,"Eso es el vale cuatro."]]},{ch:8,title:"Ya sabés jugar al truco",shot:wr,set:h(f),end:!0,cheer:!0,text:"Lo que falta se aprende jugando: cuándo cantar, cuándo callarse y cuándo mentir. Si te trabás con las cartas, volvé a mirar el orden."}],w=P=>k=>P?.forEach(G=>G.do?.(k)),F=()=>({mine:[],rival:[],played:[],spread:[],score:[0,0],open:!1});function S(P,k){const G=F();for(let ee=0;ee<=P;ee++){const ge=I[ee];ge.set?.(G),ge.task&&(ee<P||k)&&(w(ge.task.turns)(G),ge.task.after?.(G))}return G}function B(P){const k=S(P-1,!0),G=I[P];return G.before?G.before(k):G.turns.some(ee=>ee.do)||G.set?.(k),k}return{steps:I,stateAt:S,beforeTurns:B,check:{envido:Xx,falta:Zx,flor:qx,winner:Yx},showcase:()=>({...F(),mine:["1b","1e","7o"],rival:["?a","?b","?c"],played:[[1,"12c",0],[0,"3o",0]],score:[7,4]})}}const sh=["dorso","1b","1e","7o","12c","3o","2b","5c","7e"].map(i=>`truco-${i}`);function Qx({scene:i,tapCards:e,tween:t,wake:n,shoot:s,setTags:r}){document.body.classList.add("truco"),document.title="Truco en 3D · Isla Seis",document.querySelector("#scene").setAttribute("aria-label","Mesa en 3D con cartas españolas y fósforos para anotar.");const{root:a,stage:o}=Hx({tween:t,wake:n}),l=Jx();i.add(a),e({w:5.8,h:8.8});const c={chapters:$x,key:"truco-paso-1",name:"Truco",wait:900,intro:"Aprendé truco argentino jugando: qué carta gana, cuándo cantar y cómo mentir. Mano a mano, paso por paso.",home:{x:0,z:1,w:27,h:42,phi:.62,th:-.16},free:{label:"Ver el orden de las cartas",go:l.steps.findIndex(u=>u.id==="orden")},score:(u,h)=>u.ch<2||u.ch>6?"":`Vos ${h.score[0]} · Rival ${h.score[1]}`};return{guide:nh({game:c,tutorial:l,stage:o,shoot:s,setTags:r,setFree:()=>{}}),tutorial:l,stage:o,root:a,ahead:[...new Set(l.steps.flatMap((u,h)=>{const d=l.stateAt(h,!0);return[...d.mine,...d.rival,...d.played.map(f=>f[1]),...d.spread.map(f=>f.id)]}))].filter(u=>u[0]!=="?").map(u=>({ready:()=>hi(`truco-${u}`).userData.ready,make:()=>o.mesh(u)}))}}const ka=90,jx=Xt*5.5*Math.cos(Math.PI/6),eM=(i,e)=>Math.max(Math.abs(e),Math.abs(i*.866+e/2),Math.abs(i*.866-e/2))<jx;function tM(i,e){const t=new Xs(1,1).rotateX(-Math.PI/2),n=new wo(new Float32Array(ka),1);t.setAttribute("dark",n);const s=new ui({transparent:!0,depthWrite:!1,vertexShader:"attribute float dark; varying float k; varying vec2 p; void main() { k = dark; p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying float k; varying vec2 p; void main() { vec2 q = p * p; float d = 1.0 - smoothstep( 0.1, 1.0, sqrt( q.x * q.x + q.y * q.y ) ); gl_FragColor = vec4( 0.05, 0.025, 0.01, d * k ); }"}),r=new Su(t,s,ka);r.frustumCulled=!1,r.renderOrder=20,r.count=0,i.add(r);const a=new Set,o=new Set,l=new H,c=new ct,u=new on,h=new H,d=new H(0,1,0);let f=!1,_=0;const y=()=>{for(const p of o)p.castShadow=!0,a.delete(p);o.clear(),f=!1};return{lift(p){o.delete(p),!a.has(p)&&(a.add(p),p.castShadow=!1,f=!0)},drop(p){a.has(p)&&o.add(p)},settle:y,tick(p){let m=f;o.size&&(o.size===a.size||p-_>260)&&(m=!0),m&&(y(),_=p);let v=0;for(const C of a){if(!C.visible||v>=ka)continue;C.geometry.boundingBox||C.geometry.computeBoundingBox();const M=C.geometry.boundingBox;C.getWorldPosition(l);const N=e&&eM(l.x,l.z)?e:0,b=Math.max(0,l.y-N),g=1.25+b*.05;h.set((M.max.x-M.min.x)*C.scale.x*g,1,(M.max.z-M.min.z)*C.scale.z*g),l.set(l.x+b*.2,N+.03,l.z+b*.23),r.setMatrixAt(v,c.compose(l,u.setFromAxisAngle(d,C.rotation.y),h)),n.array[v++]=.62*(1-Math.min(.72,b/11))}return(r.count||v)&&(r.count=v,r.instanceMatrix.needsUpdate=n.needsUpdate=!0),m}}}const bs=i=>document.querySelector(i),Wt=matchMedia("(max-width: 760px), (pointer: coarse)").matches,Tr=matchMedia("(prefers-reduced-motion: reduce)").matches,Yi=(i,e,t)=>new H(i,e,t),rh={catan:[Bx,ih],truco:[Qx,sh]};let qc=performance.now();const kt=async()=>{performance.now()-qc<24||(await new Promise(i=>{const e=setTimeout(i,40);requestAnimationFrame(()=>{clearTimeout(e),setTimeout(i)})}),qc=performance.now())},aM=async()=>{if(await Vr($t.wood(Wt)),await ol(),!navigator.connection?.saveData){for(const[,i]of Object.values(rh))await Vr(i);await iM()}},nM=["Titulo",'"Instrument Sans Variable"'],ah=()=>Promise.all(nM.map(i=>document.fonts.load(`400 40px ${i}`,"Aá8")));let Ur=null,$i=null;const oh=(i=()=>{})=>($i??={tell:i,done:(async()=>{await ah(),await kt();const e=zx(Wt);return await kt(),await $t.pieces(e.set.root,{parts:e,small:Wt,game:"catan",breathe:t=>($i.tell(t),kt())}),e})()},$i.tell=i,$i.done);async function iM(){const{renderer:i,scene:e}=await ol();if(Ur)return;const{root:t}=(await oh()).set,n=new Jt(32,1,4,500);n.position.set(0,90,60),n.lookAt(0,0,0);for(const r of[...ih,...sh]){if(await kt(),Ur)return;i.initTexture(hi(r))}await i.compileAsync(t,n,e);const s=[...t.children];for(let r=0;r<s.length;r+=6){if(await kt(),Ur)return;const a=[],o=new Set(s.slice(r,r+6));for(const l of s)a.push([l,"visible",l.visible]),l.visible=o.has(l);for(const l of o)l.traverse(c=>{a.push([c,"frustumCulled",c.frustumCulled]),c.frustumCulled=!1});e.add(t),i.setPixelRatio(1),i.setSize(64,64,!1),i.shadowMap.needsUpdate=!0,i.render(e,n),e.remove(t);for(const[l,c,u]of a)l[c]=u}}function sM(){$i?.done.then(({set:i})=>i.root.traverse(e=>{e.geometry?.dispose();for(const t of[e.material].flat())t?.map?.dispose()}),()=>{}),$i=null}let rM=null;const ol=()=>rM??=(async()=>{await kt();const i=new E_({canvas:bs("#scene"),antialias:!0,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=Es,i.shadowMap.autoUpdate=!1,i.toneMapping=ko;const e=new _u;await kt();const t=new Hs(i);e.environment=t.fromScene(new B_,.04).texture,await kt();const n=new nt(new Vs(112,4,92,4,1.4),void 0);return n.position.y=-2,n.receiveShadow=!0,e.add(n),$t.scene({scene:e,renderer:i,table:n,small:Wt}),await kt(),await Vr($t.wood(Wt)),i.initTexture(n.material.map),await kt(),{renderer:i,scene:e}})();async function oM(i,e){const[t,n]=rh[i];Ur=i,i!=="catan"&&sM();let s=0;const r=Z=>e(s=Math.max(s,Z)),a=Vr([...$t.wood(Wt),...n],Z=>r(.05+Z*.35));a.catch(()=>{}),await ah();const{renderer:o,scene:l}=await ol(),c=i==="catan"?await oh(Z=>r(.4+Z*.35)):null;$t.play(i);const u=tM(l,i==="catan"?Rn:0),h=new Jt(32,1,4,500),d=new T_(h,o.domElement);Object.assign(d,{enableDamping:!Tr,minDistance:11,maxDistance:230,maxPolarAngle:Wt?1.2:1.45,zoomToCursor:!0,rotateSpeed:Wt?.45:.7}),d.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN};const f=Wt?.24:.12,_=()=>Math.min(devicePixelRatio,Wt?2:1.5);let y=1,p=0,m=0,v=0,C=0,M=!1,N=!1,b=24,g=null,x=0;function D(Z){Math.abs(Z-p)<.01||(p=Z,o.setPixelRatio(Z),o.setSize(innerWidth,innerHeight,!1),B())}function T(Z){const ne=Z-m;if(m=Z,!(ne>250)){if(g){if(++g.n>4&&(g.sum+=ne),g.n<16)return;const $=g.sum/12;$>g.was*.85&&(y=g.level,b=$*1.5),g=null,v=C=0;return}ne>b?(v+=1,C=0,x+=ne):(C++,v=Math.max(0,v-.5),v||(x=0)),v>=10&&y>.5&&(g={n:0,sum:0,was:Math.min(x/10,60),level:y},y=Math.max(.5,y*.82),v=C=x=0),C>1500&&y<1&&(y=Math.min(1,y*1.12),C=0)}}let U=4;const L=(Z=4)=>U=Math.max(U,Z),A=new Set,I=Z=>Z<.5?8*Z**4:1-Math.pow(-2*Z+2,4)/2,w=(Z,ne,$=0,ie=!0)=>new Promise(ue=>{A.add({t0:performance.now()+(Tr?0:$),ms:Tr?1:Z,fn:ne,done:ue,moves:ie})});d.addEventListener("change",()=>L());const F=bs("#lesson");let S=0;function B(){o.setScissorTest(S>0),o.setScissor(0,S,innerWidth,innerHeight-S)}new ResizeObserver(()=>{S=F.hidden||F.classList.contains("indexing")?0:Math.max(0,F.offsetHeight-11*parseFloat(getComputedStyle(document.documentElement).fontSize)-8),B(),L()}).observe(F);let P=null,k=!1;const G={x:0,y:0};function ee(){const Z=innerWidth,ne=innerHeight;if(F.hidden)return{x:0,y:0,w:Z,h:ne};const $=F.getBoundingClientRect();return Xn()?{x:0,y:46,w:Z,h:Math.max(140,$.top-18)}:$.width>Z*.7?{x:0,y:0,w:Z,h:Math.max(120,$.top)}:{x:$.right,y:0,w:Z-$.right,h:ne}}const ge=()=>h.setViewOffset(innerWidth,innerHeight,-G.x,-G.y,innerWidth,innerHeight);function J(Z,ne){const $=ee(),ie=Math.tan(h.fov*Math.PI/360);return Math.max(ne/2/ie*(innerHeight/$.h),Z/2/(ie*h.aspect)*(innerWidth/$.w))}function xe(Z,ne,$=1100){const ie=h.position.clone(),ue=d.target.clone(),z=$t.lamp().clone(),oe=P={},se=new Ps().setFromVector3(ie.clone().sub(ue)),Me=new Ps().setFromVector3(Z.clone().sub(ne)),be=Math.atan2(Math.sin(Me.theta-se.theta),Math.cos(Me.theta-se.theta)),we=ee(),ze={...G},Ze={x:we.x+we.w/2-innerWidth/2,y:we.y+we.h/2-innerHeight/2};return w($,Ee=>{if(P!==oe)return;const Ue=I(Ee);G.x=ze.x+(Ze.x-ze.x)*Ue,G.y=ze.y+(Ze.y-ze.y)*Ue,ge(),z.distanceTo(ne)>.5&&(k=Ee===1,$t.light(z.x+(ne.x-z.x)*Ue,z.z+(ne.z-z.z)*Ue)),d.target.lerpVectors(ue,ne,Ue),h.position.setFromSpherical(new Ps(se.radius+(Me.radius-se.radius)*Ue,se.phi+(Me.phi-se.phi)*Ue,se.theta+be*Ue)).add(d.target),Ee===1&&(P=null)},0,!1)}const he=o.domElement;let Se=null;he.addEventListener("pointerdown",Z=>{Se=[Z.clientX,Z.clientY],N=!0}),he.addEventListener("pointermove",Z=>{Se&&Math.hypot(Z.clientX-Se[0],Z.clientY-Se[1])>8&&(P=null)});for(const Z of["pointerup","pointercancel"])addEventListener(Z,()=>{Se=null,N=!1});he.addEventListener("wheel",()=>P=null,{passive:!0});let pe=null,ve=null;function de(Z,ne){pe=Z;const{x:$,z:ie,w:ue,h:z,phi:oe=.5,th:se=0}=$t.shot(Z),Me=Yi($,0,ie),be=Xn()&&Z.m?J(ue,z*Math.cos(oe)+3):J(ue*1.06,(z*Math.cos(oe)+3)*1.1);return X(),ve={pos:Yi(0,0,0).setFromSphericalCoords(be,oe,se).add(Me),t:Me,d:be,th:se},xe(ve.pos,Me,$t.ms(ne))}function X(){Object.assign(d,{minDistance:6,maxDistance:230,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0})}function K(){if(!ve||P||Ke?.on())return;Object.assign(d,{minDistance:ve.d*.4,maxDistance:ve.d*1.5,minAzimuthAngle:ve.th-.9,maxAzimuthAngle:ve.th+.9});const Z=d.target,ne=ve.d*.32,$=yi.clamp(Z.x,ve.t.x-ne,ve.t.x+ne)-Z.x,ie=yi.clamp(Z.z,ve.t.z-ne,ve.t.z+ne)-Z.z;($||ie)&&(Z.x+=$,Z.z+=ie,h.position.x+=$,h.position.z+=ie)}const q=bs("#center");let Y=!1;q.addEventListener("click",()=>de(pe,700));function re(){const Z=!!ve&&!P&&(h.position.distanceTo(ve.pos)>ve.d*.07||d.target.distanceTo(ve.t)>ve.d*.05);Z!==Y&&(Y=Z,q.classList.toggle("on",Z),q.tabIndex=Z?0:-1,Z&&(q.style.top=`${(F.hidden?bs(".dock").getBoundingClientRect().top+40:ee().h)-30}px`))}const le=bs("#tags"),ce=Yi(0,0,0);let _e=[];function Ie(Z){le.replaceChildren(),_e=Z.map(ne=>{const $=document.createElement(ne.onTap?"button":"span");return $.className=ne.onTap?"spot":ne.voice?`voice ${ne.voice}`:ne.no?"tag no":ne.sum?"tag sum":ne.big?"tag big":"tag",ne.mark&&($.classList.add("mark"),$.textContent=ne.mark),ne.onTap?($.setAttribute("aria-label",ne.name),$.addEventListener("click",()=>ne.onTap($))):$.textContent=ne.text,le.append($),{el:$,pos:Yi(ne.pos.x,ne.pos.y,ne.pos.z),tap:!!ne.onTap,label:!ne.onTap&&!ne.voice&&!ne.no}});for(const ne of _e)ne.label&&(ne.w=ne.el.offsetWidth,ne.h=ne.el.offsetHeight);Te(),L()}function Te(){const Z=[];for(const ne of _e){ce.copy(ne.pos).project(h);let $=(ce.x+1)/2*innerWidth,ie=(1-ce.y)/2*innerHeight;if(ne.label){const ue=ne.w/2+6;$>0&&$<innerWidth&&($=Math.max(ue,Math.min(innerWidth-ue,$)));for(const z of Z)Math.abs(z.x-$)<(z.w+ne.w)/2+4&&Math.abs(z.y-ie)<(z.h+ne.h)/2+3&&(ie=z.y+(z.h+ne.h)/2+3);Z.push({x:$,y:ie,w:ne.w,h:ne.h})}ne.el.style.translate=`${$}px ${ie}px`}}function ke({w:Z,h:ne}){const $=o.domElement,ie=new zu,ue=new En(Yi(0,1,0),-.6),z=Yi(0,0,0);let oe=null;$.addEventListener("pointerdown",se=>oe=[se.clientX,se.clientY]),$.addEventListener("pointerup",se=>{!oe||Math.hypot(se.clientX-oe[0],se.clientY-oe[1])>8||(ie.setFromCamera(new me(se.clientX/innerWidth*2-1,1-se.clientY/innerHeight*2),h),ie.ray.intersectPlane(ue,z)&&_e.find(Me=>Me.tap&&Math.abs(z.x-Me.pos.x)<Z/2&&z.z<Me.pos.z+1&&z.z>Me.pos.z-ne)?.el.click())})}const{guide:He,explorer:Ke,ahead:W=[],...gt}=t({built:c,tapCards:ke,scene:l,small:Wt,tween:w,shades:u,wake:L,shoot:de,setTags:Ie,camera:h,controls:d,canvas:o.domElement,flying:()=>P});addEventListener("keydown",Z=>Ke?.on()?Ke.key(Z):He.key(Z)),await kt(),c||await $t.pieces(gt.root||gt.set.root,{parts:gt,small:Wt,game:i,breathe:Z=>(r(.4+Z*.35),kt())}),await a,r(.78);function Je(){h.aspect=innerWidth/innerHeight,ge(),p=0,D(_()*y),B(),L()}let at=[innerWidth,innerHeight];addEventListener("resize",()=>{Je(),Y=!1,q.classList.remove("on"),!(innerWidth===at[0]&&Math.abs(innerHeight-at[1])<90)&&(at=[innerWidth,innerHeight],Ke?.on()?Ke.reframe():He.reframe())}),Je(),d.target.set(0,0,4),h.position.set(-30,130,90),d.update(),o.shadowMap.needsUpdate=!0;let Ae=0,mt=0;const Ge=Z=>{d.dampingFactor=1-Math.pow(1-f,Math.min(Z-Ae,50)/16.7),Ae=Z,Ke?.tick();let ne=!1,$=!1;for(const ue of[...A]){if(Z<ue.t0)continue;const z=Math.min(1,(Z-ue.t0)/ue.ms);ue.fn(z),ue.moves===!0&&(ne=!0,$||=z===1),z===1&&(A.delete(ue),ue.done())}(u.tick(Z)||$||k||ne&&Z-mt>(Wt?32:24))&&(o.shadowMap.needsUpdate=!0,mt=Z,k=!1),A.size&&L(),K(),d.update();const ie=d.target;if(ie.set(yi.clamp(ie.x,-48,48),yi.clamp(ie.y,0,4),yi.clamp(ie.z,-40,40)),U>0)U--,M=!1,T(Z),D(_()*y);else if(!M&&!N&&Z-m>(Wt?450:160)){if(M=!0,y===1||_()*y>=.99)return;D(_())}else return;o.render(l,h),Te(),re()},Ve="volver-al-paso";he.addEventListener("webglcontextlost",()=>{try{sessionStorage.setItem(Ve,He.at())}catch{}}),he.addEventListener("webglcontextrestored",()=>location.reload());async function O(){const Z=[],ne=[],$=new Set;l.traverse(ue=>{if(!ue.isLight&&(ue.visible||(Z.push(ue),ue.visible=!0),!!ue.material)){ue.frustumCulled&&(ne.push(ue),ue.frustumCulled=!1);for(const z of[ue.material].flat())for(const oe in z)z[oe]?.isTexture&&z[oe].image&&$.add(z[oe])}});let ie=0;for(const ue of $)o.initTexture(ue),r(.78+.12*(++ie/$.size)),await kt();await o.compileAsync(l,h),r(.95),await kt(),o.shadowMap.needsUpdate=!0,o.render(l,h);for(const ue of Z)ue.visible=!1;for(const ue of ne)ue.frustumCulled=!0;o.shadowMap.needsUpdate=!0}async function E(){const Z=o.getContext(),ne=new Uint8Array(4),$=async se=>{D(_()*se);let Me=1/0;for(let be=0;be<4;be++){await kt();const we=performance.now();o.render(l,h),Z.readPixels(0,0,1,1,Z.RGBA,Z.UNSIGNED_BYTE,ne),be&&(Me=Math.min(Me,performance.now()-we))}return Me},ie=await $(.5),ue=await $(1),z=7.5,oe=ue<=z?1:Math.sqrt(Math.max(0,.25+.75*(z-ie)/Math.max(.1,ue-ie)));y=Math.min(1,Math.max(Wt?1.4/_():.7,oe)),y>.93&&(y=1),D(_()*y)}$t.enter({camera:h,controls:d}),He.home();for(const Z of[...A])Z.moves&&(A.delete(Z),Z.fn(1),Z.done());const Q=$t.zoom({camera:h,tween:w,applyOffset:ge});u.settle(),await O(),await E(),r(1),o.shadowMap.needsUpdate=!0,o.render(l,h),await kt(),document.body.classList.add("ready"),await new Promise(Z=>setTimeout(Z,Tr?0:420));for(const Z of A)Z.t0=Math.max(Z.t0,performance.now());Q(),o.setAnimationLoop(Ge);let ye=-1;try{ye=+(sessionStorage.getItem(Ve)??-1),sessionStorage.removeItem(Ve)}catch{}ye>=0&&He.go(ye);for(const Z of W)Z.ready().then(()=>{Z.done=!0},()=>{});const fe=setInterval(()=>{if(!W.length)return clearInterval(fe);if(U>0||A.size||N)return;const Z=W.findIndex($=>$.done);if(Z<0)return;const ne=W.splice(Z,1)[0].make();for(const $ of[ne.material].flat())$.map?.image&&o.initTexture($.map)},60)}export{aM as preload,oM as start};
