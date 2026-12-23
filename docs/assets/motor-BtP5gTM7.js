const Qi={ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wh=0,Al=1,Th=2,As=1,Ah=2,bs=3,Ti=0,Xt=1,Tn=2,ji=0,Rs=1,Rl=2,Cl=3,Pl=4,Rh=5,Ki=100,Ch=101,Ph=102,Lh=103,Dh=104,Ih=200,Nh=201,Uh=202,Oh=203,iu=204,su=205,Fh=206,zh=207,Bh=208,kh=209,Gh=210,Hh=211,Vh=212,Wh=213,Xh=214,Xa=0,qa=1,Ya=2,zs=3,$a=4,Za=5,Ka=6,Ja=7,Zr=0,qh=1,Yh=2,$n=0,ru=1,au=2,ou=3,Wo=4,lu=5,cu=6,uu=7,hu=300,is=301,Bs=302,ia=303,sa=304,Gr=1e3,Xn=1001,Hr=1002,Lt=1003,$h=1004,ir=1005,jt=1006,ra=1007,oi=1008,an=1009,du=1010,fu=1011,ks=1012,Xo=1013,In=1014,_n=1015,Nn=1016,qo=1017,Yo=1018,ss=1020,pu=35902,mu=35899,gu=1021,_u=1022,Cn=1023,ui=1026,li=1027,$o=1028,Zo=1029,Ai=1030,Ko=1031,Jo=1033,Nr=33776,Ur=33777,Or=33778,Fr=33779,Qa=35840,ja=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,Vr=37490,oo=37491,lo=37808,co=37809,uo=37810,ho=37811,fo=37812,po=37813,mo=37814,go=37815,_o=37816,xo=37817,vo=37818,Mo=37819,So=37820,yo=37821,bo=36492,Eo=36494,wo=36495,To=36283,Ao=36284,Wr=36285,Ro=36286,Zh=3200,Gs=0,Kh=1,An="",Kt="srgb",Xr="srgb-linear",qr="linear",dt="srgb",aa=7680,Jh=519,Qh=512,jh=513,ed=514,xu=515,td=516,nd=517,vu=518,Mu=519,id=35044,Ll="300 es",xn=2e3,Hs=2001;function sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rd(){const n=Yr("canvas");return n.style.display="block",n}const Dl={};function Il(...n){const e="THREE."+n.shift();console.log(e,...n)}function Su(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Su(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Su(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function es(...n){const e=n.join(" ");e in Dl||(Dl[e]=!0,We(...n))}function ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const od={[Xa]:Xa,[Ya]:Ka,[$a]:$a,[zs]:Za,[qa]:qa,[Ka]:Ya,[Ja]:Ja,[Za]:zs};class pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const Cs=Math.PI/180,rs=180/Math.PI;function Ci(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Qo(n,e){return(n%e+e)%e}function ld(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cd(n,e,t){return n!==e?(t-n)/(e-n):0}function Ps(n,e,t){return(1-t)*n+t*e}function ud(n,e,t,i){return Ps(n,e,1-Math.exp(-t*i))}function hd(n,e=1){return e-Math.abs(Qo(n,e*2)-e)}function dd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function md(n,e){return n+Math.random()*(e-n)}function gd(n){return n*(.5-Math.random())}function _d(n){n!==void 0&&(Nl=n);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xd(n){return n*Cs}function vd(n){return n*rs}function Md(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Sd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yd(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*h,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bu(n,e){if(e.constructor===Float32Array)return n;const t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Eu(n,e){if(e.constructor===Float32Array)return n;const t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ei={DEG2RAD:Cs,RAD2DEG:rs,generateUUID:Ci,clamp:Qe,euclideanModulo:Qo,mapLinear:ld,inverseLerp:cd,lerp:Ps,damp:ud,pingpong:hd,smoothstep:dd,smootherstep:fd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:_d,degToRad:xd,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yu,setQuaternionFromProperEuler:yd,normalize:Eu,denormalize:bu},dl=class dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let _e=dl;class on{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],g=r[a+2],b=r[a+3];if(f!==b||l!==d||c!==h||u!==g){let m=l*d+c*h+u*g+f*b;m<0&&(d=-d,h=-h,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),P=Math.sin(x);p=Math.sin(p*x)/P,o=Math.sin(o*x)/P,l=l*p+d*o,c=c*p+h*o,u=u*p+g*o,f=f*p+b*o}else{l=l*p+d*o,c=c*p+h*o,u=u*p+g*o,f=f*p+b*o;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-o*h,e[t+2]=c*g+u*h+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fl=class fl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;let q=fl;const oa=new q,Ul=new on,pl=class pl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],b=s[0],m=s[3],p=s[6],x=s[1],P=s[4],v=s[7],I=s[2],S=s[5],_=s[8];return r[0]=a*b+o*x+l*I,r[3]=a*m+o*P+l*S,r[6]=a*p+o*v+l*_,r[1]=c*b+u*x+f*I,r[4]=c*m+u*P+f*S,r[7]=c*p+u*v+f*_,r[2]=d*b+h*x+g*I,r[5]=d*m+h*P+g*S,r[8]=d*p+h*v+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=h*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pl.prototype.isMatrix3=!0;let qe=pl;const la=new qe,Ol=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){const n={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xr]:{primaries:e,whitePoint:i,transfer:qr,toXYZ:Ol,fromXYZ:Fl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Ol,fromXYZ:Fl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}const it=bd();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Di;class Ed{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Di===void 0&&(Di=Yr("canvas")),Di.width=e.width,Di.height=e.height;const s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Di}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class el{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Td=0;const ua=new q;class Dt extends pi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,i=Xn,s=Xn,r=jt,a=oi,o=Cn,l=an,c=Dt.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ci(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=hu;Dt.DEFAULT_ANISOTROPY=1;const ml=class ml{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(c+1)/2,v=(h+1)/2,I=(p+1)/2,S=(u+d)/4,_=(f+b)/4,M=(g+m)/4;return P>v&&P>I?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=S/i,r=_/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=M/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=_/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-b)/x,this.z=(d-u)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ml.prototype.isVector4=!0;let xt=ml;class Ad extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new el(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class wu extends Dt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends Dt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $r=class $r{constructor(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m)}set(e,t,i,s,r,a,o,l,c,u,f,d,h,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $r().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*u,h=a*f,g=o*u,b=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,g=c*u,b=c*f;t[0]=d+b*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,g=c*u,b=c*f;t[0]=d-b*o,t[4]=-a*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,h=a*f,g=o*u,b=o*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+b,t[1]=l*f,t[5]=b*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-d*f,t[8]=g*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-b*f}else if(e.order==="XZY"){const d=a*l,h=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+b,t[5]=a*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,i){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(i,en),Qn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(i,en)),Qn.normalize(),sr.crossVectors(en,Qn),s[0]=Qn.x,s[4]=sr.x,s[8]=en.x,s[1]=Qn.y,s[5]=sr.y,s[9]=en.y,s[2]=Qn.z,s[6]=sr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],b=i[6],m=i[10],p=i[14],x=i[3],P=i[7],v=i[11],I=i[15],S=s[0],_=s[4],M=s[8],D=s[12],T=s[1],N=s[5],C=s[9],A=s[13],L=s[2],w=s[6],O=s[10],y=s[14],B=s[3],z=s[7],Z=s[11],ie=s[15];return r[0]=a*S+o*T+l*L+c*B,r[4]=a*_+o*N+l*w+c*z,r[8]=a*M+o*C+l*O+c*Z,r[12]=a*D+o*A+l*y+c*ie,r[1]=u*S+f*T+d*L+h*B,r[5]=u*_+f*N+d*w+h*z,r[9]=u*M+f*C+d*O+h*Z,r[13]=u*D+f*A+d*y+h*ie,r[2]=g*S+b*T+m*L+p*B,r[6]=g*_+b*N+m*w+p*z,r[10]=g*M+b*C+m*O+p*Z,r[14]=g*D+b*A+m*y+p*ie,r[3]=x*S+P*T+v*L+I*B,r[7]=x*_+P*N+v*w+I*z,r[11]=x*M+P*C+v*O+I*Z,r[15]=x*D+P*A+v*y+I*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=l*h-c*d,P=o*h-c*f,v=o*d-l*f,I=a*h-c*u,S=a*d-l*u,_=a*f-o*u;return t*(b*x-m*P+p*v)-i*(g*x-m*I+p*S)+s*(g*P-b*I+p*_)-r*(g*v-b*S+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-i*a,P=t*l-s*a,v=t*c-r*a,I=i*l-s*o,S=i*c-r*o,_=s*c-r*l,M=u*b-f*g,D=u*m-d*g,T=u*p-h*g,N=f*m-d*b,C=f*p-h*b,A=d*p-h*m,L=x*A-P*C+v*N+I*T-S*D+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/L;return e[0]=(o*A-l*C+c*N)*w,e[1]=(s*C-i*A-r*N)*w,e[2]=(b*_-m*S+p*I)*w,e[3]=(d*S-f*_-h*I)*w,e[4]=(l*T-a*A-c*D)*w,e[5]=(t*A-s*T+r*D)*w,e[6]=(m*v-g*_-p*P)*w,e[7]=(u*_-d*v+h*P)*w,e[8]=(a*C-o*T+c*M)*w,e[9]=(i*T-t*C-r*M)*w,e[10]=(g*S-b*v+p*x)*w,e[11]=(f*v-u*S-h*x)*w,e[12]=(o*D-a*N-l*M)*w,e[13]=(t*N-i*D+s*M)*w,e[14]=(b*P-g*I-m*x)*w,e[15]=(u*I-f*P+d*x)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,g=r*f,b=a*u,m=a*f,p=o*f,x=l*c,P=l*u,v=l*f,I=i.x,S=i.y,_=i.z;return s[0]=(1-(b+p))*I,s[1]=(h+v)*I,s[2]=(g-P)*I,s[3]=0,s[4]=(h-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+P)*_,s[9]=(m-x)*_,s[10]=(1-(d+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length();const o=Ii.set(s[4],s[5],s[6]).length(),l=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);const c=1/a,u=1/o,f=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=f,fn.elements[9]*=f,fn.elements[10]*=f,t.setFromRotationMatrix(fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=xn,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===xn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xn,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===xn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$r.prototype.isMatrix4=!0;let ct=$r;const Ii=new q,fn=new ct,Cd=new q(0,0,0),Pd=new q(1,1,1),Qn=new q,sr=new q,en=new q,zl=new ct,Bl=new on;class vn{constructor(e=0,t=0,i=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class tl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const kl=new q,Ni=new on,Fn=new ct,rr=new q,ds=new q,Dd=new q,Id=new on,Gl=new q(1,0,0),Hl=new q(0,1,0),Vl=new q(0,0,1),Wl={type:"added"},Nd={type:"removed"},Ui={type:"childadded",child:null},ha={type:"childremoved",child:null};class It extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new q,t=new vn,i=new on,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Hl,e)}rotateZ(e){return this.rotateOnAxis(Vl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Hl,e)}translateZ(e){return this.translateOnAxis(Vl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rr.copy(e):rr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ds,rr,this.up):Fn.lookAt(rr,ds,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new q(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Qo(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fa(a,r,e+1/3),this.g=fa(a,r,e),this.b=fa(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=Tu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return it.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Kt){it.workingToColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ar);const i=Ps(jn.h,ar.h,t),s=Ps(jn.s,ar.s,t),r=Ps(jn.l,ar.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new $e;$e.NAMES=Tu;class Au extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new q,zn=new q,pa=new q,Bn=new q,Oi=new q,Fi=new q,Xl=new q,ma=new q,ga=new q,_a=new q,xa=new xt,va=new xt,Ma=new xt;class gn{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),zn.subVectors(i,t),pa.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(zn),l=pn.dot(pa),c=zn.dot(zn),u=zn.dot(pa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xa.setScalar(0),va.setScalar(0),Ma.setScalar(0),xa.fromBufferAttribute(e,t),va.fromBufferAttribute(e,i),Ma.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xa,r.x),a.addScaledVector(va,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),zn.subVectors(e,t),pn.cross(zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Oi.subVectors(s,i),Fi.subVectors(r,i),ma.subVectors(e,i);const l=Oi.dot(ma),c=Fi.dot(ma);if(l<=0&&c<=0)return t.copy(i);ga.subVectors(e,s);const u=Oi.dot(ga),f=Fi.dot(ga);if(u>=0&&f<=u)return t.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Oi,a);_a.subVectors(e,r);const h=Oi.dot(_a),g=Fi.dot(_a);if(g>=0&&h<=g)return t.copy(r);const b=h*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Fi,o);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Xl.subVectors(r,s),o=(f-u)/(f-u+(h-g)),t.copy(s).addScaledVector(Xl,o);const p=1/(m+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(Oi,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mi{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),lr.subVectors(this.max,fs),zi.subVectors(e.a,fs),Bi.subVectors(e.b,fs),ki.subVectors(e.c,fs),ei.subVectors(Bi,zi),ti.subVectors(ki,Bi),vi.subVectors(zi,ki);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!Sa(t,zi,Bi,ki,lr)||(t=[1,0,0,0,1,0,0,0,1],!Sa(t,zi,Bi,ki,lr))?!1:(cr.crossVectors(ei,ti),t=[cr.x,cr.y,cr.z],Sa(t,zi,Bi,ki,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new q,new q,new q,new q,new q,new q,new q,new q],mn=new q,or=new mi,zi=new q,Bi=new q,ki=new q,ei=new q,ti=new q,vi=new q,fs=new q,lr=new q,cr=new q,Mi=new q;function Sa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mi.fromArray(n,r);const o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),u=i.dot(Mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const St=new q,ur=new _e;let Od=0;class un extends pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=id,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.array)}}class Ru extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cu extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Fd=new mi,ps=new q,ya=new q;class Js{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Fd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);const t=ps.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ps,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(ya)),this.expandByPoint(ps.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zd=0;const ln=new ct,ba=new It,Gi=new q,tn=new mi,ms=new mi,Rt=new q;class Nt extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?Cu:Ru)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(tn.min,ms.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,ms.max),tn.expandByPoint(Rt)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),Rt.add(Gi)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new q,l[D]=new q;const u=new q,f=new q,d=new q,h=new _e,g=new _e,b=new _e,m=new q,p=new q;function x(D,T,N){c[D]=c[T]=c[N]=1,u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,T),d.fromBufferAttribute(i,N),h.fromBufferAttribute(r,D),g.fromBufferAttribute(r,T),b.fromBufferAttribute(r,N),f.sub(u),d.sub(u),g.sub(h),b.sub(h);const C=1/(g.x*b.y-b.x*g.y);isFinite(C)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(C),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(C),o[D].add(m),o[T].add(m),o[N].add(m),l[D].add(p),l[T].add(p),l[N].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let D=0,T=P.length;D<T;++D){const N=P[D],C=N.start,A=N.count;for(let L=C,w=C+A;L<w;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const v=new q,I=new q,S=new q,_=new q;function M(D){S.fromBufferAttribute(s,D),_.copy(S);const T=o[D];v.copy(T),v.sub(S.multiplyScalar(S.dot(T))).normalize(),I.crossVectors(_,T);const C=I.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,C)}for(let D=0,T=i.count;D<T;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let h=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?h=l[b]*o.data.stride+o.offset:h=l[b]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new un(d,u,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ea=new q,Bd=new q,kd=new qe;class En{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ea.subVectors(i,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ea),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||kd.getNormalMatrix(e),s=this.coplanarPoint(Ea).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Gd=0;class Pi extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Rs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new En().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gn=new q,wa=new q,hr=new q,dr=new q;class nl{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wa.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(wa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=dr.dot(this.direction),l=-dr.dot(hr),c=dr.lengthSq(),u=Math.abs(1-a*a);let f,d,h,g;if(u>0)if(f=a*l-o,d=a*o-l,g=r*u,f>=0)if(d>=-g)if(d<=g){const b=1/u;f*=b,d*=b,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wa).addScaledVector(hr,d),h}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=i.x-a.x,x=i.y-a.y,P=i.z-a.z,v=Math.abs(l),I=Math.abs(c),S=Math.abs(u);let _,M,D,T,N,C,A,L,w,O,y,B;if(v>=I&&v>=S?(D=l,C=f,w=g,B=p,l>=0?(_=c,M=u,T=d,N=h,A=b,L=m,O=x,y=P):(_=u,M=c,T=h,N=d,A=m,L=b,O=P,y=x)):I>=S?(D=c,C=d,w=b,B=x,c>=0?(_=u,M=l,T=h,N=f,A=m,L=g,O=P,y=p):(_=l,M=u,T=f,N=h,A=g,L=m,O=p,y=P)):(D=u,C=h,w=m,B=P,u>=0?(_=l,M=c,T=f,N=d,A=g,L=b,O=p,y=x):(_=c,M=l,T=d,N=f,A=b,L=g,O=x,y=p)),D===0)return null;const z=_/D,Z=M/D,ie=1/D,he=T-z*C,G=N-Z*C,k=A-z*w,se=L-Z*w,pe=O-z*B,ye=y-Z*B,ce=pe*se-ye*k,be=he*ye-G*pe,ue=k*G-se*he;if(s){if(ce<0||be<0||ue<0)return null}else if((ce<0||be<0||ue<0)&&(ce>0||be>0||ue>0))return null;const ae=ce+be+ue;if(ae===0)return null;const me=ie*(ce*C+be*w+ue*B);return(ae>0?me<0:me>0)?null:this.at(me/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hd extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ql=new ct,Si=new nl,fr=new Js,Yl=new q,pr=new q,mr=new q,gr=new q,Ta=new q,_r=new q,$l=new q,xr=new q;class nt extends It{constructor(e=new Nt,t=new Hd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(Ta.fromBufferAttribute(f,e),a?_r.addScaledVector(Ta,u):_r.addScaledVector(Ta.sub(t),u))}t.add(_r)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(fr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(fr,Yl)===null||Si.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),Si.copy(e.ray).applyMatrix4(ql),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),P=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,I=P;v<I;v+=3){const S=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=vr(this,p,e,i,c,u,f,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const x=o.getX(m),P=o.getX(m+1),v=o.getX(m+2);s=vr(this,a,e,i,c,u,f,x,P,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),P=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,I=P;v<I;v+=3){const S=v,_=v+1,M=v+2;s=vr(this,p,e,i,c,u,f,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(l.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const x=m,P=m+1,v=m+2;s=vr(this,a,e,i,c,u,f,x,P,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Vd(n,e,t,i,s,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;xr.copy(o),xr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:n}}function vr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,pr),n.getVertexPosition(l,mr),n.getVertexPosition(c,gr);const u=Vd(n,e,t,i,pr,mr,gr,$l);if(u){const f=new q;gn.getBarycoord($l,pr,mr,gr,f),s&&(u.uv=gn.getInterpolatedAttribute(s,o,l,c,f,new _e)),r&&(u.uv1=gn.getInterpolatedAttribute(r,o,l,c,f,new _e)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,l,c,f,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new q,materialIndex:0};gn.getNormal(pr,mr,gr,d.normal),u.face=d,u.barycoord=f}return u}class Pu extends Dt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,u=Lt,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Co extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hi=new ct,Zl=new ct,Mr=[],Kl=new mi,Wd=new ct,gs=new nt,_s=new Js;class Lu extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hi),Kl.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Kl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Js),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hi),_s.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(i),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Zl.multiplyMatrices(i,Hi),gs.matrixWorld=Zl,gs.raycast(e,Mr);for(let a=0,o=Mr.length;a<o;a++){const l=Mr[a];l.instanceId=r,l.object=this,t.push(l)}Mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(s*this.count),s,this.count,$o,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yi=new Js,Xd=new _e(.5,.5),Sr=new q;class Vs{constructor(e=new En,t=new En,i=new En,s=new En,r=new En,a=new En){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],P=r[13],v=r[14],I=r[15];if(s[0].setComponents(c-a,h-u,p-g,I-x).normalize(),s[1].setComponents(c+a,h+u,p+g,I+x).normalize(),s[2].setComponents(c+o,h+f,p+b,I+P).normalize(),s[3].setComponents(c-o,h-f,p-b,I-P).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,h-d,p-m,I-v).normalize();else if(s[4].setComponents(c-l,h-d,p-m,I-v).normalize(),t===xn)s[5].setComponents(c+l,h+d,p+m,I+v).normalize();else if(t===Hs)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=Xd.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Jl=new ct;class il{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Jl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vs),i[s].setFromProjectionMatrix(Jl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new il().copy(this)}}class Du extends Dt{constructor(e=[],t=is,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qd extends Dt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends Dt{constructor(e,t,i=In,s,r,a,o=Lt,l=Lt,c,u=ui,f=1){if(u!==ui&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Iu extends as{constructor(e,t=In,i=is,s,r,a=Lt,o=Lt,l,c=ui){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Nu extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function g(b,m,p,x,P,v,I,S,_,M,D){const T=v/_,N=I/M,C=v/2,A=I/2,L=S/2,w=_+1,O=M+1;let y=0,B=0;const z=new q;for(let Z=0;Z<O;Z++){const ie=Z*N-A;for(let he=0;he<w;he++){const G=he*T-C;z[b]=G*x,z[m]=ie*P,z[p]=L,c.push(z.x,z.y,z.z),z[b]=0,z[m]=0,z[p]=S>0?1:-1,u.push(z.x,z.y,z.z),f.push(he/_),f.push(1-Z/M),y+=1}}for(let Z=0;Z<M;Z++)for(let ie=0;ie<_;ie++){const he=d+ie+w*Z,G=d+ie+w*(Z+1),k=d+(ie+1)+w*(Z+1),se=d+(ie+1)+w*Z;l.push(he,G,se),l.push(G,k,se),B+=6}o.addGroup(h,B,D),h+=B,d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hi extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],h=[];let g=0;const b=[],m=i/2;let p=0;x(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function x(){const v=new q,I=new q;let S=0;const _=(t-e)/i;for(let M=0;M<=r;M++){const D=[],T=M/r,N=T*(t-e)+e;for(let C=0;C<=s;C++){const A=C/s,L=A*l+o,w=Math.sin(L),O=Math.cos(L);I.x=N*w,I.y=-T*i+m,I.z=N*O,f.push(I.x,I.y,I.z),v.set(w,_,O).normalize(),d.push(v.x,v.y,v.z),h.push(A,1-T),D.push(g++)}b.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){const T=b[D][M],N=b[D+1][M],C=b[D+1][M+1],A=b[D][M+1];(e>0||D!==0)&&(u.push(T,N,A),S+=3),(t>0||D!==r-1)&&(u.push(N,C,A),S+=3)}c.addGroup(p,S,0),p+=S}function P(v){const I=g,S=new _e,_=new q;let M=0;const D=v===!0?e:t,T=v===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*T,0),d.push(0,T,0),h.push(.5,.5),g++;const N=g;for(let C=0;C<=s;C++){const L=C/s*l+o,w=Math.cos(L),O=Math.sin(L);_.x=D*O,_.y=m*T,_.z=D*w,f.push(_.x,_.y,_.z),d.push(0,T,0),S.x=w*.5+.5,S.y=O*.5*T+.5,h.push(S.x,S.y),g++}for(let C=0;C<s;C++){const A=I+C,L=N+C;v===!0?u.push(L,L+1,A):u.push(L+1,L,A),M+=3}c.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kr extends hi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Kr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sl extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const P=new q,v=new q,I=new q;for(let S=0;S<t.length;S+=3)h(t[S+0],P),h(t[S+1],v),h(t[S+2],I),l(P,v,I,x)}function l(x,P,v,I){const S=I+1,_=[];for(let M=0;M<=S;M++){_[M]=[];const D=x.clone().lerp(v,M/S),T=P.clone().lerp(v,M/S),N=S-M;for(let C=0;C<=N;C++)C===0&&M===S?_[M][C]=D:_[M][C]=D.clone().lerp(T,C/N)}for(let M=0;M<S;M++)for(let D=0;D<2*(S-M)-1;D++){const T=Math.floor(D/2);D%2===0?(d(_[M][T+1]),d(_[M+1][T]),d(_[M][T])):(d(_[M][T+1]),d(_[M+1][T+1]),d(_[M+1][T]))}}function c(x){const P=new q;for(let v=0;v<r.length;v+=3)P.x=r[v+0],P.y=r[v+1],P.z=r[v+2],P.normalize().multiplyScalar(x),r[v+0]=P.x,r[v+1]=P.y,r[v+2]=P.z}function u(){const x=new q;for(let P=0;P<r.length;P+=3){x.x=r[P+0],x.y=r[P+1],x.z=r[P+2];const v=m(x)/2/Math.PI+.5,I=p(x)/Math.PI+.5;a.push(v,1-I)}g(),f()}function f(){for(let x=0;x<a.length;x+=6){const P=a[x+0],v=a[x+2],I=a[x+4],S=Math.max(P,v,I),_=Math.min(P,v,I);S>.9&&_<.1&&(P<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function h(x,P){const v=x*3;P.x=e[v+0],P.y=e[v+1],P.z=e[v+2]}function g(){const x=new q,P=new q,v=new q,I=new q,S=new _e,_=new _e,M=new _e;for(let D=0,T=0;D<r.length;D+=9,T+=6){x.set(r[D+0],r[D+1],r[D+2]),P.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),S.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),I.copy(x).add(P).add(v).divideScalar(3);const N=m(I);b(S,T+0,x,N),b(_,T+2,P,N),b(M,T+4,v,N)}}function b(x,P,v,I){I<0&&x.x===1&&(a[P]=x.x-1),v.x===0&&v.z===0&&(a[P]=I/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.vertices,e.indices,e.radius,e.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],d=i[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new q,s=[],r=[],a=[],o=new q,l=new ct;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Qe(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rl extends Un{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yd extends rl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function al(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ql=new q,jl=new q,Aa=new al,Ra=new al,Ca=new al;class $d extends Un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(jl.subVectors(s[0],s[1]).add(s[0]),c=jl);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ql.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ql),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),h),b=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Aa.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,b,m),Ra.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,b,m),Ca.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ra.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Ca.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ec(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Zd(n,e){const t=1-n;return t*t*e}function Kd(n,e){return 2*(1-n)*n*e}function Jd(n,e){return n*n*e}function Ls(n,e,t,i){return Zd(n,e)+Kd(n,t)+Jd(n,i)}function Qd(n,e){const t=1-n;return t*t*t*e}function jd(n,e){const t=1-n;return 3*t*t*n*e}function ef(n,e){return 3*(1-n)*n*n*e}function tf(n,e){return n*n*n*e}function Ds(n,e,t,i,s){return Qd(n,e)+jd(n,t)+ef(n,i)+tf(n,s)}class Uu extends Un{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nf extends Un{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y),Ds(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ou extends Un{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sf extends Un{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fu extends Un{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rf extends Un{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y),Ls(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(ec(o,l.x,c.x,u.x,f.x),ec(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var Po=Object.freeze({__proto__:null,ArcCurve:Yd,CatmullRomCurve3:$d,CubicBezierCurve:Uu,CubicBezierCurve3:nf,EllipseCurve:rl,LineCurve:Ou,LineCurve3:sf,QuadraticBezierCurve:Fu,QuadraticBezierCurve3:rf,SplineCurve:zu});class af extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Po[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class tc extends af{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ou(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Fu(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Uu(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new zu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new rl(e,t,i,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ws extends tc{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new tc().fromJSON(s))}return this}}function of(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Bu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=df(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let d=t;d<s;d+=t){const h=n[d],g=n[d+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Xs(r,a,t,o,l,c,0),a}function Bu(n,e,t,i,s){let r;if(s===bf(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=nc(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=nc(a/i|0,n[a],n[a+1],r);return r&&os(r,r.next)&&(Ys(r),r=r.next),r}function Ri(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(os(t,t.next)||vt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&_f(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?cf(n,i,s,r):lf(n)){e.push(l.i,n.i,c.i),Ys(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=uf(Ri(n),e),Xs(n,e,t,i,s,r,2)):a===2&&hf(n,e,t,i,s,r):Xs(Ri(n),e,t,i,s,r,1);break}}}function lf(n){const e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Es(s,o,r,l,a,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cf(n,e,t,i){const s=n.prev,r=n,a=n.next;if(vt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,h=Math.min(o,l,c),g=Math.min(u,f,d),b=Math.max(o,l,c),m=Math.max(u,f,d),p=Lo(h,g,e,t,i),x=Lo(b,m,e,t,i);let P=n.prevZ,v=n.nextZ;for(;P&&P.z>=p&&v&&v.z<=x;){if(P.x>=h&&P.x<=b&&P.y>=g&&P.y<=m&&P!==s&&P!==a&&Es(o,u,l,f,c,d,P.x,P.y)&&vt(P.prev,P,P.next)>=0||(P=P.prevZ,v.x>=h&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Es(o,u,l,f,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;P&&P.z>=p;){if(P.x>=h&&P.x<=b&&P.y>=g&&P.y<=m&&P!==s&&P!==a&&Es(o,u,l,f,c,d,P.x,P.y)&&vt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;v&&v.z<=x;){if(v.x>=h&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Es(o,u,l,f,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uf(n,e){let t=n;do{const i=t.prev,s=t.next.next;!os(i,s)&&Gu(i,t,t.next,s)&&qs(i,s)&&qs(s,i)&&(e.push(i.i,t.i,s.i),Ys(t),Ys(t.next),t=n=s),t=t.next}while(t!==n);return Ri(t)}function hf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mf(a,o)){let l=Hu(a,o);a=Ri(a,a.next),l=Ri(l,l.next),Xs(a,e,t,i,s,r,0),Xs(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function df(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Bu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vf(c))}s.sort(ff);for(let r=0;r<s.length;r++)t=pf(s[r],t);return t}function ff(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function pf(n,e){const t=mf(n,e);if(!t)return e;const i=Hu(t,n);return Ri(i,i.next),Ri(t,t.next)}function mf(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(os(n,t))return t;do{if(os(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ku(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const f=Math.abs(s-t.y)/(i-t.x);qs(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&gf(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function gf(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function _f(n,e,t,i){let s=n;do s.z===0&&(s.z=Lo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xf(s)}function xf(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Lo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ku(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Es(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ku(n,e,t,i,s,r,a,o)}function Mf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Sf(n,e)&&(qs(n,e)&&qs(e,n)&&yf(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||os(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function os(n,e){return n.x===e.x&&n.y===e.y}function Gu(n,e,t,i){const s=br(vt(n,e,t)),r=br(vt(n,e,i)),a=br(vt(t,i,n)),o=br(vt(t,i,e));return!!(s!==r&&a!==o||s===0&&yr(n,t,e)||r===0&&yr(n,i,e)||a===0&&yr(t,n,i)||o===0&&yr(t,e,i))}function yr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function br(n){return n>0?1:n<0?-1:0}function Sf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qs(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function yf(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hu(n,e){const t=Do(n.i,n.x,n.y),i=Do(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function nc(n,e,t,i){const s=Do(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Do(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bf(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Ef{static triangulate(e,t,i=2){return of(e,t,i)}}class qn{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return qn.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];ic(e),sc(i,e);let a=e.length;t.forEach(ic);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sc(i,t[l]);const o=Ef.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ic(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ls extends Nt{constructor(e=new Ws([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:wf;let P,v=!1,I,S,_,M;if(p){P=p.getSpacedPoints(u),v=!0,d=!1;const H=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(u,H),S=new q,_=new q,M=new q}d||(m=0,h=0,g=0,b=0);const D=o.extractPoints(c);let T=D.shape;const N=D.holes;if(!qn.isClockWise(T)){T=T.reverse();for(let H=0,W=N.length;H<W;H++){const J=N[H];qn.isClockWise(J)&&(N[H]=J.reverse())}}function A(H){const J=10000000000000001e-36;let re=H[0];for(let de=1;de<=H.length;de++){const Ie=de%H.length,we=H[Ie],Ne=we.x-re.x,ke=we.y-re.y,Ke=Ne*Ne+ke*ke,X=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(re.x),Math.abs(re.y)),ut=J*X*X;if(Ke<=ut){H.splice(Ie,1),de--;continue}re=we}}A(T),N.forEach(A);const L=N.length,w=T;for(let H=0;H<L;H++){const W=N[H];T=T.concat(W)}function O(H,W,J){return W||rt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(W,J)}const y=T.length;function B(H,W,J){let re,de,Ie;const we=H.x-W.x,Ne=H.y-W.y,ke=J.x-H.x,Ke=J.y-H.y,X=we*we+Ne*Ne,ut=we*Ke-Ne*ke;if(Math.abs(ut)>Number.EPSILON){const Je=Math.sqrt(X),at=Math.sqrt(ke*ke+Ke*Ke),Te=W.x-Ne/Je,mt=W.y+we/Je,He=J.x-Ke/at,Ve=J.y+ke/at,U=((He-Te)*Ke-(Ve-mt)*ke)/(we*Ke-Ne*ke);re=Te+we*U-H.x,de=mt+Ne*U-H.y;const E=re*re+de*de;if(E<=2)return new _e(re,de);Ie=Math.sqrt(E/2)}else{let Je=!1;we>Number.EPSILON?ke>Number.EPSILON&&(Je=!0):we<-Number.EPSILON?ke<-Number.EPSILON&&(Je=!0):Math.sign(Ne)===Math.sign(Ke)&&(Je=!0),Je?(re=-Ne,de=we,Ie=Math.sqrt(X)):(re=we,de=Ne,Ie=Math.sqrt(X/2))}return new _e(re/Ie,de/Ie)}const z=[];for(let H=0,W=w.length,J=W-1,re=H+1;H<W;H++,J++,re++)J===W&&(J=0),re===W&&(re=0),z[H]=B(w[H],w[J],w[re]);const Z=[];let ie,he=z.concat();for(let H=0,W=L;H<W;H++){const J=N[H];ie=[];for(let re=0,de=J.length,Ie=de-1,we=re+1;re<de;re++,Ie++,we++)Ie===de&&(Ie=0),we===de&&(we=0),ie[re]=B(J[re],J[Ie],J[we]);Z.push(ie),he=he.concat(ie)}let G;if(m===0)G=qn.triangulateShape(w,N);else{const H=[],W=[];for(let J=0;J<m;J++){const re=J/m,de=h*Math.cos(re*Math.PI/2),Ie=g*Math.sin(re*Math.PI/2)+b;for(let we=0,Ne=w.length;we<Ne;we++){const ke=O(w[we],z[we],Ie);be(ke.x,ke.y,-de),re===0&&H.push(ke)}for(let we=0,Ne=L;we<Ne;we++){const ke=N[we];ie=Z[we];const Ke=[];for(let X=0,ut=ke.length;X<ut;X++){const Je=O(ke[X],ie[X],Ie);be(Je.x,Je.y,-de),re===0&&Ke.push(Je)}re===0&&W.push(Ke)}}G=qn.triangulateShape(H,W)}const k=G.length,se=g+b;for(let H=0;H<y;H++){const W=d?O(T[H],he[H],se):T[H];v?(_.copy(I.normals[0]).multiplyScalar(W.x),S.copy(I.binormals[0]).multiplyScalar(W.y),M.copy(P[0]).add(_).add(S),be(M.x,M.y,M.z)):be(W.x,W.y,0)}for(let H=1;H<=u;H++)for(let W=0;W<y;W++){const J=d?O(T[W],he[W],se):T[W];v?(_.copy(I.normals[H]).multiplyScalar(J.x),S.copy(I.binormals[H]).multiplyScalar(J.y),M.copy(P[H]).add(_).add(S),be(M.x,M.y,M.z)):be(J.x,J.y,f/u*H)}for(let H=m-1;H>=0;H--){const W=H/m,J=h*Math.cos(W*Math.PI/2),re=g*Math.sin(W*Math.PI/2)+b;for(let de=0,Ie=w.length;de<Ie;de++){const we=O(w[de],z[de],re);be(we.x,we.y,f+J)}for(let de=0,Ie=N.length;de<Ie;de++){const we=N[de];ie=Z[de];for(let Ne=0,ke=we.length;Ne<ke;Ne++){const Ke=O(we[Ne],ie[Ne],re);v?be(Ke.x,Ke.y+P[u-1].y,P[u-1].x+J):be(Ke.x,Ke.y,f+J)}}}pe(),ye();function pe(){const H=s.length/3;if(d){let W=0,J=y*W;for(let re=0;re<k;re++){const de=G[re];ue(de[2]+J,de[1]+J,de[0]+J)}W=u+m*2,J=y*W;for(let re=0;re<k;re++){const de=G[re];ue(de[0]+J,de[1]+J,de[2]+J)}}else{for(let W=0;W<k;W++){const J=G[W];ue(J[2],J[1],J[0])}for(let W=0;W<k;W++){const J=G[W];ue(J[0]+y*u,J[1]+y*u,J[2]+y*u)}}i.addGroup(H,s.length/3-H,0)}function ye(){const H=s.length/3;let W=0;ce(w,W),W+=w.length;for(let J=0,re=N.length;J<re;J++){const de=N[J];ce(de,W),W+=de.length}i.addGroup(H,s.length/3-H,1)}function ce(H,W){let J=H.length;for(;--J>=0;){const re=J;let de=J-1;de<0&&(de=H.length-1);for(let Ie=0,we=u+m*2;Ie<we;Ie++){const Ne=y*Ie,ke=y*(Ie+1),Ke=W+re+Ne,X=W+de+Ne,ut=W+de+ke,Je=W+re+ke;ae(Ke,X,ut,Je)}}}function be(H,W,J){l.push(H),l.push(W),l.push(J)}function ue(H,W,J){me(H),me(W),me(J);const re=s.length/3,de=x.generateTopUV(i,s,re-3,re-2,re-1);K(de[0]),K(de[1]),K(de[2])}function ae(H,W,J,re){me(H),me(W),me(re),me(W),me(J),me(re);const de=s.length/3,Ie=x.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);K(Ie[0]),K(Ie[1]),K(Ie[3]),K(Ie[1]),K(Ie[2]),K(Ie[3])}function me(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function K(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Tf(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Po[s.type]().fromJSON(s)),new ls(i,e.options)}}const wf={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],h=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-f),new _e(d,1-g),new _e(b,1-p)]:[new _e(o,1-l),new _e(u,1-f),new _e(h,1-g),new _e(m,1-p)]}};function Tf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Jr extends sl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jr(e.radius,e.detail)}}class Qr extends Nt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,f=new q,d=new _e,h=new q,g=new q,b=new q;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,b.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=b.x,h.y+=b.y,h.z+=b.z,h.normalize(),l.push(h.x,h.y,h.z),b.copy(g)}for(let x=0;x<=t;x++){const P=i+x*u*s,v=Math.sin(P),I=Math.cos(P);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*v,f.y=e[S].y,f.z=e[S].x*I,a.push(f.x,f.y,f.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);const _=l[3*S+0]*v,M=l[3*S+1],D=l[3*S+0]*I;c.push(_,M,D)}}for(let x=0;x<t;x++)for(let P=0;P<e.length-1;P++){const v=P+x*e.length,I=v,S=v+e.length,_=v+e.length+1,M=v+1;r.push(I,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.points,e.segments,e.phiStart,e.phiLength)}}class Qs extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,h=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let P=0;P<c;P++){const v=P*f-r;g.push(v,-x,0),b.push(0,0,1),m.push(P/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const P=x+c*p,v=x+c*(p+1),I=x+1+c*(p+1),S=x+1+c*p;h.push(P,v,S),h.push(v,I,S)}this.setIndex(h),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.widthSegments,e.heightSegments)}}class ol extends Nt{constructor(e=new Ws([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function c(u){const f=s.length/3,d=u.extractPoints(t);let h=d.shape;const g=d.holes;qn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];qn.isClockWise(x)===!0&&(g[m]=x.reverse())}const b=qn.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];h=h.concat(x)}for(let m=0,p=h.length;m<p;m++){const x=h[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=b.length;m<p;m++){const x=b[m],P=x[0]+f,v=x[1]+f,I=x[2]+f;i.push(P,v,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Af(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new ol(i,e.curveSegments)}}function Af(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class ll extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new q,d=new q,h=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){const x=[],P=p/i,v=a+P*o,I=e*Math.cos(v),S=Math.sqrt(e*e-I*I);let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const D=M/t,T=s+D*r;f.x=-S*Math.cos(T),f.y=I,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(D+_,1-P),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const P=u[p][x+1],v=u[p][x],I=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&h.push(P,v,S),(p!==i-1||l<Math.PI)&&h.push(v,I,S)}this.setIndex(h),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(rc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(rc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=cs(n[t]);for(const s in i)e[s]=i[s]}return e}function rc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Cf={clone:cs,merge:Vt};var Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Df extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Io extends wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class If extends Pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wu extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nf extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uf extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xu extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Pa=new ct,ac=new q,oc=new q;class qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(ac),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Er=new q,wr=new on,Mn=new q;class Yu extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Er,wr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,wr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Er,wr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,wr,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new q,lc=new _e,cc=new _e;class Jt extends Yu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,lc,cc),t.subVectors(cc,lc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Of extends qu{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ff extends Xu{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Of}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class zf extends qu{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}}class Bf extends Xu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class kf extends Yu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vi=-90,Wi=1;class No extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Vi,Wi,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Vi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const uc=new ct;class $u{constructor(e,t,i=0,s=1/0){this.ray=new nl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,i=[]){return Uo(e,this,i,t),i.sort(hc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Uo(e[s],this,i,t);return i.sort(hc),i}}function hc(n,e){return n.distance-e.distance}function Uo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Uo(r[a],e,t,!0)}}class Is{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Hf extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function dc(n,e,t,i){const s=Vf(i);switch(t){case gu:return n*e;case $o:return n*e/s.components*s.byteLength;case Zo:return n*e/s.components*s.byteLength;case Ai:return n*e*2/s.components*s.byteLength;case Ko:return n*e*2/s.components*s.byteLength;case _u:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Jo:return n*e*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Or:case Fr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case to:return Math.max(n,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(n,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case Vr:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bo:case Eo:case wo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case To:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wr:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vf(n){switch(n){case an:case du:return{byteLength:1,components:1};case ks:case fu:case Nn:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case In:case Xo:case _n:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wf(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],b=f[h];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const b=f[h];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,u0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,_0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:$f,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:jf,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:up,color_pars_fragment:hp,color_pars_vertex:dp,color_vertex:fp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:Mp,colorspace_pars_fragment:Sp,envmap_fragment:yp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ep,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Op,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:zp,lights_phong_fragment:Bp,lights_phong_pars_fragment:kp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:jp,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:um,normal_pars_vertex:hm,normal_vertex:dm,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:Mm,project_vertex:Sm,dithering_fragment:ym,dithering_pars_fragment:bm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Im,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Om,tonemapping_pars_fragment:Fm,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:Gm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:$m,cube_frag:Zm,depth_vert:Km,depth_frag:Jm,distance_vert:Qm,distance_frag:jm,equirect_vert:e0,equirect_frag:t0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:u0,meshnormal_frag:h0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:_0,points_vert:x0,points_frag:v0,shadow_vert:M0,shadow_frag:S0,sprite_vert:y0,sprite_frag:b0},Le={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},wn={basic:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new $e(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([Le.points,Le.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([Le.common,Le.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([Le.sprite,Le.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Vt([Le.common,Le.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Vt([Le.lights,Le.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};wn.physical={uniforms:Vt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Tr={r:0,b:0,g:0},E0=new ct,Ku=new qe;Ku.set(-1,0,0,0,1,0,0,0,1);function w0(n,e,t,i,s,r){const a=new $e(0);let o=s===!0?0:1,l,c,u=null,f=0,d=null;function h(x){let P=x.isScene===!0?x.background:null;if(P&&P.isTexture){const v=x.backgroundBlurriness>0;P=e.get(P,v)}return P}function g(x){let P=!1;const v=h(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),P=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(x,P){const v=h(P);v&&v.isCubeTexture?(c===void 0&&(c=new nt(new hn(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:cs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(P.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=it.getTransfer(v.colorSpace)!==dt,(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new Qs(2,2),new di({name:"BackgroundMaterial",uniforms:cs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=it.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,P){x.getRGB(Tr,Vu(n)),t.buffers.color.setClear(Tr.r,Tr.g,Tr.b,P,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,P=1){a.set(x),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function T0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(N,C,A,L,w){let O=!1;const y=f(N,L,A,C);r!==y&&(r=y,c(r.object)),O=h(N,L,A,w),O&&g(N,L,A,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(N,C,A,L),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,C,A,L){const w=L.wireframe===!0;let O=i[C.id];O===void 0&&(O={},i[C.id]=O);const y=N.isInstancedMesh===!0?N.id:0;let B=O[y];B===void 0&&(B={},O[y]=B);let z=B[A.id];z===void 0&&(z={},B[A.id]=z);let Z=z[w];return Z===void 0&&(Z=d(l()),z[w]=Z),Z}function d(N){const C=[],A=[],L=[];for(let w=0;w<t;w++)C[w]=0,A[w]=0,L[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:L,object:N,attributes:{},index:null}}function h(N,C,A,L){const w=r.attributes,O=C.attributes;let y=0;const B=A.getAttributes();for(const z in B)if(B[z].location>=0){const ie=w[z];let he=O[z];if(he===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;y++}return r.attributesNum!==y||r.index!==L}function g(N,C,A,L){const w={},O=C.attributes;let y=0;const B=A.getAttributes();for(const z in B)if(B[z].location>=0){let ie=O[z];ie===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),w[z]=he,y++}r.attributes=w,r.attributesNum=y,r.index=L}function b(){const N=r.newAttributes;for(let C=0,A=N.length;C<A;C++)N[C]=0}function m(N){p(N,0)}function p(N,C){const A=r.newAttributes,L=r.enabledAttributes,w=r.attributeDivisors;A[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),w[N]!==C&&(n.vertexAttribDivisor(N,C),w[N]=C)}function x(){const N=r.newAttributes,C=r.enabledAttributes;for(let A=0,L=C.length;A<L;A++)C[A]!==N[A]&&(n.disableVertexAttribArray(A),C[A]=0)}function P(N,C,A,L,w,O,y){y===!0?n.vertexAttribIPointer(N,C,A,w,O):n.vertexAttribPointer(N,C,A,L,w,O)}function v(N,C,A,L){b();const w=L.attributes,O=A.getAttributes(),y=C.defaultAttributeValues;for(const B in O){const z=O[B];if(z.location>=0){let Z=w[B];if(Z===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){const ie=Z.normalized,he=Z.itemSize,G=e.get(Z);if(G===void 0)continue;const k=G.buffer,se=G.type,pe=G.bytesPerElement,ye=se===n.INT||se===n.UNSIGNED_INT||Z.gpuType===Xo;if(Z.isInterleavedBufferAttribute){const ce=Z.data,be=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ue=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae,ce.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ae=0;ae<z.locationSize;ae++)P(z.location+ae,he/z.locationSize,se,ie,be*pe,(ue+he/z.locationSize*ae)*pe,ye)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)p(z.location+ce,Z.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ce=0;ce<z.locationSize;ce++)P(z.location+ce,he/z.locationSize,se,ie,he*pe,he/z.locationSize*ce*pe,ye)}}else if(y!==void 0){const ie=y[B];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(z.location,ie);break;case 3:n.vertexAttrib3fv(z.location,ie);break;case 4:n.vertexAttrib4fv(z.location,ie);break;default:n.vertexAttrib1fv(z.location,ie)}}}}x()}function I(){D();for(const N in i){const C=i[N];for(const A in C){const L=C[A];for(const w in L){const O=L[w];for(const y in O)u(O[y].object),delete O[y];delete L[w]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;const C=i[N.id];for(const A in C){const L=C[A];for(const w in L){const O=L[w];for(const y in O)u(O[y].object),delete O[y];delete L[w]}}delete i[N.id]}function _(N){for(const C in i){const A=i[C];for(const L in A){const w=A[L];if(w[N.id]===void 0)continue;const O=w[N.id];for(const y in O)u(O[y].object),delete O[y];delete w[N.id]}}}function M(N){for(const C in i){const A=i[C],L=N.isInstancedMesh===!0?N.id:0,w=A[L];if(w!==void 0){for(const O in w){const y=w[O];for(const B in y)u(y[B].object),delete y[B];delete w[O]}delete A[L],Object.keys(A).length===0&&delete i[C]}}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function A0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Cn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==_n&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:P,maxFragmentUniforms:v,maxSamples:I,samples:S}}function C0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new En,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:i,P=x*4;let v=p.clippingState||null;l.value=v,v=u(g,d,P,h);for(let I=0;I!==P;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){const b=f!==null?f.length:0;let m=null;if(b!==0){if(m=l.value,g!==!0||m===null){const p=h+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,v=h;P!==b;++P,v+=4)a.copy(f[P]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class cl extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Du(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:ji});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=jt),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const fc=256,P0=3,L0=20,Ju=256,Qu=16,D0=3,I0=new q,N0=new $e;class $s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new nt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=I0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(N0));const m=new No(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fc,yu(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Bs?this._setSize(e.image.length===0?fc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=pc(e,!1,!1),i=Math.log2(e)-P0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===is||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U0(),this._integrationMaterial=O0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qu);for(let a=0;a<=i;a++){const o=$s.lodToRoughness(a,i);if(a>i-D0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function pc(n,e,t){return new cl(n,{minFilter:oi,generateMipmaps:e,type:Nn,colorSpace:Xr,depthBuffer:t})}function js(n,e,t){return new di({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Xt,blending:ji,depthTest:!1,depthWrite:!1})}function U0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ju}u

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
	`)}function O0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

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
	`)}function F0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L0}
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
	`)}function mc(){return js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gc(){return js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===ia||h===sa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const b=new cl(g.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,g=h===ia||h===sa,b=h===is||h===Bs;if(g||b){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new $s(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return g&&x&&x.height>0||b&&x&&l(x)?(i===null&&(i=new $s(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===ia?d.mapping=is:h===sa&&(d.mapping=Bs),d}function l(d){let h=0;const g=6;for(let b=0;b<g;b++)d[b]!==void 0&&h++;return h===g}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function B0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function k0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){const b=g.attributes;for(const m in b)e.update(b[m],n.ARRAY_BUFFER)}function f(g){const b=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const x=b!==null?b.array.length:m.array.length/3-1,P=m.count>=65535?Cu:Ru,v=new P(Math.ceil(x/3)*6,1),I=v.array;if(b!==null){const _=b.array;p=b.version;for(let M=0,D=0;M<x;M+=3){const T=_[M+0],N=_[M+1],C=_[M+2];I[D++]=T,I[D++]=N,I[D++]=N,I[D++]=C,I[D++]=C,I[D++]=T}}else{p=m.version;for(let _=0,M=0;_<x;_+=3){const D=_+0,T=_+1,N=_+2;I[M++]=D,I[M++]=T,I[M++]=T,I[M++]=N,I[M++]=N,I[M++]=D}}v.version=p;const S=r.get(g);S&&e.remove(S),r.set(g,v)}function d(g){const b=r.get(g);if(b){const m=g.index;m!==null&&b.version<m.version&&f(g)}else f(g);return r.get(g)}function h(){for(const g in s){const b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function G0(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let b=0;for(let m=0;m<h;m++)b+=d[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function H0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function V0(n,e,t){const i=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let P=0;h===!0&&(P=1),g===!0&&(P=2),b===!0&&(P=3);let v=o.attributes.position.count*P,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const S=new Float32Array(v*I*4*f),_=new wu(S,v,I,f);_.type=_n,_.needsUpdate=!0;const M=P*4;for(let T=0;T<f;T++){const N=m[T],C=p[T],A=x[T],L=v*I*4*T;for(let w=0;w<N.count;w++){const O=w*M;h===!0&&(s.fromBufferAttribute(N,w),S[L+O+0]=s.x,S[L+O+1]=s.y,S[L+O+2]=s.z,S[L+O+3]=0),g===!0&&(s.fromBufferAttribute(C,w),S[L+O+4]=s.x,S[L+O+5]=s.y,S[L+O+6]=s.z,S[L+O+7]=0),b===!0&&(s.fromBufferAttribute(A,w),S[L+O+8]=s.x,S[L+O+9]=s.y,S[L+O+10]=s.z,S[L+O+11]=A.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new _e(v,I)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];const g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function W0(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const X0={[ru]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[ou]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function q0(n,e,t,i,s,r){const a=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Nt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));const f=new Df({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,f),h=new kf(-1,1,1,-1,0,1);let g=null,b=null,m=!1,p,x=null,P=[],v=!1;this.setSize=function(I,S){a.setSize(I,S),o!==null&&o.setSize(I,S),l!==null&&l.setSize(I,S);for(let _=0;_<P.length;_++){const M=P[_];M.setSize&&M.setSize(I,S)}},this.setEffects=function(I){P=I,v=P.length>0&&P[0].isRenderPass===!0;const S=a.width,_=a.height;P.length>0&&o===null&&(o=new Dn(S,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(S,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&P.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new as(S,_),r===!0&&(c.format=li,c.type=ss)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<P.length;D++){const T=P[D];T.setSize&&T.setSize(S,_),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(I,S){if(m||I.toneMapping===$n&&P.length===0)return!1;if(x=S,S!==null){const _=S.width,M=S.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&I.setRenderTarget(a),p=I.toneMapping,I.toneMapping=$n,!0},this.hasRenderPass=function(){return v},this.end=function(I,S){I.toneMapping=p,m=!0;let _=a,M=o;for(let D=0;D<P.length;D++){const T=P[D];T.enabled!==!1&&(T.render(I,M,_,S),T.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==I.outputColorSpace||b!==I.toneMapping){g=I.outputColorSpace,b=I.toneMapping,f.defines={},it.getTransfer(g)===dt&&(f.defines.SRGB_TRANSFER="");const D=X0[b];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,I.setRenderTarget(x),I.render(d,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const ju=new Dt,eh=new as(1,1),th=new Iu(1),nh=new wu,ih=new Rd,sh=new Du,_c=[],xc=[],vc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function us(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jr(n,e){let t=xc[e];t===void 0&&(t=new Int32Array(e),xc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Y0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function J0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Sc.set(i),n.uniformMatrix2fv(this.addr,!1,Sc),wt(t,i)}}function Q0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Mc.set(i),n.uniformMatrix3fv(this.addr,!1,Mc),wt(t,i)}}function j0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;vc.set(i),n.uniformMatrix4fv(this.addr,!1,vc),wt(t,i)}}function eg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function ea(n){return n.version===0&&(n.compareFunction=Mu,n.needsUpdate=!0),n}function lg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ea(eh):r=ju,t.setTexture2D(e||r,s)}function cg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ih,s)}function ug(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ea(th):r=sh,t.setTextureCube(e||r,s)}function hg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nh,s)}function dg(n){switch(n){case 5126:return Y0;case 35664:return $0;case 35665:return Z0;case 35666:return K0;case 35674:return J0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(n,e){n.uniform1fv(this.addr,e)}function pg(n,e){const t=us(e,this.size,2);n.uniform2fv(this.addr,t)}function mg(n,e){const t=us(e,this.size,3);n.uniform3fv(this.addr,t)}function gg(n,e){const t=us(e,this.size,4);n.uniform4fv(this.addr,t)}function _g(n,e){const t=us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xg(n,e){const t=us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vg(n,e){const t=us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mg(n,e){n.uniform1iv(this.addr,e)}function Sg(n,e){n.uniform2iv(this.addr,e)}function yg(n,e){n.uniform3iv(this.addr,e)}function bg(n,e){n.uniform4iv(this.addr,e)}function Eg(n,e){n.uniform1uiv(this.addr,e)}function wg(n,e){n.uniform2uiv(this.addr,e)}function Tg(n,e){n.uniform3uiv(this.addr,e)}function Ag(n,e){n.uniform4uiv(this.addr,e)}function Rg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ea(eh):a=ju;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ih,r[a])}function Pg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ea(th):a=sh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Lg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nh,r[a])}function Dg(n){switch(n){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Ig{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}}class Ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dg(t.type)}}class Ug{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function yc(n,e){n.seq.push(e),n.map[e.id]=e}function Og(n,e,t){const i=n.name,s=i.length;for(La.lastIndex=0;;){const r=La.exec(i),a=La.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yc(t,c===void 0?new Ig(o,n,e):new Ng(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Ug(o),yc(t,f)),t=f}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Og(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function bc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Fg=37297;let zg=0;function Bg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ec=new qe;function kg(n){it._getMatrix(Ec,it.workingColorSpace,n);const e=`mat3( ${Ec.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case qr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bg(n.getShaderSource(e),o)}else return r}function Gg(n,e){const t=kg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hg={[ru]:"Linear",[au]:"Reinhard",[ou]:"Cineon",[Wo]:"ACESFilmic",[cu]:"AgX",[uu]:"Neutral",[lu]:"Custom"};function Vg(n,e){const t=Hg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new q;function Wg(){it.getLuminanceCoefficients(Ar);const n=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function qg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ws(n){return n!==""}function Tc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ac(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(n){return n.replace($g,Zg)}function Zg(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oo(t)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(n){return n.replace(Kg,Jg)}function Jg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Qg={[As]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function jg(n){return Qg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const e_={[Bs]:"ENVMAP_MODE_REFRACTION"};function t_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const n_={[Zr]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function i_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n_[n.combine]||"ENVMAP_BLENDING_NONE"}function s_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t_(t),f=i_(t),d=Xg(t),h=qg(r),g=s.createProgram();let b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ws).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ws).join(`
`),m.length>0&&(m+=`
`)):(b=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),m=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?je.tonemapping_pars_fragment:"",t.toneMapping!==$n?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=Oo(a),a=Tc(a,t),a=Ac(a,t),o=Oo(o),o=Tc(o,t),o=Ac(o,t),a=Rc(a),o=Rc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+b+a,P=p+m+o,v=bc(s,s.VERTEX_SHADER,x),I=bc(s,s.FRAGMENT_SHADER,P);s.attachShader(g,v),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(v)||"",A=s.getShaderInfoLog(I)||"",L=N.trim(),w=C.trim(),O=A.trim();let y=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,I);else{const z=wc(s,v,"vertex"),Z=wc(s,I,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+z+`
`+Z)}else L!==""?We("WebGLProgram: Program Info Log:",L):(w===""||O==="")&&(B=!1);B&&(T.diagnostics={runnable:y,programLog:L,vertexShader:{log:w,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(v),s.deleteShader(I),_=new zr(s,g),M=Yg(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Fg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=I,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new o_(e),t.set(e,i)),i}}class o_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function l_(n){return n===Ai||n===Vr||n===Wr}function c_(n,e,t,i,s,r){const a=new tl,o=new a_,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,D,T,N,C){const A=T.fog,L=N.geometry,w=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,y=e.get(_.envMap||w,O),B=d[_.type];let z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=Z!==void 0?Z.length:0;let he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let G,k,se,pe;if(B){const Ae=wn[B];G=Ae.vertexShader,k=Ae.fragmentShader}else{G=_.vertexShader,k=_.fragmentShader;const Ae=o.getVertexShaderStage(_),ht=o.getFragmentShaderStage(_);o.update(_,Ae,ht),se=Ae.id,pe=ht.id}const ye=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,ae=!!_.map,me=!!_.matcap,K=!!y,H=K&&y.isPMREMTexture===!0,W=!!_.aoMap,J=!!_.lightMap,re=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,Ie=!!_.displacementMap,we=!!_.emissiveMap,Ne=!!_.metalnessMap,ke=!!_.roughnessMap,Ke=_.anisotropy>0,X=_.clearcoat>0,ut=_.diffuseRoughness>0,Je=_.dispersion>0,at=_.retroreflectivity>0,Te=_.iridescence>0,mt=_.sheen>0,He=_.transmission>0,Ve=Ke&&!!_.anisotropyMap,U=X&&!!_.clearcoatMap,E=X&&!!_.clearcoatNormalMap,j=X&&!!_.clearcoatRoughnessMap,Me=ut&&!!_.diffuseRoughnessMap,fe=Te&&!!_.iridescenceMap,Ee=Te&&!!_.iridescenceThicknessMap,Re=mt&&!!_.sheenColorMap,V=mt&&!!_.sheenRoughnessMap,Y=!!_.specularMap,oe=!!_.specularColorMap,F=!!_.specularIntensityMap,te=He&&!!_.transmissionMap,Q=He&&!!_.thicknessMap,ve=!!_.gradientMap,ge=!!_.alphaMap,xe=_.alphaTest>0,Ue=!!_.alphaHash,Xe=!!_.extensions;let Se=$n;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Ge=H?y.isCompressedCubeTexture?y.image[0].mipmaps:y.mipmaps:null,Ye={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:k,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ae,matcap:me,envMap:K,envMapMode:K&&y.mapping,envMapPMREM:H,envMapMaxLod:H?Ge.length-1:null,envMapSize:H?Ge[0].width:null,aoMap:W,lightMap:J,bumpMap:re,normalMap:de,displacementMap:Ie,emissiveMap:we,normalMapObjectSpace:de&&_.normalMapType===Kh,normalMapTangentSpace:de&&_.normalMapType===Gs,packedNormalMap:de&&_.normalMapType===Gs&&l_(_.normalMap.format),metalnessMap:Ne,roughnessMap:ke,anisotropy:Ke,anisotropyMap:Ve,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:ut,diffuseRoughnessMap:Me,dispersion:Je,retroreflection:at,iridescence:Te,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:mt,sheenColorMap:Re,sheenRoughnessMap:V,specularMap:Y,specularColorMap:oe,specularIntensityMap:F,transmission:He,transmissionMap:te,thicknessMap:Q,gradientMap:ve,opaque:_.transparent===!1&&_.blending===Rs&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Ue,combine:_.combine,mapUv:ae&&h(_.map.channel),aoMapUv:W&&h(_.aoMap.channel),lightMapUv:J&&h(_.lightMap.channel),bumpMapUv:re&&h(_.bumpMap.channel),normalMapUv:de&&h(_.normalMap.channel),displacementMapUv:Ie&&h(_.displacementMap.channel),emissiveMapUv:we&&h(_.emissiveMap.channel),metalnessMapUv:Ne&&h(_.metalnessMap.channel),roughnessMapUv:ke&&h(_.roughnessMap.channel),anisotropyMapUv:Ve&&h(_.anisotropyMap.channel),clearcoatMapUv:U&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:V&&h(_.sheenRoughnessMap.channel),specularMapUv:Y&&h(_.specularMap.channel),specularColorMapUv:oe&&h(_.specularColorMap.channel),specularIntensityMapUv:F&&h(_.specularIntensityMap.channel),transmissionMapUv:te&&h(_.transmissionMap.channel),thicknessMapUv:Q&&h(_.thicknessMap.channel),alphaMapUv:ge&&h(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(de||Ke),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(ae||ge),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:ae&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function b(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const M=d[_.type];let D;if(M){const T=wn[M];D=Cf.clone(T.uniforms)}else D=_.uniforms;return D}function P(_,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new s_(n,M,_,s),c.push(D),u.set(M,D)),D}function v(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function I(_){o.remove(_)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:P,releaseProgram:v,releaseShaderCache:I,programs:c,dispose:S}}function u_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,b,m,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=g,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,h,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);const P=o(d,h,g,b,m,p);g.transmission>0?i.push(P):g.transparent===!0?s.push(P):t.push(P)}function c(d,h,g,b,m,p){const x=o(d,h,g,b,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,h){t.length>1&&t.sort(d||h_),i.length>1&&i.sort(h||Pc),s.length>1&&s.sort(h||Pc)}function f(){for(let d=e,h=n.length;d<h;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function d_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Lc,n.set(i,[a])):s>=r.length?(a=new Lc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new $e};break;case"SpotLight":t={position:new q,direction:new q,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function p_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let m_=0;function g_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function __(n){const e=new f_,t=p_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new ct,a=new ct;function o(c){let u=0,f=0,d=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,g=0,b=0,m=0,p=0,x=0,P=0,v=0,I=0,S=0,_=0,M=0,D=0,T=0;c.sort(g_);for(let C=0,A=c.length;C<A;C++){const L=c[C],w=L.color,O=L.intensity,y=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ai?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=w.r*O,f+=w.g*O,d+=w.b*O;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],O);T++}else if(L.isSunLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ie=t.get(L);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=B;const he=Z.getViewportCount();for(let G=0;G<he;G++)i.sunShadowMatrix[b+G]=Z.getMatrix(G),i.sunShadowCascade[b+G]=Z._cascadeData[G];b+=he,g++}i.sun[h]=z,h++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ie=t.get(L);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=L.shadow.matrix,I++}i.directional[m]=z,m++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(w).multiplyScalar(O),z.distance=y,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[x]=z;const Z=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Z.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[x]=Z.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=B,_++}x++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(w).multiplyScalar(O),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[P]=z,P++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const Z=L.shadow,ie=t.get(L);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=z,p++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(O),z.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[v]=z,v++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const N=i.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==P||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==I||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==M||N.numLightProbes!==T)&&(i.sun.length=h,i.directional.length=m,i.spot.length=x,i.rectArea.length=P,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=T,N.sunLength=h,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=P,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=I,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=M,N.numLightProbes=T,i.version=m_++)}function l(c,u){let f=0,d=0,h=0,g=0,b=0,m=0;const p=u.matrixWorldInverse;for(let x=0,P=c.length;x<P;x++){const v=c[x];if(v.isSunLight){const I=i.sun[f];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),f++}else if(v.isDirectionalLight){const I=i.directional[d];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(v.isSpotLight){const I=i.spot[g];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(v.isRectAreaLight){const I=i.rectArea[b];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){const I=i.point[h];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){const I=i.hemi[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Dc(n){const e=new __(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Dc(n),e.set(s,[o])):r>=a.length?(o=new Dc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],y_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Ic=new ct,xs=new q,Da=new q;function b_(n,e,t){let i=new Vs;const s=new _e,r=new _e,a=new xt,o=new Nf,l=new Uf,c={},u=t.maxTextureSize,f={[Ti]:Xt,[Xt]:Ti,[Tn]:Tn},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let p=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ah&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);const D=n.getRenderTarget(),T=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ji),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const A=p!==this.type;A&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(w=>w.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,w=S.length;L<w;L++){const O=S[L],y=O.shadow;if(y===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;s.copy(y.mapSize);const B=y.getFrameExtents();s.multiply(B),r.copy(y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,y.mapSize.y=r.y));const z=n.state.buffers.depth.getReversed();if(y.camera._reversedDepth=z,y.map===null||A===!0){if(y.map!==null&&(y.map.depthTexture!==null&&(y.map.depthTexture.dispose(),y.map.depthTexture=null),y.map.dispose()),this.type===bs){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}y.map=new Dn(s.x,s.y,{format:Ai,type:Nn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),y.map.texture.name=O.name+".shadowMap",y.map.depthTexture=new as(s.x,s.y,_n),y.map.depthTexture.name=O.name+".shadowMapDepth",y.map.depthTexture.format=ui,y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Lt,y.map.depthTexture.magFilter=Lt}else O.isPointLight?(y.map=new cl(s.x),y.map.depthTexture=new Iu(s.x,In)):(y.map=new Dn(s.x,s.y),y.map.depthTexture=new as(s.x,s.y,In)),y.map.depthTexture.name=O.name+".shadowMap",y.map.depthTexture.format=ui,this.type===As?(y.map.depthTexture.compareFunction=z?vu:xu,y.map.depthTexture.minFilter=jt,y.map.depthTexture.magFilter=jt):(y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Lt,y.map.depthTexture.magFilter=Lt);y.camera.updateProjectionMatrix()}y.map.isWebGLCubeRenderTarget!==!0&&(y.map.width!==s.x||y.map.height!==s.y)&&y.map.setSize(s.x,s.y);const Z=y.map.isWebGLCubeRenderTarget?6:y.getViewportCount();O.isPointLight!==!0&&y.updateMatrices(O,M);const ie=(y.camera.layers.mask&4294967294)!==0?y.camera.layers:M.layers;for(let he=0;he<Z;he++){const G=y.getCamera(he);if(O.isPointLight){const k=y.camera,se=y.matrix,pe=O.distance||k.far;pe!==k.far&&(k.far=pe,k.updateProjectionMatrix()),xs.setFromMatrixPosition(O.matrixWorld),k.position.copy(xs),Da.copy(k.position),Da.add(S_[he]),k.up.copy(y_[he]),k.lookAt(Da),k.updateMatrixWorld(),se.makeTranslation(-xs.x,-xs.y,-xs.z),Ic.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),y._frustum.setFromProjectionMatrix(Ic,k.coordinateSystem,k.reversedDepth)}if(y.map.isWebGLCubeRenderTarget)n.setRenderTarget(y.map,he),n.clear();else{he===0&&(n.setRenderTarget(y.map),n.clear());const k=y.getViewport(he);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),C.viewport(a)}i=y.getFrustum(he),v(_,M,G,O,ie,this.type)}y.isPointLightShadow!==!0&&this.type===bs&&x(y,M),y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,T,N)};function x(S,_){const M=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(s.x,s.y,{format:Ai,type:Nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,b,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,M,h,b,null)}function P(S,_,M,D){let T=null;const N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)T=N;else if(T=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=T.uuid,A=_.uuid;let L=c[C];L===void 0&&(L={},c[C]=L);let w=L[A];w===void 0&&(w=T.clone(),L[A]=w,_.addEventListener("dispose",I)),T=w}if(T.visible=_.visible,T.wireframe=_.wireframe,D===bs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const C=n.properties.get(T);C.light=M}return T}function v(S,_,M,D,T,N){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===bs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);const L=e.update(S),w=S.material;if(Array.isArray(w)){const O=L.groups;for(let y=0,B=O.length;y<B;y++){const z=O[y],Z=w[z.materialIndex];if(Z&&Z.visible){const ie=P(S,Z,D,N);S.onBeforeShadow(n,S,_,M,L,ie,z),n.renderBufferDirect(M,null,L,ie,S,z),S.onAfterShadow(n,S,_,M,L,ie,z)}}}else if(w.visible){const O=P(S,w,D,N);S.onBeforeShadow(n,S,_,M,L,O,null),n.renderBufferDirect(M,null,L,O,S,null),S.onAfterShadow(n,S,_,M,L,O,null)}}const A=S.children;for(let L=0,w=A.length;L<w;L++)v(A[L],_,M,D,T,N)}function I(S){S.target.removeEventListener("dispose",I);for(const M in c){const D=c[M],T=S.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function E_(n,e){function t(){let F=!1;const te=new xt;let Q=null;const ve=new xt(0,0,0,0);return{setMask:function(ge){Q!==ge&&!F&&(n.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){F=ge},setClear:function(ge,xe,Ue,Xe,Se){Se===!0&&(ge*=Xe,xe*=Xe,Ue*=Xe),te.set(ge,xe,Ue,Xe),ve.equals(te)===!1&&(n.clearColor(ge,xe,Ue,Xe),ve.copy(te))},reset:function(){F=!1,Q=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,te=!1,Q=null,ve=null,ge=null;return{setReversed:function(xe){if(te!==xe){const Ue=e.get("EXT_clip_control");xe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),te=xe;const Xe=ge;ge=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(xe){xe?ce(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(xe){Q!==xe&&!F&&(n.depthMask(xe),Q=xe)},setFunc:function(xe){if(te&&(xe=od[xe]),ve!==xe){switch(xe){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=xe}},setLocked:function(xe){F=xe},setClear:function(xe){ge!==xe&&(ge=xe,te&&(xe=1-xe),n.clearDepth(xe))},reset:function(){F=!1,Q=null,ve=null,ge=null,te=!1}}}function s(){let F=!1,te=null,Q=null,ve=null,ge=null,xe=null,Ue=null,Xe=null,Se=null;return{setTest:function(Ge){F||(Ge?ce(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(Ge){te!==Ge&&!F&&(n.stencilMask(Ge),te=Ge)},setFunc:function(Ge,Ye,Ae){(Q!==Ge||ve!==Ye||ge!==Ae)&&(n.stencilFunc(Ge,Ye,Ae),Q=Ge,ve=Ye,ge=Ae)},setOp:function(Ge,Ye,Ae){(xe!==Ge||Ue!==Ye||Xe!==Ae)&&(n.stencilOp(Ge,Ye,Ae),xe=Ge,Ue=Ye,Xe=Ae)},setLocked:function(Ge){F=Ge},setClear:function(Ge){Se!==Ge&&(n.clearStencil(Ge),Se=Ge)},reset:function(){F=!1,te=null,Q=null,ve=null,ge=null,xe=null,Ue=null,Xe=null,Se=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,g=[],b=null,m=!1,p=null,x=null,P=null,v=null,I=null,S=null,_=null,M=new $e(0,0,0),D=0,T=!1,N=null,C=null,A=null,L=null,w=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let y=!1,B=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),y=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),y=B>=2);let Z=null,ie={};const he=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),k=new xt().fromArray(he),se=new xt().fromArray(G);function pe(F,te,Q,ve){const ge=new Uint8Array(4),xe=n.createTexture();n.bindTexture(F,xe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<Q;Ue++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(te+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return xe}const ye={};ye[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(zs),re(!1),de(Al),ce(n.CULL_FACE),W(ji);function ce(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function be(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ue(F,te){return d[F]!==te?(n.bindFramebuffer(F,te),d[F]=te,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function ae(F,te){let Q=g,ve=!1;if(F){Q=h.get(te),Q===void 0&&(Q=[],h.set(te,Q));const ge=F.textures;if(Q.length!==ge.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ue=ge.length;xe<Ue;xe++)Q[xe]=n.COLOR_ATTACHMENT0+xe;Q.length=ge.length,ve=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ve=!0);ve&&n.drawBuffers(Q)}function me(F){return b!==F?(n.useProgram(F),b=F,!0):!1}const K={[Ki]:n.FUNC_ADD,[Ch]:n.FUNC_SUBTRACT,[Ph]:n.FUNC_REVERSE_SUBTRACT};K[Lh]=n.MIN,K[Dh]=n.MAX;const H={[Ih]:n.ZERO,[Nh]:n.ONE,[Uh]:n.SRC_COLOR,[iu]:n.SRC_ALPHA,[Gh]:n.SRC_ALPHA_SATURATE,[Bh]:n.DST_COLOR,[Fh]:n.DST_ALPHA,[Oh]:n.ONE_MINUS_SRC_COLOR,[su]:n.ONE_MINUS_SRC_ALPHA,[kh]:n.ONE_MINUS_DST_COLOR,[zh]:n.ONE_MINUS_DST_ALPHA,[Hh]:n.CONSTANT_COLOR,[Vh]:n.ONE_MINUS_CONSTANT_COLOR,[Wh]:n.CONSTANT_ALPHA,[Xh]:n.ONE_MINUS_CONSTANT_ALPHA};function W(F,te,Q,ve,ge,xe,Ue,Xe,Se,Ge){if(F===ji){m===!0&&(be(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),F!==Rh){if(F!==p||Ge!==T){if((x!==Ki||I!==Ki)&&(n.blendEquation(n.FUNC_ADD),x=Ki,I=Ki),Ge)switch(F){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.ONE,n.ONE);break;case Cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",F);break}else switch(F){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",F);break}P=null,v=null,S=null,_=null,M.set(0,0,0),D=0,p=F,T=Ge}return}ge=ge||te,xe=xe||Q,Ue=Ue||ve,(te!==x||ge!==I)&&(n.blendEquationSeparate(K[te],K[ge]),x=te,I=ge),(Q!==P||ve!==v||xe!==S||Ue!==_)&&(n.blendFuncSeparate(H[Q],H[ve],H[xe],H[Ue]),P=Q,v=ve,S=xe,_=Ue),(Xe.equals(M)===!1||Se!==D)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Se),M.copy(Xe),D=Se),p=F,T=!1}function J(F,te){F.side===Tn?be(n.CULL_FACE):ce(n.CULL_FACE);let Q=F.side===Xt;te&&(Q=!Q),re(Q),F.blending===Rs&&F.transparent===!1?W(ji):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function de(F){F!==wh?(ce(n.CULL_FACE),F!==C&&(F===Al?n.cullFace(n.BACK):F===Th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),C=F}function Ie(F){F!==A&&(y&&n.lineWidth(F),A=F)}function we(F,te,Q){F?(ce(n.POLYGON_OFFSET_FILL),(L!==te||w!==Q)&&(L=te,w=Q,a.getReversed()&&(te=-te,Q=-Q),n.polygonOffset(te,Q))):be(n.POLYGON_OFFSET_FILL)}function Ne(F){F?ce(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function ke(F){F===void 0&&(F=n.TEXTURE0+O-1),Z!==F&&(n.activeTexture(F),Z=F)}function Ke(F,te,Q){Q===void 0&&(Z===null?Q=n.TEXTURE0+O-1:Q=Z);let ve=ie[Q];ve===void 0&&(ve={type:void 0,texture:void 0},ie[Q]=ve),(ve.type!==F||ve.texture!==te)&&(Z!==Q&&(n.activeTexture(Q),Z=Q),n.bindTexture(F,te||ye[F]),ve.type=F,ve.texture=te)}function X(){const F=ie[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function at(){try{n.texSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Te(){try{n.texSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ve(){try{n.texStorage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function U(){try{n.texStorage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function j(){try{n.texImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Me(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function fe(F,te){f[F]!==te&&(n.pixelStorei(F,te),f[F]=te)}function Ee(F){k.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function Re(F){se.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function V(F,te){let Q=c.get(te);Q===void 0&&(Q=new WeakMap,c.set(te,Q));let ve=Q.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(te,F.name),n.uniformBlockBinding(te,ve,ve),Q.set(F,ve))}function Y(F,te,Q){const ge=c.get(te).get(F);l[ge]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,Q),l[ge]=Q)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,ie={},d={},l={},h=new WeakMap,g=[],b=null,m=!1,p=null,x=null,P=null,v=null,I=null,S=null,_=null,M=new $e(0,0,0),D=0,T=!1,N=null,C=null,A=null,L=null,w=null,k.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:be,bindFramebuffer:ue,drawBuffers:ae,useProgram:me,setBlending:W,setMaterial:J,setFlipSided:re,setCullFace:de,setLineWidth:Ie,setPolygonOffset:we,setScissorTest:Ne,activeTexture:ke,bindTexture:Ke,unbindTexture:X,compressedTexImage2D:ut,compressedTexImage3D:Je,texImage2D:E,texImage3D:j,pixelStorei:fe,getParameter:Me,updateUBOMapping:V,uniformBlockBinding:Y,texStorage2D:Ve,texStorage3D:U,texSubImage2D:at,texSubImage3D:Te,compressedTexSubImage2D:mt,compressedTexSubImage3D:He,scissor:Ee,viewport:Re,reset:oe}}function w_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,f=new Set;let d;const h=new WeakMap,g=new Set,b=new FinalizationRegistry(U=>g.delete(U));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,E){return m?new OffscreenCanvas(U,E):Yr("canvas")}function x(U,E,j){let Me=1;const fe=Ve(U);if((fe.width>j||fe.height>j)&&(Me=j/Math.max(fe.width,fe.height)),Me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Ee=Math.floor(Me*fe.width),Re=Math.floor(Me*fe.height);d===void 0&&(d=p(Ee,Re));const V=E?p(Ee,Re):d;return V.width=Ee,V.height=Re,V.getContext("2d").drawImage(U,0,0,Ee,Re),We("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Re+")."),V}else return"data"in U&&We("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function P(U){return U.generateMipmaps}function v(U){n.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,E,j,Me,fe,Ee=!1){if(U!==null){if(n[U]!==void 0)return n[U];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Re;Me&&(Re=e.get("EXT_texture_norm16"),Re||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=E;if(E===n.RED&&(j===n.FLOAT&&(V=n.R32F),j===n.HALF_FLOAT&&(V=n.R16F),j===n.UNSIGNED_BYTE&&(V=n.R8),j===n.UNSIGNED_SHORT&&Re&&(V=Re.R16_EXT),j===n.SHORT&&Re&&(V=Re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(V=n.R8UI),j===n.UNSIGNED_SHORT&&(V=n.R16UI),j===n.UNSIGNED_INT&&(V=n.R32UI),j===n.BYTE&&(V=n.R8I),j===n.SHORT&&(V=n.R16I),j===n.INT&&(V=n.R32I)),E===n.RG&&(j===n.FLOAT&&(V=n.RG32F),j===n.HALF_FLOAT&&(V=n.RG16F),j===n.UNSIGNED_BYTE&&(V=n.RG8),j===n.UNSIGNED_SHORT&&Re&&(V=Re.RG16_EXT),j===n.SHORT&&Re&&(V=Re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(V=n.RG8UI),j===n.UNSIGNED_SHORT&&(V=n.RG16UI),j===n.UNSIGNED_INT&&(V=n.RG32UI),j===n.BYTE&&(V=n.RG8I),j===n.SHORT&&(V=n.RG16I),j===n.INT&&(V=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(V=n.RGB8UI),j===n.UNSIGNED_SHORT&&(V=n.RGB16UI),j===n.UNSIGNED_INT&&(V=n.RGB32UI),j===n.BYTE&&(V=n.RGB8I),j===n.SHORT&&(V=n.RGB16I),j===n.INT&&(V=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),j===n.UNSIGNED_INT&&(V=n.RGBA32UI),j===n.BYTE&&(V=n.RGBA8I),j===n.SHORT&&(V=n.RGBA16I),j===n.INT&&(V=n.RGBA32I)),E===n.RGB&&(j===n.UNSIGNED_SHORT&&Re&&(V=Re.RGB16_EXT),j===n.SHORT&&Re&&(V=Re.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),E===n.RGBA){const Y=Ee?qr:it.getTransfer(fe);j===n.FLOAT&&(V=n.RGBA32F),j===n.HALF_FLOAT&&(V=n.RGBA16F),j===n.UNSIGNED_BYTE&&(V=Y===dt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Re&&(V=Re.RGBA16_EXT),j===n.SHORT&&Re&&(V=Re.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function _(U,E){let j;return U?E===null||E===In||E===ss?j=n.DEPTH24_STENCIL8:E===_n?j=n.DEPTH32F_STENCIL8:E===ks&&(j=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===In||E===ss?j=n.DEPTH_COMPONENT24:E===_n?j=n.DEPTH_COMPONENT32F:E===ks&&(j=n.DEPTH_COMPONENT16),j}function M(U,E){return P(U)===!0||U.isFramebufferTexture&&U.minFilter!==Lt&&U.minFilter!==jt?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function D(U){const E=new WeakRef(U);i.get(U).__ref=E,g.add(E),b.register(U,E,E)}function T(U){const E=i.get(U).__ref;E!==void 0&&(g.delete(E),b.unregister(E))}function N(U){A(U.target)}function C(U){L(U.target)}function A(U){U.removeEventListener("dispose",N),T(U),O(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function L(U){U.removeEventListener("dispose",C),T(U),B(U)}function w(){for(const U of g){const E=U.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):A(E))}g.clear(),f.clear()}function O(U){const E=i.get(U);if(E.__webglInit===void 0)return;const j=U.source,Me=h.get(j);if(Me){const fe=Me[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(U),Object.keys(Me).length===0&&h.delete(j)}i.remove(U)}function y(U){const E=i.get(U);n.deleteTexture(E.__webglTexture);const j=U.source,Me=h.get(j);delete Me[E.__cacheKey],a.memory.textures--}function B(U){const E=i.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();const j=U.depthTexture;if(j&&j.renderTarget===U&&A(j),U.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let Ee=0;Ee<E.__webglFramebuffer[fe].length;Ee++)n.deleteFramebuffer(E.__webglFramebuffer[fe][Ee]);else n.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[fe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Me=U.textures;for(let fe=0,Ee=Me.length;fe<Ee;fe++){const Re=i.get(Me[fe]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(Me[fe])}i.remove(U)}let z=0;function Z(){z=0}function ie(){return z}function he(U){z=U}function G(){const U=z;return U>=s.maxTextures&&We("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function k(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function se(U,E){const j=i.get(U);if(U.isVideoTexture&&mt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){const Me=U.image;if(Me===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{J(j,U,E);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function pe(U,E){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){J(j,U,E);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function ye(U,E){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){J(j,U,E);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function ce(U,E){const j=i.get(U);if(U.version>0&&j.__version!==U.version){re(j,U,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}const be={[Gr]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Hr]:n.MIRRORED_REPEAT},ue={[Lt]:n.NEAREST,[$h]:n.NEAREST_MIPMAP_NEAREST,[ir]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},ae={[Qh]:n.NEVER,[Mu]:n.ALWAYS,[jh]:n.LESS,[xu]:n.LEQUAL,[ed]:n.EQUAL,[vu]:n.GEQUAL,[td]:n.GREATER,[nd]:n.NOTEQUAL};function me(U,E){if(E.type===_n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===jt||E.magFilter===ra||E.magFilter===ir||E.magFilter===oi||E.minFilter===jt||E.minFilter===ra||E.minFilter===ir||E.minFilter===oi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,be[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,be[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,be[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Lt||E.minFilter!==ir&&E.minFilter!==oi||E.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(U,E){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",N),D(E));const Me=E.source;let fe=h.get(Me);fe===void 0&&(fe={},h.set(Me,fe));const Ee=k(E);if(Ee!==U.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),fe[Ee].usedTimes++;const Re=fe[U.__cacheKey];Re!==void 0&&(fe[U.__cacheKey].usedTimes--,Re.usedTimes===0&&y(E)),U.__cacheKey=Ee,U.__webglTexture=fe[Ee].texture}return j}function H(U,E,j){return Math.floor(Math.floor(U/j)/E)}function W(U,E,j,Me){const Ee=U.updateRanges;if(Ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,j,Me,E.data);else{Ee.sort((F,te)=>F.start-te.start);let Re=0;for(let F=1;F<Ee.length;F++){const te=Ee[Re],Q=Ee[F],ve=te.start+te.count,ge=H(Q.start,E.width,4),xe=H(te.start,E.width,4);Q.start<=ve+1&&ge===xe&&H(Q.start+Q.count-1,E.width,4)===ge?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++Re,Ee[Re]=Q)}Ee.length=Re+1;const V=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,te=Ee.length;F<te;F++){const Q=Ee[F],ve=Math.floor(Q.start/4),ge=Math.ceil(Q.count/4),xe=ve%E.width,Ue=Math.floor(ve/E.width),Xe=ge,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,xe,Ue,Xe,Se,j,Me,E.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,V),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function J(U,E,j){let Me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Me=n.TEXTURE_3D);const fe=K(U,E),Ee=E.source;t.bindTexture(Me,U.__webglTexture,n.TEXTURE0+j);const Re=i.get(Ee);if(Ee.version!==Re.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Se=it.getPrimaries(it.workingColorSpace),Ge=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Ye=E.colorSpace===An||Se===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=x(E.image,!1,s.maxTextureSize);Y=He(E,Y);const oe=r.convert(E.format,E.colorSpace),F=r.convert(E.type);let te=S(E.internalFormat,oe,F,E.normalized,E.colorSpace,E.isVideoTexture);me(Me,E);let Q;const ve=E.mipmaps,ge=E.isVideoTexture!==!0,xe=Re.__version===void 0||fe===!0,Ue=Ee.dataReady,Xe=M(E,Y);if(E.isDepthTexture)te=_(E.format===li,E.type),xe&&(ge?t.texStorage2D(n.TEXTURE_2D,1,te,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,te,Y.width,Y.height,0,oe,F,null));else if(E.isDataTexture)if(ve.length>0){ge&&xe&&t.texStorage2D(n.TEXTURE_2D,Xe,te,ve[0].width,ve[0].height);for(let Se=0,Ge=ve.length;Se<Ge;Se++)Q=ve[Se],ge?Ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,F,Q.data):t.texImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,oe,F,Q.data);E.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(n.TEXTURE_2D,Xe,te,Y.width,Y.height),Ue&&W(E,Y,oe,F)):t.texImage2D(n.TEXTURE_2D,0,te,Y.width,Y.height,0,oe,F,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,ve[0].width,ve[0].height,Y.depth);for(let Se=0,Ge=ve.length;Se<Ge;Se++)if(Q=ve[Se],E.format!==Cn)if(oe!==null)if(ge){if(Ue)if(E.layerUpdates.size>0){const Ye=dc(Q.width,Q.height,E.format,E.type);for(const Ae of E.layerUpdates){const ht=Q.data.subarray(Ae*Ye/Q.data.BYTES_PER_ELEMENT,(Ae+1)*Ye/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ae,Q.width,Q.height,1,oe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,Y.depth,oe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,te,Q.width,Q.height,Y.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,Y.depth,oe,F,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,te,Q.width,Q.height,Y.depth,0,oe,F,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(n.TEXTURE_2D,Xe,te,ve[0].width,ve[0].height);for(let Se=0,Ge=ve.length;Se<Ge;Se++)Q=ve[Se],E.format!==Cn?oe!==null?ge?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Q.width,Q.height,oe,F,Q.data):t.texImage2D(n.TEXTURE_2D,Se,te,Q.width,Q.height,0,oe,F,Q.data)}else if(E.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,Y.width,Y.height,Y.depth),Ue)if(E.layerUpdates.size>0){const Se=dc(Y.width,Y.height,E.format,E.type);for(const Ge of E.layerUpdates){const Ye=Y.data.subarray(Ge*Se/Y.data.BYTES_PER_ELEMENT,(Ge+1)*Se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,Y.width,Y.height,1,oe,F,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,F,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Y.width,Y.height,Y.depth,0,oe,F,Y.data);else if(E.isData3DTexture)ge?(xe&&t.texStorage3D(n.TEXTURE_3D,Xe,te,Y.width,Y.height,Y.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,F,Y.data)):t.texImage3D(n.TEXTURE_3D,0,te,Y.width,Y.height,Y.depth,0,oe,F,Y.data);else if(E.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(n.TEXTURE_2D,Xe,te,Y.width,Y.height);else{let Se=Y.width,Ge=Y.height;for(let Ye=0;Ye<Xe;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,te,Se,Ge,0,oe,F,null),Se>>=1,Ge>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Y.parentNode!==Se){Se.appendChild(Y),f.add(E),Se.onpaint=Ge=>{const Ye=Ge.changedElements;for(const Ae of f)Ye.includes(Ae.image)&&(Ae.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const Ye=n.RGBA,Ae=n.RGBA,ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Ae,ht,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ge&&xe){const Se=Ve(ve[0]);t.texStorage2D(n.TEXTURE_2D,Xe,te,Se.width,Se.height)}for(let Se=0,Ge=ve.length;Se<Ge;Se++)Q=ve[Se],ge?Ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,oe,F,Q):t.texImage2D(n.TEXTURE_2D,Se,te,oe,F,Q);E.generateMipmaps=!1}else if(ge){if(xe){const Se=Ve(Y);t.texStorage2D(n.TEXTURE_2D,Xe,te,Se.width,Se.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,F,Y)}else t.texImage2D(n.TEXTURE_2D,0,te,oe,F,Y);P(E)&&E.mipmapsAutoUpdate===!0&&v(Me),Re.__version=Ee.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function re(U,E,j){if(E.image.length!==6)return;const Me=K(U,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+j);const Ee=i.get(fe);if(fe.version!==Ee.__version||Me===!0){t.activeTexture(n.TEXTURE0+j);const Re=it.getPrimaries(it.workingColorSpace),V=E.colorSpace===An?null:it.getPrimaries(E.colorSpace),Y=E.colorSpace===An||Re===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!oe&&!F?te[Ae]=x(E.image[Ae],!0,s.maxCubemapSize):te[Ae]=F?E.image[Ae].image:E.image[Ae],te[Ae]=He(E,te[Ae]);const Q=te[0],ve=r.convert(E.format,E.colorSpace),ge=r.convert(E.type);let xe=S(E.internalFormat,ve,ge,E.normalized,E.colorSpace);const Ue=E.isVideoTexture!==!0,Xe=Ee.__version===void 0||Me===!0,Se=fe.dataReady;let Ge=M(E,Q);me(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(xe=_(E.format===li,E.type),Xe)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,Q.width,Q.height,0,ve,ge,null)}else if(oe){Ue&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,xe,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){Ye=te[Ae].mipmaps;for(let ht=0;ht<Ye.length;ht++){const Tt=Ye[ht];E.format!==Cn?ve!==null?Ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Tt.width,Tt.height,ve,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,xe,Tt.width,Tt.height,0,Tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Tt.width,Tt.height,ve,ge,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,xe,Tt.width,Tt.height,0,ve,ge,Tt.data)}}}else{if(Ye=E.mipmaps,Ue&&Xe){Ye.length>0&&Ge++;const Ae=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(F){Ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,ve,ge,te[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,te[Ae].width,te[Ae].height,0,ve,ge,te[Ae].data);for(let ht=0;ht<Ye.length;ht++){const Kn=Ye[ht].image[Ae].image;Ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,Kn.width,Kn.height,ve,ge,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,xe,Kn.width,Kn.height,0,ve,ge,Kn.data)}}else{Ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,ge,te[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,ve,ge,te[Ae]);for(let ht=0;ht<Ye.length;ht++){const Tt=Ye[ht];Ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,ve,ge,Tt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,xe,ve,ge,Tt.image[Ae])}}}P(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ee.__version=fe.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function de(U,E,j,Me,fe,Ee){const Re=r.convert(j.format,j.colorSpace),V=r.convert(j.type),Y=S(j.internalFormat,Re,V,j.normalized,j.colorSpace),oe=i.get(E),F=i.get(j);if(F.__renderTarget=E,!oe.__hasExternalTextures){const te=Math.max(1,E.width>>Ee),Q=Math.max(1,E.height>>Ee);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,Y,te,Q,E.depth,0,Re,V,null):t.texImage2D(fe,Ee,Y,te,Q,0,Re,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,fe,F.__webglTexture,0,at(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,fe,F.__webglTexture,Ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(U,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer){const Me=E.depthTexture,fe=Me&&Me.isDepthTexture?Me.type:null,Ee=_(E.stencilBuffer,fe),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),Ee,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,U)}else{const Me=E.textures;for(let fe=0;fe<Me.length;fe++){const Ee=Me[fe],Re=r.convert(Ee.format,Ee.colorSpace),V=r.convert(Ee.type),Y=S(Ee.internalFormat,Re,V,Ee.normalized,Ee.colorSpace);Te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(E),Y,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(E),Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(U,E,j){const Me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(E.depthTexture);fe.__renderTarget=E;const Ee=Me?E.depthTexture.image[0]:E.depthTexture.image;(!fe.__webglTexture||Ee.width!==E.width||Ee.height!==E.height)&&(Ee.width=E.width,Ee.height=E.height,E.depthTexture.needsUpdate=!0),Me?ce(E.depthTexture,0):se(E.depthTexture,0);const Re=fe.__webglTexture,V=at(E),Y=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,oe=E.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ui)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else if(E.depthTexture.format===li)Te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Y,Re,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Y,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(U){const E=i.get(U),j=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const Me=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Me){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Me.removeEventListener("dispose",fe)};Me.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=Me}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let Me=0;Me<6;Me++)we(E.__webglFramebuffer[Me],U,Me);else U.texture.mipmaps.length>0?we(E.__webglFramebuffer[0],U,0):we(E.__webglFramebuffer,U,0);else if(j){E.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Me]),E.__webglDepthbuffer[Me]===void 0)E.__webglDepthbuffer[Me]=n.createRenderbuffer(),Ie(E.__webglDepthbuffer[Me],U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Ee)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ie(E.__webglDepthbuffer,U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(U,E,j){const Me=i.get(U);E!==void 0&&de(Me.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ne(U)}function Ke(U){const E=U.texture,j=i.get(U),Me=i.get(E);U.addEventListener("dispose",C),D(U);const fe=U.textures,Ee=U.isWebGLCubeRenderTarget===!0,Re=fe.length>1;if(Re||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=E.version,a.memory.textures++),Ee){j.__webglFramebuffer=[];for(let V=0;V<6;V++)if(E.mipmaps.length>0){j.__webglFramebuffer[V]=[];for(let Y=0;Y<E.mipmaps.length;Y++)j.__webglFramebuffer[V][Y]=n.createFramebuffer()}else j.__webglFramebuffer[V]=n.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let V=0;V<E.mipmaps.length;V++)j.__webglFramebuffer[V]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Re)for(let V=0,Y=fe.length;V<Y;V++){const oe=i.get(fe[V]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Te(U)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let V=0;V<fe.length;V++){const Y=fe[V];j.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[V]);const oe=r.convert(Y.format,Y.colorSpace),F=r.convert(Y.type),te=S(Y.internalFormat,oe,F,Y.normalized,Y.colorSpace,U.isXRRenderTarget===!0),Q=at(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,te,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,j.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(j.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),me(n.TEXTURE_CUBE_MAP,E);for(let V=0;V<6;V++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)de(j.__webglFramebuffer[V][Y],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,Y);else de(j.__webglFramebuffer[V],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);P(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let V=0,Y=fe.length;V<Y;V++){const oe=fe[V],F=i.get(oe);let te=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(te=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,F.__webglTexture),me(te,oe),de(j.__webglFramebuffer,U,oe,n.COLOR_ATTACHMENT0+V,te,0),P(oe)&&v(te)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,Me.__webglTexture),me(V,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)de(j.__webglFramebuffer[Y],U,E,n.COLOR_ATTACHMENT0,V,Y);else de(j.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,V,0);P(E)?v(V):E.mipmaps.length>0&&n.texParameteri(V,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ne(U)}function X(U){const E=U.textures;for(let j=0,Me=E.length;j<Me;j++){const fe=E[j];if(P(fe)&&fe.mipmapsAutoUpdate===!0){const Ee=I(U),Re=i.get(fe).__webglTexture;t.bindTexture(Ee,Re),v(Ee),t.unbindTexture()}}}const ut=[];function Je(U){if(U.samples>0){if(Te(U)===!1){const E=U.textures,j=U.width,Me=U.height;let fe=n.COLOR_BUFFER_BIT;const Ee=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(U),V=E.length>1;if(V)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const F=i.get(E[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,j,Me,0,0,j,Me,fe,n.NEAREST),l===!0&&(ut.length=0,ut.push(n.COLOR_ATTACHMENT0+oe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ut.push(Ee),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[oe]);const F=i.get(E[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const E=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function at(U){return Math.min(s.maxSamples,U.samples)}function Te(U){const E=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(U){const E=a.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function He(U,E){const j=U.colorSpace,Me=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Xr&&j!==An&&(it.getTransfer(j)===dt?(Me!==Cn||fe!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",j)),E}function Ve(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=Z,this.getTextureUnits=ie,this.setTextureUnits=he,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=ye,this.setTextureCube=ce,this.rebindTextures=ke,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Te,this.dispose=w}function T_(n,e){function t(i,s=An){let r;const a=it.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===du)return n.BYTE;if(i===fu)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Xo)return n.INT;if(i===In)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===_u)return n.RGB;if(i===Cn)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Zo)return n.RED_INTEGER;if(i===Ai)return n.RG;if(i===Ko)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===Nr||i===Ur||i===Or||i===Fr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===ja||i===eo||i===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===io||i===so||i===ro||i===ao||i===Vr||i===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===no||i===io)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===so)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ro)return r.COMPRESSED_R11_EAC;if(i===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===_o||i===xo||i===vo||i===Mo||i===So||i===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bo||i===Eo||i===wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===To||i===Ao||i===Wr||i===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===To)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends pi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null;const b=typeof XRWebGLBinding<"u",m=new C_,p={},x=t.getContextAttributes();let P=null,v=null;const I=[],S=[],_=new _e;let M=null,D=null;const T=new Jt;T.viewport=new xt;const N=new Jt;N.viewport=new xt;const C=[T,N],A=new Gf;let L=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let se=I[k];return se===void 0&&(se=new da,I[k]=se),se.getTargetRaySpace()},this.getControllerGrip=function(k){let se=I[k];return se===void 0&&(se=new da,I[k]=se),se.getGripSpace()},this.getHand=function(k){let se=I[k];return se===void 0&&(se=new da,I[k]=se),se.getHandSpace()};function O(k){const se=S.indexOf(k.inputSource);if(se===-1)return;const pe=I[se];pe!==void 0&&(pe.update(k.inputSource,k.frame,c||a),pe.dispatchEvent({type:k.type,data:k.inputSource}))}function y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",y),s.removeEventListener("inputsourceschange",B);for(let k=0;k<I.length;k++){const se=S[k];se!==null&&(S[k]=null,I[k].disconnect(se))}L=null,w=null,m.reset();for(const k in p)delete p[k];if(e.setRenderTarget(P),h=null,d=null,f=null,s=null,v=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),D!==null){const k=D.camera;k.fov=D.fov,k.zoom=D.zoom,k.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",y),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?li:ui,ye=x.stencil?ss:In);const be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Dn(d.textureWidth,d.textureHeight,{format:Cn,type:an,depthTexture:new as(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Dn(h.framebufferWidth,h.framebufferHeight,{format:Cn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(k){for(let se=0;se<k.removed.length;se++){const pe=k.removed[se],ye=S.indexOf(pe);ye>=0&&(S[ye]=null,I[ye].disconnect(pe))}for(let se=0;se<k.added.length;se++){const pe=k.added[se];let ye=S.indexOf(pe);if(ye===-1){for(let be=0;be<I.length;be++)if(be>=S.length){S.push(pe),ye=be;break}else if(S[be]===null){S[be]=pe,ye=be;break}if(ye===-1)break}const ce=I[ye];ce&&ce.connect(pe)}}function z(k,se){se===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(se.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let se=k.near,pe=k.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),A.near=N.near=T.near=se,A.far=N.far=T.far=pe,(L!==A.near||w!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,w=A.far),A.layers.mask=k.layers.mask|6,T.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;const ye=k.parent,ce=A.cameras;z(A,ye);for(let be=0;be<ce.length;be++)z(ce[be],ye);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&k.isPerspectiveCamera&&(D={camera:k,fov:k.fov,zoom:k.zoom}),Z(k,A,ye)};function Z(k,se,pe){pe===null?k.matrix.copy(se.matrixWorld):(k.matrix.copy(pe.matrixWorld),k.matrix.invert(),k.matrix.multiply(se.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(se.projectionMatrix),k.projectionMatrixInverse.copy(se.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=rs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(k){return p[k]};let ie=null;function he(k,se){if(u=se.getViewerPose(c||a),g=se,u!==null){const pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let ye=!1;pe.length!==A.cameras.length&&(A.cameras.length=0,ye=!0);for(let ae=0;ae<pe.length;ae++){const me=pe[ae];let K=null;if(h!==null)K=h.getViewport(me);else{const W=f.getViewSubImage(d,me);K=W.viewport,ae===0&&(e.setRenderTargetTextures(v,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(v))}let H=C[ae];H===void 0&&(H=new Jt,H.layers.enable(ae),H.viewport=new xt,C[ae]=H),H.matrix.fromArray(me.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(me.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(K.x,K.y,K.width,K.height),ae===0&&(A.matrix.copy(H.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ye===!0&&A.cameras.push(H)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const ae=f.getDepthInformation(pe[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let ae=0;ae<pe.length;ae++){const me=pe[ae].camera;if(me){let K=p[me];K||(K=new Nu,p[me]=K);const H=f.getCameraImage(me);K.sourceTexture=H}}}}for(let pe=0;pe<I.length;pe++){const ye=S[pe],ce=I[pe];ye!==null&&ce!==void 0&&ce.update(ye,se,c||a)}ie&&ie(k,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const G=new Zu;G.setAnimationLoop(he),this.setAnimationLoop=function(k){ie=k},this.dispose=function(){}}}const L_=new ct,rh=new qe;rh.set(-1,0,0,0,1,0,0,0,1);function D_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,P,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,P):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),P=x.envMap,v=x.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(v)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=P*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I_(n,e,t,i){let s={},r={};function a(x,P){const v=P.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,P){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));const I=P.program;i.updateUBOMapping(x,I);const S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const P=n.createBuffer(),v=x.__size,I=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,v,I),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(x){const P=s[x.id],v=x.uniforms,I=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let S=0,_=v.length;S<_;S++){const M=v[S];if(Array.isArray(M))for(let D=0,T=M.length;D<T;D++)u(M[D],S,D,I);else u(M,S,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,P,v,I){if(d(x,P,v,I)===!0){const S=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){const T=_[D],N=b(T,!0);f(T,x.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function f(x,P,v){typeof x=="number"||typeof x=="boolean"?P[v]=x:x.isMatrix3?(P[v]=x.elements[0],P[v+1]=x.elements[1],P[v+2]=x.elements[2],P[v+3]=0,P[v+4]=x.elements[3],P[v+5]=x.elements[4],P[v+6]=x.elements[5],P[v+7]=0,P[v+8]=x.elements[6],P[v+9]=x.elements[7],P[v+10]=x.elements[8],P[v+11]=0):ArrayBuffer.isView(x)?P.set(x.subarray(0,P.length-v),v):x.toArray(P,v)}function d(x,P,v,I){const S=x.value,_=P+"_"+v;if(Array.isArray(S)){I[_]===void 0&&(I[_]=[]);const M=I[_];let D=!1;for(let T=0;T<S.length;T++)h(S[T],M,T)===!0&&(D=!0);return D}return h(S,I,_)}function h(x,P,v){if(P[v]===void 0)return typeof x=="number"||typeof x=="boolean"?P[v]=x:ArrayBuffer.isView(x)?P[v]=x.slice():P[v]=x.clone(),!0;{const I=P[v];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return P[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function g(x){const P=x.uniforms;let v=0;const I=16;for(let _=0,M=P.length;_<M;_++){const D=Array.isArray(P[_])?P[_]:[P[_]];for(let T=0,N=D.length;T<N;T++){const C=D[T],A=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(P[_])||Array.isArray(C.value);let w=v;for(let y=0,B=A.length;y<B;y++){const z=A[y],Z=b(z,L),ie=v%I,he=ie%Z.boundary,G=ie+he;v+=he,G!==0&&I-G<Z.storage&&(v+=I-G),y===0&&(w=v),v+=Z.storage}const O=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new O((v-w)/Float32Array.BYTES_PER_ELEMENT),C.__offset=w}}const S=v%I;return S>0&&(v+=I-S),x.__size=v,x.__cache={},this}function b(x,P){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),P===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){const P=x.target;P.removeEventListener("dispose",m),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}const N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function U_(){return Sn===null&&(Sn=new Pu(N_,16,16,Ai,Nn),Sn.name="DFG_LUT",Sn.minFilter=jt,Sn.magFilter=jt,Sn.wrapS=Xn,Sn.wrapT=Xn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class O_{constructor(e={}){const{canvas:t=rd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const b=h,m=new Set([Jo,Ko,Zo]),p=new Set([an,In,ks,ss,qo,Yo]),x=new Uint32Array(4),P=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let I=null,S=null;const _=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1,C=null,A=null,L=null,w=null;this._outputColorSpace=Kt;let O=0,y=0,B=null,z=-1,Z=null;const ie=new xt,he=new xt;let G=null;const k=new $e(0);let se=0,pe=t.width,ye=t.height,ce=1,be=null,ue=null;const ae=new xt(0,0,pe,ye),me=new xt(0,0,pe,ye);let K=!1;const H=new Vs,W=new il;let J=!1,re=!1;const de=new ct,Ie=new q,we=new xt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function Ke(){return B===null?ce:1}let X=i;function ut(R,$){return t.getContext(R,$)}let Je,at,Te,mt,He,Ve,U,E,j,Me,fe,Ee,Re,V,Y,oe,F,te,Q,ve,ge,xe,Ue;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),X===null){const $="webgl2";if(X=ut($,R),X===null)throw ut($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),rt("WebGLRenderer: "+R.message),R}function Xe(){Je=new B0(X),Je.init(),ge=new T_(X,Je),at=new R0(X,Je,e,ge),Te=new E_(X,Je),at.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),A=X.createFramebuffer(),L=X.createFramebuffer(),w=X.createFramebuffer(),mt=new H0(X),He=new u_,Ve=new w_(X,Je,Te,He,at,ge,mt),U=new z0(T),E=new Wf(X),xe=new T0(X,E),j=new k0(X,E,mt,xe),Me=new W0(X,j,E,xe,mt),te=new V0(X,at,Ve),Y=new C0(He),fe=new c_(T,U,Je,at,xe,Y),Ee=new D_(T,He),Re=new d_,V=new x_(Je),F=new w0(T,U,Te,Me,g,l),oe=new b_(T,Me,at),Ue=new I_(X,mt,at,Te),Q=new A0(X,Je,mt),ve=new G0(X,Je,mt),mt.programs=fe.programs,T.capabilities=at,T.extensions=Je,T.properties=He,T.renderLists=Re,T.shadowMap=oe,T.state=Te,T.info=mt}b!==an&&(D=new q0(b,t.width,t.height,o,s,r));const Se=new P_(T,X);this.xr=Se,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(pe,ye,!1))},this.getSize=function(R){return R.set(pe,ye)},this.setSize=function(R,$,le=!0){if(Se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=R,ye=$,t.width=Math.floor(R*ce),t.height=Math.floor($*ce),le===!0&&(t.style.width=R+"px",t.style.height=$+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(pe*ce,ye*ce).floor()},this.setDrawingBufferSize=function(R,$,le){pe=R,ye=$,ce=le,t.width=Math.floor(R*le),t.height=Math.floor($*le),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(b===an){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ie)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,$,le,ee){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,$,le,ee),Te.viewport(ie.copy(ae).multiplyScalar(Ke()).round())},this.getScissor=function(R){return R.copy(me)},this.setScissor=function(R,$,le,ee){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,$,le,ee),Te.scissor(he.copy(me).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){Te.setScissorTest(K=R)},this.setOpaqueSort=function(R){be=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,le=!0){let ee=0;if(R){let ne=!1;if(B!==null){const Pe=B.texture.format;ne=m.has(Pe)}if(ne){const Pe=B.texture.type,Oe=p.has(Pe),Ce=F.getClearColor(),De=F.getClearAlpha(),Be=Ce.r,Ze=Ce.g,et=Ce.b;Oe?(x[0]=Be,x[1]=Ze,x[2]=et,x[3]=De,X.clearBufferuiv(X.COLOR,0,x)):(P[0]=Be,P[1]=Ze,P[2]=et,P[3]=De,X.clearBufferiv(X.COLOR,0,P))}else ee|=X.COLOR_BUFFER_BIT}$&&(ee|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ee|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&X.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F.dispose(),Re.dispose(),V.dispose(),Ve.dispose(),He.dispose(),U.dispose(),Me.dispose(),j.dispose(),xe.dispose(),Ue.dispose(),fe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",_l),Se.removeEventListener("sessionend",xl),gi.stop()};function Ge(R){R.preventDefault(),Il("WebGLRenderer: Context Lost."),N=!0}function Ye(){Il("WebGLRenderer: Context Restored."),N=!1;const R=mt.autoReset,$=oe.enabled,le=oe.autoUpdate,ee=oe.needsUpdate,ne=oe.type;Xe(),mt.autoReset=R,oe.enabled=$,oe.autoUpdate=le,oe.needsUpdate=ee,oe.type=ne}function Ae(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){const $=R.target;$.removeEventListener("dispose",ht),Tt($)}function Tt(R){Kn(R),He.remove(R)}function Kn(R){const $=He.get(R).programs;$!==void 0&&($.forEach(function(le){fe.releaseProgram(le)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,le,ee,ne,Pe){$===null&&($=Ne);const Oe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ce=yh(R,$,le,ee,ne);Te.setMaterial(ee,Oe);let De=le.index,Be=1;if(ee.wireframe===!0){if(De=j.getWireframeAttribute(le),De===void 0)return;Be=2}const Ze=le.drawRange,et=le.attributes.position;let Fe=Ze.start*Be,tt=(Ze.start+Ze.count)*Be;Pe!==null&&(Fe=Math.max(Fe,Pe.start*Be),tt=Math.min(tt,(Pe.start+Pe.count)*Be)),De!==null?(Fe=Math.max(Fe,0),tt=Math.min(tt,De.count)):et!=null&&(Fe=Math.max(Fe,0),tt=Math.min(tt,et.count));const Mt=tt-Fe;if(Mt<0||Mt===1/0)return;xe.setup(ne,ee,Ce,le,De);let gt,pt=Q;if(De!==null&&(gt=E.get(De),pt=ve,pt.setIndex(gt)),ne.isMesh)ee.wireframe===!0?(Te.setLineWidth(ee.wireframeLinewidth*Ke()),pt.setMode(X.LINES)):pt.setMode(X.TRIANGLES);else if(ne.isLine){let Ut=ee.linewidth;Ut===void 0&&(Ut=1),Te.setLineWidth(Ut*Ke()),ne.isLineSegments?pt.setMode(X.LINES):ne.isLineLoop?pt.setMode(X.LINE_LOOP):pt.setMode(X.LINE_STRIP)}else ne.isPoints?pt.setMode(X.POINTS):ne.isSprite&&pt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))pt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Ut=ne._multiDrawStarts,ze=ne._multiDrawCounts,Gt=ne._multiDrawCount,ot=De?E.get(De).bytesPerElement:1,_i=He.get(ee).currentProgram.getUniforms();for(let Ot=0;Ot<Gt;Ot++)_i.setValue(X,"_gl_DrawID",Ot),pt.render(Ut[Ot]/ot,ze[Ot])}else if(ne.isInstancedMesh)pt.renderInstances(Fe,Mt,ne.count);else if(le.isInstancedBufferGeometry){const Ut=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ze=Math.min(le.instanceCount,Ut);pt.renderInstances(Fe,Mt,ze)}else pt.render(Fe,Mt)};function gl(R,$,le,ee){C!==null&&R.isNodeMaterial&&C.setObject(ee,R),J===!0&&Y.setState(R,le,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,hs(R,$,ee),R.side=Ti,R.needsUpdate=!0,hs(R,$,ee),R.side=Tn):hs(R,$,ee)}this.compile=function(R,$,le=null){le===null&&(le=R),C!==null&&C.renderStart(R,$,le),S=V.get(le),S.init($),M.push(S),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),R!==le&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),re=this.localClippingEnabled,J=Y.init(this.clippingPlanes,re),J===!0&&Y.setGlobalState(this.clippingPlanes,$),C!==null&&oe.render(S.state.shadowsArray,le,$);const ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Pe=ne.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){const Ce=Pe[Oe];gl(Ce,le,$,ne),ee.add(Ce)}else gl(Pe,le,$,ne),ee.add(Pe)}),S=M.pop(),C!==null&&C.renderEnd(),ee},this.compileAsync=function(R,$,le=null){const ee=this.compile(R,$,le);return new Promise(ne=>{function Pe(){if(ee.forEach(function(Oe){const De=He.get(Oe).currentProgram;(De===void 0||De.isReady())&&ee.delete(Oe)}),ee.size===0){ne(R);return}setTimeout(Pe,10)}Je.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ta=null;function Mh(R){ta&&ta(R)}function _l(){gi.stop()}function xl(){gi.start()}const gi=new Zu;gi.setAnimationLoop(Mh),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){ta=R,Se.setAnimationLoop(R),R===null?gi.stop():gi.start()},Se.addEventListener("sessionstart",_l),Se.addEventListener("sessionend",xl),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(R,$);const le=Se.enabled===!0&&Se.isPresenting===!0,ee=D!==null&&(B===null||le)&&D.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera($),$=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,$,B),S=V.get(R,M.length),S.init($),S.state.textureUnits=Ve.getTextureUnits(),M.push(S),de.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?W.setFromArrayCamera($):H.setFromProjectionMatrix(de,xn,$.reversedDepth),re=this.localClippingEnabled,J=Y.init(this.clippingPlanes,re),I=Re.get(R,_.length),I.init(),_.push(I),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const Oe=T.xr.getDepthSensingMesh();Oe!==null&&na(Oe,$,-1/0,T.sortObjects)}na(R,$,0,T.sortObjects),I.finish(),C!==null&&C.updateLights(S.state.lightsArray),T.sortObjects===!0&&I.sort(be,ue),ke=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ke&&F.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),J===!0&&Y.beginShadows();const ne=S.state.shadowsArray;if(oe.render(ne,R,$),J===!0&&Y.endShadows(),(ee&&D.hasRenderPass())===!1){const Oe=I.opaque,Ce=I.transmissive;if(S.setupLights(),$.isArrayCamera){const De=$.cameras;if(Ce.length>0)for(let Be=0,Ze=De.length;Be<Ze;Be++){const et=De[Be];Ml(Oe,Ce,R,et)}ke&&F.render(R);for(let Be=0,Ze=De.length;Be<Ze;Be++){const et=De[Be];vl(I,R,et,et.viewport)}}else Ce.length>0&&Ml(Oe,Ce,R,$),ke&&F.render(R),vl(I,R,$)}B!==null&&y===0&&(Ve.updateMultisampleRenderTarget(B),Ve.updateRenderTargetMipmap(B)),ee&&D.end(T),R.isScene===!0&&R.onAfterRender(T,R,$),xe.resetDefaultState(),z=-1,Z=null,M.pop(),M.length>0?(S=M[M.length-1],Ve.setTextureUnits(S.state.textureUnits),J===!0&&Y.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,C!==null&&C.renderEnd()};function na(R,$,le,ee){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const Oe=$.isArrayCamera?W:H;if(!R.frustumCulled||R.intersectsFrustum(Oe)){ee&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);const Ce=Me.update(R),De=R.material;De.visible&&I.push(R,Ce,De,le,we.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){const Oe=$.isArrayCamera?W:H;if(!R.frustumCulled||R.intersectsFrustum(Oe)){const Ce=Me.update(R),De=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),we.copy(Ce.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(De)){const Be=Ce.groups;for(let Ze=0,et=Be.length;Ze<et;Ze++){const Fe=Be[Ze],tt=De[Fe.materialIndex];tt&&tt.visible&&I.push(R,Ce,tt,le,we.z,Fe,$)}}else De.visible&&I.push(R,Ce,De,le,we.z,null,$)}}}const Pe=R.children;for(let Oe=0,Ce=Pe.length;Oe<Ce;Oe++)na(Pe[Oe],$,le,ee)}function vl(R,$,le,ee){const{opaque:ne,transmissive:Pe,transparent:Oe}=R;S.setupLightsView(le),J===!0&&Y.setGlobalState(T.clippingPlanes,le),ee&&Te.viewport(ie.copy(ee)),ne.length>0&&tr(ne,$,le),Pe.length>0&&tr(Pe,$,le),Oe.length>0&&tr(Oe,$,le),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ml(R,$,le,ee){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){const Fe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new Dn(1,1,{generateMipmaps:!0,type:Fe?Nn:an,minFilter:oi,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Pe=S.state.transmissionRenderTarget[ee.id],Oe=ee.viewport||ie;Pe.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);const Ce=T.getRenderTarget(),De=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(Pe),T.getClearColor(k),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),ke&&F.render(le);const Ze=T.toneMapping;T.toneMapping=$n;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),S.setupLightsView(ee),J===!0&&Y.setGlobalState(T.clippingPlanes,ee),tr(R,le,ee),Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let tt=0,Mt=$.length;tt<Mt;tt++){const gt=$[tt],{object:pt,geometry:Ut,material:ze,group:Gt}=gt;if(ze.side===Tn&&pt.layers.test(ee.layers)){const ot=ze.side;ze.side=Xt,ze.needsUpdate=!0,Sl(pt,le,ee,Ut,ze,Gt),ze.side=ot,ze.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe))}T.setRenderTarget(Ce,De,Be),T.setClearColor(k,se),et!==void 0&&(ee.viewport=et),T.toneMapping=Ze}function tr(R,$,le){const ee=$.isScene===!0?$.overrideMaterial:null;for(let ne=0,Pe=R.length;ne<Pe;ne++){const Oe=R[ne],{object:Ce,geometry:De,group:Be}=Oe;let Ze=Oe.material;Ze.allowOverride===!0&&ee!==null&&(Ze=ee),Ce.layers.test(le.layers)&&Sl(Ce,$,le,De,Ze,Be)}}function Sl(R,$,le,ee,ne,Pe){C!==null&&ne.isNodeMaterial&&C.setObject(R,ne),R.onBeforeRender(T,$,le,ee,ne,Pe),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(T,$,le,ee,R,Pe),ne.transparent===!0&&ne.side===Tn&&ne.forceSinglePass===!1?(ne.side=Xt,ne.needsUpdate=!0,T.renderBufferDirect(le,$,ee,ne,R,Pe),ne.side=Ti,ne.needsUpdate=!0,T.renderBufferDirect(le,$,ee,ne,R,Pe),ne.side=Tn):T.renderBufferDirect(le,$,ee,ne,R,Pe),R.onAfterRender(T,$,le,ee,ne,Pe)}function yl(R){let $=0;for(const le of R)le.texture!==null&&$++;return $}function hs(R,$,le){$.isScene!==!0&&($=Ne);const ee=He.get(R),ne=S.state.lights,Pe=S.state.shadowsArray,Oe=ne.state.version,Ce=fe.getParameters(R,ne.state,Pe,$,le,S.state.lightProbeGridArray),De=fe.getProgramCacheKey(Ce);let Be=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ee.fog=$.fog;const Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=U.get(R.envMap||ee.environment,Ze),ee.envMapRotation=ee.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",ht),Be=new Map,ee.programs=Be,ee.programVariants=new Map);let et=Be.get(De);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Oe)return El(R,Ce),et}else Ce.uniforms=fe.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,le,Ce),R.onBeforeCompile(Ce,T),et=fe.acquireProgram(Ce,De),Be.set(De,et),ee.uniforms=Ce.uniforms;const Fe=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Y.uniform),El(R,Ce),ee.needsLights=Eh(R),ee.lightsStateVersion=Oe,ee.needsLights&&(Fe.ambientLightColor.value=ne.state.ambient,Fe.lightProbe.value=ne.state.probe,Fe.sunLights.value=ne.state.sun,Fe.sunLightShadows.value=ne.state.sunShadow,Fe.directionalLights.value=ne.state.directional,Fe.directionalLightShadows.value=ne.state.directionalShadow,Fe.spotLights.value=ne.state.spot,Fe.spotLightShadows.value=ne.state.spotShadow,Fe.rectAreaLights.value=ne.state.rectArea,Fe.ltc_1.value=ne.state.rectAreaLTC1,Fe.ltc_2.value=ne.state.rectAreaLTC2,Fe.pointLights.value=ne.state.point,Fe.pointLightShadows.value=ne.state.pointShadow,Fe.hemisphereLights.value=ne.state.hemi,Fe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Fe.sunShadowCascade.value=ne.state.sunShadowCascade,Fe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Fe.spotLightMatrix.value=ne.state.spotLightMatrix,Fe.spotLightMap.value=ne.state.spotLightMap,Fe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=yl(S.state.lightProbeGridArray),ee.currentProgram=et,ee.uniformsList=null,et}function Sh(R,$,le,ee,ne){const Pe=He.get(R),Oe=Pe.currentProgram.id+","+ee+","+ne;let Ce=Pe.programVariants.get(Oe);return Ce===void 0?(Ce=hs(R,$,le),Pe.programVariants.set(Oe,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=ee,Pe.toneMapping=ne),Ce}function bl(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function El(R,$){const le=He.get(R);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function yh(R,$,le,ee,ne){$.isScene!==!0&&($=Ne),Ve.resetTextureUnits();const Pe=$.fog,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?$.environment:null,Ce=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:it.workingColorSpace,De=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Be=U.get(ee.envMap||Oe,De),Ze=ee.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,et=!!le.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Fe=!!le.morphAttributes.position,tt=!!le.morphAttributes.normal,Mt=!!le.morphAttributes.color;let gt=$n;ee.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(gt=T.toneMapping);const pt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Ut=pt!==void 0?pt.length:0,ze=He.get(ee),Gt=S.state.lights;if(J===!0&&(re===!0||R!==Z)){const _t=R===Z&&ee.id===z;Y.setState(ee,R,_t)}let ot=!1,_i=!1;ee.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Gt.state.version||ne.isBatchedMesh&&ze.batching===!1||!ne.isBatchedMesh&&ze.batching===!0||ne.isBatchedMesh&&ze.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&ze.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&ze.instancing===!1||!ne.isInstancedMesh&&ze.instancing===!0||ne.isSkinnedMesh&&ze.skinning===!1||!ne.isSkinnedMesh&&ze.skinning===!0||ne.isInstancedMesh&&ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ze.instancingMorph===!1&&ne.morphTexture!==null||ze.envMap!==Be||ee.fog===!0&&ze.fog!==Pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Y.numPlanes||ze.numIntersection!==Y.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==et||ze.morphTargets!==Fe||ze.morphNormals!==tt||ze.morphColors!==Mt||ze.morphTargetsCount!==Ut||ze.numLightProbeGrids!==yl(S.state.lightProbeGridArray)?ot=!0:(ze.outputColorSpace!==Ce||ze.toneMapping!==gt)&&(_i=!0):(ot=!0,ze.__version=ee.version);let Ot=ze.currentProgram;(ot===!0||_i===!0)&&(Ot=_i===!0?Sh(ee,$,ne,Ce,gt):hs(ee,$,ne),C&&ee.isNodeMaterial&&C.onUpdateProgram(ee,Ot,ze));let nr=!1,Jn=!1,xi=!1;const st=Ot.getUniforms(),Ct=ze.uniforms;if(Te.useProgram(Ot.program)&&(nr=!0,Jn=!0,xi=!0),ee.id!==z&&(z=ee.id,Jn=!0),nr||Z!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(X,"projectionMatrix",R.projectionMatrix),st.setValue(X,"viewMatrix",R.matrixWorldInverse);const At=st.map.cameraPosition;At!==void 0&&At.setValue(X,Ie.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&st.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&st.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,Jn=!0,xi=!0)}if(ze.needsLights&&(Gt.state.sunShadowMap.length>0&&st.setValue(X,"sunShadowMap",Gt.state.sunShadowMap,Ve),Gt.state.directionalShadowMap.length>0&&st.setValue(X,"directionalShadowMap",Gt.state.directionalShadowMap,Ve),Gt.state.spotShadowMap.length>0&&st.setValue(X,"spotShadowMap",Gt.state.spotShadowMap,Ve),Gt.state.pointShadowMap.length>0&&st.setValue(X,"pointShadowMap",Gt.state.pointShadowMap,Ve)),ne.isSkinnedMesh){st.setOptional(X,ne,"bindMatrix"),st.setOptional(X,ne,"bindMatrixInverse");const _t=ne.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(X,"boneTexture",_t.boneTexture,Ve))}ne.isBatchedMesh&&(st.setOptional(X,ne,"batchingTexture"),st.setValue(X,"batchingTexture",ne._matricesTexture,Ve),st.setOptional(X,ne,"batchingIdTexture"),st.setValue(X,"batchingIdTexture",ne._indirectTexture,Ve),st.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&st.setValue(X,"batchingColorTexture",ne._colorsTexture,Ve));const dn=le.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(ne,le,Ot),(Jn||ze.receiveShadow!==ne.receiveShadow)&&(ze.receiveShadow=ne.receiveShadow,st.setValue(X,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&$.environment!==null&&(Ct.envMapIntensity.value=$.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=U_()),Jn){if(st.setValue(X,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&bh(Ct,xi),Pe&&ee.fog===!0&&Ee.refreshFogUniforms(Ct,Pe),Ee.refreshMaterialUniforms(Ct,ee,ce,ye,S.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){const _t=v;let At=0;for(const On of S.state.lightProbeGridArray)On.texture!==null&&(_t.textures[At]=On.texture,_t.min[At]=On.boundingBox.min,_t.max[At]=On.boundingBox.max,_t.resolution[At]=On.resolution,At++);for(const On in _t)_t[On].length=At;Ct.probesSH.value=_t.textures,Ct.probesMin.value=_t.min,Ct.probesMax.value=_t.max,Ct.probesResolution.value=_t.resolution}zr.upload(X,bl(ze),Ct,Ve)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(zr.upload(X,bl(ze),Ct,Ve),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&st.setValue(X,"center",ne.center),st.setValue(X,"modelViewMatrix",ne.modelViewMatrix),st.setValue(X,"normalMatrix",ne.normalMatrix),st.setValue(X,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const _t=ee.uniformsGroups;for(let At=0,On=_t.length;At<On;At++){const Tl=_t[At];Ue.update(Tl,Ot),Ue.bind(Tl,Ot)}}return Ot}function bh(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Eh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,$,le){const ee=He.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),He.get(R.texture).__webglTexture=$,He.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:le,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const le=He.get(R);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,le=0){B=R,O=$,y=le;let ee=null,ne=!1,Pe=!1;if(R){const Ce=He.get(R);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(X.FRAMEBUFFER,Ce.__webglFramebuffer),ie.copy(R.viewport),he.copy(R.scissor),G=R.scissorTest,Te.viewport(ie),Te.scissor(he),Te.setScissorTest(G),z=-1;return}else if(Ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Ve.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ze=R.depthTexture;if(Ce.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Pe=!0);const Be=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[$])?ee=Be[$][le]:ee=Be[$],ne=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?ee=He.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?ee=Be[le]:ee=Be,ie.copy(R.viewport),he.copy(R.scissor),G=R.scissorTest}else ie.copy(ae).multiplyScalar(ce).floor(),he.copy(me).multiplyScalar(ce).floor(),G=K;if(le!==0&&(ee=A),Te.bindFramebuffer(X.FRAMEBUFFER,ee)&&Te.drawBuffers(R,ee),Te.viewport(ie),Te.scissor(he),Te.setScissorTest(G),ne){const Ce=He.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce.__webglTexture,le)}else if(Pe){const Ce=$;for(let De=0;De<R.textures.length;De++){const Be=He.get(R.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,Be.__webglTexture,le,Ce)}}else if(R!==null&&le!==0){const Ce=He.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,le)}z=-1};function wl(R){const $=He.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=at.textureFormatReadable(R.format),$.__typeReadable=at.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,le,ee,ne,Pe,Oe,Ce=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){Te.bindFramebuffer(X.FRAMEBUFFER,De);try{const Be=R.textures[Ce],Ze=Be.format,et=Be.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Fe=wl(Be);if(Fe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ee&&le>=0&&le<=R.height-ne&&X.readPixels($,le,ee,ne,ge.convert(Ze),ge.convert(et),Pe)}finally{const Be=B!==null?He.get(B).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,$,le,ee,ne,Pe,Oe,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if($>=0&&$<=R.width-ee&&le>=0&&le<=R.height-ne){Te.bindFramebuffer(X.FRAMEBUFFER,De);const Be=R.textures[Ce],Ze=Be.format,et=Be.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);const Fe=wl(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.bufferData(X.PIXEL_PACK_BUFFER,Pe.byteLength,X.STREAM_READ),X.readPixels($,le,ee,ne,ge.convert(Ze),ge.convert(et),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Mt=B!==null?He.get(B).__webglFramebuffer:null;Te.bindFramebuffer(X.FRAMEBUFFER,Mt);const gt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ad(X,gt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,tt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(tt),X.deleteSync(gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,le=0){const ee=Math.pow(2,-le),ne=Math.floor(R.image.width*ee),Pe=Math.floor(R.image.height*ee),Oe=$!==null?$.x:0,Ce=$!==null?$.y:0;Ve.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,le,0,0,Oe,Ce,ne,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(R,$,le=null,ee=null,ne=0,Pe=0){let Oe,Ce,De,Be,Ze,et,Fe,tt,Mt;const gt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(le!==null)Oe=le.max.x-le.min.x,Ce=le.max.y-le.min.y,De=le.isBox3?le.max.z-le.min.z:1,Be=le.min.x,Ze=le.min.y,et=le.isBox3?le.min.z:0;else{const st=Math.pow(2,-ne);Oe=Math.floor(gt.width*st),Ce=Math.floor(gt.height*st),R.isDataArrayTexture?De=gt.depth:R.isData3DTexture?De=Math.floor(gt.depth*st):De=1,Be=0,Ze=0,et=0}ee!==null?(Fe=ee.x,tt=ee.y,Mt=ee.z):(Fe=0,tt=0,Mt=0);const pt=ge.convert($.format),Ut=ge.convert($.type);let ze;$.isData3DTexture?(Ve.setTexture3D($,0),ze=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ve.setTexture2DArray($,0),ze=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D($,0),ze=X.TEXTURE_2D),Te.activeTexture(X.TEXTURE0),Te.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),Te.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Te.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const Gt=Te.getParameter(X.UNPACK_ROW_LENGTH),ot=Te.getParameter(X.UNPACK_IMAGE_HEIGHT),_i=Te.getParameter(X.UNPACK_SKIP_PIXELS),Ot=Te.getParameter(X.UNPACK_SKIP_ROWS),nr=Te.getParameter(X.UNPACK_SKIP_IMAGES);Te.pixelStorei(X.UNPACK_ROW_LENGTH,gt.width),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt.height),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,Be),Te.pixelStorei(X.UNPACK_SKIP_ROWS,Ze),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,et);const Jn=R.isDataArrayTexture||R.isData3DTexture,xi=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const st=He.get(R),Ct=He.get($),dn=He.get(st.__renderTarget),_t=He.get(Ct.__renderTarget);Te.bindFramebuffer(X.READ_FRAMEBUFFER,dn.__webglFramebuffer),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<De;At++)Jn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,He.get(R).__webglTexture,ne,et+At),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,He.get($).__webglTexture,Pe,Mt+At)),X.blitFramebuffer(Be,Ze,Be+Oe,Ze+Ce,Fe,tt,Fe+Oe,tt+Ce,X.DEPTH_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||He.has(R)){const st=He.get(R),Ct=He.get($);Te.bindFramebuffer(X.READ_FRAMEBUFFER,L),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,w);for(let dn=0;dn<De;dn++)Jn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,st.__webglTexture,ne,et+dn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,st.__webglTexture,ne),xi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ct.__webglTexture,Pe,Mt+dn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,Pe),ne!==0?X.blitFramebuffer(Be,Ze,Be+Oe,Ze+Ce,Fe,tt,Fe+Oe,tt+Ce,X.COLOR_BUFFER_BIT,X.NEAREST):xi?X.copyTexSubImage3D(ze,Pe,Fe,tt,Mt+dn,Be,Ze,Oe,Ce):X.copyTexSubImage2D(ze,Pe,Fe,tt,Be,Ze,Oe,Ce);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(ze,Pe,Fe,tt,Mt,Oe,Ce,De,pt,Ut,gt.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(ze,Pe,Fe,tt,Mt,Oe,Ce,De,pt,gt.data):X.texSubImage3D(ze,Pe,Fe,tt,Mt,Oe,Ce,De,pt,Ut,gt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pe,Fe,tt,Oe,Ce,pt,Ut,gt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pe,Fe,tt,gt.width,gt.height,pt,gt.data):X.texSubImage2D(X.TEXTURE_2D,Pe,Fe,tt,Oe,Ce,pt,Ut,gt);Te.pixelStorei(X.UNPACK_ROW_LENGTH,Gt),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ot),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,_i),Te.pixelStorei(X.UNPACK_SKIP_ROWS,Ot),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,nr),Pe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&X.generateMipmap(ze),Te.unbindTexture()},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){O=0,y=0,B=null,Te.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Nc={type:"change"},ul={type:"start"},ah={type:"end"},Rr=new nl,Uc=new En,F_=Math.cos(70*Ei.DEG2RAD),yt=new q,qt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ia=1e-6;class z_ extends Hf{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new on,this._lastTargetPosition=new q,this._quat=new on().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new q,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new q,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k_.bind(this),this._onPointerDown=B_.bind(this),this._onPointerUp=G_.bind(this),this._onContextMenu=$_.bind(this),this._onMouseWheel=W_.bind(this),this._onKeyDown=X_.bind(this),this._onTouchStart=q_.bind(this),this._onTouchMove=Y_.bind(this),this._onMouseDown=H_.bind(this),this._onMouseMove=V_.bind(this),this._interceptControlDown=Z_.bind(this),this._interceptControlUp=K_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),s<-Math.PI?s+=qt:s>Math.PI&&(s-=qt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rr.origin.copy(this.object.position),Rr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rr.direction))<F_?this.object.lookAt(this.target):(Uc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rr.intersectPlane(Uc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ia||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ia||this._lastTargetPosition.distanceToSquared(this.target)>Ia?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function B_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function k_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function G_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ah),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function H_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(ul)}function V_(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function W_(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(ul),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ah))}function X_(n){this.enabled!==!1&&this._handleKeyDown(n)}function q_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(ul)}function Y_(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function $_(n){this.enabled!==!1&&n.preventDefault()}function Z_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class J_ extends Au{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new hn;e.deleteAttribute("uv");const t=new wi({side:Xt}),i=new wi,s=new Bf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Lu(e,i,6),o=new It;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new nt(e,Xi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new nt(e,Xi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new nt(e,Xi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new nt(e,Xi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new nt(e,Xi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new nt(e,Xi(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Xi(n){return new Wu({color:0,emissive:16777215,emissiveIntensity:n})}const vs=new q;function cn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vs.copy(e),vs[i]=0,vs.normalize();const c=.5*a/(a+o),u=1-vs.angleTo(n)/l;return Math.sign(vs[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Zs extends hn{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new q,c=new q,u=new q(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,b=new q,m=.5/a;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*r,f[p+1]=u.y*Math.sign(l.y)+c.y*r,f[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:b.set(1,0,0),h[x+0]=cn(b,c,"z","y",r,i),h[x+1]=1-cn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),h[x+0]=1-cn(b,c,"z","y",r,i),h[x+1]=1-cn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),h[x+0]=1-cn(b,c,"x","z",r,e),h[x+1]=cn(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),h[x+0]=1-cn(b,c,"x","z",r,e),h[x+1]=1-cn(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),h[x+0]=1-cn(b,c,"x","y",r,e),h[x+1]=1-cn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),h[x+0]=cn(b,c,"x","y",r,e),h[x+1]=1-cn(b,c,"y","x",r,t);break}}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.segments,e.radius)}}const Wt=4.5;function Li(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cr(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const ns=n=>6-Math.abs(7-n);function Q_(n){const e=Li(n),t=[],i=new Map,s=new Map;for(let S=-2;S<=2;S++)for(let _=-2;_<=2;_++)Math.abs(_+S)<=2&&t.push({q:_,r:S,x:Math.sqrt(3)*Wt*(_+S/2),z:1.5*Wt*S});const r=Cr(["bosque","bosque","bosque","bosque","campo","campo","campo","campo","pradera","pradera","pradera","pradera","arcilla","arcilla","arcilla","montana","montana","montana","desierto"],e);t.forEach((S,_)=>S.type=r[_]);const a=t.filter(S=>S.type!=="desierto"),o=(S,_)=>S!==_&&Math.hypot(S.x-_.x,S.z-_.z)<Wt*1.8,l=[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12],c=S=>S.n===6||S.n===8;for(let S=0;S<5e3;S++){const _=Cr(l,e);if(a.forEach((M,D)=>M.n=_[D]),!a.some(M=>c(M)&&a.some(D=>c(D)&&o(M,D))))break}for(const S of t){const _=[];for(let M=0;M<6;M++){const D=Math.PI/6+M*Math.PI/3,T=S.x+Wt*Math.cos(D),N=S.z+Wt*Math.sin(D),C=`${Math.round(T*20)},${Math.round(N*20)}`;i.has(C)||i.set(C,{key:C,x:T,z:N,tiles:[],edges:[]});const A=i.get(C);A.tiles.push(S),_.push(A)}for(let M=0;M<6;M++){const D=_[M],T=_[(M+1)%6],N=[D.key,T.key].sort().join("|");if(!s.has(N)){const C={a:D,b:T,count:0};s.set(N,C),D.edges.push(C),T.edges.push(C)}s.get(N).count++}}const u=[...i.values()],f=[...s.values()],d=f.filter(S=>S.count===1),h=[...new Set(d.flatMap(S=>[S.a,S.b]))].sort((S,_)=>Math.atan2(S.z,S.x)-Math.atan2(_.z,_.x)),g=Cr(["3:1","3:1","3:1","3:1","madera","arcilla","lana","trigo","mineral"],e),b=[0,3,7,10,13,17,20,23,27].map((S,_)=>{const M=h[S],D=h[(S+1)%30],T=(M.x+D.x)/2,N=(M.z+D.z)/2,C=d.find(w=>w.a===M&&w.b===D||w.a===D&&w.b===M),A=M.tiles.find(w=>D.tiles.includes(w)),L=Math.hypot(T-A.x,N-A.z);return{kind:g[_],a:M,b:D,e:C,x:T+(T-A.x)/L*2.05,z:N+(N-A.z)/L*2.05}}),m=(S,_)=>S.a===_?S.b:S.a,p=[],x=[],P=S=>S.tiles.reduce((_,M)=>_+(M.n?ns(M.n):0),0)+e()*5,v=u.map(S=>[P(S),S]).sort((S,_)=>_[0]-S[0]).map(S=>S[1]),I=S=>p.find(_=>_.v===S);for(const S of[0,1,2,3,3,2,1,0]){const _=v.find(M=>!I(M)&&!M.edges.some(D=>I(m(D,M))));p.push({v:_,player:S,city:!1})}for(const S of p){let _=S.v;for(let M=0,D=1+Math.floor(e()*2);M<D;M++){const T=Cr(_.edges,e).find(N=>!x.some(C=>C.e===N)&&!I(m(N,_)));if(!T)break;x.push({e:T,player:S.player}),_=m(T,_)}}return p[0].city=!0,p[5].city=!0,{tiles:t,coast:h,ports:b,buildings:p,roads:x,vertices:u,edges:f}}function Fo(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let d=0,h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const f=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Oc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let b=0;b<a[u].length;++b)h.push(a[u][b][d]);const g=Oc(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Oc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new un(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){const b=u.getComponent(d,g);o.setComponent(d+f,g,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const j_={madera:"#2f6b4a",arcilla:"#c4573a",lana:"#8fb84a",trigo:"#e6ad2e",mineral:"#6d7f96"};function er(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new qd(i);return s.colorSpace=Kt,s.anisotropy=8,s}function Pr(n,e,t){n.beginPath(),e.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=t,n.fill()}function ri(n,e,t,i,s){n.beginPath(),n.arc(e,t,i,0,7),n.fillStyle=s,n.fill()}function ex(n,e,t,i,s){if(n.save(),n.translate(t,i),n.scale(s/100,s/100),n.lineJoin=n.lineCap="round",e==="madera")for(const[r,a]of[[-6,22],[6,-16]])n.fillStyle="#8a5633",n.beginPath(),n.roundRect(r-42,a-17,84,34,17),n.fill(),n.fillStyle="#6b3f25",n.fillRect(r-26,a+5,46,4),n.fillRect(r-16,a-6,30,4),ri(n,r+27,a,17,"#e9bf85"),ri(n,r+27,a,10,"#c78f55"),ri(n,r+27,a,4.5,"#e9bf85");else if(e==="arcilla")for(const[r,a]of[[-46,8],[2,8],[-22,-24]])n.fillStyle="#8f3523",n.beginPath(),n.roundRect(r,a,44,28,5),n.fill(),n.fillStyle="#d9694a",n.beginPath(),n.roundRect(r,a,44,21,5),n.fill(),n.fillStyle="#f0977a",n.fillRect(r+6,a+4,24,4);else if(e==="lana"){const r="#2b3336",a=[[-26,2,17],[-20,-15,16],[-2,-22,17],[16,-14,15],[20,4,15],[6,13,16],[-14,14,16],[-3,-3,22]];n.strokeStyle=r,n.lineWidth=9,n.lineCap="round";for(const o of[-22,-9,5,17])n.beginPath(),n.moveTo(o,20),n.lineTo(o,42),n.stroke();for(const[o,l,c]of a)ri(n,o,l,c+4.5,r);for(const[o,l,c]of a)ri(n,o,l,c,"#fffdf6");n.fillStyle=r;for(const[o,l,c]of[[18,-21,-.5],[47,-20,.5]])n.beginPath(),n.ellipse(o,l,10,5.5,c,0,7),n.fill();n.beginPath(),n.ellipse(33,-9,13,18,-.2,0,7),n.fill(),ri(n,28,-13,3,"#fffdf6"),ri(n,38,-14,3,"#fffdf6")}else if(e==="trigo"){for(const r of[-.42,0,.42]){n.save(),n.translate(0,42),n.rotate(r),n.strokeStyle="#a06a12",n.lineWidth=4,n.beginPath(),n.moveTo(0,0),n.lineTo(0,-62),n.stroke();for(let a=0;a<4;a++)for(const o of[-1,1])n.beginPath(),n.ellipse(o*7,-42-a*12,5.5,9,o*.5,0,7),n.fillStyle=o>0?"#e0a01f":"#f9d565",n.fill();n.restore()}n.fillStyle="#b8452f",n.fillRect(-11,18,22,8)}else Pr(n,[[-44,24],[-34,-12],[-6,-36],[28,-26],[46,8],[34,30],[-20,36]],"#6a7b92"),Pr(n,[[-34,-12],[-6,-36],[4,-6],[-14,12]],"#c3cedb"),Pr(n,[[-6,-36],[28,-26],[4,-6]],"#93a3b8"),Pr(n,[[4,-6],[28,-26],[46,8],[34,30],[8,16]],"#4b5b72");n.restore()}const tx=(n,e,t)=>er(128,128,i=>{i.fillStyle=e,i.fillRect(0,0,128,128);const s=34,r=64,a=94;({1:[[r,r]],2:[[s,s],[a,a]],3:[[s,s],[r,r],[a,a]],4:[[s,s],[a,s],[s,a],[a,a]],5:[[s,s],[a,s],[r,r],[s,a],[a,a]],6:[[s,s],[a,s],[s,r],[a,r],[s,a],[a,a]]})[n].forEach(([l,c])=>ri(i,l,c,12,t))}),nx=()=>{const n=er(256,256,e=>{const t=Li(9);e.fillStyle="#888",e.fillRect(0,0,256,256);for(let i=0;i<260;i++)e.fillStyle=t()>.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.fillRect(t()*256-60,t()*256,60+t()*200,1+t()*1.5)});return n.colorSpace=An,n.wrapS=n.wrapT=Gr,n.repeat.set(.4,.4),n},ix=""+new URL("agua-relieve-U0oc2ZHq.webp",import.meta.url).href,sx=""+new URL("agua-CSphSDov.webp",import.meta.url).href,rx=""+new URL("carta-abundancia-Hx5WddMu.webp",import.meta.url).href,ax=""+new URL("carta-arcilla-PngoZqO0.webp",import.meta.url).href,ox=""+new URL("carta-caballero-DBtFxG8a.webp",import.meta.url).href,lx=""+new URL("carta-caminos-DaPxu2de.webp",import.meta.url).href,cx=""+new URL("carta-dorso-shM8tRdC.webp",import.meta.url).href,ux=""+new URL("carta-lana-D7IkoXtL.webp",import.meta.url).href,hx=""+new URL("carta-madera-CtiB5wQ3.webp",import.meta.url).href,dx=""+new URL("carta-mineral-C6UBDG68.webp",import.meta.url).href,fx=""+new URL("carta-monopolio-Deax6oxD.webp",import.meta.url).href,px=""+new URL("carta-punto-DElF1JM6.webp",import.meta.url).href,mx=""+new URL("carta-trigo-eLQ49JBT.webp",import.meta.url).href,gx=""+new URL("costos-0-3RU2LXJZ.webp",import.meta.url).href,_x=""+new URL("costos-1-BFC2d45P.webp",import.meta.url).href,xx=""+new URL("costos-2-Chs7UZTb.webp",import.meta.url).href,vx=""+new URL("costos-3-BXinvfRj.webp",import.meta.url).href,Mx=""+new URL("madera-c-DsjLrV6M.webp",import.meta.url).href,Sx=""+new URL("madera-g-BJ7AtrWF.webp",import.meta.url).href,yx=""+new URL("premio-army-Lbnw1O_r.webp",import.meta.url).href,bx=""+new URL("premio-road-CdHScYK0.webp",import.meta.url).href,Ex=""+new URL("truco-10b-BNltlTkp.webp",import.meta.url).href,wx=""+new URL("truco-10c-wNmuHwLs.webp",import.meta.url).href,Tx=""+new URL("truco-10e-Dk4KlWWw.webp",import.meta.url).href,Ax=""+new URL("truco-10o-DwHkF2Nb.webp",import.meta.url).href,Rx=""+new URL("truco-11b-B_dhNHOb.webp",import.meta.url).href,Cx=""+new URL("truco-11c-YQNZS4Sp.webp",import.meta.url).href,Px=""+new URL("truco-11e-o4JzUyDC.webp",import.meta.url).href,Lx=""+new URL("truco-11o-DIT1zYtn.webp",import.meta.url).href,Dx=""+new URL("truco-12b-B3wGde5b.webp",import.meta.url).href,Ix=""+new URL("truco-12c-C1hmraV3.webp",import.meta.url).href,Nx=""+new URL("truco-12e-oYKkC9Mt.webp",import.meta.url).href,Ux=""+new URL("truco-12o-EzOtQXlh.webp",import.meta.url).href,Ox=""+new URL("truco-1b-DnU_f-Nn.webp",import.meta.url).href,Fx=""+new URL("truco-1c-_fHs_5kQ.webp",import.meta.url).href,zx=""+new URL("truco-1e-D40tCe4-.webp",import.meta.url).href,Bx=""+new URL("truco-1o-WQIaaOot.webp",import.meta.url).href,kx=""+new URL("truco-2b-B-8iz5cB.webp",import.meta.url).href,Gx=""+new URL("truco-2c-C2GWoVqY.webp",import.meta.url).href,Hx=""+new URL("truco-2e-DtvHMisW.webp",import.meta.url).href,Vx=""+new URL("truco-2o-CjilwYUX.webp",import.meta.url).href,Wx=""+new URL("truco-3b-UnuTM5ZX.webp",import.meta.url).href,Xx=""+new URL("truco-3c-BUaTin_3.webp",import.meta.url).href,qx=""+new URL("truco-3e-Bzu-BE2u.webp",import.meta.url).href,Yx=""+new URL("truco-3o-BZwNxp9p.webp",import.meta.url).href,$x=""+new URL("truco-4b-DnfI-X5v.webp",import.meta.url).href,Zx=""+new URL("truco-4c-CQFv90tR.webp",import.meta.url).href,Kx=""+new URL("truco-4e-CgUolGpf.webp",import.meta.url).href,Jx=""+new URL("truco-4o-BaRaU5qN.webp",import.meta.url).href,Qx=""+new URL("truco-5b-BbwGvKr0.webp",import.meta.url).href,jx=""+new URL("truco-5c-Xq5b7A5f.webp",import.meta.url).href,ev=""+new URL("truco-5e-t48vmHyU.webp",import.meta.url).href,tv=""+new URL("truco-5o-B-p6FbAO.webp",import.meta.url).href,nv=""+new URL("truco-6b-CRuF-g8a.webp",import.meta.url).href,iv=""+new URL("truco-6c-CDXwtTTK.webp",import.meta.url).href,sv=""+new URL("truco-6e-BBkt-hVJ.webp",import.meta.url).href,rv=""+new URL("truco-6o-CM6HuRCu.webp",import.meta.url).href,av=""+new URL("truco-7b-BVCD6XUU.webp",import.meta.url).href,ov=""+new URL("truco-7c-Dvv0TJoy.webp",import.meta.url).href,lv=""+new URL("truco-7e-FbHWQ0u2.webp",import.meta.url).href,cv=""+new URL("truco-7o-CAdNAPMa.webp",import.meta.url).href,uv=""+new URL("truco-dorso-DwkJ0LoM.webp",import.meta.url).href,oh=Object.assign({"./baked/agua-relieve.webp":ix,"./baked/agua.webp":sx,"./baked/carta-abundancia.webp":rx,"./baked/carta-arcilla.webp":ax,"./baked/carta-caballero.webp":ox,"./baked/carta-caminos.webp":lx,"./baked/carta-dorso.webp":cx,"./baked/carta-lana.webp":ux,"./baked/carta-madera.webp":hx,"./baked/carta-mineral.webp":dx,"./baked/carta-monopolio.webp":fx,"./baked/carta-punto.webp":px,"./baked/carta-trigo.webp":mx,"./baked/costos-0.webp":gx,"./baked/costos-1.webp":_x,"./baked/costos-2.webp":xx,"./baked/costos-3.webp":vx,"./baked/madera-c.webp":Mx,"./baked/madera-g.webp":Sx,"./baked/premio-army.webp":yx,"./baked/premio-road.webp":bx,"./baked/truco-10b.webp":Ex,"./baked/truco-10c.webp":wx,"./baked/truco-10e.webp":Tx,"./baked/truco-10o.webp":Ax,"./baked/truco-11b.webp":Rx,"./baked/truco-11c.webp":Cx,"./baked/truco-11e.webp":Px,"./baked/truco-11o.webp":Lx,"./baked/truco-12b.webp":Dx,"./baked/truco-12c.webp":Ix,"./baked/truco-12e.webp":Nx,"./baked/truco-12o.webp":Ux,"./baked/truco-1b.webp":Ox,"./baked/truco-1c.webp":Fx,"./baked/truco-1e.webp":zx,"./baked/truco-1o.webp":Bx,"./baked/truco-2b.webp":kx,"./baked/truco-2c.webp":Gx,"./baked/truco-2e.webp":Hx,"./baked/truco-2o.webp":Vx,"./baked/truco-3b.webp":Wx,"./baked/truco-3c.webp":Xx,"./baked/truco-3e.webp":qx,"./baked/truco-3o.webp":Yx,"./baked/truco-4b.webp":$x,"./baked/truco-4c.webp":Zx,"./baked/truco-4e.webp":Kx,"./baked/truco-4o.webp":Jx,"./baked/truco-5b.webp":Qx,"./baked/truco-5c.webp":jx,"./baked/truco-5e.webp":ev,"./baked/truco-5o.webp":tv,"./baked/truco-6b.webp":nv,"./baked/truco-6c.webp":iv,"./baked/truco-6e.webp":sv,"./baked/truco-6o.webp":rv,"./baked/truco-7b.webp":av,"./baked/truco-7c.webp":ov,"./baked/truco-7e.webp":lv,"./baked/truco-7o.webp":cv,"./baked/truco-dorso.webp":uv}),Na={},hv=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)||/iP(hone|ad|od)/.test(navigator.userAgent),lh=!hv&&typeof createImageBitmap=="function",ch=async(n,e=2)=>{if(lh)try{return await createImageBitmap(await(await fetch(n)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}const t=new Image;t.decoding="async",t.src=n;try{return await t.decode(),t}catch(i){if(!e)throw i;return await new Promise(s=>setTimeout(s,500)),ch(n,e-1)}};function fi(n){if(Na[n])return Na[n];const e=Na[n]=new Dt;return e.colorSpace=Kt,e.anisotropy=8,e.userData.ready=ch(oh[`./baked/${n}.webp`]).then(t=>{e.image=t,e.flipY=!(lh&&t instanceof ImageBitmap),e.needsUpdate=!0,e.userData.done=!0}),e.userData.ready.catch(()=>{}),e}function Ns(n,e=()=>{}){let t=0;return Promise.all(n.map(i=>fi(i).userData.ready.then(()=>e(++t/n.length))))}const dv=n=>Object.keys(oh).map(e=>e.slice(8,-5)).filter(e=>e.startsWith(n)),fv=`#include <lights_fragment_begin>
  vec3 side = transformDirectionByInverseViewMatrix( geometryNormal, viewMatrix ), part = side * side;
  irradiance += part.x * ( side.x > 0.0 ? 0.95 : 0.78 ) + part.y * ( side.y > 0.0 ? 1.7 : 0.55 ) + part.z * ( side.z > 0.0 ? 1.76 : 0.7 );`,pv=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",fv)};function Qt(n){const e=new Wu(n);return e.onBeforeCompile=pv,e}const Us=je,mv="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",Br=Us.shadowmap_pars_fragment.indexOf(mv),Fc=Us.shadowmap_pars_fragment.indexOf(") * 0.2;",Br);if(Br>0&&Fc>Br){const n=(e,t)=>`texture( shadowMap, vec3( shadowCoord.xy + vec2( ${e}, ${t} ) * radius, shadowCoord.z ) )`;Us.shadowmap_pars_fragment=`${Us.shadowmap_pars_fragment.slice(0,Br)}shadow = ( ${n("-1.0","-1.0")} + ${n("1.0","-1.0")} + ${n("-1.0","1.0")} + ${n("1.0","1.0")} ) * 0.25;${Us.shadowmap_pars_fragment.slice(Fc+8)}`}else console.warn("Cambió el sombreado de three: revisar src/matte.js");const gv=["#0f8f8a","#ee6a4d","#6f3b72","#e2a51f"],Rn=.24,ii={w:5.4,h:8};function _v(n,e){const t=e?1.2:1,i=e?1.3:1,s=new Pn,r=[],a=[],o=[],l=[],c=Qt({color:"#b9ab92"}),u=Qt({color:"#e6e3d6"}),f=nx(),d=ue=>new Io({color:ue,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,bumpMap:f,bumpScale:.22}),h=gv.map(d),g=(ue,ae,me)=>{const K=fi(ue);return K.repeat.set(1/ae,1/me),K.offset.set(.5,.5),Qt({map:K,color:"#d3c9b6"})};function b(ue,ae,me=s){return ue.traverse(K=>{K.isMesh&&(K.castShadow=K.receiveShadow=!0)}),ae&&(ue.userData.info=ae,r.push(ue)),me.add(ue),ue}const m=ue=>(ue.userData.home={x:ue.position.x,y:ue.position.y,z:ue.position.z,ry:ue.rotation.y},ue);function p(ue,ae,me=.045){const K=new ls(new Ws(ue),{depth:ae-me*2,bevelSize:me,bevelThickness:me,bevelOffset:-me,bevelSegments:2});return K.translate(0,0,me),K.rotateX(-Math.PI/2),K}const x=ue=>[...Array(6)].map((ae,me)=>{const K=Math.PI/6+me*Math.PI/3;return new _e(ue*Math.cos(K),ue*Math.sin(K))}),P=Wt*5.5,v=P*Math.cos(Math.PI/6),I=n.coast.map(ue=>({a:(Math.atan2(-ue.z,ue.x)+Math.PI*2)%(Math.PI*2),p:new _e(ue.x,-ue.z)}));for(let ue=0;ue<6;ue++){const ae=Math.PI/6+ue*Math.PI/3,me=ae+Math.PI/3,K=(ae+me)/2,H=(re,de)=>new _e(re*Math.cos(de),re*Math.sin(de)),W=I.map(re=>({p:re.p,a:re.a<ae-.001?re.a+Math.PI*2:re.a})).filter(re=>re.a<=me+.001).sort((re,de)=>de.a-re.a).map(re=>re.p),J=new nt(p([H(v,ae),H(P,K),H(v,me),...W],Rn),[c,c]);b(J).renderOrder=6}const S=new hi(1.05,1.05,.12,48);S.rotateY(Math.PI/2);for(const ue of n.ports){const ae=new nt(S,c);ae.position.set(ue.x,Rn+.06,ue.z),b(ae,{kind:"port",port:ue.kind})}const _=p(x(Wt-.035),Rn),M=new hi(1.32,1.32,.22,6);M.rotateY(Math.PI/2);for(const ue of n.tiles){const ae=new Pn;if(ae.position.set(ue.x,0,ue.z),ae.userData.tile=ue,b(new nt(_,[c,c]),{kind:"tile",type:ue.type,n:ue.n},ae).renderOrder=5,ue.n){const me=new nt(M,c);me.position.y=Rn+(e?.3:.11),me.scale.setScalar(i),b(me,{kind:"token",n:ue.n},ae),o.push(me)}s.add(ae),a.push(ae)}const D=(ue,ae)=>{const me=new ls(new Ws(ue.map(K=>new _e(...K))),{depth:ae-.12,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:3});return me.translate(0,0,-(ae-.12)/2),me},T=D([[-.72,0],[.72,0],[.72,.78],[.42,.98],[.42,1.36],[.12,1.36],[.12,1.18],[-.3,1.46],[-.72,.98]],1.1),N=D([[-1.2,0],[1.2,0],[1.2,.95],[.66,1.4],[.02,.98],[.02,1.95],[-.32,1.95],[-.32,1.72],[-.86,1.72],[-.86,1.95],[-1.2,1.95]],1.15),C=new Zs(2.85,.52,.56,4,.14),A=(ue,ae,me,K,H,W,J)=>{const re=new nt(ue,h[ae]);return re.position.set(K,H,W),re.rotation.y=J,re.scale.setScalar(t),b(re,{kind:me,player:ae})},L=Li(31),w=new nt(new Qr([[0,0],[.82,0],[.86,.1],[.8,.24],[.56,.6],[.42,1.25],[.4,1.5],[.98,1.6],[1.02,1.68],[.96,1.75],[.52,1.82],[.46,2.25],[.34,2.4],[0,2.44]].map(ue=>new _e(...ue)),56),d("#2b2f33"));w.scale.setScalar(t),b(w,{kind:"robber"});const O=(ue,ae,me=.35)=>{const K=[];for(const[H,W,J]of[[ue/2-me,ae/2-me,0],[-ue/2+me,ae/2-me,1],[-ue/2+me,-ae/2+me,2],[ue/2-me,-ae/2+me,3]])for(let re=0;re<=6;re++){const de=(J+re/6)*Math.PI/2;K.push(new _e(H+me*Math.cos(de),W+me*Math.sin(de)))}return K},y=p(O(ii.w,ii.h),.05,.008),B=Object.fromEntries(Object.keys(j_).map(ue=>[ue,g(`carta-${ue}`,ii.w,ii.h)])),z={};function Z(ue,ae,me,K,H){z[H.res||"dev"]={x:me,y:ae*.056+.03,z:K,ry:0};const W=new Pn,J=[];for(let re=0;re<ae;re++){const de=new nt(y,[ue,u]);de.position.set((L()-.5)*.14,re*.056,(L()-.5)*.14),de.rotation.y=(L()-.5)*.03,re===ae-1?W.add(de):(de.updateMatrix(),J.push(y.clone().applyMatrix4(de.matrix)))}return W.add(new nt(Fo(J),u)),W.position.set(me,0,K),b(W,H)}Object.keys(B).forEach((ue,ae)=>Z(B[ue],14,-40+ae%2*6.6,-12+Math.floor(ae/2)*9.4,{kind:"deck",res:ue}));const ie=g("carta-dorso",ii.w,ii.h);Z(ie,18,40,-12,{kind:"dev"});const he={},G=p(O(6.6,8),.12,.02);for(const[ue,ae]of[["road",-3.4],["army",5.2]]){const me=new nt(G,[g(`premio-${ue}`,6.6,8),c]);me.position.set(40,0,ae),me.rotation.y=(L()-.5)*.08,b(me,{kind:"award",which:ue}),he[ue]=m(me)}const k=(ue,ae,me)=>{const K=b(new nt(y,[ue,u]),me),H=z[ae];return K.position.set(H.x,H.y,H.z),K.visible=!1,m(K)},se={},pe={};for(const ue of Object.keys(B))se[ue]=[...Array(5)].map(()=>k(B[ue],ue,{kind:"hand"}));se.dev=[k(ie,"dev",{kind:"dev"})];for(const[ue,ae]of[["caballero",3],["punto",1],["caminos",1],["abundancia",1],["monopolio",1]]){const me=g(`carta-${ue}`,ii.w,ii.h);pe[ue]=[...Array(ae)].map(()=>k(me,"dev",{kind:"dev"}))}const ye=[],ce=p(O(6.4,8),.1,.02);[[-26,30,0],[26,30,0],[26,-30,Math.PI],[-26,-30,Math.PI]].forEach(([ue,ae,me],K)=>{const H=(we,Ne)=>me?[ue-we,ae-Ne]:[ue+we,ae+Ne],W=()=>(L()-.5)*.1,J=ye[K]={road:[],town:[],city:[]};for(let we=0;we<15;we++){const[Ne,ke]=H(-1.6+we*.86,3.4);J.road.push(m(A(C,K,"road",Ne,.26,ke,Math.PI/2+W())))}for(let we=0;we<5;we++){const[Ne,ke]=H(-1.2+we*2.1,-.6);J.town.push(m(A(T,K,"town",Ne,0,ke,me+W())))}for(let we=0;we<4;we++){const[Ne,ke]=H(-.8+we*3,-3.4);J.city.push(m(A(N,K,"city",Ne,0,ke,me+W())))}const re=new nt(ce,[g(`costos-${K}`,6.4,8),c]),[de,Ie]=H(-7,.6);re.position.set(de,0,Ie),re.rotation.y=me+W()*.6,b(re,{kind:"cost"})});const be=new Zs(1.7,1.7,1.7,5,.24);return[["#f4efe0",xv],["#c93c2b","#fff4e2"]].forEach(([ue,ae],me)=>{const K=new nt(be,[3,4,1,6,2,5].map(W=>new Io({map:tx(W,ue,ae),roughness:.6,specularIntensity:.25}))),H=e?1.5:1.4;K.position.set(38.6+me*3.4,.85*H,12.5+me*1.1),K.rotation.y=.3+me*.7,K.scale.setScalar(H),l.push(b(K,{kind:"dice"}))}),{root:s,picks:r,tiles:a,tokens:o,dice:l,robber:w,pool:ye,cards:se,devs:pe,awards:he,deckTop:z,tokenScale:i}}const xv="#1d2b2a",Lr=new q(1,0,0),zc=new q(0,0,1),vv={1:[Lr,0],6:[Lr,Math.PI],3:[zc,Math.PI/2],4:[zc,-Math.PI/2],2:[Lr,-Math.PI/2],5:[Lr,Math.PI/2]};function Bc(n,e){return new on().setFromAxisAngle(new q(0,1,0),e).multiply(new on().setFromAxisAngle(...vv[n]))}const Ua=["madera","arcilla","lana","trigo","mineral","dev"],Mv=.21,Oa=n=>1-Math.pow(1-n,3),uh={wide:{hand:59.5,dice:{x:-1.8,z:25.2,gap:3.6,dz:0},diceShot:{x:0,z:25.4,w:25,h:12,phi:.42},road:{x:-11.9,z:27.2},roadShow:{x:-11.9,z:27.2},army:{x:11.9,z:27.2},armyShow:{x:11.9,z:27.2}},small:{hand:53.5,dice:{x:13.7,z:21.6,gap:2.4,dz:-2.6},diceShot:{x:14.6,z:20.4,w:15,h:12,phi:.38,m:{x:14.6,z:20.4,w:15,h:12,phi:.38}},road:{x:-18.8,z:18.6},roadShow:{x:0,z:26.6},army:{x:18.8,z:-18.6},armyShow:{x:0,z:36.4}}},hh=(n,e,t)=>{if(!t)return{x:(n-(e-1)/2)*6.1,z:33.5};const i=Math.floor(n/3),s=Math.min(3,e-i*3);return{x:(n%3-(s-1)/2)*6.1,z:27.5+i*8.8}};function Sv({set:n,tween:e,shades:t,small:i}){const s=uh[i?"small":"wide"],r=new Map,a=[];let o=[],l=[];function c(D,T,{ms:N=620,delay:C=0,arc:A=3.2,hide:L=!1,quat:w=null}={}){const O=D.userData,y=O.moveId=(O.moveId||0)+1;O.liftId=(O.liftId||0)+1,O.baseY=T.y;const B=D.position.clone(),z=D.rotation.y,Z=Math.hypot(T.x-B.x,T.z-B.z);if(Z<.02&&Math.abs(T.y-B.y)<.02&&!w)return D.rotation.y=T.ry,L&&(D.visible=!1),t.drop(D),Promise.resolve();t.lift(D);const ie=Math.atan2(Math.sin(T.ry-z),Math.cos(T.ry-z)),he=Math.min(A,.5+Z*.25);return e(N,G=>{if(O.moveId!==y)return;const k=Oa(G);D.position.set(B.x+(T.x-B.x)*k,B.y+(T.y-B.y)*k+Math.sin(k*Math.PI)*he,B.z+(T.z-B.z)*k),w||(D.rotation.y=z+ie*k),G===1&&(L&&(D.visible=!1),t.drop(D))},C,"light")}function u(D,T,N,{ms:C=900,delay:A=0,out:L=!1}={}){const w=D.userData,O=w.moveId=(w.moveId||0)+1;w.liftId=(w.liftId||0)+1,w.baseY=(L?N:T).y;const y={x:T.x-Math.sin(-T.ry)*20,z:T.z+Math.cos(T.ry)*20};return t.lift(D),e(C,B=>{if(w.moveId!==O)return;const z=L?1-(B<.5?2*B*B:1-2*(1-B)**2):1-(1-B)**2.4,Z=1-z,ie=Math.min(1,z/.7);D.position.set(Z*Z*N.x+2*z*Z*y.x+z*z*T.x,N.y+(T.y-N.y)*ie+Math.sin(ie*Math.PI)*6,Z*Z*N.z+2*z*Z*y.z+z*z*T.z),D.rotation.y=N.ry+(T.ry-N.ry)*ie,B===1&&(L&&(D.visible=!1),t.drop(D))},A,"light")}function f(D,T){const N=D.userData,C=N.moveId=(N.moveId||0)+1,A=D.position.clone(),L=D.rotation.y,w=T.y<A.y;if(N.liftId=(N.liftId||0)+1,N.baseY=T.y,Math.hypot(T.x-A.x,T.z-A.z)<.02&&Math.abs(T.y-A.y)<.002){D.rotation.y=T.ry,t.drop(D);return}t.lift(D),e(850,O=>{if(N.moveId!==C)return;const y=Oa(Math.min(1,O/.6)),B=w?Math.max(0,(O-.6)/.4):Math.min(1,O/.25);D.position.set(A.x+(T.x-A.x)*y,A.y+(T.y-A.y)*B,A.z+(T.z-A.z)*y),D.rotation.y=L+(T.ry-L)*y,O===1&&t.drop(D)},0,"light")}const d=D=>{let T=7;for(const N of D)T=T*31+N.charCodeAt(0)|0;return(T&255)/255-.5};function h(D){const T=new Map;for(const[C,A,L]of D.builds){const w=L?"city":"town",O=`${w}${C}:${A.key}`;T.set(O,{player:C,kind:w,to:{x:A.x,y:Rn,z:A.z,ry:d(O)*.7}})}for(const[C,A]of D.roads){const L=`road${C}:${A.a.key}|${A.b.key}`;T.set(L,{player:C,kind:"road",to:{x:(A.a.x+A.b.x)/2,y:Rn+.26,z:(A.a.z+A.b.z)/2,ry:-Math.atan2(A.b.z-A.a.z,A.b.x-A.a.x)+d(L)*.05}})}for(const[C,A]of r)T.has(C)||(c(A,A.userData.home),A.userData.busy=!1,r.delete(C));let N=0;for(const[C,A]of T){if(r.has(C))continue;const L=n.pool[A.player][A.kind].findLast(w=>!w.userData.busy);L&&(L.userData.busy=!0,r.set(C,L),c(L,A.to,{delay:N++*90}))}}function g(D,T){const N={};for(const w of D)N[w]=(N[w]||0)+1;let C=0;for(const w of[...a]){if(N[w.res]>0){N[w.res]--;continue}a.splice(a.indexOf(w),1),w.mesh.userData.busy=!1,u(w.mesh,{x:w.mesh.position.x,y:w.mesh.position.y,z:w.mesh.position.z,ry:w.mesh.rotation.y},w.mesh.userData.home,{out:!0,delay:C++*90})}const A=new Set;for(const w of Ua)for(let O=N[w]||0;O>0;O--){const y=n.cards[w].find(Z=>!Z.userData.busy);if(!y)continue;const B=T?.[w]||y.userData.home;y.userData.busy=!0,y.visible=!0,y.userData.moveId=(y.userData.moveId||0)+1,y.position.set(B.x,Math.max(B.y??0,.6),B.z);const z={res:w,mesh:y,away:{x:B.x,y:y.position.y,z:B.z,ry:0}};a.push(z),A.add(z)}a.sort((w,O)=>Ua.indexOf(w.res)-Ua.indexOf(O.res));let L=0;a.forEach((w,O)=>{const y=(O-(a.length-1)/2)*Math.min(.13,.8/a.length),B={x:Math.sin(y)*26,y:.02+O*.058,z:s.hand-Math.cos(y)*26,ry:-y};A.has(w)?u(w.mesh,B,w.away,{delay:L++*170}):f(w.mesh,B)})}function b(D){const T=[],N=D.length;D.forEach((C,A)=>{const L=n.devs[C].find(w=>!T.includes(w));T.push(L),L.visible=!0,c(L,{...hh(A,N,i),y:.03,ry:0},{delay:A*110,ms:750,arc:6})});for(const C of o)T.includes(C)||c(C,C.userData.home,{hide:!0,arc:5});o=T}const m=D=>({center:{x:s.dice.x+D*s.dice.gap,z:s.dice.z+D*s.dice.dz},side:{x:38.6+D*3.4,z:12.5+D}}),p=.85*n.dice[0].scale.x;function x({at:D,vals:T}){n.dice.forEach((N,C)=>{const A=m(C)[D];N.userData.at!==D&&(N.userData.at=D,c(N,{...A,y:p,ry:0},{quat:!0})),N.quaternion.copy(Bc(T[C],.35+C*.6))})}function P(D,T,{ms:N=1250,src:C}={}){const A={x:(m(0)[T].x+m(1)[T].x)/2,z:(m(0)[T].z+m(1)[T].z)/2},L=C||{x:A.x-6,z:A.z+9},w=Math.hypot(L.x-A.x,L.z-A.z)||1,O=(L.x-A.x)/w,y=(L.z-A.z)/w;return Promise.all(n.dice.map((B,z)=>{const Z=B.userData,ie=Z.moveId=(Z.moveId||0)+1,he=m(z)[T],G={x:he.x+O*9,z:he.z+y*9};Z.at=T,t.lift(B);const k=Bc(D[z],.35+z*.6),se=new on,pe=new q(.7+Math.random()*.4,Math.random()*.3,-.6+Math.random()*.4).normalize();return e(N,ye=>{if(Z.moveId!==ie)return;const ce=1-Math.pow(1-ye,2.4),be=Math.abs(Math.sin(Math.pow(ye,.75)*Math.PI*2.5))*Math.pow(1-ye,1.4)*6;B.position.set(G.x+(he.x-G.x)*ce,p+be+(1-ce)*2.5+Math.sin(Math.min(1,(1-ce)*1.2)*Math.PI)*.6,G.z+(he.z-G.z)*ce),B.quaternion.copy(se.setFromAxisAngle(pe,(1-ce)*14)).multiply(k),ye===1&&(B.quaternion.copy(k),t.drop(B))},z*70,"light")}))}function v(D=[]){const T=n.tiles.filter(N=>D.includes(N.userData.tile)&&N.children[1]).map(N=>N.children[1]);for(const[N,C]of[[l.filter(A=>!T.includes(A)),0],[T.filter(A=>!l.includes(A)),1]])for(const A of N){const L=A.userData,w=L.moveId=(L.moveId||0)+1,O=A.position.y,y=A.scale.x,B=n.tokenScale*(1+C*(i?.35:.55));t.lift(A),e(420,z=>{if(L.moveId===w){const Z=Oa(z);A.position.y=O+(Rn+(i?.3:.11)+C*1.5-O)*Z,A.scale.setScalar(y+(B-y)*Z),z===1&&t.drop(A)}},0,"light")}l=T}function I(D,{from:T}={}){h(D),g(D.hand,T),b(D.shown),x(D.dice);const N=D.robber;c(n.robber,{x:N.x,y:Rn+(N.n?Mv*n.tokenScale+(i?.19:0):0),z:N.z,ry:0},{arc:6,ms:800});for(const[C,A]of Object.entries(n.awards))c(A,D.awards[C]?{...s[D.awards[C]==="show"?`${C}Show`:C],y:0,ry:0}:A.userData.home,{arc:5,ms:800})}const S=()=>a.map((D,T)=>{const N=(T-(a.length-1)/2)*Math.min(.13,.8/a.length),C=26+(T%2?-1.8:1.8);return{res:D.res,pos:{x:Math.sin(N)*C,y:.5,z:s.hand-Math.cos(N)*C}}});function _(){let D=0;for(const[T,N]of r)if(/^(town|city)0/.test(T)){const C=N.userData.moveId;t.lift(N),e(1500,A=>{A===1&&t.drop(N),N.userData.moveId===C&&(N.position.y=Rn+Math.abs(Math.sin(A*Math.PI*3))*(1-A)*4.5)},D++*140,"light")}}const M={shot:s.diceShot,sum:(D,T)=>({pos:{x:(m(0).center.x+m(1).center.x)/2,y:1,z:Math.min(m(0).center.z,m(1).center.z)-4},text:`${T?`${T}: `:""}${D[0]} + ${D[1]} = ${D[0]+D[1]}`,sum:!0})};return{apply:I,dice:M,roll:P,raise:v,move:c,handSpots:S,cheer:_}}const bi=(n,e)=>n.a===e?n.b:n.a,Fa=(n,e)=>n.edges.find(t=>bi(t,n)===e),yv=(n,...e)=>e.every(t=>n.tiles.some(i=>i.type===t));function bv(n){const e=n.buildings.filter(w=>w.player===0).map(w=>w.v),t=e.find(w=>yv(w,"bosque","campo","pradera")),i=e.find(w=>w!==t),s=n.ports.find(w=>w.kind==="arcilla"),r=[s.a,s.b].find(w=>Fa(t,w)),a=r===s.a?s.b:s.a,o=w=>n.roads.find(O=>O.e.a===w||O.e.b===w).e,l=n.buildings.filter(w=>w.player!==0).map(w=>({player:w.player,v:w.v,e:o(w.v)})),c=[3,2,1].map(w=>l.slice(0,3).find(O=>O.player===w)),u=[1,2,3].map(w=>l.slice(3).find(O=>O.player===w)),f=new Set([...l.map(w=>w.v),t,i,a]),d=new Set(l.map(w=>w.e)),h=w=>!f.has(w)&&!w.edges.some(O=>f.has(bi(O,w)));let g=null;(function w(O,y){if(!g){if(y.length===3){h(O)&&(g=y);return}for(const B of O.edges){const z=bi(B,O);y.includes(B)||d.has(B)||f.has(z)||z===r||w(z,[...y,B])}}})(t,[]);let b=t;g?.forEach(w=>b=bi(w,b));const m=w=>w.tiles.reduce((O,y)=>O+(y.n?ns(y.n):0),0),p=(w,O,y)=>O.every(B=>Math.hypot(B.x-w.x,B.z-w.z)>y),x=c.flatMap(w=>w.v.edges.map(O=>bi(O,w.v))).find(w=>p(w,[t],12)),P=new Set(c.map(w=>w.v)),v=n.vertices.filter(w=>!P.has(w)&&!w.edges.some(O=>P.has(bi(O,w)))&&p(w,[t,x],12)).sort((w,O)=>m(w)-m(O))[0],I=(w,O)=>O.some(y=>y.tiles.includes(w)),S=[t,i,a],_=l.map(w=>w.v),M=n.tiles.filter(w=>w.n),D=M.filter(w=>I(w,_)&&!I(w,S)).sort((w,O)=>ns(O.n)-ns(w.n))[0],T=l.find(w=>w.v.tiles.includes(D)).player,N=M.find(w=>!I(w,_)&&!I(w,S)),C=n.vertices.filter(w=>w!==t&&w.tiles.length===3&&w.tiles.every(O=>O.n)&&new Set(w.tiles.map(O=>O.type)).size===3&&new Set(w.tiles.map(O=>O.n)).size===3).sort((w,O)=>Math.hypot(w.x,w.z)-Math.hypot(O.x,O.z))[0],A=[...new Set(c.flatMap(w=>w.v.edges.map(O=>bi(O,w.v))))],L=t.tiles.find(w=>w.n===8)||t.tiles[0];return{A:t,B:i,P:a,D:b,step:r,port:s,trail:g,demo:C,banned:A,near:x,poor:v,target:D,victim:T,lonely:N,selfish:L,round1:c,round2:u,rivals:l,desert:n.tiles.find(w=>!w.n),eA:Fa(t,r),eP:Fa(r,a),eB:o(i)}}const Ev=["Objetivo","La isla","Preparación","Tu turno","Comercio","Construir","El ladrón","Cartas especiales","Ganar","Repaso"];function wv(n,e){const t=uh[e?"small":"wide"],i=bv(n),s=n.tiles.filter(y=>y.n===8),r=n.tiles.filter(y=>y.n===8||y.n===6),a=y=>n.tiles.filter(B=>B.type===y).sort((B,z)=>z.z-B.z)[0],o=(y,B=1.6)=>({x:y.x,y:B,z:y.z}),l=y=>({x:(y.a.x+y.b.x)/2,y:1,z:(y.a.z+y.b.z)/2}),c=(y,B)=>({...o(y.tiles.find(z=>z.type===B)),y:1.5}),u=(y,...B)=>{for(const z of B)y.hand.splice(y.hand.indexOf(z),1)},f=(y,...B)=>y.hand.push(...B),d={x:0,z:.6,w:40,h:36,phi:.4},h=(y=18,B=11.5)=>({x:0,z:27.6,w:y,h:B,phi:.35}),g=(y,B=21,z=18)=>({x:Math.max(-11,Math.min(11,y.x)),z:Math.max(-9,Math.min(10,y.z)),w:B,h:z,phi:.5}),b={x:0,z:0,w:45,h:43,m:d},m={x:0,z:10.5,w:46,h:61,phi:.6,m:d},p={x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:17,h:15,phi:.7,m:{x:(i.A.x+i.P.x)/2,z:(i.A.z+i.P.z)/2,w:15,h:12.5,phi:.6}},x={x:0,z:30,w:27,h:20,phi:.5,m:h(21,12)},P={x:0,z:3,w:47,h:56,phi:.5,m:{...d,w:42}},v=e?[{x:-13,z:17},{x:13,z:12},{x:13,z:-15},{x:-13,z:-15}]:[{x:-15,z:24},{x:15,z:24},{x:15,z:-23},{x:-15,z:-23}],I=["Vos","Coral","Ciruela","Mostaza"],S=[[0,4,2],[3,6,5],[2,3,2],[1,5,4]].map(([y,B,z])=>({roll:[B,z],who:I[y],src:{x:v[y].x,z:v[y].z},do:Z=>{Z.dice.vals=[B,z]},tag:{pos:{...v[y],y:1},text:`${I[y]}: ${B+z}`,big:y===3}})),_=y=>y.map((B,z)=>({m:g(B.v),ms:e?1500:1100,do:Z=>{Z.builds.push([B.player,B.v]),Z.roads.push([B.player,B.e])},tag:{pos:{x:B.v.x,y:2.6,z:B.v.z-1},text:`${z+1}. ${I[B.player]}`}})),M=_(i.round1),D=_(i.round2),T=i.demo.tiles.find(y=>y.type==="arcilla")||i.demo.tiles[0],N={count:4,more:y=>y===1?"Falta 1.":`Faltan ${y}.`,after:y=>u(y,...N.picked||["madera","arcilla","lana","trigo"]),ok:"Descartaste 4. Por eso no conviene guardar demasiadas cartas."},C=[{ch:0,title:"Llegá a 10 puntos",shot:{x:-23,z:29,w:21,h:17,phi:.75,m:{x:-21.7,z:30,w:14.5,h:11.5,phi:.6}},text:"Gana quien llega primero, en su turno. *Una casa vale 1 punto y una ciudad, 2*. Estas son tus piezas.",tags:[{pos:{x:-23,y:2.4,z:29.4},text:"Casa, 1 punto"},{pos:{x:-21.5,y:3,z:26.4},text:"Ciudad, 2 puntos"},{pos:{x:-21,y:1.4,z:34},text:"Caminos"}]},{ch:1,title:"Cada terreno da un recurso",shot:{...m,m:{x:-1.6,z:11.4,w:31,h:29,phi:.35}},text:"*Tocá los seis puntos* y mirá qué carta sale de cada terreno.",task:{collect:[["bosque","madera","El bosque da madera."],["arcilla","arcilla","Las colinas dan ladrillo."],["pradera","lana","La pradera da ovejas."],["campo","trigo","El campo da trigo."],["montana","mineral","La montaña da roca."],["desierto",null,"El desierto es el único que no da nada."]].map(([y,B,z])=>({pos:{x:a(y).x,y:.4,z:a(y).z+2.2},name:`Terreno: ${y==="montana"?"montaña":y==="arcilla"?"colinas":y}`,res:B,say:z})),after:y=>f(y,"madera","arcilla","lana","trigo","mineral"),show:[h(22)],ok:"Estos son los 5 recursos. Con ellos se construye todo. El desierto no da nada."}},{ch:1,title:"Los dados dicen qué produce",shot:m,set:y=>y.hand=[],text:"*Cada terreno tiene un número*. Tirá los dos dados y mirá cuáles se encienden.",task:{button:"Tirar los dados",roll:[5,3],raise:s,after:()=>{},ok:"5 y 3 suman 8: esta vez producen solo los terrenos con un 8."}},{ch:1,title:"El 6 y el 8 son los mejores",shot:b,raise:r,text:"Son los que más salen. Los puntitos te lo muestran: *más puntitos, más chances*. El 2 y el 12 casi no salen."},{ch:1,title:"Una casa cobra de lo que toca",shot:{...m,m:g(i.demo,20,17)},raise:i.demo.tiles,roll:[3,2],set:y=>{y.builds.push([0,i.demo]),y.dice.vals=[3,2]},text:`Las casas van en las esquinas y *tocan hasta 3 terrenos*. Los dados suman ${T.n}. ¿Qué terreno le paga a esta casa? Tocalo.`,task:{spots:i.demo.tiles.map(y=>({pos:{x:y.x,y:.4,z:y.z+2.4},good:y===T,name:`Terreno con el número ${y.n}`,no:`Ese tiene el ${y.n}. Paga solo cuando sale su número.`})),after:y=>f(y,"arcilla"),show:[h(14)],from:{arcilla:{x:T.x,y:1,z:T.z}},raise:[T],ok:"Eso es: te da 1 ladrillo. Por eso conviene tocar 3 terrenos distintos, con números buenos."}},{ch:2,title:"¿Quién empieza?",shot:P,set:y=>{y.builds=[],y.hand=[]},text:"El tablero arranca vacío. Cada jugador tira los dos dados, y *empieza quien saca más*.",task:{button:"Tirar los dados",turns:S,after:y=>S.forEach(B=>B.do(y)),ok:"Mostaza sacó 11 y empieza. Se sigue en el sentido de las agujas del reloj, así que vas último."}},{ch:2,title:"Primera ronda: una casa y un camino",shot:b,turns:M,set:y=>M.forEach(B=>B.do(y)),text:"En el sentido de las agujas del reloj, cada uno pone *1 casa y 1 camino*, gratis: mostaza, ciruela, coral y después vos."},{ch:2,title:"Las casas no van pegadas",shot:b,points:!0,text:"Entre dos casas tiene que haber *al menos dos bordes*. Por eso, las esquinas con una cruz ya no se pueden usar.",tags:i.banned.map(y=>({pos:o(y,.3),text:"✕",no:!0}))},{ch:2,title:"Elegí tu primera esquina",shot:b,points:!0,text:"Te toca: en esta ronda ponés último. Buscá una esquina con *3 terrenos distintos* y *números que salgan seguido*.",task:{spots:[{pos:o(i.A),good:!0,name:"Esquina con oveja 12, madera 8 y trigo 5"},{pos:o(i.near),name:"Esquina al lado de un rival",no:"Muy cerca de un rival. Entre dos casas tiene que haber al menos dos bordes."},{pos:o(i.poor),name:"Esquina de la costa",no:`Se puede, pero ahí solo tocás ${i.poor.tiles.length===1?"un terreno":`${i.poor.tiles.length} terrenos`}. Buscá una con tres.`}],after:y=>y.builds.push([0,i.A]),ok:"Muy buena: oveja, madera y trigo, y con un 8."}},{ch:2,title:"Sumale un camino",shot:p,points:!0,text:"Sale de la casa *hacia donde quieras crecer*. Acá conviene ir a la costa, donde hay un puerto.",task:{spots:i.A.edges.map(y=>({pos:l(y),good:y===i.eA,name:y===i.eA?"Camino hacia la costa":"Camino hacia el interior",no:"Es válido, pero por ahí te alejás del puerto. Probá hacia la costa."})),after:y=>y.roads.push([0,i.eA]),ok:"Listo. Más adelante vas a llegar al puerto por ahí."}},{ch:2,title:"Sos el último: ponés dos veces",shot:m,points:!0,text:"Ahora empieza la segunda ronda, y *arranca quien puso último*. Poné tu segunda casa con su camino. Puede estar lejos de la primera.",task:{spots:[{pos:o(i.B),good:!0,name:"Esquina con oveja y ladrillo"},{pos:o(i.step),name:"Esquina al lado de tu casa",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],show:[g(i.B),h(16)],after:y=>{y.builds.push([0,i.B]),y.roads.push([0,i.eB]),f(y,"lana","arcilla","arcilla")},from:{lana:c(i.B,"pradera"),arcilla:c(i.B,"arcilla")},ok:"La segunda casa ya te da cartas: 1 por cada terreno que toca. Cobrás 1 oveja y 2 ladrillos."}},{ch:2,title:"Y se vuelve al revés",shot:b,points:!0,turns:D,set:y=>D.forEach(B=>B.do(y)),text:"En contra de las agujas del reloj: coral, ciruela y, al final, mostaza. Cada uno pone su segunda casa con su camino y *cobra sus cartas*."},{ch:3,title:"Así es un turno",shot:m,points:!0,phase:"all",text:"Abre mostaza, que puso primero, y se sigue como el reloj. Cada turno tiene tres partes: *tirás los dados, cambiás cartas si querés y construís si te alcanza*."},{ch:3,title:"Te toca: tirá los dados",shot:m,points:!0,phase:0,text:"Ya jugaron los rivales. Todo turno empieza con los dados, y *cobran todos los que toquen ese número*.",task:{button:"Tirar los dados",roll:[5,3],raise:s,show:[d,h(19)],after:y=>f(y,"madera","lana"),from:{madera:c(i.A,"bosque"),lana:c(i.B,"pradera")},ok:"Salió 8 y tus dos casas tocan un 8: cobrás 1 madera y 1 oveja."}},{ch:4,title:"Cambiá con otros jugadores",shot:{...x,x:7,w:44,h:22,m:h(20)},points:!0,phase:1,text:"Te sobra una oveja y te falta trigo. En tu turno podés *proponer cualquier cambio*. Los demás solo pueden comerciar con vos.",task:{button:"Ofrecer 1 oveja por 1 trigo",after:y=>{u(y,"lana"),f(y,"trigo")},from:{trigo:{x:24,y:1,z:28}},ok:"Coral aceptó. Los dos ganaron algo."}},{ch:4,title:"O cambiá con el banco",shot:{x:-13,z:14,w:62,h:58,phi:.5,m:h(24)},points:!0,phase:1,set:y=>f(y,"lana","lana","lana"),text:"Pasaron unos turnos y juntaste 4 ovejas. Si nadie quiere cambiar, el banco siempre acepta: *4 cartas iguales por 1 a elección*.",task:{button:"Dar 4 ovejas por 1 madera",after:y=>{u(y,"lana","lana","lana","lana"),f(y,"madera")},ok:"Hecho. Es caro, pero nunca falla."}},{ch:5,title:"Todo tiene un costo",shot:{x:-33,z:30.6,w:12,h:11,phi:.3,m:{x:-33,z:30.6,w:8.2,h:9,phi:.2}},points:!0,phase:2,set:y=>{f(y,"lana"),y.dice.vals=[6,6]},from:{lana:c(i.A,"pradera")},text:"Salió 12 y cobraste 1 oveja más. Esta tabla, que tiene cada jugador, dice *qué cartas entregás por cada cosa*."},{ch:5,title:"Pagá un camino",shot:x,points:!0,phase:2,text:"Un camino cuesta *1 madera y 1 ladrillo*. Tocá esas dos cartas para pagarlo.",task:{need:["madera","arcilla"],no:"Esa no hace falta. El camino lleva 1 madera y 1 ladrillo.",more:()=>"Bien. Falta una.",then:"¡Pagado! Ahora tocá el borde que lleva al puerto. Siempre tiene que seguir desde una pieza tuya.",shot:p,spots:[{pos:l(i.eP),good:!0,name:"Borde que lleva al puerto"}],after:y=>{u(y,"madera","arcilla"),y.roads.push([0,i.eP])},ok:"Listo: tu camino ya llega al puerto."}},{ch:5,title:"Construí una casa",shot:p,points:!0,phase:2,text:"Cuesta *1 madera, 1 ladrillo, 1 oveja y 1 trigo*, y justo los tenés. Va en una esquina a la que lleguen tus caminos.",task:{spots:[{pos:o(i.P),good:!0,name:"Esquina del puerto"},{pos:o(i.step),name:"Esquina intermedia",no:"Queda pegada a tu otra casa. Tiene que haber al menos dos bordes entre las dos."}],after:y=>{u(y,"madera","arcilla","lana","trigo"),y.builds.push([0,i.P])},ok:"¡Ya tenés 3 puntos!"}},{ch:5,title:"Aprovechá el puerto",shot:{x:i.port.x+5,z:27,w:30,h:24,phi:.5,m:{x:i.port.x/2,z:22.6,w:21,h:19,phi:.45}},points:!0,phase:1,set:y=>f(y,"arcilla","arcilla"),text:"Unos turnos después tenés 2 ladrillos. Tu casa toca el puerto de ladrillo, y ahí *los cambiás por 1 carta a elección*. En los puertos 3:1 son 3 iguales de cualquier recurso.",task:{button:"Dar 2 ladrillos por 1 roca",after:y=>{u(y,"arcilla","arcilla"),f(y,"mineral")},ok:"¡Mucho más barato que las 4 del banco!"}},{ch:5,title:"Convertila en ciudad",shot:{...p,x:i.A.x,z:i.A.z+1,m:{...p.m,x:i.A.x,z:i.A.z}},points:!0,phase:2,set:y=>f(y,"trigo","trigo","mineral","mineral"),text:"Unos turnos después tenés *2 trigos y 3 rocas*: lo que cuesta una ciudad. Tocá tu casa para reemplazarla.",task:{spots:[{pos:o(i.A,2.2),good:!0,name:"Tu casa"}],after:y=>{u(y,"trigo","trigo","mineral","mineral","mineral"),y.builds.find(B=>B[1]===i.A)[2]=!0},ok:"Vale 2 puntos y ahora cobra 2 cartas en vez de 1."}},{ch:6,title:"¡Salió 7!",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,roll:[4,3],set:y=>{y.dice.vals=[4,3],y.hand=["madera","madera","arcilla","arcilla","lana","lana","trigo","trigo","mineral"]},text:"Con un 7 no cobra nadie. Y quien tiene *más de 7 cartas descarta la mitad*, redondeando para abajo. Tenés 9: tocá 4 para devolverlas.",task:N},{ch:6,title:"Mové el ladrón",shot:b,points:!0,text:"Quien sacó el 7 lo lleva a otro terreno, que *deja de producir*. Elegí uno que moleste a un rival.",task:{spots:[{pos:o(i.target),good:!0,name:`Bosque ${i.target.n}, con un rival`},{pos:o(i.selfish),name:`Bosque ${i.selfish.n}, con tu ciudad`,no:"Ahí está tu propia ciudad: te bloquearías a vos."},{pos:o(i.lonely),name:`Campo ${i.lonely.n}, sin nadie`,no:"Ahí no hay nadie a quien molestar ni robarle."}],show:[g(i.target),h(28,13)],after:y=>{y.robber=i.target,f(y,"mineral")},from:{mineral:{x:i.target.x,y:2,z:i.target.z}},ok:`Tapa el ${i.target.n}: ese bosque queda bloqueado, y le robaste 1 carta al azar a un rival que lo toca.`}},{ch:7,title:"Comprá una carta de desarrollo",shot:{x:18,z:12,w:58,h:56,phi:.55,m:h(18)},points:!0,set:y=>y.hand=["lana","trigo","mineral"],text:"Cuesta *1 roca, 1 oveja y 1 trigo*. Se compra boca abajo: solo vos sabés cuál te tocó.",task:{button:"Comprar una carta",after:y=>{u(y,"mineral","lana","trigo"),f(y,"dev")},ok:"Es tuya. Se juega una por turno, y nunca la que compraste en ese mismo turno."}},{ch:7,title:"Hay cinco tipos",shot:{x:0,z:35,w:31,h:15,phi:.3,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:y=>{y.hand=[],y.shown=["caballero","punto","caminos","abundancia","monopolio"]},text:"*Tocá cada carta* para ver qué hace.",look:[["Caballero","Caballero: movés el ladrón y robás 1 carta, como si hubiera salido 7."],["Biblioteca","Punto: hay varias, como la Biblioteca o el Mercado, y cada una vale 1 punto. La guardás en secreto y la mostrás cuando te alcanza para ganar."],["Dos caminos","Dos caminos: los ponés gratis."],["Abundancia","Abundancia: tomás 2 recursos a elección del banco."],["Monopolio","Monopolio: nombrás un recurso y todos te dan los que tengan."]].map(([y,B],z)=>{const Z=hh(z,5,e);return{pos:{x:Z.x,y:.2,z:Z.z+(e?3.4:5.5)},name:y,say:B,shot:{x:Z.x,z:Z.z,w:9,h:9.6,phi:.12}}})},{ch:7,title:"El camino más largo",shot:{x:-1,z:14,w:32,h:32,phi:.6,m:{x:-1.5,z:19.2,w:24,h:23,phi:.3}},points:!0,set:y=>{y.shown=[],i.trail.forEach(B=>y.roads.push([0,B])),y.awards.road="show"},text:"Con *5 caminos seguidos* ganás esta carta, que vale 2 puntos. Si alguien arma una ruta más larga, te la saca."},{ch:7,title:"El ejército más grande",shot:{x:2,z:30,w:34,h:17,phi:.5,m:{x:0,z:32,w:19,h:18,phi:.15}},points:!0,set:y=>{y.shown=["caballero","caballero","caballero"],y.awards.road=!0,y.awards.army="show"},text:"Con *3 caballeros jugados* te llevás otros 2 puntos. También te la pueden sacar, si alguien juega más que vos."},{ch:8,title:"¡Ganaste!",cheer:!0,shot:{x:0,z:5,w:46,h:52,phi:.6,m:{...d,w:44}},points:!0,set:y=>{y.shown=[],y.awards.army=!0,y.builds.find(B=>B[1]===i.B)[2]=!0,y.builds.push([0,i.D])},text:"Dos ciudades, dos casas y las dos cartas especiales: *10 puntos en tu turno*. Se termina la partida.",tags:[[i.A,2],[i.B,2],[i.P,1],[i.D,1],[t.road,2],[t.army,2]].map(([y,B])=>({pos:o(y,2),text:`+${B}`,big:!0}))},{ch:9,title:"Sale un 8 en el turno de un rival. ¿Cobrás?",shot:m,points:!0,raise:s,set:y=>y.dice.vals=[5,3],quiz:[["Sí, si toco un 8",!0,"Exacto. Los dados son para todos, sin importar de quién sea el turno."],["No, solo en mi turno",!1,"En realidad sí: los dados son para todos. Por eso conviene mirar cada tirada."]]},{ch:9,title:"Tenés 7 cartas y sale un 7. ¿Cuántas descartás?",shot:{...m,m:h(24)},points:!0,set:y=>{y.hand=["madera","madera","arcilla","lana","lana","trigo","mineral"],y.dice.vals=[4,3]},quiz:[["3",!1,"Ninguna: solo se descarta si tenés más de 7."],["Ninguna",!0,"Bien. Con 7 zafás: se descarta desde 8."]]},{ch:9,title:"¿Qué te falta para una casa?",shot:{x:0,z:31.5,w:27,h:19,phi:.45,m:h(27,13)},points:!0,set:y=>y.hand=["madera","arcilla","trigo"],quiz:[["Una roca",!1,"La roca es para ciudades y cartas de desarrollo. Pensá en la pradera."],["Una oveja",!0,"Eso es: madera, ladrillo, oveja y trigo, uno de cada uno."]]},{ch:9,title:"¿Dónde podés construir una casa?",shot:{...p,w:20,h:18,m:{...p.m,w:18,h:15}},points:!0,quiz:[["En cualquier esquina libre",!1,"Falta algo: tiene que llegar un camino tuyo y haber al menos dos bordes hasta la casa más cercana."],["Donde llegue mi camino, a dos bordes de otra",!0,"Eso es. Ya sabés lo que más se olvida en la mesa."]]},{ch:9,title:"Ya sabés jugar",shot:{x:0,z:5,w:60,h:58,phi:.7,m:{...d,w:44}},end:!0,text:"En cada turno: *tirás los dados, comerciás y construís*. Si en plena partida te queda una duda, tocá esa pieza en la mesa."}],A=()=>({builds:[],roads:[],hand:[],shown:[],awards:{},robber:i.desert,dice:{at:"center",vals:[2,4]}});function L(y,B){const z=A();for(let Z=0;Z<=y;Z++){const ie=C[Z];ie.set?.(z),ie.task&&(Z<y||B)&&(ie.task.after(z),ie.task.roll&&(z.dice.vals=ie.task.roll))}return z}return{steps:C,stateAt:L,points:y=>y.builds.filter(B=>B[0]===0).reduce((B,z)=>B+(z[2]?2:1),0)+(y.awards.road?2:0)+(y.awards.army?2:0),showcase:()=>({...A(),builds:n.buildings.map(y=>[y.player,y.v,y.city]),roads:n.roads.map(y=>[y.player,y.e]),hand:["madera","arcilla","trigo","trigo","mineral"],dice:{at:"side",vals:[1,1]}}),pips:ns}}const kc=.24,za=Math.cos(Math.PI/6),Tv=Math.PI*2,Yt=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Ht=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),rn=n=>new $e(n).toArray(),Ba=(n,e,t=Wt)=>t*za-Math.max(Math.abs(n),Math.abs(n/2+e*za),Math.abs(n/2-e*za)),Wn=(n,e,t,i=1,s=0,r=i,a=0,o=0)=>new ct().compose(new q(n,e,t),new on().setFromEuler(new vn(a,s,o)),new q(i,r,i));function ka(n,e,t){const i=Li(n),s=Float32Array.from({length:e*t},i),r=a=>a*a*(3-2*a);return(a,o)=>{const l=a*e,c=o*t,u=Math.floor(l),f=Math.floor(c),d=r(l-u),h=r(c-f),g=(b,m)=>s[(m%t+t)%t*e+(b%e+e)%e];return(g(u,f)*(1-d)+g(u+1,f)*d)*(1-h)+(g(u,f+1)*(1-d)+g(u+1,f+1)*d)*h}}const Ga=new WeakMap,Av=new qe;function Rv(n){if(Ga.has(n))return Ga.get(n);const e=n.index?n.toNonIndexed():n.clone();e.computeVertexNormals(),e.computeBoundingBox();const{min:t,max:i}=e.boundingBox,s=e.attributes.position,r=Float32Array.from({length:s.count},(o,l)=>(s.getY(l)-t.y)/(i.y-t.y||1)),a={p:s.array,n:e.attributes.normal.array,v:r,count:s.count};return Ga.set(n,a),a}class zo{size=0;cap=4096;p=new Float32Array(4096*3);n=new Float32Array(4096*3);c=new Float32Array(4096*3);room(e){if(!(this.size+e<=this.cap)){for(;this.size+e>this.cap;)this.cap*=2;for(const t of["p","n","c"]){const i=this[t];this[t]=new Float32Array(this.cap*3),this[t].set(i.subarray(0,this.size*3))}}}add(e,t,i){const{p:s,n:r,v:a,count:o}=Rv(e),l=i.elements,c=Av.getNormalMatrix(i).elements,u=typeof t=="function";this.room(o);let f=u?null:t,d=-1;for(let h=0,g=this.size*3;h<o;h++,g+=3){const b=s[h*3],m=s[h*3+1],p=s[h*3+2],x=r[h*3],P=r[h*3+1],v=r[h*3+2];this.p[g]=l[0]*b+l[4]*m+l[8]*p+l[12],this.p[g+1]=l[1]*b+l[5]*m+l[9]*p+l[13],this.p[g+2]=l[2]*b+l[6]*m+l[10]*p+l[14];const I=c[0]*x+c[3]*P+c[6]*v,S=c[1]*x+c[4]*P+c[7]*v,_=c[2]*x+c[5]*P+c[8]*v,M=Math.hypot(I,S,_)||1;this.n[g]=I/M,this.n[g+1]=S/M,this.n[g+2]=_/M,u&&a[h]!==d&&(d=a[h],f=t(d)),this.c[g]=f[0],this.c[g+1]=f[1],this.c[g+2]=f[2]}this.size+=o}raw(e){const t=e.attributes.position.count;this.room(t),this.p.set(e.attributes.position.array,this.size*3),this.n.set(e.attributes.normal.array,this.size*3),this.c.set(e.attributes.color.array,this.size*3),this.size+=t}geometry(){if(!this.size)return null;const e=new Nt;for(const[t,i]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new un(i.slice(0,this.size*3),3));return e}}const Pt=Object.fromEntries(Object.entries({monteA:"#6d675f",monteB:"#a39c90",nieve:"#f2f3f1",pasto:"#56662f",pastoB:"#8a9a45",pastoC:"#6d8636",musgo:"#2b3a1e",musgoB:"#55602f",trigo:"#a87a2c",tierra:"#6b4a2b",arcA:"#8e4025",arcB:"#c56a41",arcC:"#5f2b1c",arcD:"#dc9468",arena:"#d3b27c",arenaB:"#b48f5a"}).map(([n,e])=>[n,rn(e)])),Gc=new Jr(1,1),Cv=new hi(.018,.018,.16,5),Hc=rn("#2c2622"),Pv=rn("#e9e2d2"),Lv=new Kr(.05,.44,4,1,!0).translate(0,.22,0),Dv=new hn(.24,.09,.12),Bo=new Jr(1,1),si=Bo.attributes.position;for(let n=0;n<si.count;n++){const e=.8+.4*Math.abs(Math.sin(si.getX(n)*9+si.getY(n)*7+si.getZ(n)*5));si.setXYZ(n,si.getX(n)*e,si.getY(n)*e*.7,si.getZ(n)*e)}const Iv=[[.36,.12,.62],[.28,.42,.9],[.18,.74,1.25]].map(([n,e,t])=>{const i=new Kr(n,t-e,6,1,!0),s=i.attributes.position;for(let r=0;r<s.count;r++)if(s.getY(r)<0){const a=r%2?1.16:.8;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}return[i.translate(0,(e+t)/2,0),e]});function Nv(n,e){const t=s=>Pv.map(r=>r*(.55+s*.5)),i=(s,r,...a)=>n.add(s,r,e.clone().multiply(Wn(...a)));for(const s of[[0,.27,0,.17],[.13,.27,.03,.14],[-.13,.28,-.02,.15],[.03,.34,.05,.12],[-.05,.33,-.05,.12]])i(Gc,t,...s);i(Gc,Hc,.3,.32,0,.075,0,.09);for(const[s,r]of[[.12,.07],[.12,-.07],[-.12,.07],[-.12,-.07]])i(Cv,Hc,s,.09,r)}function Uv(n,e,t){const i=ka(e,7,7),s=ka(e+1,17,17),r=ka(e+2,41,41),a=Li(e+5),o=(C,A,L)=>C((A/Wt+1)/2,(L/Wt+1)/2),l=a()*3,c=Math.cos(l),u=Math.sin(l),f=Wt-.14,d=(C,A)=>{const L=Math.hypot(C,A),w=o(i,C,A),O=o(s,C,A),y=o(r,C,A),B=Yt(.12,1.05,Ba(C,A,f))*(n==="desierto"?Yt(.7,1.9,L):Yt(1.45,2.15,L));if(n==="montana")return B*(1-.62*Yt(-.6,1.6,A))*(.25+2.1*Math.pow((1-Math.abs(2*O-1))*(.55+w*.6),1.7)+(1-Math.abs(2*y-1))*.42)+y*.05;if(n==="arcilla"){const z=(w*.7+O*.55)*4.4,Z=Math.floor(z);return B*(Z+Yt(.62,1,z-Z))*.27+y*.04}if(n==="pradera")return B*(w*.75+O*.16)+y*.05;if(n==="campo")return B*w*.3+(.5+.5*Math.sin((C*c+A*u)*11))*.07;if(n==="desierto"){const z=(C*c+A*u)*2.1+w*5;return B*(.16+.34*Math.pow(.5+.5*Math.sin(z),1.8))+.025*Math.sin(z*7+O*6)}return B*w*.4+y*.06},h=(C,A,L,w)=>{const O=o(i,C,A),y=o(s,C,A),B=o(r,C,A);let z;return n==="montana"?(z=Ht(Pt.monteA,Pt.monteB,y),z=Ht(z,Pt.pasto,(1-Yt(.1,.42,L))*.85),z=Ht(z,Pt.nieve,Yt(.95,1.35,L+B*.5-w*.12))):n==="arcilla"?(z=Ht(Pt.arcA,Pt.arcB,.5+.5*Math.sin(L*34+O*3)),z=Ht(z,Pt.arcC,Yt(1,2.6,w)*.75),z=Ht(z,Pt.arcD,Yt(.6,.9,y)*.5)):n==="pradera"?(z=Ht(Pt.pastoC,Pt.pastoB,y),z=Ht(z,Pt.pasto,Yt(.55,.85,O)*.8)):n==="campo"?z=Ht(Pt.tierra,Pt.trigo,Yt(0,.09,L)*.8):n==="desierto"?z=Ht(Pt.arenaB,Pt.arena,Yt(.1,.6,y)):z=Ht(Pt.musgo,Pt.musgoB,y),z.map(Z=>Z*(.82+B*.36))},g=(t?24:28)*(n==="montana"||n==="arcilla"?1:n==="campo"?.875:.5),b=[0,d(0,0),0],m=[],p=C=>C?1+3*C*(C-1):0;for(let C=1;C<=g;C++)for(let A=0;A<6*C;A++){const L=Math.floor(A/C),w=A%C/C,O=Math.PI/6+L*Math.PI/3,y=O+Math.PI/3,B=f*C/g,z=B*(Math.cos(O)*(1-w)+Math.cos(y)*w),Z=B*(Math.sin(O)*(1-w)+Math.sin(y)*w);b.push(z,C===g?0:d(z,Z),Z);const ie=p(C),he=ie+(A+1)%(6*C),G=L*(C-1)+A%C,k=se=>C===1?0:p(C-1)+se%(6*(C-1));m.push(ie+A,k(G),he),A%C!==C-1&&m.push(he,k(G),k(G+1))}const x=new Nt;x.setAttribute("position",new ft(b,3)),x.setIndex(m),x.computeVertexNormals();const P=[],v=x.attributes.normal;for(let C=0;C<b.length/3;C++){const A=Math.max(.2,v.getY(C));P.push(...h(b[C*3],b[C*3+2],b[C*3+1],Math.sqrt(1-A*A)/A))}x.setAttribute("color",new ft(P,3));const I=x.toNonIndexed();n==="montana"&&I.computeVertexNormals();const S=new zo,_=new zo;(n==="montana"||n==="arcilla"?S:_).raw(I);const M=(C,A,L=.42,w=t?2:1.62)=>{const O=[];for(let y=0;y<C*30&&O.length<C;y++){const B=(a()*2-1)*Wt,z=(a()*2-1)*Wt;Ba(B,z)>L&&Math.hypot(B,z)>w&&!O.some(Z=>Math.hypot(Z[0]-B,Z[1]-z)<A)&&O.push([B,z])}return O},D=(C,A)=>M(C,.3,.3).forEach(([L,w])=>{const O=.05+a()*.13;S.add(Bo,rn(A).map(y=>y*(.7+a()*.5)),Wn(L,d(L,w)+O*.2,w,O,a()*6))}),T=(C,A,L)=>{const w=Ht(rn("#1c3a1f"),rn("#4c6b2c"),a()),O=d(C,A),y=a()*6,B=(a()-.5)*.1;for(const[z,Z]of Iv)S.add(z,ie=>w.map(he=>he*(.45+ie*1.05)),Wn(C,O,A,L,y+Z*5,L,B,B))},N=(C,A,L,w)=>{const O=rn(w);for(let y=0;y<3;y++)S.add(Bo,B=>O.map(z=>z*(.5+B*.7)),Wn(C+(a()-.5)*L,d(C,A)+L*.4,A+(a()-.5)*L,L*(.6+a()*.4),a()*6))};if(n==="bosque"&&(M(t?62:72,.36).forEach(([C,A])=>T(C,A,(.62+a()*.55)*(1-.3*Yt(0,1.8,A)*Yt(2.6,1.2,Math.abs(C))))),D(8,"#77736a")),n==="montana"&&(M(9,.4,.3).forEach(([C,A])=>d(C,A)<.55&&T(C,A,.4+a()*.2)),D(14,"#8f897f")),n==="pradera"&&(M(6,1.05,.75,1.8).forEach(([C,A])=>{Nv(S,Wn(C,d(C,A),A,1.2,a()*6))}),M(12,.6).forEach(([C,A])=>N(C,A,.1+a()*.12,"#46602a")),D(9,"#9b958a")),n==="campo"){const C=Tv/11,A=rn("#b98528"),L=rn("#efc869");for(let w=-8;w<=8;w++)for(let O=-4.2;O<4.2;O+=t?.18:.165){const y=w*C+C/4+(a()-.5)*.16,B=O+(a()-.5)*.1,z=y*c-B*u,Z=y*u+B*c;if(Ba(z,Z)<.42||Math.hypot(z,Z)<1.6)continue;const ie=Ht(A,L,a());_.add(Lv,he=>ie.map(G=>G*(.42+he*.75)),Wn(z,d(z,Z),Z,1,a()*6,.8+a()*.5,(a()-.5)*.4,(a()-.5)*.4))}}return n==="arcilla"&&(M(2,2,1.1,2.1).forEach(([C,A])=>{const L=Wn(C,d(C,A),A,1.15,a()*3);for(let w=0;w<4;w++)for(let O=0;O<3;O++)for(let y=0;y<2;y++)(w<3||O)&&S.add(Dv,Ht(rn("#a4492c"),rn("#d47a50"),a()),L.clone().multiply(Wn((O-1)*.26,.045+w*.095,(y-.5)*.14,1,(a()-.5)*.12)))}),D(26,"#a5522f"),M(5,.6).forEach(([C,A])=>N(C,A,.08+a()*.06,"#6d6a34"))),n==="desierto"&&(D(20,"#a98a62"),M(6,.8).forEach(([C,A])=>N(C,A,.08+a()*.07,"#7d7a48"))),[S.geometry(),_.geometry()]}function dh(n,e,t,i,s=["#d9b27a","#a9793f"]){const r=Li(i);n.fillStyle=s[0],n.fillRect(0,0,e,t),n.strokeStyle=s[1];for(let a=0;a<90;a++){const o=r()*t;n.globalAlpha=.05+r()*.2,n.lineWidth=.7+r()*3.4,n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(e*.3,o+(r()-.5)*26,e*.7,o+(r()-.5)*26,e,o+(r()-.5)*20),n.stroke()}n.globalAlpha=1}const Ov=(n,e)=>er(256,256,t=>{dh(t,256,256,n*7),t.fillStyle=n===6||n===8?"#9c1f16":"#2a1a10",t.textAlign="center",t.font=`700 138px ${e}`,t.fillText(n,128,158);const i=ns(n);for(let s=0;s<i;s++)t.beginPath(),t.arc(128+(s-(i-1)/2)*20,192,6.5,0,7),t.fill()}),Fv=(n,e)=>er(256,256,t=>{dh(t,256,256,n.length*5,["#c99d63","#7f5528"]),t.strokeStyle="#4a2c16",t.lineWidth=7,t.beginPath(),t.arc(128,128,112,0,7),t.stroke(),t.fillStyle="#2a1a10",t.textAlign="center",n==="3:1"?(t.font=`700 96px ${e}`,t.fillText("3:1",128,160)):(ex(t,n,128,98,92),t.fillStyle="#2a1a10",t.textAlign="center",t.font=`700 60px ${e}`,t.fillText("2:1",128,208))});async function zv(n,{parts:{set:e,board:t},small:i,font:s,breathe:r}){const a=Qt({vertexColors:!0}),o=Qt({color:"#b79b6a"}),l=v=>(v.castShadow=v.receiveShadow=!0,v);for(const[v,I]of e.tiles.entries())I.children[0].material=[o,I.children[0].material[1]],Uv(I.userData.tile.type,300+v*13,i).forEach((S,_)=>{if(!S)return;const M=l(new nt(S,a));M.castShadow=!_,M.raycast=()=>{},M.position.y=kc+.012,I.add(M)}),await r(v/e.tiles.length);const c=Wt*5.5,u=fi("agua"),f=fi("agua-relieve");f.colorSpace=An;for(const v of[u,f])v.repeat.set(1/(2*c),1/(2*c)),v.offset.set(.5,.5);const d=new wi({map:u,bumpMap:f,bumpScale:1.6,roughness:.2}),h=Qt({color:"#7a5a38"});n.children.slice(0,6).forEach(v=>v.material=[d,h]);const g=Qt({color:"#a87a45"}),b={},m=(v,I)=>b[v]??=Qt({map:I()});for(const v of e.tokens){const I=v.userData.info.n;v.material=[g,m(I,()=>Ov(I,s)),g]}for(const v of n.children)if(v.userData.info?.kind==="port"){const I=v.userData.info.port;v.material=[g,m(I,()=>Fv(I,s)),g]}const p=new zo,x=new hn(.62,.07,.17),P=Li(9);for(const v of t.ports)for(const I of[v.a,v.b]){const S=I.x-v.x,_=I.z-v.z,M=Math.hypot(S,_),D=Math.atan2(S,_);for(let T=1.1;T<M-.3;T+=.225)p.add(x,Ht(rn("#6b4526"),rn("#a77a48"),P()),Wn(v.x+S*T/M,kc+.08,v.z+_*T/M,1,D+(P()-.5)*.09))}n.add(l(new nt(p.geometry(),a))),e.pool.forEach(v=>{const I=v.road[0].material,S={};I.color.getHSL(S);const _=new wi({color:new $e().setHSL(S.h,Math.min(1,S.s*1.15),S.l*.8),roughness:.42,bumpMap:I.bumpMap,bumpScale:.6});for(const M of Object.values(v))for(const D of M)D.material=_}),e.robber.material=new wi({color:"#17181a",roughness:.32,bumpMap:e.robber.material.bumpMap,bumpScale:.5})}function Bv(n,e){const t=new Pn,i=(l,c,u,f,d,h=!0)=>{const g=new nt(l,c);return g.position.set(u,f,d),g.castShadow=h,g.receiveShadow=!0,t.add(g),g},[s,r]=e==="catan"?[31,-19]:[25,-15],a=l=>new Io({transparent:!0,clearcoat:1,...l});i(new hi(3.7,3.7,.22,48),Qt({color:"#8d6a43"}),s,.11,r),i(new hi(2.55,2.3,4.2,40),new wi({color:"#4a1c06",emissive:"#5a1d04",emissiveIntensity:.55,roughness:.12}),s,2.85,r);const o=[[0,0],[2.5,0],[2.62,.2],[2.98,8],[2.84,8.05],[2.46,.7],[0,.6]].map(l=>new _e(...l));i(new Qr(o,48),a({color:"#cfd8d4",roughness:.04,opacity:.13,side:Tn,depthWrite:!1}),s,.22,r,!1);for(const[l,c,u,f]of[[.7,4.75,.4,.4],[-.9,4.9,-.5,1.1],[.2,4.6,-1.2,2]])i(new hn(1.35,1.35,1.35),a({color:"#d9a878",roughness:.1,opacity:.5}),s+l,c,r+u,!1).rotation.set(f,f*2,f/2);if(e==="truco"){const l=er(512,320,f=>{f.fillStyle="#1d4a45",f.fillRect(0,0,512,320),f.strokeStyle=f.fillStyle="#ecd9ae",f.lineWidth=9,f.strokeRect(22,22,468,276);for(let d=0;d<5;d++)f.save(),f.translate(256+(d-2)*64,160),f.rotate((d-2)*.12),f.fillRect(-7,-58,14,150),f.beginPath(),f.ellipse(0,-72,15,23,0,0,7),f.fill(),f.restore()}),c=Qt({color:"#5a3a26"}),u=Qt({map:l});i(new hn(6.4,1.6,4),[c,c,u,u,c,c],-42,.8,5).rotation.y=.35}n.add(t)}async function kv(n,e){e.game==="catan"&&await zv(n,e),Bv(n,e.game)}const Yn=()=>innerWidth<=760&&innerHeight>innerWidth;let Vc=null;const Gv=matchMedia("(prefers-reduced-motion: reduce)").matches,Hv={catan:[[-13,25,40],[-1.5,0,3.5]],truco:[[-11,27,42],[0,.8,11.5]]},Vv=26,Wv=1.25,Xv="Titulo";let nn,Wc=!0;const Zt={play(n){Vc=n},wood:n=>[n?"madera-c":"madera-g"],scene({scene:n,renderer:e,table:t,small:i}){e.toneMappingExposure=1.12,n.background=new $e("#123a38"),n.environmentIntensity=.44;const[s]=Zt.wood(i).map(fi);s.wrapS=s.wrapT=Hr,s.repeat.set(3.23,3.23),s.anisotropy=4,t.scale.set(1.9,1,1.9),t.material=new If({map:s,specular:"#5a4a38",shininess:22}),t.material.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <specularmap_fragment>","float specularStrength = clamp( 0.3 + diffuseColor.g * 1.6, 0.0, 0.75 );")},t.renderOrder=10,nn=new Ff("#ffe6c4",23e3,0,.82,1,2),nn.position.set(-13,66,-15),nn.castShadow=!0,nn.shadow.mapSize.setScalar(1024),nn.shadow.radius=1.3,nn.shadow.bias=-4e-4,nn.shadow.normalBias=.12,Object.assign(nn.shadow.camera,{near:20,far:140}),n.add(nn,nn.target)},shot(n){const e=innerWidth>760;return Yn()&&n.m?n.m:{...n,phi:Math.min(1,(n.phi??.5)+(e?.2:.02)),w:n.w*(e?.8:.96),h:n.h*(e?.8:1)}},lamp:()=>nn.target.position,light(n,e){nn.target.position.set(n,0,e),nn.position.set(n-13,66,e-15)},pieces:(n,e)=>kv(n,{...e,font:Xv}),ms:n=>{const e=Wc;return Wc=!1,e?1700:n},enter({camera:n,controls:e}){const[t,i]=Hv[Vc];n.position.set(...t),e.target.set(...i)},zoom({camera:n,tween:e,applyOffset:t}){const i=n.fov,s=Math.tan(Vv*Math.PI/360)*Math.min(1,Wv/(innerWidth/innerHeight)),r=Math.atan(s)*360/Math.PI,a=o=>{const l=o<.5?8*o**4:1-Math.pow(-2*o+2,4)/2;n.fov=r+(i-r)*l,t()};return a(0),()=>e(1700,a,0,!1)}};if(!Gv){const n=(e,t)=>new MutationObserver(()=>e.animate([{opacity:0,transform:"translateY(.7em)"},{opacity:1,transform:"none"}],{duration:520,delay:t,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})).observe(e,{childList:!0});n(document.querySelector("#title"),0),n(document.querySelector("#say"),70)}const sn=n=>document.querySelector(n),qi=n=>new Promise(e=>setTimeout(e,n));function fh({game:n,tutorial:e,stage:t,shoot:i,setTags:s,setFree:r}){const{steps:a,stateAt:o}=e,l=n.chapters,c={get:()=>{try{return+localStorage.getItem(n.key)||0}catch{return 0}},set:K=>{try{localStorage.setItem(n.key,K)}catch{}}},u=sn("#lesson"),f=sn("#title"),d=sn("#say"),h=sn("#choices"),g=sn("#next"),b=sn("#back"),m=sn("#chapter"),p=sn("#score"),x=sn("#index"),P=sn("#phase"),v=sn(".track"),I=new Set;let S=-1,_=0,M="home",D=null,T=0;const N=(K,H)=>i(D=K,H);function C(K,H=""){d.replaceChildren(...K.split("*").map((W,J)=>J%2?Object.assign(document.createElement("b"),{textContent:W}):W)),d.dataset.tone=H}function A(K,H,W){const J=document.createElement("button");J.textContent=K,J.className=W?"main":"option",J.addEventListener("click",()=>H(J)),h.append(J)}function L(K){u.classList.toggle("indexing",K),m.setAttribute("aria-expanded",K)}function w(K){const H=n.score(a[S],K);p.hidden=!H,p.textContent=H}function O(){r(!1),_++,S=-1,M="home",u.hidden=!1,u.className="home",L(!1),f.textContent=n.name,C(n.intro),h.replaceChildren();const K=Math.min(c.get(),a.length-1),H=K>0&&K<a.length-1;H&&A(`Seguir desde “${l[a[K].ch]}”`,()=>ce(K),!0),A(H?"Empezar de nuevo":"Empezar",B,!H),A(n.free.label,z),A("Elegir otro juego",()=>{const W=new URL(location.href);W.searchParams.delete("juego"),location.href=W}),s([]),t.raise(),t.apply(e.showcase()),N(n.home,1500)}const y=K=>Yn()&&K?.show?K.show.at(-1):K?.shot;function B(){I.clear(),ce(0)}function z(){if(n.free.go!==void 0)return ce(n.free.go);_++,u.hidden=!0,M="free",r(!0)}async function Z(K,H,{src:W,who:J,ms:re,hold:de=1300}={}){return s([]),D!==t.dice.shot&&(N(t.dice.shot,750),await qi(520),H!==_)||(await t.roll(K,"center",{src:W,ms:re}),H!==_)||(s([t.dice.sum(K,J)]),await qi(de),H!==_)?!1:(s([]),!0)}async function ie(K,H,W){let J=[];for(const re of K){if(re.m&&Yn()&&(N(re.m,750),await qi(420),W!==_)||re.roll&&!await Z(re.roll,W,{src:re.src,who:re.who,ms:950,hold:850}))return!1;if(re.do?.(H),t.apply(H),re.alone&&(J=[]),re.tag&&J.push(re.tag),w(H),!re.roll&&(s(J),await qi(re.ms||1100),W!==_))return!1}return(K.some(re=>re.roll)||Yn()&&K.some(re=>re.m))&&N(a[S].shot,900),K.some(re=>re.roll)&&s(J),!0}const he=K=>{K.classList.remove("nope"),K.offsetWidth,K.classList.add("nope")},G=K=>K.reduce((H,W)=>[...W.alone?[]:H,...W.tag?[W.tag]:[]],[]),k=K=>s(K.map(H=>({...H,onTap:W=>{if(H.good)return ue();he(W),C(H.no,"hint")}})));function se(K){let H=[];const W=()=>s(K.map(J=>{const re=H.indexOf(J);return{...J,mark:re<0?"":`${re+1}`,name:re<0?J.name:`${J.name}, puesta en el lugar ${re+1}. Tocá para sacarla`,onTap:()=>{if(re>=0)return H=H.filter(Ie=>Ie!==J),C("La sacaste. Elegí de nuevo."),W();if(H.push(J),H.length<K.length)return C(`Van ${H.length} de ${K.length}. Si te equivocaste, tocá la carta otra vez para sacarla.`),W();const de=K.findIndex((Ie,we)=>H[we]!==Ie);if(de<0)return ue();H=H.slice(0,de),C(`${de===0?"La primera no es esa":de===1?"La primera está bien, la segunda no":"Las dos primeras están bien, la tercera no"}: hay una más fuerte. Seguí desde ahí.`,"hint"),W()}}}).sort((J,re)=>J.pos.z-re.pos.z||J.pos.x-re.pos.x));W()}function pe(K,H){const W=new Set,J=K.collect.filter(de=>!de.no).length,re=()=>s(K.collect.map(de=>({...de,mark:W.has(de)?"✓":"",onTap:Ie=>{if(de.no)return he(Ie),C(de.no,"hint");if(W.delete(de))return de.res&&(H.hand.splice(H.hand.lastIndexOf(de.res),1),t.apply(H)),C("La sacaste. Tocá de nuevo para elegirla."),re();if(W.add(de),de.res&&(H.hand.push(de.res),t.apply(H,{from:{[de.res]:de.pos}})),W.size===J)return ue();C(de.say,"good"),re()}})));re()}function ye(K,H){const W=K.need&&[...K.need],J=[],re=()=>{const Ie=J.pop();W?.push(Ie),H.hand.push(Ie),t.apply(H),C(J.length?K.more(W?W.length:K.count-J.length):a[S].text),de()},de=()=>{h.replaceChildren(),J.length&&A("Devolver la última",re),s(t.handSpots().map(Ie=>({pos:Ie.pos,name:`Carta de ${n.cardName(Ie.res)}`,onTap:we=>{if(W&&!W.includes(Ie.res))return he(we),C(K.no,"hint");W?.splice(W.indexOf(Ie.res),1),H.hand.splice(H.hand.indexOf(Ie.res),1),J.push(Ie.res);const Ne=W?W.length:K.count-J.length;if(Ne)return t.apply(H),C(K.more(Ne),"good"),de();if(K.picked=J,!K.spots)return ue();h.replaceChildren(),t.apply(H),N(K.shot),C(K.then,"good"),k(K.spots)}})))};de()}async function ce(K){const H=++_,W=a[K],J=I.has(K),re=K===S+1;S=K,M="step",T=0,c.set(K),u.className="",L(!1),m.querySelector("span").textContent=l[W.ch],sn("#bar").style.scale=`${(K+1)/a.length} 1`,v.setAttribute("aria-valuenow",K+1),f.textContent=W.title,h.replaceChildren(),J&&W.task?C(W.task.ok,"good"):C(W.text||"Elegí una respuesta.");const de=(W.task||W.quiz)&&!J;g.disabled=!1,g.hidden=!!W.end,g.textContent=W.task&&!J?W.task.button||"Mostrame":"Seguir",g.classList.toggle("quiet",!!de&&!W.task?.button),W.quiz?.forEach(([Ne,ke,Ke])=>A(Ne,X=>{for(const ut of h.children)delete ut.dataset.state;X.dataset.state=ke?"right":"wrong",C(Ke,ke?"good":"hint"),ke&&(I.add(K),g.classList.remove("quiet"))})),J||W.task?.options?.forEach(([Ne,ke,Ke])=>A(Ne,X=>{if(ke)return ue();X.dataset.state="wrong",C(Ke,"hint")})),W.end&&(A(n.free.label,z,!0),A("Repetir el tutorial",B));const Ie=o(K,J);w(Ie),s([]);const we=W.roll&&re;if(we||N(J&&y(W.task)||W.shot),P.hidden=W.phase===void 0,[...P.children].forEach((Ne,ke)=>{const Ke=W.phase===ke||W.phase==="all";Ne.classList.toggle("on",Ke),W.phase===ke?Ne.setAttribute("aria-current","step"):Ne.removeAttribute("aria-current")}),we){if(!await Z(W.roll,H))return;N(W.shot)}if(W.turns&&re){const Ne=()=>e.beforeTurns?e.beforeTurns(K):o(K-1,!0);if(t.raise(),t.apply(Ne()),n.wait&&await new Promise(ke=>setTimeout(ke,n.wait)),H!==_||!await ie(W.turns,Ne(),H)||!W.task)return}t.raise(W.raise||J&&W.task?.raise||[]),t.apply(Ie,{from:W.from}),W.cheer&&setTimeout(()=>H===_&&t.cheer(),1100),W.task?.sequence&&!J?se(W.task.sequence):W.task?.collect&&!J?pe(W.task,Ie):(W.task?.need||W.task?.count)&&!J?ye(W.task,Ie):W.task?.spots&&!J?k(W.task.spots):W.look?s(W.look.map(Ne=>({...Ne,onTap:ke=>{const Ke=ke.classList.contains("on");if(document.querySelectorAll(".spot.on").forEach(X=>X.classList.remove("on")),Ne.shot&&N(Ke?W.shot:Ne.shot,700),Ke)return C(W.text);ke.classList.add("on"),C(`${Ne.say}${Ne.shot?" Tocala de nuevo para ver las demás.":""}`)}}))):J&&W.task?.tags?s(W.task.tags):J&&W.task?.turns?s(G(W.task.turns)):W.tags?s(W.tags):W.turns&&s(G(W.turns))}async function be(K){const H=++_,{tour:W}=a[S].task,J=W[K],re=o(S,!1),de=document.activeElement===g;T=K+1,J.set(re),t.apply(re),s(J.tags),C(`${K+1} de ${W.length}. ${J.say}`),J.shot&&D!==J.shot&&N(J.shot),g.textContent=J.next,g.disabled=!0,await qi(1700),H===_&&(g.disabled=!1,de&&g.focus({preventScroll:!0}))}async function ue(){const K=S,H=a[K].task,W=++_;if(I.add(K),s([]),h.replaceChildren(),H.roll){if(g.disabled=!0,!await Z(H.roll,W))return;g.disabled=!1}if(H.turns){if(g.disabled=!0,!await ie(H.turns,o(K,!1),W))return;g.disabled=!1}const J=o(K,!0),re=Yn()&&H.show;if(t.raise(H.raise||[]),re){if(C(H.ok,"good"),re.length>1&&(N(re[0],800),t.apply({...J,hand:o(K,!1).hand}),g.textContent="Seguir",g.classList.remove("quiet"),await qi(1900),W!==_))return;N(re.at(-1),900)}else{const de=H.shot||H.roll&&a[K].shot;de&&D!==de&&N(de)}t.apply(J,{from:H.from}),H.tags&&s(H.tags),C(H.ok,"good"),w(J),g.textContent="Seguir",g.classList.remove("quiet"),g.focus({preventScroll:!0})}function ae(){if(M!=="step"||g.disabled)return;const{task:K}=a[S];K&&!I.has(S)?K.tour&&T<K.tour.length?be(T):ue():S<a.length-1&&ce(S+1)}const me=()=>{if(T&&!I.has(S))return T>1?be(T-2):ce(S);S>0?ce(S-1):O()};return g.addEventListener("click",ae),b.addEventListener("click",me),sn("#exit").addEventListener("click",O),m.addEventListener("click",()=>L(!u.classList.contains("indexing"))),l.forEach((K,H)=>{const W=document.createElement("button");W.textContent=K,W.addEventListener("click",()=>ce(a.findIndex(J=>J.ch===H))),x.append(W)}),v.setAttribute("aria-valuemax",a.length),{home:O,go:ce,forward:ae,at:()=>M==="step"?S:-1,reframe:()=>D&&i(D,1),key(K){M!=="step"||K.altKey||K.ctrlKey||K.metaKey||(K.key==="ArrowRight"?ae():K.key==="ArrowLeft"?me():K.key==="Escape"&&L(!1))}}}const qv={bosque:["Bosque","madera"],arcilla:["Colinas","ladrillos"],pradera:["Pradera","ovejas"],campo:["Campo","trigo"],montana:["Montaña","rocas"]},Xc={madera:"maderas",arcilla:"ladrillos",lana:"ovejas",trigo:"trigos",mineral:"rocas"},Ha=["turquesa","coral","ciruela","mostaza"],qc=n=>6-Math.abs(7-n);function Yv(n){switch(n.kind){case"tile":{if(n.type==="desierto")return["Desierto","No da nada y no lleva número. El ladrón empieza la partida acá."];const[e,t]=qv[n.type];return[e,`Da ${t}. Produce cuando los dados suman ${n.n}.`]}case"token":return[`Número ${n.n}`,`Si los dados suman ${n.n}, este terreno produce. Pasa ${qc(n.n)} de cada 36 tiradas${qc(n.n)===1?"":", y los puntitos te lo recuerdan"}.`];case"town":return["Casa",`Vale 1 punto. Se apoya en una esquina y recibe 1 recurso de cada terreno que toca. Esta es del jugador ${Ha[n.player]}.`];case"city":return["Ciudad",`Vale 2 puntos y recibe 2 recursos en vez de 1. Se construye reemplazando una casa. Esta es del jugador ${Ha[n.player]}.`];case"road":return["Camino",`Va en el borde entre dos esquinas y te deja llegar a lugares nuevos. Este es del jugador ${Ha[n.player]}.`];case"robber":return["Ladrón","El terreno donde está parado no produce. Se mueve cuando los dados suman 7."];case"port":return["Puerto",n.port==="3:1"?"Con una casa o ciudad en este puerto, cambiás 3 recursos iguales por 1 a elección.":`Con una casa o ciudad en este puerto, cambiás 2 ${Xc[n.port]} por 1 recurso a elección.`];case"deck":return[`Mazo de ${Xc[n.res]}`,"De acá salen las cartas que dan los terrenos, y acá vuelven cuando construís."];case"dev":return["Cartas de desarrollo","Se compran boca abajo. Cada una cuesta 1 roca, 1 oveja y 1 trigo."];case"cost":return["Tabla de costos","Qué recursos pagás para construir cada cosa. Conviene tenerla siempre a la vista."];case"award":return n.which==="road"?["Camino más largo","Vale 2 puntos. Es de quien tenga la ruta continua más larga, con 5 caminos como mínimo."]:["Ejército más grande","Vale 2 puntos. Es de quien haya jugado más caballeros, con 3 como mínimo."];case"hand":return["Tu mano","Los recursos que juntaste. En la partida real no se los mostrás a nadie."];case"dice":return["Dados","Cada turno empieza tirando los dos. La suma dice qué terrenos producen, para todos los jugadores."]}}const yn=n=>document.querySelector(n),Yi=n=>document.querySelectorAll(n),Yc=n=>new Promise(e=>setTimeout(e,n));function $v({set:n,stage:e,board:t,camera:i,controls:s,tween:r,shoot:a,canvas:o,flying:l}){const c=new $u,u=new _e,f=new mi,d=yn("#panel");let h=null,g=null,b=!1,m=null,p=null,x=!1,P=-1e3;const v={mesa:()=>({x:0,z:4,w:96,h:84,phi:.67,th:-.16,m:{x:0,z:1,w:43,h:44,phi:.45}}),arriba:()=>({x:0,z:0,w:52,h:48,phi:.02,m:{x:0,z:0,w:41,h:40,phi:.02}}),ras:()=>({x:0,z:1,w:24,h:16,phi:1.4,th:-.35})};function I(A,L){return Yi("[data-view]").forEach(w=>w.setAttribute("aria-pressed",w.dataset.view===A)),a(v[A](),L)}function S(A){u.set(A.clientX/innerWidth*2-1,-(A.clientY/innerHeight)*2+1),c.setFromCamera(u,i);let L=c.intersectObject(n.root,!0).find(w=>w.object.visible)?.object;for(;L&&!L.userData.info;)L=L.parent;return L||null}function _(A,L){A.userData.info.kind==="tile"&&(A=A.parent);const w=A.userData,O=w.liftId=(w.liftId||0)+1;w.baseY??=A.position.y;const y=A.position.y,B=w.baseY+L;r(280,z=>{w.liftId===O&&(A.position.y=y+(B-y)*(1-Math.pow(1-z,4)))})}const M=A=>A&&A.userData.info.kind!=="dice";function D(A){A!==g&&(M(g)&&g!==h&&_(g,0),g=A,M(A)&&A!==h&&_(A,.18),o.style.cursor=A?"pointer":"grab")}function T(){M(h)&&_(h,0),h=null,d.hidden=!0,Yi("[data-piece]").forEach(A=>A.setAttribute("aria-pressed","false"))}function N(A){h!==A&&T(),h=A,M(A)&&_(A,.45);const L=A.userData.info,[w,O]=Yv(L);yn("#panel h2").textContent=w,yn("#panel p").textContent=O,yn("#roll").hidden=L.kind!=="dice",d.hidden=!1,Yi("[data-piece]").forEach(ie=>ie.setAttribute("aria-pressed",ie.dataset.piece.split(" ").includes(L.kind))),Yi("[data-view]").forEach(ie=>ie.setAttribute("aria-pressed","false")),f.setFromObject(A);const y=f.getCenter(new q),B=f.getSize(new q).length(),z=Math.max(12,B*(Yn()?1.5:2.2)),Z=!["town","city","road","robber","dice"].includes(L.kind);a({x:y.x,z:y.z+(Yn()?z*.2:0),w:z,h:z,phi:Z?.62:.98,th:Ei.clamp(s.getAzimuthalAngle(),-.6,.6)})}const C=()=>b&&h?.userData.info.kind==="dice";return o.addEventListener("pointerdown",A=>m={x:A.clientX,y:A.clientY}),o.addEventListener("pointerup",A=>{if(!b||!m||Math.hypot(A.clientX-m.x,A.clientY-m.y)>7||l()||A.timeStamp-P<450)return;P=A.timeStamp;const L=S(A),w=h;if(L&&L!==w)return N(L);T(),w&&I("mesa")}),o.addEventListener("pointermove",A=>{p=b&&A.pointerType==="mouse"&&!A.buttons?A:null}),o.addEventListener("pointerleave",()=>{p=null,D(null)}),yn("#close").addEventListener("click",()=>{T(),I("mesa")}),Yi("[data-view]").forEach(A=>A.addEventListener("click",()=>{T(),I(A.dataset.view)})),Yi("[data-piece]").forEach(A=>A.addEventListener("click",()=>{const L=A.dataset.piece.split(" "),w=n.picks.filter(O=>O.visible&&L.includes(O.userData.info.kind)).sort((O,y)=>!!y.userData.busy-!!O.userData.busy);N(w[(w.indexOf(h)+1)%w.length])})),yn("#roll").addEventListener("click",async()=>{if(x)return;x=!0,yn("#roll").disabled=!0;const A=[0,1].map(()=>1+Math.floor(Math.random()*6)),L=A[0]+A[1];await e.roll(A,"side");const w=t.tiles.filter(O=>O.n===L);C()&&(yn("#panel h2").textContent=`Salió ${L}`,yn("#panel p").textContent=L===7?"Con 7 no produce nadie: se mueve el ladrón.":`${w.length===1?"Produce 1 terreno":`Producen ${w.length} terrenos`} con el número ${L}.`,await Yc(1300),C()&&(await I("arriba"),e.raise(w),await Yc(1800),b&&e.raise())),x=!1,yn("#roll").disabled=!1}),{view:I,on:()=>b,enable(A){T(),D(null),b=A},tick(){p&&!l()&&(D(S(p)),p=null)},reframe(){h||I("mesa",1)},key(A){A.key==="Escape"&&!d.hidden&&(T(),I("mesa"))}}}const Zv={madera:"madera",arcilla:"ladrillo",lana:"oveja",trigo:"trigo",mineral:"roca",dev:"desarrollo"},ph=["agua","agua-relieve",...["madera","arcilla","lana","trigo","mineral","dorso","caballero","punto","caminos","abundancia","monopolio"].map(n=>`carta-${n}`),"premio-road","premio-army","costos-0","costos-1","costos-2","costos-3"];function Kv(n){const e=Q_(2026);return{board:e,set:_v(e,n)}}function Jv({scene:n,tween:e,shoot:t,setTags:i,small:s,shades:r,built:a,...o}){document.title="Catán en 3D · Isla Seis";const{board:l,set:c}=a;n.add(c.root);const u=Sv({set:c,tween:e,shades:r,small:s}),f=wv(l,s),d=$v({set:c,stage:u,board:l,tween:e,shoot:t,...o});function h(m){d.enable(m),document.body.classList.toggle("free",m),m&&(i([]),u.raise(),u.apply(f.showcase()),d.view("mesa"))}const b=fh({game:{chapters:Ev,key:"isla-seis-paso-3",name:"Catán",intro:"Aprendé a jugar a Catán en unos minutos, con una partida guiada en esta mesa. Proyecto no oficial, con arte propio.",home:{x:0,z:1,w:52,h:50,phi:.72,th:-.22,m:{x:0,z:0,w:42,h:38,phi:.55,th:-.12}},free:{label:"Explorar la mesa"},cardName:m=>Zv[m],score(m,p){const x=f.points(p);return m.points?x===1?"1 punto":`${x} puntos`:""}},tutorial:f,stage:u,shoot:t,setTags:i,setFree:h});return document.querySelector("#learn").addEventListener("click",()=>b.home()),{guide:b,explorer:d,set:c,board:l,tutorial:f}}const ko=5.6,$c=ko*(640/416),Qv=n=>1-Math.pow(1-n,3),mh=[-6.6,0,6.6],Ks={near:8,far:15.8},Ln={x:-29,z:[6.2,-6.2]};function jv({tween:n,wake:e,shades:t}){const i=new Pn,s=new Map,r=o("dorso"),a=Qt({color:"#e4dcc6"});function o(he,G){const k=fi(`truco-${he}`),se=Qt({color:"#f3ead6"});k.repeat.set(1/ko,1/$c),k.offset.set(.5,.5);const pe=()=>{se.map=k,se.needsUpdate=!0,e()};return k.userData.done?pe():(se.map=G||null,k.userData.ready.then(pe,()=>{})),se}const l=new Ws,c=.36,u=ko/2,f=$c/2;l.moveTo(u,f-c),l.absarc(u-c,f-c,c,0,Math.PI/2),l.absarc(-u+c,f-c,c,Math.PI/2,Math.PI),l.absarc(-u+c,-f+c,c,Math.PI,Math.PI*1.5),l.absarc(u-c,-f+c,c,Math.PI*1.5,Math.PI*2);const d=new ol(l,6),h=.05,g=d.toNonIndexed().rotateX(-Math.PI/2).translate(0,h/2+.004,0),b=d.toNonIndexed().rotateX(-Math.PI/2).rotateZ(Math.PI).translate(0,-h/2-.004,0),m=new ls(l,{depth:h,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).translate(0,-h/2,0),p=m.groups[1],x=new Nt;for(const he of["position","normal","uv"]){const G=m.attributes[he];x.setAttribute(he,new un(G.array.slice(p.start*G.itemSize,(p.start+p.count)*G.itemSize),G.itemSize))}const P=Fo([g,b,x],!0),v={x:24,z:0,ry:.12},I={x:v.x,y:1.2,z:v.z,rx:0,ry:v.ry,rz:Math.PI};function S(he){if(s.has(he))return s.get(he);const G=new nt(P,[he[0]==="?"?r:o(he,r.map),r,a]);return G.castShadow=G.receiveShadow=!0,G.rotation.order="YXZ",G.visible=!1,G.userData.cur={...I},_(G,I),i.add(G),s.set(he,G),G}function _(he,G){he.position.set(G.x,G.y,G.z),he.rotation.set(G.rx,G.ry,G.rz),he.userData.cur=G}const M=["x","y","z","rx","ry","rz"];function D(he,G,{ms:k=620,delay:se=0,arc:pe=4,hide:ye}={}){const ce=he.userData,be=ce.moveId=(ce.moveId||0)+1,ue={...ce.cur},ae=Math.hypot(G.x-ue.x,G.z-ue.z),me=Math.abs(G.rz-ue.rz)>1;if(M.every(H=>Math.abs(ue[H]-G[H])<.004)){ye&&(he.visible=!1),t.drop(he);return}const K=me?Math.max(3.4,pe):Math.min(pe,.3+ae*.2);t.lift(he),n(k,H=>{if(ce.moveId!==be)return;const W=Qv(H),J={};for(const re of M)J[re]=ue[re]+(G[re]-ue[re])*W;J.y+=Math.sin(W*Math.PI)*K,_(he,J),H===1&&(ye&&(he.visible=!1),t.drop(he))},se,"light")}const T=new nt(new ls(l,{depth:1.1,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2),a),N=new nt(P,[r,r,a]);N.position.y=1.13,N.rotation.z=Math.PI;const C=new Pn;C.add(T,N),C.position.set(v.x,0,v.z),C.rotation.y=v.ry,C.traverse(he=>he.castShadow=he.receiveShadow=!0),i.add(C);const A=(he,G)=>{const k=new $e(G),se=he.attributes.position.count;return he.setAttribute("color",new un(new Float32Array([...Array(se)].flatMap(()=>[k.r,k.g,k.b])),3)),he},L=3.1,w=Fo([A(new hn(L,.2,.2),"#e9c78e"),A(new ll(.24,12,8).scale(1.45,1,1).translate(L/2,0,0),"#b92d20")]),O=Qt({vertexColors:!0}),y=[0,1].map(he=>[...Array(30)].map((G,k)=>{const se=Math.floor(k/5),pe=k%5,ye=L/2+.12,ce=Ln.x+(se%3-1)*4.5,be=Ln.z[he]+(se<3?-2.5:2.5),ue=k*37%11/11-.5,[ae,me,K]=[[-ye,0,Math.PI/2],[0,-ye,0],[ye,0,-Math.PI/2],[0,ye,Math.PI],[0,0,Math.PI/4]][pe],H=new nt(w,O);return H.castShadow=H.receiveShadow=!0,H.visible=!1,H.rotation.order="YXZ",H.userData.to={x:ce+ae+ue*.12,y:pe===4?.33:.1,z:be+me,rx:0,ry:K+ue*.07,rz:0},H.userData.off={x:Ln.x-11,y:.2,z:Ln.z[he],rx:0,ry:K+1,rz:0},_(H,H.userData.off),i.add(H),H}));let B=[];const z=(he=[])=>{B=he};function Z(he){const G=new Map,k=ce=>((ce.charCodeAt(0)*31+ce.charCodeAt(ce.length-1)*7)%13/13-.5)*.09,se=(ce,be)=>ce.forEach((ue,ae)=>G.set(ue,be(ae-(ce.length-1)/2))),pe=!he.played.length&&he.rival.length&&!he.solo?Ks.near:Ks.far;se(he.mine,ce=>({x:ce*5.95,y:1.75,z:pe+Math.abs(ce)*.35,rx:.36,ry:-ce*.07,rz:0})),se(he.rival,ce=>he.open?{x:ce*5.95,y:.05,z:.4-pe,rx:0,ry:0,rz:0}:{x:ce*4.4,y:1.8+ce*.2,z:.4-pe,rx:.36,ry:ce*.1,rz:Math.PI}),he.played.forEach(([ce,be,ue])=>G.set(be,{x:mh[ue]+(ce?.5:-.2),y:.04,z:ce?-4.7:4.7,rx:0,ry:k(be),rz:0}));for(const{id:ce,x:be,z:ue,down:ae,lift:me=0}of he.spread)G.set(ce,{x:be,y:.04+me*.07,z:ue,rx:0,ry:ae?k(ce)*2:0,rz:ae?Math.PI:0});for(const ce of B)G.has(ce)&&(G.get(ce).y+=1.5);let ye=0;for(const[ce,be]of G){const ue=S(ce),ae=!ue.userData.on;ue.userData.on=!0,ue.visible=!0,D(ue,be,ae?{ms:720,delay:ye++*110,arc:6}:{ms:560})}for(const[ce,be]of s)!G.has(ce)&&be.userData.on&&(be.userData.on=!1,D(be,I,{hide:!0,ms:480}));y.forEach((ce,be)=>{let ue=0;ce.forEach((ae,me)=>{const K=me<he.score[be];K!==!!ae.userData.on&&(ae.userData.on=K,K?(ae.visible=!0,D(ae,ae.userData.to,{delay:ue++*60,arc:3})):D(ae,ae.userData.off,{hide:!0,ms:400}))})})}function ie(){let he=0;for(const G of s.values())if(G.userData.on){const k=G.userData,se=k.moveId,pe=k.cur.y;t.lift(G),n(1500,ye=>{ye===1&&k.moveId===se&&t.drop(G),k.moveId===se&&(G.position.y=pe+Math.abs(Math.sin(ye*Math.PI*3))*(1-ye)*4)},he++*90,"light")}}return{root:i,stage:{mesh:S,apply:Z,raise:z,cheer:ie,roll:async()=>{}}}}const eM={e:"espada",b:"basto",o:"oro",c:"copa"},Go=n=>parseInt(n,10),Ho=n=>n.at(-1),Vo=[["1e"],["1b"],["7e"],["7o"],["3e","3b","3o","3c"],["2e","2b","2o","2c"],["1o","1c"],["12e","12b","12o","12c"],["11e","11b","11o","11c"],["10e","10b","10o","10c"],["7b","7c"],["6e","6b","6o","6c"],["5e","5b","5o","5c"],["4e","4b","4o","4c"]],Zc=n=>Vo.length-Vo.findIndex(e=>e.includes(n)),tM=(n,e)=>Zc(n)-Zc(e),kr=n=>Go(n)>=10?0:Go(n);function nM(n){let e=Math.max(...n.map(kr));return n.forEach((t,i)=>n.slice(i+1).forEach(s=>{Ho(t)===Ho(s)&&(e=Math.max(e,20+kr(t)+kr(s)))})),e}const iM=n=>20+n.reduce((e,t)=>e+kr(t),0);function sM(n,e="vos"){const t=n.map(([s,r])=>Math.sign(tM(s,r))),i=s=>s>0?"vos":"rival";return t.length<2?null:t[0]===0?t[1]?i(t[1]):t.length<3?null:t[2]?i(t[2]):e:t[1]===0||t[1]===t[0]?i(t[0]):t.length<3?null:t[2]?i(t[2]):i(t[0])}const rM=(n,e)=>n<15&&e<15?"partido":30-Math.max(n,e);function Ms(n){const e=Go(n),t=eM[Ho(n)];return`${e===1?t==="espada"||t==="basto"?"ancho":"ancho falso":e} de ${t}`}const Vn="#2b1a12",Kc="#c9695b",Jc=(n,e="")=>`<g class="ojo ${e}"><ellipse cx="${n}" cy="116" rx="13" ry="9.5" fill="#fffaf0" stroke="${Vn}" stroke-width="3"/><circle cx="${n}" cy="116" r="6" fill="#4a2d1c"/><circle cx="${n+2}" cy="113.5" r="1.9" fill="#fff"/></g>`,Qc=(n,e)=>`<path class="ceja" d="M${n-17*e},100 Q${n},86 ${n+16*e},97" fill="none" stroke="#3a2114" stroke-width="7.5" stroke-linecap="round"/>`,ci=(n,e=4.5)=>`<path d="${n}" fill="none" stroke="#7e2c22" stroke-width="${e}" stroke-linecap="round"/>`,jc=ci("M82,170 Q100,179 118,170",5),eu=n=>`<g transform="translate(${100+23*n} 168) scale(${n} 1)">${ci("M-20,5 Q-2,5 13,-7",6)}${ci("M17,-17 Q25,-7 18,4",3)}</g>`,aM={derecha:eu(-1),izquierda:eu(1),labio:`<g class="bajo"><path d="M86,173 Q100,177 114,173 Q110,182 100,182.5 Q90,182 86,173 Z" fill="${Kc}"/></g>
    <g class="dientes"><path d="M88,168.5 Q100,171 112,168.5 L110.5,173 Q100,176 89.5,173 Z" fill="#fffdf5" stroke="#7e2c22" stroke-width="1"/></g>
    ${ci("M79,165.5 Q89,169.5 100,169.5 Q111,169.5 121,165.5",4.5)}<g class="aprieta">${ci("M93,189 Q100,191.5 107,189",2.2)}</g>`,beso:`<g class="labios"><path d="M100,163.5 Q96.5,160 93,163 Q90.5,166 93.5,168.5 Q91.5,172 95,174.5 Q100,177 105,174.5 Q108.5,172 106.5,168.5 Q109.5,166 107,163 Q103.5,160 100,163.5 Z" fill="${Kc}"/>${ci("M94.5,168.8 Q100,167 105.5,168.8",1.8)}</g>
    <g class="corazon"><path d="M132,152 C126,147 123,142.5 126,139 C128.5,136.5 131,138 132,141 C133,138 135.5,136.5 138,139 C141,142.5 138,147 132,152 Z" fill="#d8503f"/></g>`},oM=["labio","beso"],lM=(n="normal")=>`<svg class="cara-${n}" viewBox="0 0 200 250" aria-hidden="true">
  <rect x="1" y="1" width="198" height="248" rx="13" fill="#f6efdf"/><rect x="11" y="11" width="178" height="228" rx="6" fill="#d9e0c4" stroke="#8d8671" stroke-width="1.5"/>
  <svg x="12" y="12" width="176" height="226" viewBox="${oM.includes(n)?"27 40 146 187.5":"12 12 176 226"}">
  <path d="M11,239 V226 Q28,203 76,197 H124 Q172,203 189,226 V239 Z" fill="#1f6b60" stroke="${Vn}" stroke-width="3"/><path d="M74,197 L100,222 L126,197" fill="#f6efdf" stroke="${Vn}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M80,180 V200 Q100,220 120,200 V180 Z" fill="#d79a6c" stroke="${Vn}" stroke-width="3"/>
  <ellipse cx="42" cy="124" rx="10" ry="15" fill="#e3a97b" stroke="${Vn}" stroke-width="3"/><ellipse cx="158" cy="124" rx="10" ry="15" fill="#e3a97b" stroke="${Vn}" stroke-width="3"/>
  <path d="M46,104 Q46,48 100,48 Q154,48 154,104 V136 Q152,200 100,204 Q48,200 46,136 Z" fill="#efbb8d" stroke="${Vn}" stroke-width="3.5"/>
  <path d="M42,112 Q30,34 98,30 Q172,28 158,112 Q153,72 134,58 Q104,66 70,56 Q51,72 42,112 Z" fill="#4a2a19" stroke="${Vn}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="66" cy="150" rx="12" ry="7" fill="#e28d6f" opacity=".5"/><ellipse cx="134" cy="150" rx="12" ry="7" fill="#e28d6f" opacity=".5"/>
  ${Qc(72,1)}${Qc(128,-1)}${Jc(72,"der")}${Jc(128)}
  ${n==="cejas"?`<g class="gesto">${ci("M74,72 Q100,67 126,72",2.5)}</g>`:""}<g class="cerrado"><path d="M114,117 Q128,127 143,115" fill="none" stroke="${Vn}" stroke-width="5" stroke-linecap="round"/>${ci("M147,108 L154,104 M148,115 L156,115",3)}</g>
  <path d="M100,118 Q91,140 95,145 Q100,149 107,145" fill="none" stroke="#a8633f" stroke-width="4" stroke-linecap="round"/>
  <g class="normal">${jc}</g><g class="gesto">${aM[n]||jc}</g>
  </svg>
</svg>`,cM=["La idea","Las cartas","La mano","El truco","El envido","Mentir","La flor","En equipo","Repaso"],Dr={x:0,z:1,w:25,h:44,phi:.5},Ss={x:0,z:Ks.far-.9,w:20,h:16,phi:.5,m:{x:0,z:Ks.far-.4,w:19.6,h:13,phi:.52}},$t={x:0,z:0,w:22,h:32,phi:.5,m:{x:0,z:0,w:19,h:25,phi:.5}},tu={x:-3.3,z:.6,w:18,h:27,phi:.35,m:{x:-3.3,z:.8,w:15,h:21,phi:.35}},Os={x:0,z:-.4,w:17.5,h:26,phi:.35,m:{x:0,z:.4,w:16.5,h:22,phi:.37}},uM={...Os,w:22,m:{...Os.m,w:22.6}},Va={x:Ln.x,z:0,w:19,h:30,phi:.35,m:{x:Ln.x,z:0,w:17,h:24,phi:.37}},$i={x:0,z:-.4,w:27,h:26,phi:.35,m:{x:0,z:.2,w:22.6,h:20,phi:.37}},bn=n=>({pos:{x:0,y:.4,z:.1},text:n,voice:"vos"}),Hn=n=>({pos:{x:0,y:.4,z:-1.6},text:n,voice:"rival"}),bt=(n,e=1300)=>({tag:n,ms:e,alone:!0}),ys=n=>n[0].toUpperCase()+n.slice(1);function hM(){const n=G=>(k=>G.played.filter(se=>se[0]===k).length),e=(G,k)=>({alone:!0,do:se=>{const pe=G?se.rival:se.mine,ye=n(se)(G);pe.splice(pe.indexOf(k),1),se.played.push([G,k,ye])}}),t=G=>e(0,G),i=G=>e(1,G),s=(G,k)=>se=>{Object.assign(se,{mine:[...G],rival:[...k],played:[],spread:[],open:!1,solo:!1})},r=(G,k)=>se=>{s(G,k)(se),se.solo=!0},a=(G,k)=>se=>{se.score[G]+=k},o=(G,k)=>{const se=G.indexOf(k)-(G.length-1)/2;return{x:se*5.95,y:.8,z:Ks.far+3.8+Math.abs(se)*.3}},l=(G,k,se)=>G.map(pe=>({pos:o(G,pe),name:ys(Ms(pe)),good:pe===k,no:se[pe]})),c=(G,k,se=6.3,pe=9.6)=>G.map((ye,ce)=>{const be=Math.floor(ce/k),ue=Math.min(k,G.length-be*k),ae=Math.ceil(G.length/k);return{id:ye,x:(ce%k-(ue-1)/2)*se,z:(be-(ae-1)/2)*pe}}),u=(G,k)=>G.map((se,pe)=>({pos:{x:se.x,y:.3,z:se.z+5.2},text:k[pe]})).filter(se=>se.text),f=G=>({x:G.x,y:.3,z:G.z+4.1}),d=G=>k=>{Object.assign(k,{spread:G,mine:[],rival:[],played:[]})},h=["1e","1b","7e","7o"],g=c(h,2,8.8,11.6),b=[2,0,3,1].map((G,k)=>({id:h[G],x:g[k].x,z:g[k].z})),m=c(["3o","2c","1c","12b","11e","10o"],3,7.2,11.6),p=c(["7b","6c","5o","4e"],2,7.2,11.6),x=c(["12b","2c"],2,8.4),P=c(Vo.map(G=>G[G.length>2?2:0]),5,6.4,9.8),v=["El ancho de espada le gana a todas.","El ancho de basto: solo pierde con el de espada.","El 7 de espada: tercero.","El 7 de oro: cuarto, y el último de los fuertes.","Los 3, de cualquier palo.","Los 2, de cualquier palo.","Los anchos falsos: el 1 de oro y el 1 de copa.","Los 12.","Los 11.","Los 10.","Los 7 falsos: el de basto y el de copa.","Los 6.","Los 5.","Los 4: no le ganan a ninguna."],I=c(["1e","1b","7e","7o","3o","2c"],3,7.2,10.6),S=[["cejas","Ancho de espada: levantás las cejas."],["guino","Ancho de basto: guiñás un ojo."],["derecha","7 de espada: torcés la boca hacia tu derecha. Si te la hacen de frente, la ves para tu izquierda."],["izquierda","7 de oro: torcés la boca hacia tu izquierda. De frente, la ves para tu derecha."],["labio","Un 3: te mordés el labio de abajo."],["beso","Un 2: tirás un besito."]],_=(G,k,se,pe,ye)=>({pos:{x:k,y:.3,z:se},face:lM(G),wide:pe,text:ye}),M={x:.4,z:0,w:19,h:15,phi:.35,m:{x:.4,z:.2,w:17.6,h:12,phi:.35}},D=[...c(["?a","?b","?c"],3,2.6).map((G,k)=>({...G,z:-14.5,down:!0,lift:k})),...[-1,1].flatMap(G=>["d","e","f"].map((k,se)=>({id:`?${k}${G}`,x:G*13,z:(se-1)*2.6,down:!0,lift:se})))],T={mine:["2b","7o","5c"],rival:["12c","3e","6o"]},N={mine:["3e","6c","1b"],rival:["2o","7e","12o"]},C={mine:["7o","6o","2b"],rival:["5b","4b","12e"]},A={mine:["7b","4b","5o"],rival:["1o","3c","6e"]},L={mine:["4c","5o","6e"],rival:["12b","11c","2e"]},w={mine:["3c","6c","11c"],rival:["4o","7e","10b"]},O=["Primera","Segunda"].map((G,k)=>({pos:{x:mh[k],y:.3,z:10},text:G})),y=(...G)=>k=>{Object.assign(k,{mine:[],rival:[],spread:[],played:G.flatMap(([se,pe],ye)=>[[0,se,ye],[1,pe,ye]])})},B=[{ch:0,title:"¿A cuánto se juega?",shot:Va,set:G=>G.score=[7,4],text:"*A 30 puntos, o a 15* si quieren una partida más corta. Arréglenlo antes de empezar. Gana quien llega primero. Acá jugamos a 30.",tags:[{pos:{x:Ln.x+4.6,y:.4,z:Ln.z[0]+2.4},text:"Vos: 7"},{pos:{x:Ln.x+4.6,y:.4,z:Ln.z[1]+2.4},text:"Rival: 4"}]},{ch:0,title:"Se anota con fósforos",shot:Va,set:G=>G.score=[17,9],text:"Cuatro arman un cuadrado y el quinto lo cruza: *son 5 puntos*. Los tuyos son los de abajo. ¿Cuántos tenés?",task:{options:[["12",!1,"Contá de nuevo: cada cuadrado cruzado son 5."],["17",!0],["20",!1,"Casi. El último cuadrado todavía no está completo."]],ok:"Tres cuadrados cruzados y 2 sueltos: 17."}},{ch:0,title:"Tres cartas para cada uno",shot:$t,set:G=>G.score=[0,0],text:"Se juega con cartas españolas, sin los 8, los 9 ni los comodines. En cada mano *se reparten 3*. Se puede jugar de a 2, de a 4 o de a 6. Acá arrancamos de a 2.",task:{button:"Repartir",after:s(T.mine,T.rival),ok:'Las de abajo son tuyas. A quien no repartió se le dice "mano": juega primero y tiene ventaja en los empates.'}},{ch:1,title:"Las cuatro más fuertes",shot:Os,set:d(g),text:"En el truco el número engaña: *el 1 de espada le gana a todo*. Estas son las cuatro mejores, en orden.",tags:u(g,["1. Ancho de espada","2. Ancho de basto","3. Siete de espada","4. Siete de oro"])},{ch:1,title:"Ahora ordenalas vos",shot:Os,set:d(b),text:"Tocalas *de la más fuerte a la más floja*. Si te equivocás, tocá la carta otra vez para sacarla.",task:{sequence:h.map(G=>({pos:f(b.find(k=>k.id===G)),name:ys(Ms(G))})),after:d(g),ok:"Eso: espada, basto, 7 de espada y 7 de oro. Son las únicas que hay que saber de memoria.",tags:u(g,["1","2","3","4"])}},{ch:1,title:"Después vienen los 3",shot:uM,set:d(m),text:"Siguen los 3 y los 2. Después *los anchos falsos*, que son el 1 de oro y el de copa. Y recién ahí las figuras: 12, 11 y 10.",tags:u(m,["5. Los 3","6. Los 2","7. Ancho falso","8. Los 12","9. Los 11","10. Los 10"])},{ch:1,title:"Y las más flojas",shot:Os,set:d(p),text:"Los 7 de basto y de copa son *los 7 falsos*: valen poco. Al final quedan los 6, los 5 y los 4.",tags:u(p,["11. Los 7 falsos","12. Los 6","13. Los 5","14. Los 4"])},{ch:1,title:"¿Cuál gana?",shot:{...$i,h:17,w:20,m:{...$i.m,w:17,h:12}},set:d(x),text:"Un 12 de basto contra un 2 de copa. *Tocá la que gana*.",task:{spots:x.map(G=>({pos:f(G),name:ys(Ms(G.id)),good:G.id==="2c",no:"Parece, pero no: las figuras están abajo de los 3, los 2 y los 1."})),ok:"El 2 mata al 12. El palo no importa, salvo en los 1 y los 7."}},{ch:1,id:"orden",title:"El orden completo",shot:{x:0,z:-.6,w:32,h:38,phi:.25,m:{x:0,z:0,w:33.4,h:31,phi:.27}},set:d(P),text:"Tocá cualquiera para recordar su lugar. Las del mismo número empatan, *salvo los 1 y los 7*, que cambian según el palo.",look:P.map((G,k)=>({pos:f(G),name:ys(Ms(G.id)),say:`${k+1}. ${v[k]}`}))},{ch:2,title:"La primera",shot:Dr,set:G=>{s(T.mine,T.rival)(G),i("12c").do(G)},turns:[i("12c")],before:s(T.mine,T.rival),text:"Cada uno tira una carta por vez, y gana la más fuerte. El rival es mano y tiró un 12 de copa. ¿Con cuál le ganás *gastando lo menos posible*?",task:{spots:l(T.mine,"2b",{"7o":"Le gana, pero es una de tus mejores cartas. Con menos alcanza.","5c":"El 5 pierde contra el 12."}),turns:[t("2b")],ok:"Ganaste la primera con lo justo. Quien gana tira primero en la que sigue."}},{ch:2,title:"La segunda",shot:Dr,text:"Te quedan un 7 de oro y un 5. *Guardate la buena para el final*: tirá el 5.",task:{spots:l(["7o","5c"],"5c",{"7o":"También se puede, y es buena jugada. Esta vez guardalo, así ves cómo se define una tercera."}),turns:[t("5c"),i("3e")],ok:"El 3 mata al 5. Ganaron una cada uno, así que se define en la tercera."}},{ch:2,title:"La tercera",shot:Dr,set:G=>i("6o").do(G),turns:[i("6o")],text:"El rival ganó la segunda, así que *tira primero*: un 6. Te queda una sola carta.",task:{spots:l(["7o"],"7o",{}),turns:[t("7o"),{do:a(0,1)}],ok:"Ganaste dos de tres, y con eso la mano: 1 punto. Un fósforo para vos."}},{ch:2,title:"Si empatan, es parda",shot:tu,tags:O,set:y(["3c","3b"],["2o","12e"]),who:"vos",text:"Dos cartas de igual valor *empatan*. La primera salió parda y en la segunda tiraste un 2 contra un 12. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["El rival",!1,"Fijate en la segunda: el 2 mata al 12."],["Falta la tercera",!1,"No hace falta. Con la primera parda, define la segunda."]],ok:"Con la primera parda, gana quien se lleva la segunda. Ya está: no se juega la tercera.",tags:O}},{ch:2,title:"La primera vale más",shot:tu,tags:O,set:y(["3o","2e"],["6o","6b"]),who:"vos",text:"Ahora *ganaste la primera* y la segunda salió parda. ¿Quién ganó la mano?",task:{options:[["Yo",!0],["Nadie",!1,"Siempre gana alguien. ¿Quién se llevó la primera?"],["Falta la tercera",!1,"No hace falta: quien ganó la primera ya tiene ventaja."]],ok:"Con cualquier empate después, gana quien se llevó la primera. ¿Y si las tres salen pardas? Gana el mano.",tags:O}},{ch:3,title:"Cantá truco",shot:$t,set:s(N.mine,N.rival),text:"Una mano vale 1 punto. Si alguien canta truco y el otro quiere, *pasa a valer 2*. Tenés ancho de basto, 3 y 6: hay con qué.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Hn("Quiero"))],ok:'Quiso: la mano vale 2. Si te decía "no quiero", se terminaba ahí y te llevabas 1.'}},{ch:3,title:"Te suben la apuesta",shot:$t,turns:[bt(Hn("¡Quiero retruco!"))],text:"Quien acepta una apuesta puede subirla. *Retruco vale 3 y vale cuatro vale 4*. Tenés ancho de basto, 3 y 6. ¿Qué le decís?",task:{options:[["Quiero",!0],["No quiero",!1,"Con el ancho de basto y un 3 conviene pelearla. Si no querés, se lleva 2."],["¡Quiero vale cuatro!",!1,"Se puede, y él tendría que contestar. Pero el ancho de espada puede estar del otro lado. Esta vez, con querer alcanza."]],turns:[bt(bn("Quiero"))],ok:'La mano ahora vale 3. Solo puede subir quien dijo el último "quiero": o sea, vos.'}},{ch:3,title:"A jugarla",shot:$t,text:"*Sos mano*, así que arrancás. Mirá cómo se define.",task:{button:"Jugar la mano",shot:Dr,turns:[t("3e"),i("2o"),t("6c"),i("7e"),i("12o"),t("1b"),{do:a(0,3)}],ok:"El 3 ganó la primera, el 7 de espada la segunda y tu ancho de basto la tercera. Son 3 puntos."}},{ch:3,title:"¿Cuánto se pierde?",shot:$t,turns:[bt(Hn("¡Truco!"))],set:s(["4e","10c","6b"],["3b","1o","5e"]),text:"Nueva mano, y te cantan truco. *Si no querés*, ¿cuántos puntos se lleva el rival?",task:{options:[["Ninguno",!1,"Algo se lleva: no querer tiene su precio."],["1 punto",!0],["2 puntos",!1,"Serían 2 si querías y perdías la mano."]],turns:[bt(bn("No quiero")),{do:a(1,1)}],ok:"No querer cuesta lo que valía antes de subir: truco 1, retruco 2, vale cuatro 3."}},{ch:4,title:"El envido va aparte",shot:Ss,set:r(C.mine,C.rival),text:"Es otra apuesta: quién suma más con *dos cartas del mismo palo*. Tocá las dos que son del mismo palo.",task:{collect:C.mine.map(G=>({pos:o(C.mine,G),name:ys(Ms(G)),...G==="2b"?{no:"Esa es de basto. Buscá las dos de oro."}:{say:"Esa es de oro. Falta la otra."}})),raise:["7o","6o"],ok:"Dos del mismo palo valen 20 más sus números: 20 + 7 + 6 son 33. Es el máximo que existe."}},{ch:4,title:"Las figuras valen cero",shot:Ss,set:r(["12c","5c","3e"],C.rival),points:25,text:"Para el envido, *el 10, el 11 y el 12 valen 0*. ¿Cuánto tenés acá?",task:{options:[["37",!1,"El 12 no suma 12: para el envido vale 0."],["25",!0],["28",!1,"El 3 es de espada. Contá solo las dos de copa."]],raise:["12c","5c"],ok:"20 + 0 + 5 son 25."}},{ch:4,title:"Sin dos del mismo palo",shot:Ss,set:r(["7e","4c","11b"],C.rival),points:7,text:"Si las tres son de distinto palo, no se suman los 20: vale *solo tu carta más alta*. ¿Cuánto tenés?",task:{options:[["31",!1,"Los 20 van solo con dos cartas del mismo palo."],["11",!1,"El 11 es figura: vale 0."],["7",!0]],raise:["7e"],ok:"Tenés 7. Con tan poco conviene callarse, o mentir."}},{ch:4,title:"Cantá envido",shot:$t,set:s(C.mine,C.rival),text:"Se canta en la primera, *antes de tirar tu carta*. Tenés 33: aprovechalo.",task:{button:"Cantar envido",turns:[bt(bn("¡Envido!")),bt(Hn("Quiero")),bt(bn("Treinta y tres")),bt(Hn("Son buenas")),{do:a(0,2)}],ok:'"Son buenas" quiere decir que perdió: tenía 29. El envido vale 2. Si empatan, gana el mano. Y ahora se juegan las cartas.'}},{ch:4,title:"Se puede subir",shot:$t,text:"*Envido suma 2 y real envido suma 3*. Si no se quiere, vale lo que ya estaba cantado, o 1 si recién empezaba. Cantás envido, te dicen real envido y querés. ¿Cuánto vale?",task:{options:[["3",!1,"Se suman los dos cantos, no solo el último."],["5",!0],["6",!1,"Envido son 2 y real envido son 3."]],ok:"2 + 3 son 5. Si no querías, eran 2 para el rival: los del envido que ya estaba."}},{ch:4,title:"La falta envido",shot:Va,set:G=>{G.keep=G.score,G.score=[22,18],G.mine=[],G.rival=[]},falta:[22,18,8],text:"Depende de la mesa: arréglenlo antes. Lo común, jugando a 30: si ninguno llegó a 15, vale el partido entero. Si no, vale *lo que le falta para 30 al que va ganando*. ¿Cuánto vale con 22 a 18?",task:{options:[["12",!1,"Eso le falta a quien va perdiendo."],["8",!0],["30",!1,"No: solo lo que le falta al que va ganando."]],ok:"De 22 a 30 faltan 8. Si la gana quien va adelante, se termina el partido."}},{ch:4,title:"El envido está primero",shot:$t,set:G=>{G.score=G.keep,s(A.mine,A.rival)(G)},turns:[bt(Hn("¡Truco!"))],text:"Te cantan truco de entrada, pero *tenés 31 de envido*. ¿Qué le decís?",task:{options:[["¡El envido está primero!",!0],["Quiero",!1,"Si querés el truco, ya no podés cantar envido. Y tenés 31."],["No quiero",!1,"Así perdés 1 punto sin aprovechar tus 31."]],turns:[bt(bn("¡El envido está primero!")),bt(Hn("No quiero")),{do:a(0,1)}],ok:"No quiso: 1 punto para vos. Pero el truco sigue en pie: después del envido, siempre hay que contestarlo."}},{ch:5,title:"Acá se miente",shot:$t,set:s(L.mine,L.rival),text:"Un 4, un 5 y un 6: no le ganás a nadie. Pero *el rival no lo sabe*. Cantá igual.",task:{button:"Cantar truco",turns:[bt(bn("¡Truco!")),bt(Hn("No quiero")),{do:a(0,1)}],ok:"Se achicó y ganaste 1 punto con las peores cartas. Y no tenés que mostrarlas."}},{ch:5,title:"A veces no te creen",shot:$t,set:s(["4e","6o","5b"],["1e","3c","2b"]),turns:[bt(bn("¡Truco!")),bt(Hn("¡Quiero retruco!"))],text:"Cantaste truco de nuevo y *el rival te subió a retruco*. Tenés un 4, un 6 y un 5. ¿Qué hacés?",task:{options:[["Quiero",!1,"Valiente, pero con estas cartas perderías 3."],["No quiero",!0]],turns:[bt(bn("No quiero")),{do:a(1,2)}],ok:'Perdiste 2 en vez de 3. También podés "irte al mazo": dejás la mano y el rival cobra lo que estaba en juego.'}},{ch:6,title:"La flor",shot:Ss,set:r(w.mine,w.rival),text:"En general no se usa, así que arréglenlo antes de empezar. Es tener *las tres cartas del mismo palo*, como estas de copa. Se canta antes de tirar la primera.",task:{button:"Cantar flor",shot:$t,turns:[{do:G=>{G.solo=!1}},bt(bn("¡Flor!")),{do:a(0,3)}],ok:"Vale 3 puntos, y en esa mano no se juega el envido. Si juegan sin flor, contás el envido con tus dos mejores."}},{ch:6,title:"Flor contra flor",shot:Ss,set:r(w.mine,["3o","4o","10o"]),flor:29,text:"Si los dos tienen, gana la más alta: *20 más las tres cartas*. ¿Cuánto vale la tuya?",task:{options:[["40",!1,"El 11 es figura: vale 0."],["26",!1,"Te faltó sumar una carta."],["29",!0]],raise:w.mine,shot:$t,after:G=>{G.solo=!1,G.open=!0},ok:"20 + 3 + 6 + 0 son 29. La del rival vale 27: gana la tuya. También se puede subir, con contraflor y contraflor al resto. Cuánto valen cambia según la mesa."}},{ch:7,title:"De a 4 o de a 6",shot:{x:0,z:0,w:34,h:42,phi:.45},set:G=>{s(["3b","7c","12o"],[])(G),G.spread=D},text:"Son dos equipos, de 2 o de 3, sentados intercalados: *al lado tuyo siempre hay un rival*. Los puntos son del equipo. En cada vuelta tiran todos, y la carta más alta la gana para su equipo. En el envido cuenta el mejor de cada equipo.",tags:[{pos:{x:0,y:.4,z:-8.6},text:"Tu compañero"},{pos:{x:-13,y:.4,z:7.6},text:"Rival"},{pos:{x:13,y:.4,z:7.6},text:"Rival"},{pos:{x:0,y:.4,z:9.9},text:"Vos"}]},{ch:7,title:"Las señas",shot:M,set:d([]),text:"Son gestos para avisarle a tu compañero qué cartas tenés, sin hablar. Hacelas *cuando los rivales no miran*: si te ven, también se enteran.",tags:[_("normal",.4,0,8.4,"Cara de tu compañero, sin hacer ninguna seña")],task:{button:"Ver las señas",shot:$i,after:d(I),tour:I.map((G,k)=>({set:d([{id:G.id,x:-4.4,z:0}]),say:S[k][1].replace(/: (.*?)\./,": *$1*."),tags:[_(S[k][0],4.4,0,7.8,S[k][1])],next:k<5?"Siguiente seña":"Ver todas juntas"})),tags:I.map((G,k)=>_(S[k][0],G.x+1.1,G.z+1.9,4.3,S[k][1])),ok:"Esas son las seis. Pueden cambiar según la mesa: repásenlas con tu compañero antes de empezar."}},{ch:7,title:"¿Qué te está diciendo?",shot:M,set:d([]),tags:[_("guino",.4,0,8.4,"Tu compañero guiña un ojo")],text:"Tu compañero te hace esta seña. *¿Qué carta tiene?*",task:{options:[["Ancho de espada",!1,"Para esa se levantan las cejas."],["Ancho de basto",!0],["7 de oro",!1,"Para esa se tuerce la boca a la izquierda."]],after:d([{id:"1b",x:-4.4,z:0}]),tags:[_("guino",4.4,0,7.8,"Tu compañero guiña un ojo")],ok:"Eso: guiñar un ojo es el ancho de basto. Tiene la segunda carta más fuerte. Ahora sabés que pueden cantar truco."}},{ch:8,title:"¿Cuál es la más fuerte?",shot:{...$i,h:17,m:{...$i.m,w:23,h:12}},set:d(c(["1c","3b","7c"],3,7.6)),quiz:[["El 1 de copa",!1,"Es un ancho falso: pierde contra los 3 y los 2."],["El 3 de basto",!0,"Bien. El 1 de copa y el 7 de copa son falsos."],["El 7 de copa",!1,"Es un 7 falso. Los buenos son el de espada y el de oro."]]},{ch:8,title:"Los dos tienen 27 de envido y vos sos mano. ¿Quién gana?",shot:$t,set:s(["5e","2e","10b"],["4o","3o","11c"]),quiz:[["Yo",!0,"Eso: en el envido, el empate es del mano."],["El rival",!1,"El empate tiene dueño: el que juega primero."],["Nadie",!1,"Siempre lo gana alguien."]]},{ch:8,title:"Cantaste truco, te dicen retruco y querés. ¿Cuánto vale la mano?",shot:$t,quiz:[["2 puntos",!1,"Eso vale el truco solo."],["3 puntos",!0,"Bien: truco 2, retruco 3, vale cuatro 4."],["4 puntos",!1,"Eso es el vale cuatro."]]},{ch:8,title:"Ya sabés jugar al truco",shot:$i,set:d(g),end:!0,cheer:!0,text:"Lo que falta se aprende jugando: cuándo cantar, cuándo callarse y *cuándo mentir*. Si te trabás con las cartas, volvé a mirar el orden."}],z=G=>k=>G?.forEach(se=>se.do?.(k)),Z=()=>({mine:[],rival:[],played:[],spread:[],score:[0,0],open:!1});function ie(G,k){const se=Z();for(let pe=0;pe<=G;pe++){const ye=B[pe];ye.set?.(se),ye.task&&(pe<G||k)&&(z(ye.task.turns)(se),ye.task.after?.(se))}return se}function he(G){const k=ie(G-1,!0),se=B[G];return se.before?se.before(k):se.turns.some(pe=>pe.do)||se.set?.(k),k}return{steps:B,stateAt:ie,beforeTurns:he,check:{envido:nM,falta:rM,flor:iM,winner:sM},showcase:()=>({...Z(),mine:["1b","1e","7o"],rival:["?a","?b","?c"],played:[[1,"12c",0],[0,"3o",0]],score:[7,4]})}}const gh=["dorso","1b","1e","7o","12c","3o","2b","5c","7e"].map(n=>`truco-${n}`);function dM({scene:n,tapCards:e,tween:t,wake:i,shades:s,shoot:r,setTags:a}){document.body.classList.add("truco"),document.title="Truco en 3D · Isla Seis",document.querySelector("#scene").setAttribute("aria-label","Mesa en 3D con cartas españolas y fósforos para anotar.");const{root:o,stage:l}=jv({tween:t,wake:i,shades:s}),c=hM();n.add(o),e({w:5.8,h:8.8});const u={chapters:cM,key:"truco-paso-1",name:"Truco",wait:900,intro:"Aprendé truco argentino jugando: qué carta gana, cuándo cantar y cómo mentir. Mano a mano, paso por paso.",home:{x:0,z:1,w:27,h:42,phi:.62,th:-.16},free:{label:"Ver el orden de las cartas",go:c.steps.findIndex(f=>f.id==="orden")},score:(f,d)=>f.ch<2||f.ch>6?"":`Vos ${d.score[0]} · Rival ${d.score[1]}`};return{guide:fh({game:u,tutorial:c,stage:l,shoot:r,setTags:a,setFree:()=>{}}),tutorial:c,stage:l,root:o,ahead:[...new Set(c.steps.flatMap((f,d)=>{const h=c.stateAt(d,!0);return[...h.mine,...h.rival,...h.played.map(g=>g[1]),...h.spread.map(g=>g.id)]}))].filter(f=>f[0]!=="?").map(f=>({ready:()=>fi(`truco-${f}`).userData.ready,make:()=>l.mesh(f)}))}}const Wa=90,fM=Wt*5.5*Math.cos(Math.PI/6),pM=(n,e)=>Math.max(Math.abs(e),Math.abs(n*.866+e/2),Math.abs(n*.866-e/2))<fM;function mM(n,e){const t=new Qs(1,1).rotateX(-Math.PI/2),i=new Co(new Float32Array(Wa),1);t.setAttribute("dark",i);const s=new di({transparent:!0,depthWrite:!1,vertexShader:"attribute float dark; varying float k; varying vec2 p; void main() { k = dark; p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying float k; varying vec2 p; void main() { vec2 q = p * p; float d = 1.0 - smoothstep( 0.1, 1.0, sqrt( q.x * q.x + q.y * q.y ) ); gl_FragColor = vec4( 0.05, 0.025, 0.01, d * k ); }"}),r=new Lu(t,s,Wa);r.frustumCulled=!1,r.renderOrder=20,r.count=0,n.add(r);const a=new Set,o=new Set,l=new q,c=new ct,u=new on,f=new q,d=new q(0,1,0);let h=!1,g=0;const b=()=>{for(const m of o)m.castShadow=!0,a.delete(m);o.clear(),h=!1};return{lift(m){o.delete(m),!a.has(m)&&(a.add(m),m.castShadow=!1,h=!0)},drop(m){a.has(m)&&o.add(m)},settle:b,tick(m){let p=h;o.size&&(o.size===a.size||m-g>260)&&(p=!0),p&&(b(),g=m);let x=0;for(const P of a){if(!P.visible||x>=Wa)continue;P.geometry.boundingBox||P.geometry.computeBoundingBox();const v=P.geometry.boundingBox;P.getWorldPosition(l);const I=e&&pM(l.x,l.z)?e:0,S=Math.max(0,l.y-I),_=1.25+S*.05;f.set((v.max.x-v.min.x)*P.scale.x*_,1,(v.max.z-v.min.z)*P.scale.z*_),l.set(l.x+S*.2,I+.03,l.z+S*.23),r.setMatrixAt(x,c.compose(l,u.setFromAxisAngle(d,P.rotation.y),f)),i.array[x++]=.62*(1-Math.min(.72,S/11))}return(r.count||x)&&(r.count=x,r.instanceMatrix.needsUpdate=i.needsUpdate=!0),p}}}const Ts=n=>document.querySelector(n),Bt=matchMedia("(max-width: 760px), (pointer: coarse)").matches,Ir=matchMedia("(prefers-reduced-motion: reduce)").matches,Zi=(n,e,t)=>new q(n,e,t),_h={catan:[Jv,ph],truco:[dM,gh]};let nu=performance.now();const kt=async()=>{performance.now()-nu<24||(await new Promise(n=>{const e=setTimeout(n,40);requestAnimationFrame(()=>{clearTimeout(e),setTimeout(n)})}),nu=performance.now())},MM=async()=>{if(await Ns(Zt.wood(Bt)),await hl(),!navigator.connection?.saveData){for(const[,n]of Object.values(_h))await Ns(n);await _M(),Fs!=="catan"&&await Ns(dv("truco-"))}},gM=["Titulo",'"Instrument Sans Variable"'],xh=()=>Promise.all(gM.map(n=>document.fonts.load(`400 40px ${n}`,"Aá8")));let Fs=null,Ji=null;const vh=(n=()=>{})=>(Ji??={tell:n,done:(async()=>{await xh(),await kt();const e=Kv(Bt);return await kt(),await Zt.pieces(e.set.root,{parts:e,small:Bt,game:"catan",breathe:t=>(Ji.tell(t),kt())}),e})()},Ji.tell=n,Ji.done);async function _M(){const{renderer:n,scene:e}=await hl();if(Fs)return;const{root:t}=(await vh()).set,i=new Jt(32,1,4,500);i.position.set(0,90,60),i.lookAt(0,0,0);for(const r of[...ph,...gh]){if(await kt(),Fs)return;n.initTexture(fi(r))}await n.compileAsync(t,i,e);const s=[...t.children];for(let r=0;r<s.length;r+=6){if(await kt(),Fs)return;const a=[],o=new Set(s.slice(r,r+6));for(const l of s)a.push([l,"visible",l.visible]),l.visible=o.has(l);for(const l of o)l.traverse(c=>{a.push([c,"frustumCulled",c.frustumCulled]),c.frustumCulled=!1});e.add(t),n.setPixelRatio(1),n.setSize(64,64,!1),n.shadowMap.needsUpdate=!0,n.render(e,i),e.remove(t);for(const[l,c,u]of a)l[c]=u}}function xM(){Ji?.done.then(({set:n})=>n.root.traverse(e=>{e.geometry?.dispose();for(const t of[e.material].flat())t?.map?.dispose()}),()=>{}),Ji=null}let vM=null;const hl=()=>vM??=(async()=>{await kt();const n=new O_({canvas:Ts("#scene"),antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=As,n.shadowMap.autoUpdate=!1,n.toneMapping=Wo;const e=new Au;await kt();const t=new $s(n);e.environment=t.fromScene(new J_,.04).texture,await kt();const i=new nt(new Zs(112,4,92,4,1.4),void 0);return i.position.y=-2,i.receiveShadow=!0,e.add(i),Zt.scene({scene:e,renderer:n,table:i,small:Bt}),await kt(),await Ns(Zt.wood(Bt)),n.initTexture(i.material.map),await kt(),{renderer:n,scene:e}})();async function SM(n,e,t){const[i,s]=_h[n];Fs=n,n!=="catan"&&xM();let r=0;const a=V=>e(r=Math.max(r,V)),o=Ns([...Zt.wood(Bt),...s],V=>a(.05+V*.35));o.catch(()=>{}),await xh();const{renderer:l,scene:c}=await hl(),u=n==="catan"?await vh(V=>a(.4+V*.35)):null;Zt.play(n);const f=mM(c,n==="catan"?Rn:0),d=new Jt(32,1,4,500),h=new z_(d,l.domElement);Object.assign(h,{enableDamping:!Ir,minDistance:11,maxDistance:230,maxPolarAngle:Bt?1.2:1.45,zoomToCursor:!0,rotateSpeed:Bt?.45:.7}),h.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN};const g=Bt?.24:.12,b=()=>Math.min(devicePixelRatio,Bt?2:1.5),m=Bt?.5:.85;let p=1,x=0,P=0,v=0,I=0,S=!1,_=!1,M=24,D=null,T=0;function N(V){Math.abs(V-x)<.01||(x=V,l.setPixelRatio(V),l.setSize(innerWidth,innerHeight,!1),Z())}function C(V){const Y=V-P;if(P=V,!(Y>250)){if(D){if(++D.n>4&&(D.sum+=Y),D.n<16)return;const oe=D.sum/12;oe>D.was*.85&&(p=D.level,M=oe*1.5),D=null,v=I=0;return}Y>M?(v+=1,I=0,T+=Y):(I++,v=Math.max(0,v-.5),v||(T=0)),v>=10&&p>m&&(D={n:0,sum:0,was:Math.min(T/10,60),level:p},p=Math.max(m,p*.82),v=I=T=0),I>1500&&p<1&&(p=Math.min(1,p*1.12),I=0)}}let A=4;const L=(V=4)=>A=Math.max(A,V),w=new Set,O=V=>V<.5?8*V**4:1-Math.pow(-2*V+2,4)/2,y=(V,Y,oe=0,F=!0)=>new Promise(te=>{w.add({t0:performance.now()+(Ir?0:oe),ms:Ir?1:V,fn:Y,done:te,moves:F})});h.addEventListener("change",()=>L());const B=Ts("#lesson");let z=0;function Z(){l.setScissorTest(z>0),l.setScissor(0,z,innerWidth,innerHeight-z)}new ResizeObserver(()=>{z=B.hidden||B.classList.contains("indexing")?0:Math.max(0,B.offsetHeight-11*parseFloat(getComputedStyle(document.documentElement).fontSize)-8),Z(),L()}).observe(B);let ie=null,he=!1;const G={x:0,y:0};function k(){const V=innerWidth,Y=innerHeight;if(B.hidden)return{x:0,y:0,w:V,h:Y};const oe=B.getBoundingClientRect();return Yn()?{x:0,y:46,w:V,h:Math.max(140,oe.top-18)}:oe.width>V*.7?{x:0,y:0,w:V,h:Math.max(120,oe.top)}:{x:oe.right,y:0,w:V-oe.right,h:Y}}const se=()=>d.setViewOffset(innerWidth,innerHeight,-G.x,-G.y,innerWidth,innerHeight);function pe(V,Y){const oe=k(),F=Math.tan(d.fov*Math.PI/360);return Math.max(Y/2/F*(innerHeight/oe.h),V/2/(F*d.aspect)*(innerWidth/oe.w))}function ye(V,Y,oe=1100){const F=d.position.clone(),te=h.target.clone(),Q=Zt.lamp().clone(),ve=ie={},ge=new Is().setFromVector3(F.clone().sub(te)),xe=new Is().setFromVector3(V.clone().sub(Y)),Ue=Math.atan2(Math.sin(xe.theta-ge.theta),Math.cos(xe.theta-ge.theta)),Xe=k(),Se={...G},Ge={x:Xe.x+Xe.w/2-innerWidth/2,y:Xe.y+Xe.h/2-innerHeight/2};return y(oe,Ye=>{if(ie!==ve)return;const Ae=O(Ye);G.x=Se.x+(Ge.x-Se.x)*Ae,G.y=Se.y+(Ge.y-Se.y)*Ae,se(),Q.distanceTo(Y)>.5&&(he=Ye===1,Zt.light(Q.x+(Y.x-Q.x)*Ae,Q.z+(Y.z-Q.z)*Ae)),h.target.lerpVectors(te,Y,Ae),d.position.setFromSpherical(new Is(ge.radius+(xe.radius-ge.radius)*Ae,ge.phi+(xe.phi-ge.phi)*Ae,ge.theta+Ue*Ae)).add(h.target),Ye===1&&(ie=null)},0,!1)}const ce=l.domElement;let be=null;ce.addEventListener("pointerdown",V=>{be=[V.clientX,V.clientY],_=!0}),ce.addEventListener("pointermove",V=>{be&&Math.hypot(V.clientX-be[0],V.clientY-be[1])>8&&(ie=null)});for(const V of["pointerup","pointercancel"])addEventListener(V,()=>{be=null,_=!1});ce.addEventListener("wheel",()=>ie=null,{passive:!0});let ue=null,ae=null;function me(V,Y){ue=V;const{x:oe,z:F,w:te,h:Q,phi:ve=.5,th:ge=0}=Zt.shot(V),xe=Zi(oe,0,F),Ue=Yn()&&V.m?pe(te,Q*Math.cos(ve)+3):pe(te*1.06,(Q*Math.cos(ve)+3)*1.1);return K(),ae={pos:Zi(0,0,0).setFromSphericalCoords(Ue,ve,ge).add(xe),t:xe,d:Ue,th:ge},ye(ae.pos,xe,Zt.ms(Y))}function K(){Object.assign(h,{minDistance:6,maxDistance:230,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0})}function H(){if(!ae||ie||ut?.on())return;Object.assign(h,{minDistance:ae.d*.4,maxDistance:ae.d*1.5,minAzimuthAngle:ae.th-.9,maxAzimuthAngle:ae.th+.9});const V=h.target,Y=ae.d*.32,oe=Ei.clamp(V.x,ae.t.x-Y,ae.t.x+Y)-V.x,F=Ei.clamp(V.z,ae.t.z-Y,ae.t.z+Y)-V.z;(oe||F)&&(V.x+=oe,V.z+=F,d.position.x+=oe,d.position.z+=F)}const W=Ts("#center");let J=!1;W.addEventListener("click",()=>me(ue,700));function re(){const V=!!ae&&!ie&&(d.position.distanceTo(ae.pos)>ae.d*.07||h.target.distanceTo(ae.t)>ae.d*.05);V!==J&&(J=V,W.classList.toggle("on",V),W.tabIndex=V?0:-1,V&&(W.style.top=`${(B.hidden?Ts(".dock").getBoundingClientRect().top+40:k().h)-30}px`))}const de=Ts("#tags"),Ie=Zi(0,0,0);let we=[];function Ne(V){de.replaceChildren(),we=V.map(Y=>{const oe=document.createElement(Y.onTap?"button":"span");return oe.className=Y.onTap?"spot":Y.face?"cara":Y.voice?`voice ${Y.voice}`:Y.no?"tag no":Y.sum?"tag sum":Y.big?"tag big":"tag",Y.mark&&(oe.classList.add("mark"),oe.textContent=Y.mark),Y.onTap?(oe.setAttribute("aria-label",Y.name),oe.addEventListener("click",()=>Y.onTap(oe))):Y.face?(oe.innerHTML=Y.face,oe.setAttribute("role","img"),oe.setAttribute("aria-label",Y.text)):oe.textContent=Y.text,de.append(oe),{el:oe,pos:Zi(Y.pos.x,Y.pos.y,Y.pos.z),tap:!!Y.onTap,wide:Y.wide,label:!Y.onTap&&!Y.voice&&!Y.no&&!Y.face}});for(const Y of we)Y.label&&(Y.w=Y.el.offsetWidth,Y.h=Y.el.offsetHeight);ke(),L()}function ke(){const V=[];for(const Y of we){Ie.copy(Y.pos).project(d);let oe=(Ie.x+1)/2*innerWidth,F=(1-Ie.y)/2*innerHeight;if(Y.label){const te=Y.w/2+6;oe>0&&oe<innerWidth&&(oe=Math.max(te,Math.min(innerWidth-te,oe)));for(const Q of V)Math.abs(Q.x-oe)<(Q.w+Y.w)/2+4&&Math.abs(Q.y-F)<(Q.h+Y.h)/2+3&&(F=Q.y+(Q.h+Y.h)/2+3);V.push({x:oe,y:F,w:Y.w,h:Y.h})}Y.wide&&(Ie.copy(Y.pos).setX(Y.pos.x+Y.wide/2).project(d),Y.el.style.width=`${Math.abs((Ie.x+1)/2*innerWidth-oe)*2}px`),Y.el.style.translate=`${oe}px ${F}px`}}function Ke({w:V,h:Y}){const oe=l.domElement,F=new $u,te=new En(Zi(0,1,0),-.6),Q=Zi(0,0,0);let ve=null;oe.addEventListener("pointerdown",ge=>ve=[ge.clientX,ge.clientY]),oe.addEventListener("pointerup",ge=>{!ve||Math.hypot(ge.clientX-ve[0],ge.clientY-ve[1])>8||(F.setFromCamera(new _e(ge.clientX/innerWidth*2-1,1-ge.clientY/innerHeight*2),d),F.ray.intersectPlane(te,Q)&&we.find(xe=>xe.tap&&Math.abs(Q.x-xe.pos.x)<V/2&&Q.z<xe.pos.z+1&&Q.z>xe.pos.z-Y)?.el.click())})}const{guide:X,explorer:ut,ahead:Je=[],...at}=i({built:u,tapCards:Ke,scene:c,small:Bt,tween:y,shades:f,wake:L,shoot:me,setTags:Ne,camera:d,controls:h,canvas:l.domElement,flying:()=>ie});addEventListener("keydown",V=>ut?.on()?ut.key(V):X.key(V)),await kt(),u||await Zt.pieces(at.root||at.set.root,{parts:at,small:Bt,game:n,breathe:V=>(a(.4+V*.35),kt())}),await o,a(.78);function Te(){d.aspect=innerWidth/innerHeight,se(),x=0,N(b()*p),Z(),L()}let mt=[innerWidth,innerHeight];addEventListener("resize",()=>{Te(),J=!1,W.classList.remove("on"),!(innerWidth===mt[0]&&Math.abs(innerHeight-mt[1])<90)&&(mt=[innerWidth,innerHeight],ut?.on()?ut.reframe():X.reframe())}),Te(),h.target.set(0,0,4),d.position.set(-30,130,90),h.update(),l.shadowMap.needsUpdate=!0;let He=0,Ve=0;const U=V=>{h.dampingFactor=1-Math.pow(1-g,Math.min(V-He,50)/16.7),He=V,ut?.tick();let Y=!1,oe=!1;for(const te of[...w]){if(V<te.t0)continue;const Q=Math.min(1,(V-te.t0)/te.ms);te.fn(Q),te.moves===!0&&(Y=!0,oe||=Q===1),Q===1&&(w.delete(te),te.done())}(f.tick(V)||oe||he||Y&&V-Ve>(Bt?32:24))&&(l.shadowMap.needsUpdate=!0,Ve=V,he=!1),w.size&&L(),H(),h.update();const F=h.target;if(F.set(Ei.clamp(F.x,-48,48),Ei.clamp(F.y,0,4),Ei.clamp(F.z,-40,40)),A>0)A--,S=!1,C(V),N(b()*p);else if(!S&&!_&&V-P>(Bt?450:160)){if(S=!0,p===1||b()*p>=.99)return;N(b())}else return;l.render(c,d),ke(),re()},E="volver-al-paso";ce.addEventListener("webglcontextlost",()=>{try{sessionStorage.setItem(E,X.at())}catch{}}),ce.addEventListener("webglcontextrestored",()=>location.reload());async function j(){const V=[],Y=[],oe=new Set;c.traverse(te=>{if(!te.isLight&&(te.visible||(V.push(te),te.visible=!0),!!te.material)){te.frustumCulled&&(Y.push(te),te.frustumCulled=!1);for(const Q of[te.material].flat())for(const ve in Q)Q[ve]?.isTexture&&Q[ve].image&&oe.add(Q[ve])}});let F=0;for(const te of oe)l.initTexture(te),a(.78+.12*(++F/oe.size)),await kt();await l.compileAsync(c,d),a(.95),await kt(),l.shadowMap.needsUpdate=!0,l.render(c,d);for(const te of V)te.visible=!1;for(const te of Y)te.frustumCulled=!0;l.shadowMap.needsUpdate=!0}async function Me(){const V=l.getContext(),Y=new Uint8Array(4),oe=async ge=>{N(b()*ge);let xe=1/0;for(let Ue=0;Ue<4;Ue++){await kt();const Xe=performance.now();l.render(c,d),V.readPixels(0,0,1,1,V.RGBA,V.UNSIGNED_BYTE,Y),Ue&&(xe=Math.min(xe,performance.now()-Xe))}return xe},F=await oe(.5),te=await oe(1),Q=7.5,ve=te<=Q?1:Math.sqrt(Math.max(0,.25+.75*(Q-F)/Math.max(.1,te-F)));p=Math.min(1,Math.max(Bt?1.4/b():m,ve)),p>.93&&(p=1),N(b()*p)}Zt.enter({camera:d,controls:h}),X.home();for(const V of[...w])V.moves&&(w.delete(V),V.fn(1),V.done());const fe=Zt.zoom({camera:d,tween:y,applyOffset:se});f.settle(),await j(),await Me(),a(1),l.shadowMap.needsUpdate=!0,l.render(c,d),await t,await kt(),document.body.classList.add("ready"),await new Promise(V=>setTimeout(V,Ir?0:420));for(const V of w)V.t0=Math.max(V.t0,performance.now());fe(),l.setAnimationLoop(U);let Ee=-1;try{Ee=+(sessionStorage.getItem(E)??-1),sessionStorage.removeItem(E)}catch{}Ee>=0&&X.go(Ee);for(const V of Je)V.ready().then(()=>{V.done=!0},()=>{});const Re=setInterval(()=>{if(!Je.length)return clearInterval(Re);if(A>0||w.size||_)return;const V=Je.findIndex(oe=>oe.done);if(V<0)return;const Y=Je.splice(V,1)[0].make();for(const oe of[Y.material].flat())oe.map?.image&&l.initTexture(oe.map)},60)}export{MM as preload,SM as start};
