(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Dl="180",ff=0,yc=1,df=2,Wh=1,Xh=2,ai=3,Li=0,hn=1,Ye=2,Ri=0,Ts=1,Sc=2,Ec=3,bc=4,pf=5,ji=100,mf=101,gf=102,_f=103,vf=104,xf=200,Mf=201,yf=202,Sf=203,Ea=204,ba=205,Ef=206,bf=207,wf=208,Tf=209,Af=210,Rf=211,Cf=212,Pf=213,Lf=214,wa=0,Ta=1,Aa=2,Is=3,Ra=4,Ca=5,Pa=6,La=7,qh=0,Df=1,If=2,Ci=0,Uf=1,Nf=2,Ff=3,Of=4,zf=5,Bf=6,kf=7,Yh=300,Us=301,Ns=302,vo=303,Da=304,Do=306,xo=1e3,Ki=1001,Ia=1002,En=1003,Hf=1004,Cr=1005,Yn=1006,ko=1007,Ji=1008,Jn=1009,jh=1010,$h=1011,mr=1012,Il=1013,ts=1014,jn=1015,br=1016,Ul=1017,Nl=1018,gr=1020,Kh=35902,Jh=35899,Zh=1021,Qh=1022,Bn=1023,_r=1026,vr=1027,Fl=1028,Ol=1029,tu=1030,zl=1031,Bl=1033,ro=33776,oo=33777,ao=33778,lo=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,za=36196,Ba=37492,ka=37496,Ha=37808,Ga=37809,Va=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,ja=37815,$a=37816,Ka=37817,Ja=37818,Za=37819,Qa=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,ol=36285,al=36286,Gf=3200,Vf=3201,eu=0,Wf=1,bi="",xn="srgb",Fs="srgb-linear",Mo="linear",Ee="srgb",as=7680,wc=519,Xf=512,qf=513,Yf=514,nu=515,jf=516,$f=517,Kf=518,Jf=519,Tc=35044,Ac="300 es",$n=2e3,yo=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const ar=Math.PI/180,xr=180/Math.PI;function Gs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function kl(n,t){return(n%t+t)%t}function Zf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qf(n,t,e){return n!==t?(e-n)/(t-n):0}function lr(n,t,e){return(1-e)*n+e*t}function td(n,t,e,i){return lr(n,t,1-Math.exp(-e*i))}function ed(n,t=1){return t-Math.abs(kl(n,t*2)-t)}function nd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function id(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rd(n,t){return n+Math.random()*(t-n)}function od(n){return n*(.5-Math.random())}function ad(n){n!==void 0&&(Rc=n);let t=Rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ld(n){return n*ar}function cd(n){return n*xr}function hd(n){return(n&n-1)===0&&n!==0}function ud(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dd(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ho={DEG2RAD:ar,RAD2DEG:xr,generateUUID:Gs,clamp:ae,euclideanModulo:kl,mapLinear:Zf,inverseLerp:Qf,lerp:lr,damp:td,pingpong:ed,smoothstep:nd,smootherstep:id,randInt:sd,randFloat:rd,randFloatSpread:od,seededRandom:ad,degToRad:ld,radToDeg:cd,isPowerOfTwo:hd,ceilPowerOfTwo:ud,floorPowerOfTwo:fd,setQuaternionFromProperEuler:dd,normalize:rn,denormalize:Es};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const p=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==d||h!==g){let m=1-a;const f=l*p+c*d+h*g+u*v,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const C=Math.sqrt(S),R=Math.atan2(C,f*M);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}const x=a*M;if(l=l*m+p*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-a*d,t[e+2]=c*g+h*d+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Go=new z,Cc=new wr;class se{constructor(t,e,i,s,r,o,a,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],g=i[8],v=s[0],m=s[3],f=s[6],M=s[1],S=s[4],x=s[7],C=s[2],R=s[5],P=s[8];return r[0]=o*v+a*M+l*C,r[3]=o*m+a*S+l*R,r[6]=o*f+a*x+l*P,r[1]=c*v+h*M+u*C,r[4]=c*m+h*S+u*R,r[7]=c*f+h*x+u*P,r[2]=p*v+d*M+g*C,r[5]=p*m+d*S+g*R,r[8]=p*f+d*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,g=e*u+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new se;function iu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pd(){const n=So("canvas");return n.style.display="block",n}const Pc={};function Mr(n){n in Pc||(Pc[n]=!0,console.warn(n))}function md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Lc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){const n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:t,whitePoint:i,transfer:Mo,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const me=gd();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ls;class _d{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=So("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vd=0;class Hl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wo(s[o].image)):r.push(Wo(s[o]))}else r=Wo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Wo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_d.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xd=0;const Xo=new z;class nn extends Hs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,i=Ki,s=Ki,r=Yn,o=Ji,a=Bn,l=Jn,c=nn.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Gs(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Yh;nn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,i=0,s=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(d+1)/2,C=(f+1)/2,R=(h+p)/4,P=(u+v)/4,I=(g+m)/4;return S>x&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=R/i,r=P/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=R/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=P/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends Hs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends Md{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class su extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yd extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Lr.subVectors(this.max,$s),cs.subVectors(t.a,$s),hs.subVectors(t.b,$s),us.subVectors(t.c,$s),vi.subVectors(hs,cs),xi.subVectors(us,hs),zi.subVectors(cs,us);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-zi.z,zi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,zi.z,0,-zi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-zi.y,zi.x,0];return!qo(e,cs,hs,us,Lr)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,cs,hs,us,Lr))?!1:(Dr.crossVectors(vi,xi),e=[Dr.x,Dr.y,Dr.z],qo(e,cs,hs,us,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Pr=new Ii,cs=new z,hs=new z,us=new z,vi=new z,xi=new z,zi=new z,$s=new z,Lr=new z,Dr=new z,Bi=new z;function qo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Sd=new Ii,Ks=new z,Yo=new z;class ss{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Yo)),this.expandByPoint(Ks.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new z,jo=new z,Ir=new z,Mi=new z,$o=new z,Ur=new z,Ko=new z;class Gl{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jo.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=Mi.dot(this.direction),l=-Mi.dot(Ir),c=Mi.lengthSq(),h=Math.abs(1-o*o);let u,p,d,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jo).addScaledVector(Ir,p),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){$o.subVectors(e,t),Ur.subVectors(i,t),Ko.crossVectors($o,Ur);let o=this.direction.dot(Ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);const l=a*this.direction.dot(Ur.crossVectors(Mi,Ur));if(l<0)return null;const c=a*this.direction.dot($o.cross(Mi));if(c<0||l+c>o)return null;const h=-a*Mi.dot(Ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,bd)}lookAt(t,e,i){const s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),yi.crossVectors(i,mn),yi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),yi.crossVectors(i,mn)),yi.normalize(),Nr.crossVectors(mn,yi),s[0]=yi.x,s[4]=Nr.x,s[8]=mn.x,s[1]=yi.y,s[5]=Nr.y,s[9]=mn.y,s[2]=yi.z,s[6]=Nr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],g=i[2],v=i[6],m=i[10],f=i[14],M=i[3],S=i[7],x=i[11],C=i[15],R=s[0],P=s[4],I=s[8],y=s[12],_=s[1],b=s[5],U=s[9],O=s[13],K=s[2],q=s[6],D=s[10],A=s[14],T=s[3],F=s[7],B=s[11],k=s[15];return r[0]=o*R+a*_+l*K+c*T,r[4]=o*P+a*b+l*q+c*F,r[8]=o*I+a*U+l*D+c*B,r[12]=o*y+a*O+l*A+c*k,r[1]=h*R+u*_+p*K+d*T,r[5]=h*P+u*b+p*q+d*F,r[9]=h*I+u*U+p*D+d*B,r[13]=h*y+u*O+p*A+d*k,r[2]=g*R+v*_+m*K+f*T,r[6]=g*P+v*b+m*q+f*F,r[10]=g*I+v*U+m*D+f*B,r[14]=g*y+v*O+m*A+f*k,r[3]=M*R+S*_+x*K+C*T,r[7]=M*P+S*b+x*q+C*F,r[11]=M*I+S*U+x*D+C*B,r[15]=M*y+S*O+x*A+C*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*d-i*l*d)+v*(+e*l*d-e*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*p+s*o*u-i*o*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],f=t[15],M=u*m*c-v*p*c+v*l*d-a*m*d-u*l*f+a*p*f,S=g*p*c-h*m*c-g*l*d+o*m*d+h*l*f-o*p*f,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*f+o*u*f,C=g*u*l-h*v*l-g*a*p+o*v*p+h*a*m-o*u*m,R=e*M+i*S+s*x+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=M*P,t[1]=(v*p*r-u*m*r-v*s*d+i*m*d+u*s*f-i*p*f)*P,t[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*f+i*l*f)*P,t[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*d-i*l*d)*P,t[4]=S*P,t[5]=(h*m*r-g*p*r+g*s*d-e*m*d-h*s*f+e*p*f)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*P,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*d+e*l*d)*P,t[8]=x*P,t[9]=(g*u*r-h*v*r-g*i*d+e*v*d+h*i*f-e*u*f)*P,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*f+e*a*f)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*P,t[12]=C*P,t[13]=(h*v*s-g*u*s+g*i*p-e*v*p-h*i*m+e*u*m)*P,t[14]=(g*a*s-o*v*s-g*i*l+e*v*l+o*i*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*p+e*a*p)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,g=r*u,v=o*h,m=o*u,f=a*u,M=l*c,S=l*h,x=l*u,C=i.x,R=i.y,P=i.z;return s[0]=(1-(v+f))*C,s[1]=(d+x)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(d-x)*R,s[5]=(1-(p+f))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+S)*P,s[9]=(m-M)*P,s[10]=(1-(p+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=$n,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===$n)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const fs=new z,In=new ge,Ed=new z(0,0,0),bd=new z(1,1,1),yi=new z,Nr=new z,mn=new z,Ic=new ge,Uc=new wr;class Zn{constructor(t=0,e=0,i=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const Nc=new z,ds=new wr,si=new ge,Fr=new z,Js=new z,Td=new z,Ad=new wr,Fc=new z(1,0,0),Oc=new z(0,1,0),zc=new z(0,0,1),Bc={type:"added"},Rd={type:"removed"},ps={type:"childadded",child:null},Jo={type:"childremoved",child:null};class Pe extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new z,e=new Zn,i=new wr,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new se}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Js,Fr,this.up):si.lookAt(Fr,Js,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(si),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new z(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new z,ri=new z,Zo=new z,oi=new z,ms=new z,gs=new z,kc=new z,Qo=new z,ta=new z,ea=new z,na=new Oe,ia=new Oe,sa=new Oe;class zn{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Un.subVectors(s,e),ri.subVectors(i,e),Zo.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(ri),l=Un.dot(Zo),c=ri.dot(ri),h=ri.dot(Zo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,i),sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(na,r.x),o.addScaledVector(ia,r.y),o.addScaledVector(sa,r.z),o}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return zn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ms.subVectors(s,i),gs.subVectors(r,i),Qo.subVectors(t,i);const l=ms.dot(Qo),c=gs.dot(Qo);if(l<=0&&c<=0)return e.copy(i);ta.subVectors(t,s);const h=ms.dot(ta),u=gs.dot(ta);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ms,o);ea.subVectors(t,r);const d=ms.dot(ea),g=gs.dot(ea);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(gs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return kc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(kc,a);const f=1/(m+v+p);return o=v*f,a=p*f,e.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ra(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=kl(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ra(o,r,t+1/3),this.g=ra(o,r,t),this.b=ra(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const i=ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(tn.copy(this),t),Math.round(ae(tn.r*255,0,255))*65536+Math.round(ae(tn.g*255,0,255))*256+Math.round(ae(tn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=xn){me.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Or);const i=lr(Si.h,Or.h,e),s=lr(Si.s,Or.s,e),r=lr(Si.l,Or.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Qt;Qt.NAMES=ou;let Cd=0;class rs extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Ts,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=ba,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ba&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Je extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new z,zr=new Ht;let Pd=0;class Ze{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tc&&(t.usage=this.usage),t}}class au extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class lu extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class _e extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ld=0;const Rn=new ge,oa=new Pe,_s=new z,gn=new Ii,Zs=new Ii,Xe=new z;class ze extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?lu:au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(gn.min,Zs.min),gn.expandByPoint(Xe),Xe.addVectors(gn.max,Zs.max),gn.expandByPoint(Xe)):(gn.expandByPoint(Zs.min),gn.expandByPoint(Zs.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),Xe.add(_s)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;const c=new z,h=new z,u=new z,p=new Ht,d=new Ht,g=new Ht,v=new z,m=new z;function f(I,y,_){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(p),g.sub(p);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),a[I].add(v),a[y].add(v),a[_].add(v),l[I].add(m),l[y].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,y=M.length;I<y;++I){const _=M[I],b=_.start,U=_.count;for(let O=b,K=b+U;O<K;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new z,x=new z,C=new z,R=new z;function P(I){C.fromBufferAttribute(s,I),R.copy(C);const y=a[I];S.copy(y),S.sub(C.multiplyScalar(C.dot(y))).normalize(),x.crossVectors(R,y);const b=x.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,b)}for(let I=0,y=M.length;I<y;++I){const _=M[I],b=_.start,U=_.count;for(let O=b,K=b+U;O<K;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new Ze(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const p=c[h],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new ge,ki=new Gl,Br=new ss,Gc=new z,kr=new z,Hr=new z,Gr=new z,aa=new z,Vr=new z,Vc=new z,Wr=new z;class ln extends Pe{constructor(t=new ze,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(aa.fromBufferAttribute(u,t),o?Vr.addScaledVector(aa,h):Vr.addScaledVector(aa.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Br.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Br,Gc)===null||ki.origin.distanceToSquared(Gc)>(t.far-t.near)**2))&&(Hc.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,C=S;x<C;x+=3){const R=a.getX(x),P=a.getX(x+1),I=a.getX(x+2);s=Xr(this,f,t,i,c,h,u,R,P,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const M=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Xr(this,o,t,i,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],f=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,C=S;x<C;x+=3){const R=x,P=x+1,I=x+2;s=Xr(this,f,t,i,c,h,u,R,P,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){const M=m,S=m+1,x=m+2;s=Xr(this,o,t,i,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Dd(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:n}}function Xr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,kr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Gr);const h=Dd(n,t,e,i,kr,Hr,Gr,Vc);if(h){const u=new z;zn.getBarycoord(Vc,kr,Hr,Gr,u),s&&(h.uv=zn.getInterpolatedAttribute(s,a,l,c,u,new Ht)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,l,c,u,new Ht)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new z,materialIndex:0};zn.getNormal(kr,Hr,Gr,p.normal),h.face=p,h.barycoord=u}return h}class Ui extends ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(v,m,f,M,S,x,C,R,P,I,y){const _=x/P,b=C/I,U=x/2,O=C/2,K=R/2,q=P+1,D=I+1;let A=0,T=0;const F=new z;for(let B=0;B<D;B++){const k=B*b-O;for(let V=0;V<q;V++){const W=V*_-U;F[v]=W*M,F[m]=k*S,F[f]=K,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[f]=R>0?1:-1,h.push(F.x,F.y,F.z),u.push(V/P),u.push(1-B/I),A+=1}}for(let B=0;B<I;B++)for(let k=0;k<P;k++){const V=p+k+q*B,W=p+k+q*(B+1),tt=p+(k+1)+q*(B+1),J=p+(k+1)+q*B;l.push(V,W,J),l.push(W,tt,J),T+=6}a.addGroup(d,T,y),d+=T,p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=Os(n[e]);for(const s in i)t[s]=i[s]}return t}function Id(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Ud={clone:Os,merge:on};var Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class hu extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new z,Wc=new Ht,Xc=new Ht;class Mn extends hu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,xs=1;class Od extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(vs,xs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(vs,xs,t,e);r.layers=this.layers,this.add(r);const o=new Mn(vs,xs,t,e);o.layers=this.layers,this.add(o);const a=new Mn(vs,xs,t,e);a.layers=this.layers,this.add(a);const l=new Mn(vs,xs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(vs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uu extends nn{constructor(t=[],e=Us,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zd extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ri});r.uniforms.tEquirect.value=e;const o=new ln(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Yn),new Od(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class qe extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bd={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Vl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new Vl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wl extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kd extends nn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=En,h=En,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new ge,Yc=new ge,qr=[],jc=new Ii,Hd=new ge,Qs=new ln,tr=new ss;class zs extends ln{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),jc.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),tr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(i),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Yc.multiplyMatrices(i,Ms),Qs.matrixWorld=Yc,Qs.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){const l=qr[o];l.instanceId=r,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kd(new Float32Array(s*this.count),s,this.count,Fl,jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ca=new z,Gd=new z,Vd=new se;class Xi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ca.subVectors(i,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new ss,Wd=new Ht(.5,.5),Yr=new z;class Xl{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],v=r[9],m=r[10],f=r[11],M=r[12],S=r[13],x=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,f-g,C-M).normalize(),s[1].setComponents(c+o,d+h,f+g,C+M).normalize(),s[2].setComponents(c+a,d+u,f+v,C+S).normalize(),s[3].setComponents(c-a,d-u,f-v,C-S).normalize(),i)s[4].setComponents(l,p,m,x).normalize(),s[5].setComponents(c-l,d-p,f-m,C-x).normalize();else if(s[4].setComponents(c-l,d-p,f-m,C-x).normalize(),e===$n)s[5].setComponents(c+l,d+p,f+m,C+x).normalize();else if(e===yo)s[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=Wd.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fu extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eo=new z,bo=new z,$c=new ge,er=new Gl,jr=new ss,ha=new z,Kc=new z;class du extends Pe{constructor(t=new ze,e=new fu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Eo.fromBufferAttribute(e,s-1),bo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Eo.distanceTo(bo);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;$c.copy(s).invert(),er.copy(t.ray).applyMatrix4($c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const f=h.getX(v),M=h.getX(v+1),S=$r(this,t,er,l,f,M,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),f=$r(this,t,er,l,v,m,g-1);f&&e.push(f)}}else{const d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const f=$r(this,t,er,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=$r(this,t,er,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $r(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Eo.fromBufferAttribute(a,s),bo.fromBufferAttribute(a,r),e.distanceSqToSegment(Eo,bo,ha,Kc)>i)return;ha.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ha);if(!(c<t.near||c>t.far))return{distance:c,point:Kc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Jc=new z,Zc=new z;class Xd extends du{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jc.fromBufferAttribute(e,s),Zc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jc.distanceTo(Zc);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ql extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qc=new ge,ll=new Gl,Kr=new ss,Jr=new z;class Yl extends Pe{constructor(t=new ze,e=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;Qc.copy(s).invert(),ll.copy(t.ray).applyMatrix4(Qc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,v=d;g<v;g++){const m=c.getX(g);Jr.fromBufferAttribute(u,m),th(Jr,m,l,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=p,v=d;g<v;g++)Jr.fromBufferAttribute(u,g),th(Jr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function th(n,t,e,i,s,r,o){const a=ll.distanceSqToPoint(n);if(a<e){const l=new z;ll.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qd extends nn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pu extends nn{constructor(t,e,i=ts,s,r,o,a=En,l=En,c,h=_r,u=1){if(h!==_r&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mu extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vs extends ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],d=[];let g=0;const v=[],m=i/2;let f=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function M(){const x=new z,C=new z;let R=0;const P=(e-t)/i;for(let I=0;I<=r;I++){const y=[],_=I/r,b=_*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,K=O*l+a,q=Math.sin(K),D=Math.cos(K);C.x=b*q,C.y=-_*i+m,C.z=b*D,u.push(C.x,C.y,C.z),x.set(q,P,D).normalize(),p.push(x.x,x.y,x.z),d.push(O,1-_),y.push(g++)}v.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){const _=v[y][I],b=v[y+1][I],U=v[y+1][I+1],O=v[y][I+1];(t>0||y!==0)&&(h.push(_,b,O),R+=3),(e>0||y!==r-1)&&(h.push(b,U,O),R+=3)}c.addGroup(f,R,0),f+=R}function S(x){const C=g,R=new Ht,P=new z;let I=0;const y=x===!0?t:e,_=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*_,0),p.push(0,_,0),d.push(.5,.5),g++;const b=g;for(let U=0;U<=s;U++){const K=U/s*l+a,q=Math.cos(K),D=Math.sin(K);P.x=y*D,P.y=m*_,P.z=y*q,u.push(P.x,P.y,P.z),p.push(0,_,0),R.x=q*.5+.5,R.y=D*.5*_+.5,d.push(R.x,R.y),g++}for(let U=0;U<s;U++){const O=C+U,K=b+U;x===!0?h.push(K,K+1,O):h.push(K+1,K,O),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jl extends ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new z,x=new z,C=new z;for(let R=0;R<e.length;R+=3)d(e[R+0],S),d(e[R+1],x),d(e[R+2],C),l(S,x,C,M)}function l(M,S,x,C){const R=C+1,P=[];for(let I=0;I<=R;I++){P[I]=[];const y=M.clone().lerp(x,I/R),_=S.clone().lerp(x,I/R),b=R-I;for(let U=0;U<=b;U++)U===0&&I===R?P[I][U]=y:P[I][U]=y.clone().lerp(_,U/b)}for(let I=0;I<R;I++)for(let y=0;y<2*(R-I)-1;y++){const _=Math.floor(y/2);y%2===0?(p(P[I][_+1]),p(P[I+1][_]),p(P[I][_])):(p(P[I][_+1]),p(P[I+1][_+1]),p(P[I+1][_]))}}function c(M){const S=new z;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(M),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const M=new z;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const x=m(M)/2/Math.PI+.5,C=f(M)/Math.PI+.5;o.push(x,1-C)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const S=o[M+0],x=o[M+2],C=o[M+4],R=Math.max(S,x,C),P=Math.min(S,x,C);R>.9&&P<.1&&(S<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function d(M,S){const x=M*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const M=new z,S=new z,x=new z,C=new z,R=new Ht,P=new Ht,I=new Ht;for(let y=0,_=0;y<r.length;y+=9,_+=6){M.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),R.set(o[_+0],o[_+1]),P.set(o[_+2],o[_+3]),I.set(o[_+4],o[_+5]),C.copy(M).add(S).add(x).divideScalar(3);const b=m(C);v(R,_+0,M,b),v(P,_+2,S,b),v(I,_+4,x,b)}}function v(M,S,x,C){C<0&&M.x===1&&(o[S]=M.x-1),x.x===0&&x.z===0&&(o[S]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jl(t.vertices,t.indices,t.radius,t.details)}}class wo extends jl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wo(t.radius,t.detail)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new z,s=[],r=[],o=[],a=new z,l=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gu extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yd extends gu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Zr=new z,ua=new $l,fa=new $l,da=new $l;class Rs extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),c=Zr);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ua.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),fa.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),da.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),fa.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),da.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(ua.calc(l),fa.calc(l),da.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function eh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function jd(n,t){const e=1-n;return e*e*t}function $d(n,t){return 2*(1-n)*n*t}function Kd(n,t){return n*n*t}function cr(n,t,e,i){return jd(n,t)+$d(n,e)+Kd(n,i)}function Jd(n,t){const e=1-n;return e*e*e*t}function Zd(n,t){const e=1-n;return 3*e*e*n*t}function Qd(n,t){return 3*(1-n)*n*n*t}function tp(n,t){return n*n*n*t}function hr(n,t,e,i,s){return Jd(n,t)+Zd(n,e)+Qd(n,i)+tp(n,s)}class ep extends _i{constructor(t=new Ht,e=new Ht,i=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ht){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class np extends _i{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y),hr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ip extends _i{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sp extends _i{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends _i{constructor(t=new Ht,e=new Ht,i=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ht){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends _i{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y),cr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class op extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(eh(a,l.x,c.x,h.x,u.x),eh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}}var ap=Object.freeze({__proto__:null,ArcCurve:Yd,CatmullRomCurve3:Rs,CubicBezierCurve:ep,CubicBezierCurve3:np,EllipseCurve:gu,LineCurve:ip,LineCurve3:sp,QuadraticBezierCurve:rp,QuadraticBezierCurve3:_u,SplineCurve:op});class Ni extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,d=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const M=f*p-o;for(let S=0;S<c;S++){const x=S*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const S=M+c*f,x=M+c*(f+1),C=M+1+c*(f+1),R=M+1+c*f;d.push(S,x,R),d.push(x,C,R)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Kl extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const p=(e-t)/s,d=new z,g=new Ht;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const f=r+m/i*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){const m=v*(i+1);for(let f=0;f<i;f++){const M=f+m,S=M,x=M+i+1,C=M+i+2,R=M+1;a.push(S,x,R),a.push(x,C,R)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Io extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new z,p=new z,d=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const M=[],S=f/i;let x=0;f===0&&o===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const R=C/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(R+x,1-S),M.push(c++)}h.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const S=h[f][M+1],x=h[f][M],C=h[f+1][M],R=h[f+1][M+1];(f!==0||o>0)&&d.push(S,x,R),(f!==i-1||l<Math.PI)&&d.push(x,C,R)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Uo extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new z,u=new z,p=new z;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(v,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class No extends ze{constructor(t=new _u(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new Ht;let h=new z;const u=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),M(),f()}function m(S){h=t.getPointAt(S/e,h);const x=o.normals[S],C=o.binormals[S];for(let R=0;R<=s;R++){const P=R/s*Math.PI*2,I=Math.sin(P),y=-Math.cos(P);l.x=y*x.x+I*C.x,l.y=y*x.y+I*C.y,l.z=y*x.z+I*C.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){const C=(s+1)*(S-1)+(x-1),R=(s+1)*S+(x-1),P=(s+1)*S+x,I=(s+1)*(S-1)+x;g.push(C,R,I),g.push(R,P,I)}}function M(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new No(new ap[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ws extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lp extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cp extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vu extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xu extends vu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pa=new ge,nh=new z,ih=new z;class hp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Jl extends hu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class up extends hp{constructor(){super(new Jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zl extends vu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new up}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fp extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function sh(n,t,e,i){const s=dp(i);switch(e){case Zh:return n*t;case Fl:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case tu:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Qh:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case Bl:return n*t*4/s.components*s.byteLength;case ro:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:case Oa:return Math.max(n,16)*Math.max(t,8)/4;case Ua:case Fa:return Math.max(n,8)*Math.max(t,8)/2;case za:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ol:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(n){switch(n){case Jn:case jh:return{byteLength:1,components:1};case mr:case $h:case br:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case ts:case Il:case jn:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);function Mu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function pp(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,a0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,d0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,p0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,km=`#define TOON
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
}`,Hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:xp,alphatest_pars_fragment:Mp,aomap_fragment:yp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:bp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:zp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:jp,envmap_pars_fragment:$p,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:a0,envmap_vertex:Jp,fog_vertex:Zp,fog_pars_vertex:Qp,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:M0,map_fragment:y0,map_pars_fragment:S0,map_particle_fragment:E0,map_particle_pars_fragment:b0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:I0,normal_pars_fragment:U0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:Z0,shadowmask_pars_fragment:Q0,skinbase_vertex:tm,skinning_pars_vertex:em,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:fm,worldpos_vertex:dm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:_m,cube_vert:vm,cube_frag:xm,depth_vert:Mm,depth_frag:ym,distanceRGBA_vert:Sm,distanceRGBA_frag:Em,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Am,meshbasic_vert:Rm,meshbasic_frag:Cm,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Im,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:zm,meshphysical_frag:Bm,meshtoon_vert:km,meshtoon_frag:Hm,points_vert:Gm,points_frag:Vm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},xt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},qn={basic:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:on([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:on([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:on([xt.points,xt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:on([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:on([xt.common,xt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:on([xt.sprite,xt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:on([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:on([xt.lights,xt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};qn.physical={uniforms:on([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Qr={r:0,b:0,g:0},Gi=new Zn,jm=new ge;function $m(n,t,e,i,s,r,o){const a=new Qt(0);let l=r===!0?0:1,c,h,u=null,p=0,d=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const C=g(S);C===null?f(a,l):C&&C.isColor&&(f(C,1),x=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===Do)?(h===void 0&&(h=new ln(new Ui(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Os(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(Gi)),h.material.toneMapped=me.getTransfer(C.colorSpace)!==Ee,(u!==C||p!==C.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,p=C.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ln(new Ni(2,2),new Qn({name:"BackgroundMaterial",uniforms:Os(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=me.getTransfer(C.colorSpace)!==Ee,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||p!==C.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,p=C.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,x){S.getRGB(Qr,cu(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:v,addToRenderList:m,dispose:M}}function Km(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function a(_,b,U,O,K){let q=!1;const D=u(O,U,b);r!==D&&(r=D,c(r.object)),q=d(_,O,U,K),q&&g(_,O,U,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(_,b,U,O),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,b,U){const O=U.wireframe===!0;let K=i[_.id];K===void 0&&(K={},i[_.id]=K);let q=K[b.id];q===void 0&&(q={},K[b.id]=q);let D=q[O];return D===void 0&&(D=p(l()),q[O]=D),D}function p(_){const b=[],U=[],O=[];for(let K=0;K<e;K++)b[K]=0,U[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,b,U,O){const K=r.attributes,q=b.attributes;let D=0;const A=U.getAttributes();for(const T in A)if(A[T].location>=0){const B=K[T];let k=q[T];if(k===void 0&&(T==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),T==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),B===void 0||B.attribute!==k||k&&B.data!==k.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function g(_,b,U,O){const K={},q=b.attributes;let D=0;const A=U.getAttributes();for(const T in A)if(A[T].location>=0){let B=q[T];B===void 0&&(T==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),T==="instanceColor"&&_.instanceColor&&(B=_.instanceColor));const k={};k.attribute=B,B&&B.data&&(k.data=B.data),K[T]=k,D++}r.attributes=K,r.attributesNum=D,r.index=O}function v(){const _=r.newAttributes;for(let b=0,U=_.length;b<U;b++)_[b]=0}function m(_){f(_,0)}function f(_,b){const U=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;U[_]=1,O[_]===0&&(n.enableVertexAttribArray(_),O[_]=1),K[_]!==b&&(n.vertexAttribDivisor(_,b),K[_]=b)}function M(){const _=r.newAttributes,b=r.enabledAttributes;for(let U=0,O=b.length;U<O;U++)b[U]!==_[U]&&(n.disableVertexAttribArray(U),b[U]=0)}function S(_,b,U,O,K,q,D){D===!0?n.vertexAttribIPointer(_,b,U,K,q):n.vertexAttribPointer(_,b,U,O,K,q)}function x(_,b,U,O){v();const K=O.attributes,q=U.getAttributes(),D=b.defaultAttributeValues;for(const A in q){const T=q[A];if(T.location>=0){let F=K[A];if(F===void 0&&(A==="instanceMatrix"&&_.instanceMatrix&&(F=_.instanceMatrix),A==="instanceColor"&&_.instanceColor&&(F=_.instanceColor)),F!==void 0){const B=F.normalized,k=F.itemSize,V=t.get(F);if(V===void 0)continue;const W=V.buffer,tt=V.type,J=V.bytesPerElement,H=tt===n.INT||tt===n.UNSIGNED_INT||F.gpuType===Il;if(F.isInterleavedBufferAttribute){const nt=F.data,rt=nt.stride,Q=F.offset;if(nt.isInstancedInterleavedBuffer){for(let ct=0;ct<T.locationSize;ct++)f(T.location+ct,nt.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ct=0;ct<T.locationSize;ct++)m(T.location+ct);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ct=0;ct<T.locationSize;ct++)S(T.location+ct,k/T.locationSize,tt,B,rt*J,(Q+k/T.locationSize*ct)*J,H)}else{if(F.isInstancedBufferAttribute){for(let nt=0;nt<T.locationSize;nt++)f(T.location+nt,F.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let nt=0;nt<T.locationSize;nt++)m(T.location+nt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let nt=0;nt<T.locationSize;nt++)S(T.location+nt,k/T.locationSize,tt,B,k*J,k/T.locationSize*nt*J,H)}}else if(D!==void 0){const B=D[A];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(T.location,B);break;case 3:n.vertexAttrib3fv(T.location,B);break;case 4:n.vertexAttrib4fv(T.location,B);break;default:n.vertexAttrib1fv(T.location,B)}}}}M()}function C(){I();for(const _ in i){const b=i[_];for(const U in b){const O=b[U];for(const K in O)h(O[K].object),delete O[K];delete b[U]}delete i[_]}}function R(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const U in b){const O=b[U];for(const K in O)h(O[K].object),delete O[K];delete b[U]}delete i[_.id]}function P(_){for(const b in i){const U=i[b];if(U[_.id]===void 0)continue;const O=U[_.id];for(const K in O)h(O[K].object),delete O[K];delete U[_.id]}}function I(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Jm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,p){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Jn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==jn&&!I)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:R}}function Qm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Xi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,S=M*4;let x=f.clippingState||null;l.value=x,x=h(g,p,S,d);for(let C=0;C!==S;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=d+v*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,x=d;S!==v;++S,x+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function tg(n){let t=new WeakMap;function e(o,a){return a===vo?o.mapping=Us:a===Da&&(o.mapping=Ns),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===vo||a===Da)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zd(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const bs=4,rh=[.125,.215,.35,.446,.526,.582],$i=20,ma=new Jl,oh=new Qt;let ga=null,_a=0,va=0,xa=!1;const qi=(1+Math.sqrt(5))/2,ys=1/qi,ah=[new z(-qi,ys,0),new z(qi,ys,0),new z(-ys,0,qi),new z(ys,0,qi),new z(0,qi,-ys),new z(0,qi,ys),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],eg=new z;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=eg}=r;ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,va),this._renderer.xr.enabled=xa,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:br,format:Bn,colorSpace:Fs,depthBuffer:!1},s=ch(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){const e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,i,s,r){const l=new Mn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(oh),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Je({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new ln(new Ui,v);let f=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,f=!0):(v.color.copy(oh),f=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const C=this._cubeSize;to(s,x*C,S>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;to(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ma)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ln(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const f=[];let M=0;for(let P=0;P<$i;++P){const I=P/v,y=Math.exp(-I*I/2);f.push(y),P===0?M+=y:P<m&&(M+=2*y)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;const x=this._sizeLods[s],C=3*x*(s>S-bs?s-S+bs:0),R=4*(this._cubeSize-x);to(e,C,R,3*x,2*x),l.setRenderTarget(e),l.render(u,ma)}}function ng(n){const t=[],e=[],i=[];let s=n;const r=n-bs+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-bs?l=rh[o-n+bs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let R=0;R<d;R++){const P=R%3*2/3-1,I=R>2?0:-1,y=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];M.set(y,v*g*R),S.set(p,m*g*R);const _=[R,R,R,R,R,R];x.set(_,f*g*R)}const C=new ze;C.setAttribute("position",new Ze(M,v)),C.setAttribute("uv",new Ze(S,m)),C.setAttribute("faceIndex",new Ze(x,f)),t.push(C),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ch(n,t,e){const i=new es(n,t,e);return i.texture.mapping=Do,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ig(n,t,e){const i=new Float32Array($i),s=new z(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function hh(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function uh(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===vo||l===Da,h=l===Us||l===Ns;if(c||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new lh(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new lh(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function og(n,t,e,i){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const d in p)t.update(p[d],n.ARRAY_BUFFER)}function c(u){const p=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,x=M.length;S<x;S+=3){const C=M[S+0],R=M[S+1],P=M[S+2];p.push(C,R,R,P,P,C)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const C=S+0,R=S+1,P=S+2;p.push(C,R,R,P,P,C)}}else return;const m=new(iu(p)?lu:au)(p,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const p=r.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ag(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*o,g),e.update(d,i,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,i,1)}function u(p,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=d[M]*v[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cg(n,t,e){const i=new WeakMap,s=new Oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let _=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,R=1;C>t.maxTextureSize&&(R=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const P=new Float32Array(C*R*4*u),I=new su(P,C,R,u);I.type=jn,I.needsUpdate=!0;const y=x*4;for(let b=0;b<u;b++){const U=f[b],O=M[b],K=S[b],q=C*R*4*b;for(let D=0;D<U.count;D++){const A=D*y;g===!0&&(s.fromBufferAttribute(U,D),P[q+A+0]=s.x,P[q+A+1]=s.y,P[q+A+2]=s.z,P[q+A+3]=0),v===!0&&(s.fromBufferAttribute(O,D),P[q+A+4]=s.x,P[q+A+5]=s.y,P[q+A+6]=s.z,P[q+A+7]=0),m===!0&&(s.fromBufferAttribute(K,D),P[q+A+8]=s.x,P[q+A+9]=s.y,P[q+A+10]=s.z,P[q+A+11]=K.itemSize===4?s.w:1)}}p={count:u,texture:I,size:new Ht(C,R)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function hg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const yu=new nn,fh=new pu(1,1),Su=new su,Eu=new yd,bu=new uu,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function Xs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fo(n,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ug(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;_h.set(i),n.uniformMatrix2fv(this.addr,!1,_h),We(e,i)}}function gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;gh.set(i),n.uniformMatrix3fv(this.addr,!1,gh),We(e,i)}}function _g(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;mh.set(i),n.uniformMatrix4fv(this.addr,!1,mh),We(e,i)}}function vg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Sg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fh.compareFunction=nu,r=fh):r=yu,e.setTexture2D(t||r,s)}function Ag(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eu,s)}function Rg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bu,s)}function Cg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Su,s)}function Pg(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return Eg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(n,t){n.uniform1fv(this.addr,t)}function Dg(n,t){const e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function Ig(n,t){const e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function Ug(n,t){const e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function Ng(n,t){const e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fg(n,t){const e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Og(n,t){const e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zg(n,t){n.uniform1iv(this.addr,t)}function Bg(n,t){n.uniform2iv(this.addr,t)}function kg(n,t){n.uniform3iv(this.addr,t)}function Hg(n,t){n.uniform4iv(this.addr,t)}function Gg(n,t){n.uniform1uiv(this.addr,t)}function Vg(n,t){n.uniform2uiv(this.addr,t)}function Wg(n,t){n.uniform3uiv(this.addr,t)}function Xg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yu,r[o])}function Yg(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function jg(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bu,r[o])}function $g(n,t,e){const i=this.cache,s=t.length,r=Fo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Su,r[o])}function Kg(n){switch(n){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return $g}}class Jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function vh(n,t){n.seq.push(t),n.map[t.id]=t}function t1(n,t,e){const i=n.name,s=i.length;for(Ma.lastIndex=0;;){const r=Ma.exec(i),o=Ma.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vh(e,c===void 0?new Jg(a,n,t):new Zg(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Qg(a),vh(e,u)),e=u}}}class co{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function xh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const e1=37297;let n1=0;function i1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Mh=new se;function s1(n){me._getMatrix(Mh,me.workingColorSpace,n);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Mo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i1(n.getShaderSource(t),a)}else return r}function r1(n,t){const e=s1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(n,t){let e;switch(t){case Uf:e="Linear";break;case Nf:e="Reinhard";break;case Ff:e="Cineon";break;case Of:e="ACESFilmic";break;case Bf:e="AgX";break;case kf:e="Neutral";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const eo=new z;function a1(){me.getLuminanceCoefficients(eo);const n=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function c1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function rr(n){return n!==""}function Sh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(n){return n.replace(u1,d1)}const f1=new Map;function d1(n,t){let e=re[t];if(e===void 0){const i=f1.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}const p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(p1,m1)}function m1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function g1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function _1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function x1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function M1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=g1(e),c=_1(e),h=v1(e),u=x1(e),p=M1(e),d=l1(e),g=c1(r),v=s.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(m=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?re.tonemapping_pars_fragment:"",e.toneMapping!==Ci?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=cl(o),o=Sh(o,e),o=Eh(o,e),a=cl(a),a=Sh(a,e),a=Eh(a,e),o=bh(o),a=bh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+m+o,x=M+f+a,C=xh(s,s.VERTEX_SHADER,S),R=xh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(b){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(C)||"",K=s.getShaderInfoLog(R)||"",q=U.trim(),D=O.trim(),A=K.trim();let T=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,R);else{const B=yh(s,C,"vertex"),k=yh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+q+`
`+B+`
`+k)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||A==="")&&(F=!1);F&&(b.diagnostics={runnable:T,programLog:q,vertexShader:{log:D,prefix:m},fragmentShader:{log:A,prefix:f}})}s.deleteShader(C),s.deleteShader(R),I=new co(s,v),y=h1(s,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,e1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=R,this}let S1=0;class E1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new b1(t),e.set(t,i)),i}}class b1{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}}function w1(n,t,e,i,s,r,o){const a=new ru,l=new E1,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,b,U,O){const K=U.fog,q=O.geometry,D=y.isMeshStandardMaterial?U.environment:null,A=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),T=A&&A.mapping===Do?A.image.height:null,F=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const B=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,k=B!==void 0?B.length:0;let V=0;q.morphAttributes.position!==void 0&&(V=1),q.morphAttributes.normal!==void 0&&(V=2),q.morphAttributes.color!==void 0&&(V=3);let W,tt,J,H;if(F){const ve=qn[F];W=ve.vertexShader,tt=ve.fragmentShader}else W=y.vertexShader,tt=y.fragmentShader,l.update(y),J=l.getVertexShaderID(y),H=l.getFragmentShaderID(y);const nt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Q=O.isInstancedMesh===!0,ct=O.isBatchedMesh===!0,Ut=!!y.map,he=!!y.matcap,N=!!A,ye=!!y.aoMap,Xt=!!y.lightMap,Gt=!!y.bumpMap,dt=!!y.normalMap,Nt=!!y.displacementMap,St=!!y.emissiveMap,Yt=!!y.metalnessMap,ee=!!y.roughnessMap,ue=y.anisotropy>0,L=y.clearcoat>0,E=y.dispersion>0,j=y.iridescence>0,it=y.sheen>0,at=y.transmission>0,st=ue&&!!y.anisotropyMap,Ft=L&&!!y.clearcoatMap,gt=L&&!!y.clearcoatNormalMap,Pt=L&&!!y.clearcoatRoughnessMap,Ot=j&&!!y.iridescenceMap,ht=j&&!!y.iridescenceThicknessMap,Et=it&&!!y.sheenColorMap,jt=it&&!!y.sheenRoughnessMap,zt=!!y.specularMap,Mt=!!y.specularColorMap,ne=!!y.specularIntensityMap,G=at&&!!y.transmissionMap,pt=at&&!!y.thicknessMap,_t=!!y.gradientMap,At=!!y.alphaMap,ut=y.alphaTest>0,ot=!!y.alphaHash,Lt=!!y.extensions;let Zt=Ci;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const we={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:tt,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:H,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ct,batchingColor:ct&&O._colorsTexture!==null,instancing:Q,instancingColor:Q&&O.instanceColor!==null,instancingMorph:Q&&O.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Fs,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:he,envMap:N,envMapMode:N&&A.mapping,envMapCubeUVHeight:T,aoMap:ye,lightMap:Xt,bumpMap:Gt,normalMap:dt,displacementMap:p&&Nt,emissiveMap:St,normalMapObjectSpace:dt&&y.normalMapType===Wf,normalMapTangentSpace:dt&&y.normalMapType===eu,metalnessMap:Yt,roughnessMap:ee,anisotropy:ue,anisotropyMap:st,clearcoat:L,clearcoatMap:Ft,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pt,dispersion:E,iridescence:j,iridescenceMap:Ot,iridescenceThicknessMap:ht,sheen:it,sheenColorMap:Et,sheenRoughnessMap:jt,specularMap:zt,specularColorMap:Mt,specularIntensityMap:ne,transmission:at,transmissionMap:G,thicknessMap:pt,gradientMap:_t,opaque:y.transparent===!1&&y.blending===Ts&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:ut,alphaHash:ot,combine:y.combine,mapUv:Ut&&v(y.map.channel),aoMapUv:ye&&v(y.aoMap.channel),lightMapUv:Xt&&v(y.lightMap.channel),bumpMapUv:Gt&&v(y.bumpMap.channel),normalMapUv:dt&&v(y.normalMap.channel),displacementMapUv:Nt&&v(y.displacementMap.channel),emissiveMapUv:St&&v(y.emissiveMap.channel),metalnessMapUv:Yt&&v(y.metalnessMap.channel),roughnessMapUv:ee&&v(y.roughnessMap.channel),anisotropyMapUv:st&&v(y.anisotropyMap.channel),clearcoatMapUv:Ft&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:jt&&v(y.sheenRoughnessMap.channel),specularMapUv:zt&&v(y.specularMap.channel),specularColorMapUv:Mt&&v(y.specularColorMap.channel),specularIntensityMapUv:ne&&v(y.specularIntensityMap.channel),transmissionMapUv:G&&v(y.transmissionMap.channel),thicknessMapUv:pt&&v(y.thicknessMap.channel),alphaMapUv:At&&v(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(dt||ue),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(Ut||At),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&me.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&me.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function f(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)_.push(b),_.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(M(_,y),S(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function M(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const _=g[y.type];let b;if(_){const U=qn[_];b=Ud.clone(U.uniforms)}else b=y.uniforms;return b}function C(y,_){let b;for(let U=0,O=h.length;U<O;U++){const K=h[U];if(K.cacheKey===_){b=K,++b.usedTimes;break}}return b===void 0&&(b=new y1(n,_,y,r),h.push(b)),b}function R(y){if(--y.usedTimes===0){const _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function P(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:I}}function T1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function A1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Th(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ah(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,d,g,v,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,p,d,g,v,m){const f=o(u,p,d,g,v,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,p,d,g,v,m){const f=o(u,p,d,g,v,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||A1),i.length>1&&i.sort(p||Th),s.length>1&&s.sort(p||Th)}function h(){for(let u=t,p=n.length;u<p;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function R1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ah,n.set(i,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Qt};break;case"SpotLight":e={position:new z,direction:new z,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function P1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let L1=0;function D1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I1(n){const t=new C1,e=P1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const s=new z,r=new ge,o=new ge;function a(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,M=0,S=0,x=0,C=0,R=0,P=0;c.sort(D1);for(let y=0,_=c.length;y<_;y++){const b=c[y],U=b.color,O=b.intensity,K=b.distance,q=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=U.r*O,u+=U.g*O,p+=U.b*O;else if(b.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(b.sh.coefficients[D],O);P++}else if(b.isDirectionalLight){const D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const A=b.shadow,T=e.get(b);T.shadowIntensity=A.intensity,T.shadowBias=A.bias,T.shadowNormalBias=A.normalBias,T.shadowRadius=A.radius,T.shadowMapSize=A.mapSize,i.directionalShadow[d]=T,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=b.shadow.matrix,M++}i.directional[d]=D,d++}else if(b.isSpotLight){const D=t.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(U).multiplyScalar(O),D.distance=K,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,i.spot[v]=D;const A=b.shadow;if(b.map&&(i.spotLightMap[C]=b.map,C++,A.updateMatrices(b),b.castShadow&&R++),i.spotLightMatrix[v]=A.matrix,b.castShadow){const T=e.get(b);T.shadowIntensity=A.intensity,T.shadowBias=A.bias,T.shadowNormalBias=A.normalBias,T.shadowRadius=A.radius,T.shadowMapSize=A.mapSize,i.spotShadow[v]=T,i.spotShadowMap[v]=q,x++}v++}else if(b.isRectAreaLight){const D=t.get(b);D.color.copy(U).multiplyScalar(O),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=D,m++}else if(b.isPointLight){const D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){const A=b.shadow,T=e.get(b);T.shadowIntensity=A.intensity,T.shadowBias=A.bias,T.shadowNormalBias=A.normalBias,T.shadowRadius=A.radius,T.shadowMapSize=A.mapSize,T.shadowCameraNear=A.camera.near,T.shadowCameraFar=A.camera.far,i.pointShadow[g]=T,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=b.shadow.matrix,S++}i.point[g]=D,g++}else if(b.isHemisphereLight){const D=t.get(b);D.skyColor.copy(b.color).multiplyScalar(O),D.groundColor.copy(b.groundColor).multiplyScalar(O),i.hemi[f]=D,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==C||I.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,I.directionalLength=d,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=C,I.numLightProbes=P,i.version=L1++)}function l(c,h){let u=0,p=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const S=c[f];if(S.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Rh(n){const t=new I1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function U1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Rh(n),t.set(s,[a])):r>=o.length?(a=new Rh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O1(n,t,e){let i=new Xl;const s=new Ht,r=new Ht,o=new Oe,a=new lp({depthPacking:Vf}),l=new cp,c={},h=e.maxTextureSize,u={[Li]:hn,[hn]:Li,[Ye]:Ye},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ln(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let f=this.type;this.render=function(R,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const y=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ri),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=f!==ai&&this.type===ai,K=f===ai&&this.type!==ai;for(let q=0,D=R.length;q<D;q++){const A=R[q],T=A.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const F=T.getFrameExtents();if(s.multiply(F),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,T.mapSize.y=r.y)),T.map===null||O===!0||K===!0){const k=this.type!==ai?{minFilter:En,magFilter:En}:{};T.map!==null&&T.map.dispose(),T.map=new es(s.x,s.y,k),T.map.texture.name=A.name+".shadowMap",T.camera.updateProjectionMatrix()}n.setRenderTarget(T.map),n.clear();const B=T.getViewportCount();for(let k=0;k<B;k++){const V=T.getViewport(k);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(o),T.updateMatrices(A,k),i=T.getFrustum(),x(P,I,T.camera,A,this.type)}T.isPointLightShadow!==!0&&this.type===ai&&M(T,I),T.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,b)};function M(R,P){const I=t.update(v);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new es(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(P,null,I,p,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(P,null,I,d,v,null)}function S(R,P,I,y){let _=null;const b=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)_=b;else if(_=I.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const U=_.uuid,O=P.uuid;let K=c[U];K===void 0&&(K={},c[U]=K);let q=K[O];q===void 0&&(q=_.clone(),K[O]=q,P.addEventListener("dispose",C)),_=q}if(_.visible=P.visible,_.wireframe=P.wireframe,y===ai?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=n.properties.get(_);U.light=I}return _}function x(R,P,I,y,_){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===ai)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const O=t.update(R),K=R.material;if(Array.isArray(K)){const q=O.groups;for(let D=0,A=q.length;D<A;D++){const T=q[D],F=K[T.materialIndex];if(F&&F.visible){const B=S(R,F,y,_);R.onBeforeShadow(n,R,P,I,O,B,T),n.renderBufferDirect(I,null,O,B,R,T),R.onAfterShadow(n,R,P,I,O,B,T)}}}else if(K.visible){const q=S(R,K,y,_);R.onBeforeShadow(n,R,P,I,O,q,null),n.renderBufferDirect(I,null,O,q,R,null),R.onAfterShadow(n,R,P,I,O,q,null)}}const U=R.children;for(let O=0,K=U.length;O<K;O++)x(U[O],P,I,y,_)}function C(R){R.target.removeEventListener("dispose",C);for(const I in c){const y=c[I],_=R.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const z1={[wa]:Ta,[Aa]:Pa,[Ra]:La,[Is]:Ca,[Ta]:wa,[Pa]:Aa,[La]:Ra,[Ca]:Is};function B1(n,t){function e(){let G=!1;const pt=new Oe;let _t=null;const At=new Oe(0,0,0,0);return{setMask:function(ut){_t!==ut&&!G&&(n.colorMask(ut,ut,ut,ut),_t=ut)},setLocked:function(ut){G=ut},setClear:function(ut,ot,Lt,Zt,we){we===!0&&(ut*=Zt,ot*=Zt,Lt*=Zt),pt.set(ut,ot,Lt,Zt),At.equals(pt)===!1&&(n.clearColor(ut,ot,Lt,Zt),At.copy(pt))},reset:function(){G=!1,_t=null,At.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,_t=null,At=null,ut=null;return{setReversed:function(ot){if(pt!==ot){const Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;const Zt=ut;ut=null,this.setClear(Zt)}},getReversed:function(){return pt},setTest:function(ot){ot?nt(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(ot){_t!==ot&&!G&&(n.depthMask(ot),_t=ot)},setFunc:function(ot){if(pt&&(ot=z1[ot]),At!==ot){switch(ot){case wa:n.depthFunc(n.NEVER);break;case Ta:n.depthFunc(n.ALWAYS);break;case Aa:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Ca:n.depthFunc(n.GEQUAL);break;case Pa:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=ot}},setLocked:function(ot){G=ot},setClear:function(ot){ut!==ot&&(pt&&(ot=1-ot),n.clearDepth(ot),ut=ot)},reset:function(){G=!1,_t=null,At=null,ut=null,pt=!1}}}function s(){let G=!1,pt=null,_t=null,At=null,ut=null,ot=null,Lt=null,Zt=null,we=null;return{setTest:function(ve){G||(ve?nt(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(ve){pt!==ve&&!G&&(n.stencilMask(ve),pt=ve)},setFunc:function(ve,ei,Gn){(_t!==ve||At!==ei||ut!==Gn)&&(n.stencilFunc(ve,ei,Gn),_t=ve,At=ei,ut=Gn)},setOp:function(ve,ei,Gn){(ot!==ve||Lt!==ei||Zt!==Gn)&&(n.stencilOp(ve,ei,Gn),ot=ve,Lt=ei,Zt=Gn)},setLocked:function(ve){G=ve},setClear:function(ve){we!==ve&&(n.clearStencil(ve),we=ve)},reset:function(){G=!1,pt=null,_t=null,At=null,ut=null,ot=null,Lt=null,Zt=null,we=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,M=null,S=null,x=null,C=null,R=null,P=new Qt(0,0,0),I=0,y=!1,_=null,b=null,U=null,O=null,K=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,A=0;const T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(T)[1]),D=A>=1):T.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),D=A>=2);let F=null,B={};const k=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),W=new Oe().fromArray(k),tt=new Oe().fromArray(V);function J(G,pt,_t,At){const ut=new Uint8Array(4),ot=n.createTexture();n.bindTexture(G,ot),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<_t;Lt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(pt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ot}const H={};H[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Is),Gt(!1),dt(yc),nt(n.CULL_FACE),ye(Ri);function nt(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function rt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Q(G,pt){return u[G]!==pt?(n.bindFramebuffer(G,pt),u[G]=pt,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function ct(G,pt){let _t=d,At=!1;if(G){_t=p.get(pt),_t===void 0&&(_t=[],p.set(pt,_t));const ut=G.textures;if(_t.length!==ut.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Lt=ut.length;ot<Lt;ot++)_t[ot]=n.COLOR_ATTACHMENT0+ot;_t.length=ut.length,At=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,At=!0);At&&n.drawBuffers(_t)}function Ut(G){return g!==G?(n.useProgram(G),g=G,!0):!1}const he={[ji]:n.FUNC_ADD,[mf]:n.FUNC_SUBTRACT,[gf]:n.FUNC_REVERSE_SUBTRACT};he[_f]=n.MIN,he[vf]=n.MAX;const N={[xf]:n.ZERO,[Mf]:n.ONE,[yf]:n.SRC_COLOR,[Ea]:n.SRC_ALPHA,[Af]:n.SRC_ALPHA_SATURATE,[wf]:n.DST_COLOR,[Ef]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[ba]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[bf]:n.ONE_MINUS_DST_ALPHA,[Rf]:n.CONSTANT_COLOR,[Cf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(G,pt,_t,At,ut,ot,Lt,Zt,we,ve){if(G===Ri){v===!0&&(rt(n.BLEND),v=!1);return}if(v===!1&&(nt(n.BLEND),v=!0),G!==pf){if(G!==m||ve!==y){if((f!==ji||x!==ji)&&(n.blendEquation(n.FUNC_ADD),f=ji,x=ji),ve)switch(G){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,S=null,C=null,R=null,P.set(0,0,0),I=0,m=G,y=ve}return}ut=ut||pt,ot=ot||_t,Lt=Lt||At,(pt!==f||ut!==x)&&(n.blendEquationSeparate(he[pt],he[ut]),f=pt,x=ut),(_t!==M||At!==S||ot!==C||Lt!==R)&&(n.blendFuncSeparate(N[_t],N[At],N[ot],N[Lt]),M=_t,S=At,C=ot,R=Lt),(Zt.equals(P)===!1||we!==I)&&(n.blendColor(Zt.r,Zt.g,Zt.b,we),P.copy(Zt),I=we),m=G,y=!1}function Xt(G,pt){G.side===Ye?rt(n.CULL_FACE):nt(n.CULL_FACE);let _t=G.side===hn;pt&&(_t=!_t),Gt(_t),G.blending===Ts&&G.transparent===!1?ye(Ri):ye(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const At=G.stencilWrite;a.setTest(At),At&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),St(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(G){_!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),_=G)}function dt(G){G!==ff?(nt(n.CULL_FACE),G!==b&&(G===yc?n.cullFace(n.BACK):G===df?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),b=G}function Nt(G){G!==U&&(D&&n.lineWidth(G),U=G)}function St(G,pt,_t){G?(nt(n.POLYGON_OFFSET_FILL),(O!==pt||K!==_t)&&(n.polygonOffset(pt,_t),O=pt,K=_t)):rt(n.POLYGON_OFFSET_FILL)}function Yt(G){G?nt(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function ee(G){G===void 0&&(G=n.TEXTURE0+q-1),F!==G&&(n.activeTexture(G),F=G)}function ue(G,pt,_t){_t===void 0&&(F===null?_t=n.TEXTURE0+q-1:_t=F);let At=B[_t];At===void 0&&(At={type:void 0,texture:void 0},B[_t]=At),(At.type!==G||At.texture!==pt)&&(F!==_t&&(n.activeTexture(_t),F=_t),n.bindTexture(G,pt||H[G]),At.type=G,At.texture=pt)}function L(){const G=B[F];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(G){W.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function jt(G){tt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function zt(G,pt){let _t=c.get(pt);_t===void 0&&(_t=new WeakMap,c.set(pt,_t));let At=_t.get(G);At===void 0&&(At=n.getUniformBlockIndex(pt,G.name),_t.set(G,At))}function Mt(G,pt){const At=c.get(pt).get(G);l.get(pt)!==At&&(n.uniformBlockBinding(pt,At,G.__bindingPointIndex),l.set(pt,At))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},F=null,B={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,M=null,S=null,x=null,C=null,R=null,P=new Qt(0,0,0),I=0,y=!1,_=null,b=null,U=null,O=null,K=null,W.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:rt,bindFramebuffer:Q,drawBuffers:ct,useProgram:Ut,setBlending:ye,setMaterial:Xt,setFlipSided:Gt,setCullFace:dt,setLineWidth:Nt,setPolygonOffset:St,setScissorTest:Yt,activeTexture:ee,bindTexture:ue,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:Ot,texImage3D:ht,updateUBOMapping:zt,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:Pt,texSubImage2D:it,texSubImage3D:at,compressedTexSubImage2D:st,compressedTexSubImage3D:Ft,scissor:Et,viewport:jt,reset:ne}}function k1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return d?new OffscreenCanvas(L,E):So("canvas")}function v(L,E,j){let it=1;const at=ue(L);if((at.width>j||at.height>j)&&(it=j/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(it*at.width),Ft=Math.floor(it*at.height);u===void 0&&(u=g(st,Ft));const gt=E?g(st,Ft):u;return gt.width=st,gt.height=Ft,gt.getContext("2d").drawImage(L,0,0,st,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+st+"x"+Ft+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,E,j,it,at=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=E;if(E===n.RED&&(j===n.FLOAT&&(st=n.R32F),j===n.HALF_FLOAT&&(st=n.R16F),j===n.UNSIGNED_BYTE&&(st=n.R8)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.R8UI),j===n.UNSIGNED_SHORT&&(st=n.R16UI),j===n.UNSIGNED_INT&&(st=n.R32UI),j===n.BYTE&&(st=n.R8I),j===n.SHORT&&(st=n.R16I),j===n.INT&&(st=n.R32I)),E===n.RG&&(j===n.FLOAT&&(st=n.RG32F),j===n.HALF_FLOAT&&(st=n.RG16F),j===n.UNSIGNED_BYTE&&(st=n.RG8)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.RG8UI),j===n.UNSIGNED_SHORT&&(st=n.RG16UI),j===n.UNSIGNED_INT&&(st=n.RG32UI),j===n.BYTE&&(st=n.RG8I),j===n.SHORT&&(st=n.RG16I),j===n.INT&&(st=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.RGB8UI),j===n.UNSIGNED_SHORT&&(st=n.RGB16UI),j===n.UNSIGNED_INT&&(st=n.RGB32UI),j===n.BYTE&&(st=n.RGB8I),j===n.SHORT&&(st=n.RGB16I),j===n.INT&&(st=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),j===n.UNSIGNED_INT&&(st=n.RGBA32UI),j===n.BYTE&&(st=n.RGBA8I),j===n.SHORT&&(st=n.RGBA16I),j===n.INT&&(st=n.RGBA32I)),E===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),E===n.RGBA){const Ft=at?Mo:me.getTransfer(it);j===n.FLOAT&&(st=n.RGBA32F),j===n.HALF_FLOAT&&(st=n.RGBA16F),j===n.UNSIGNED_BYTE&&(st=Ft===Ee?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(L,E){let j;return L?E===null||E===ts||E===gr?j=n.DEPTH24_STENCIL8:E===jn?j=n.DEPTH32F_STENCIL8:E===mr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ts||E===gr?j=n.DEPTH_COMPONENT24:E===jn?j=n.DEPTH_COMPONENT32F:E===mr&&(j=n.DEPTH_COMPONENT16),j}function C(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Yn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){const E=L.target;E.removeEventListener("dispose",R),I(E),E.isVideoTexture&&h.delete(E)}function P(L){const E=L.target;E.removeEventListener("dispose",P),_(E)}function I(L){const E=i.get(L);if(E.__webglInit===void 0)return;const j=L.source,it=p.get(j);if(it){const at=it[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(L),Object.keys(it).length===0&&p.delete(j)}i.remove(L)}function y(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const j=L.source,it=p.get(j);delete it[E.__cacheKey],o.memory.textures--}function _(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let at=0;at<E.__webglFramebuffer[it].length;at++)n.deleteFramebuffer(E.__webglFramebuffer[it][at]);else n.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)n.deleteFramebuffer(E.__webglFramebuffer[it]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const j=L.textures;for(let it=0,at=j.length;it<at;it++){const st=i.get(j[it]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(j[it])}i.remove(L)}let b=0;function U(){b=0}function O(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function K(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function q(L,E){const j=i.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){const it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(j,L,E);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function D(L,E){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){H(j,L,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function A(L,E){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){H(j,L,E);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function T(L,E){const j=i.get(L);if(L.version>0&&j.__version!==L.version){nt(j,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}const F={[xo]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[Ia]:n.MIRRORED_REPEAT},B={[En]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[ko]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},k={[Xf]:n.NEVER,[Jf]:n.ALWAYS,[qf]:n.LESS,[nu]:n.LEQUAL,[Yf]:n.EQUAL,[Kf]:n.GEQUAL,[jf]:n.GREATER,[$f]:n.NOTEQUAL};function V(L,E){if(E.type===jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Yn||E.magFilter===ko||E.magFilter===Cr||E.magFilter===Ji||E.minFilter===Yn||E.minFilter===ko||E.minFilter===Cr||E.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,F[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,F[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,F[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,B[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,B[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,k[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===En||E.minFilter!==Cr&&E.minFilter!==Ji||E.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function W(L,E){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",R));const it=E.source;let at=p.get(it);at===void 0&&(at={},p.set(it,at));const st=K(E);if(st!==L.__cacheKey){at[st]===void 0&&(at[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),at[st].usedTimes++;const Ft=at[L.__cacheKey];Ft!==void 0&&(at[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&y(E)),L.__cacheKey=st,L.__webglTexture=at[st].texture}return j}function tt(L,E,j){return Math.floor(Math.floor(L/j)/E)}function J(L,E,j,it){const st=L.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,j,it,E.data);else{st.sort((ht,Et)=>ht.start-Et.start);let Ft=0;for(let ht=1;ht<st.length;ht++){const Et=st[Ft],jt=st[ht],zt=Et.start+Et.count,Mt=tt(jt.start,E.width,4),ne=tt(Et.start,E.width,4);jt.start<=zt+1&&Mt===ne&&tt(jt.start+jt.count-1,E.width,4)===Mt?Et.count=Math.max(Et.count,jt.start+jt.count-Et.start):(++Ft,st[Ft]=jt)}st.length=Ft+1;const gt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ht=0,Et=st.length;ht<Et;ht++){const jt=st[ht],zt=Math.floor(jt.start/4),Mt=Math.ceil(jt.count/4),ne=zt%E.width,G=Math.floor(zt/E.width),pt=Mt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,ne,G,pt,_t,j,it,E.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function H(L,E,j){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);const at=W(L,E),st=E.source;e.bindTexture(it,L.__webglTexture,n.TEXTURE0+j);const Ft=i.get(st);if(st.version!==Ft.__version||at===!0){e.activeTexture(n.TEXTURE0+j);const gt=me.getPrimaries(me.workingColorSpace),Pt=E.colorSpace===bi?null:me.getPrimaries(E.colorSpace),Ot=E.colorSpace===bi||gt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ht=v(E.image,!1,s.maxTextureSize);ht=ee(E,ht);const Et=r.convert(E.format,E.colorSpace),jt=r.convert(E.type);let zt=S(E.internalFormat,Et,jt,E.colorSpace,E.isVideoTexture);V(it,E);let Mt;const ne=E.mipmaps,G=E.isVideoTexture!==!0,pt=Ft.__version===void 0||at===!0,_t=st.dataReady,At=C(E,ht);if(E.isDepthTexture)zt=x(E.format===vr,E.type),pt&&(G?e.texStorage2D(n.TEXTURE_2D,1,zt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,zt,ht.width,ht.height,0,Et,jt,null));else if(E.isDataTexture)if(ne.length>0){G&&pt&&e.texStorage2D(n.TEXTURE_2D,At,zt,ne[0].width,ne[0].height);for(let ut=0,ot=ne.length;ut<ot;ut++)Mt=ne[ut],G?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,jt,Mt.data):e.texImage2D(n.TEXTURE_2D,ut,zt,Mt.width,Mt.height,0,Et,jt,Mt.data);E.generateMipmaps=!1}else G?(pt&&e.texStorage2D(n.TEXTURE_2D,At,zt,ht.width,ht.height),_t&&J(E,ht,Et,jt)):e.texImage2D(n.TEXTURE_2D,0,zt,ht.width,ht.height,0,Et,jt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,zt,ne[0].width,ne[0].height,ht.depth);for(let ut=0,ot=ne.length;ut<ot;ut++)if(Mt=ne[ut],E.format!==Bn)if(Et!==null)if(G){if(_t)if(E.layerUpdates.size>0){const Lt=sh(Mt.width,Mt.height,E.format,E.type);for(const Zt of E.layerUpdates){const we=Mt.data.subarray(Zt*Lt/Mt.data.BYTES_PER_ELEMENT,(Zt+1)*Lt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Zt,Mt.width,Mt.height,1,Et,we)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ht.depth,Et,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,zt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ht.depth,Et,jt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,zt,Mt.width,Mt.height,ht.depth,0,Et,jt,Mt.data)}else{G&&pt&&e.texStorage2D(n.TEXTURE_2D,At,zt,ne[0].width,ne[0].height);for(let ut=0,ot=ne.length;ut<ot;ut++)Mt=ne[ut],E.format!==Bn?Et!==null?G?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,jt,Mt.data):e.texImage2D(n.TEXTURE_2D,ut,zt,Mt.width,Mt.height,0,Et,jt,Mt.data)}else if(E.isDataArrayTexture)if(G){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,zt,ht.width,ht.height,ht.depth),_t)if(E.layerUpdates.size>0){const ut=sh(ht.width,ht.height,E.format,E.type);for(const ot of E.layerUpdates){const Lt=ht.data.subarray(ot*ut/ht.data.BYTES_PER_ELEMENT,(ot+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,Et,jt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,jt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ht.width,ht.height,ht.depth,0,Et,jt,ht.data);else if(E.isData3DTexture)G?(pt&&e.texStorage3D(n.TEXTURE_3D,At,zt,ht.width,ht.height,ht.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,jt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ht.width,ht.height,ht.depth,0,Et,jt,ht.data);else if(E.isFramebufferTexture){if(pt)if(G)e.texStorage2D(n.TEXTURE_2D,At,zt,ht.width,ht.height);else{let ut=ht.width,ot=ht.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,zt,ut,ot,0,Et,jt,null),ut>>=1,ot>>=1}}else if(ne.length>0){if(G&&pt){const ut=ue(ne[0]);e.texStorage2D(n.TEXTURE_2D,At,zt,ut.width,ut.height)}for(let ut=0,ot=ne.length;ut<ot;ut++)Mt=ne[ut],G?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Et,jt,Mt):e.texImage2D(n.TEXTURE_2D,ut,zt,Et,jt,Mt);E.generateMipmaps=!1}else if(G){if(pt){const ut=ue(ht);e.texStorage2D(n.TEXTURE_2D,At,zt,ut.width,ut.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,jt,ht)}else e.texImage2D(n.TEXTURE_2D,0,zt,Et,jt,ht);m(E)&&f(it),Ft.__version=st.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function nt(L,E,j){if(E.image.length!==6)return;const it=W(L,E),at=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);const st=i.get(at);if(at.version!==st.__version||it===!0){e.activeTexture(n.TEXTURE0+j);const Ft=me.getPrimaries(me.workingColorSpace),gt=E.colorSpace===bi?null:me.getPrimaries(E.colorSpace),Pt=E.colorSpace===bi||Ft===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Ot=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let ot=0;ot<6;ot++)!Ot&&!ht?Et[ot]=v(E.image[ot],!0,s.maxCubemapSize):Et[ot]=ht?E.image[ot].image:E.image[ot],Et[ot]=ee(E,Et[ot]);const jt=Et[0],zt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),ne=S(E.internalFormat,zt,Mt,E.colorSpace),G=E.isVideoTexture!==!0,pt=st.__version===void 0||it===!0,_t=at.dataReady;let At=C(E,jt);V(n.TEXTURE_CUBE_MAP,E);let ut;if(Ot){G&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ne,jt.width,jt.height);for(let ot=0;ot<6;ot++){ut=Et[ot].mipmaps;for(let Lt=0;Lt<ut.length;Lt++){const Zt=ut[Lt];E.format!==Bn?zt!==null?G?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Zt.width,Zt.height,zt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,ne,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Zt.width,Zt.height,zt,Mt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,ne,Zt.width,Zt.height,0,zt,Mt,Zt.data)}}}else{if(ut=E.mipmaps,G&&pt){ut.length>0&&At++;const ot=ue(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){G?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et[ot].width,Et[ot].height,zt,Mt,Et[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Et[ot].width,Et[ot].height,0,zt,Mt,Et[ot].data);for(let Lt=0;Lt<ut.length;Lt++){const we=ut[Lt].image[ot].image;G?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,we.width,we.height,zt,Mt,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,ne,we.width,we.height,0,zt,Mt,we.data)}}else{G?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Mt,Et[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,zt,Mt,Et[ot]);for(let Lt=0;Lt<ut.length;Lt++){const Zt=ut[Lt];G?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,zt,Mt,Zt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,ne,zt,Mt,Zt.image[ot])}}}m(E)&&f(n.TEXTURE_CUBE_MAP),st.__version=at.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function rt(L,E,j,it,at,st){const Ft=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),Pt=S(j.internalFormat,Ft,gt,j.colorSpace),Ot=i.get(E),ht=i.get(j);if(ht.__renderTarget=E,!Ot.__hasExternalTextures){const Et=Math.max(1,E.width>>st),jt=Math.max(1,E.height>>st);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,st,Pt,Et,jt,E.depth,0,Ft,gt,null):e.texImage2D(at,st,Pt,Et,jt,0,Ft,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,at,ht.__webglTexture,0,Nt(E)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,at,ht.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(L,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const it=E.depthTexture,at=it&&it.isDepthTexture?it.type:null,st=x(E.stencilBuffer,at),Ft=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=Nt(E);St(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,st,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,st,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,st,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,L)}else{const it=E.textures;for(let at=0;at<it.length;at++){const st=it[at],Ft=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),Pt=S(st.internalFormat,Ft,gt,st.colorSpace),Ot=Nt(E);j&&St(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Pt,E.width,E.height):St(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const at=it.__webglTexture,st=Nt(E);if(E.depthTexture.format===_r)St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(E.depthTexture.format===vr)St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Ut(L){const E=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const it=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){const at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=it}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const it=L.texture.mipmaps;it&&it.length>0?ct(E.__webglFramebuffer[0],L):ct(E.__webglFramebuffer,L)}else if(j){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),Q(E.__webglDepthbuffer[it],L,!1);else{const at=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,st)}}else{const it=L.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Q(E.__webglDepthbuffer,L,!1);else{const at=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(L,E,j){const it=i.get(L);E!==void 0&&rt(it.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ut(L)}function N(L){const E=L.texture,j=i.get(L),it=i.get(E);L.addEventListener("dispose",P);const at=L.textures,st=L.isWebGLCubeRenderTarget===!0,Ft=at.length>1;if(Ft||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,o.memory.textures++),st){j.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)j.__webglFramebuffer[gt][Pt]=n.createFramebuffer()}else j.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)j.__webglFramebuffer[gt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let gt=0,Pt=at.length;gt<Pt;gt++){const Ot=i.get(at[gt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&St(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const Pt=at[gt];j.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[gt]);const Ot=r.convert(Pt.format,Pt.colorSpace),ht=r.convert(Pt.type),Et=S(Pt.internalFormat,Ot,ht,Pt.colorSpace,L.isXRRenderTarget===!0),jt=Nt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Et,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,j.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),V(n.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)rt(j.__webglFramebuffer[gt][Pt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else rt(j.__webglFramebuffer[gt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,Pt=at.length;gt<Pt;gt++){const Ot=at[gt],ht=i.get(Ot);let Et=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),V(Et,Ot),rt(j.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+gt,Et,0),m(Ot)&&f(Et)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),V(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)rt(j.__webglFramebuffer[Pt],L,E,n.COLOR_ATTACHMENT0,gt,Pt);else rt(j.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,gt,0);m(E)&&f(gt),e.unbindTexture()}L.depthBuffer&&Ut(L)}function ye(L){const E=L.textures;for(let j=0,it=E.length;j<it;j++){const at=E[j];if(m(at)){const st=M(L),Ft=i.get(at).__webglTexture;e.bindTexture(st,Ft),f(st),e.unbindTexture()}}}const Xt=[],Gt=[];function dt(L){if(L.samples>0){if(St(L)===!1){const E=L.textures,j=L.width,it=L.height;let at=n.COLOR_BUFFER_BIT;const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(L),gt=E.length>1;if(gt)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);const Pt=L.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ot]);const ht=i.get(E[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,j,it,0,0,j,it,at,n.NEAREST),l===!0&&(Xt.length=0,Gt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xt.push(st),Gt.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ot]);const ht=i.get(E[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Nt(L){return Math.min(s.maxSamples,L.samples)}function St(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Yt(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function ee(L,E){const j=L.colorSpace,it=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Fs&&j!==bi&&(me.getTransfer(j)===Ee?(it!==Bn||at!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=A,this.setTextureCube=T,this.rebindTextures=he,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=St}function H1(n,t){function e(i,s=bi){let r;const o=me.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===$h)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===br)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Bn)return n.RGBA;if(i===_r)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===ro||i===oo||i===ao||i===lo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Na||i===Fa||i===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Ba||i===ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===Ba)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ha||i===Ga||i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===ja||i===$a||i===Ka||i===Ja||i===Za||i===Qa||i===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ha)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ga)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Va)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$a)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===nl||i===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===ol||i===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`;class W1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new mu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Qn({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends Hs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new W1,f={},M=e.getContextAttributes();let S=null,x=null;const C=[],R=[],P=new Ht;let I=null;const y=new Mn;y.viewport=new Oe;const _=new Mn;_.viewport=new Oe;const b=[y,_],U=new fp;let O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=C[H];return nt===void 0&&(nt=new la,C[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=C[H];return nt===void 0&&(nt=new la,C[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=C[H];return nt===void 0&&(nt=new la,C[H]=nt),nt.getHandSpace()};function q(H){const nt=R.indexOf(H.inputSource);if(nt===-1)return;const rt=C[nt];rt!==void 0&&(rt.update(H.inputSource,H.frame,c||o),rt.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",A);for(let H=0;H<C.length;H++){const nt=R[H];nt!==null&&(R[H]=null,C[H].disconnect(nt))}O=null,K=null,m.reset();for(const H in f)delete f[H];t.setRenderTarget(S),d=null,p=null,u=null,s=null,x=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",D),s.addEventListener("inputsourceschange",A),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Q=null,ct=null;M.depth&&(ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=M.stencil?vr:_r,Q=M.stencil?gr:ts);const Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new es(p.textureWidth,p.textureHeight,{format:Bn,type:Jn,depthTexture:new pu(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new es(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(H){for(let nt=0;nt<H.removed.length;nt++){const rt=H.removed[nt],Q=R.indexOf(rt);Q>=0&&(R[Q]=null,C[Q].disconnect(rt))}for(let nt=0;nt<H.added.length;nt++){const rt=H.added[nt];let Q=R.indexOf(rt);if(Q===-1){for(let Ut=0;Ut<C.length;Ut++)if(Ut>=R.length){R.push(rt),Q=Ut;break}else if(R[Ut]===null){R[Ut]=rt,Q=Ut;break}if(Q===-1)break}const ct=C[Q];ct&&ct.connect(rt)}}const T=new z,F=new z;function B(H,nt,rt){T.setFromMatrixPosition(nt.matrixWorld),F.setFromMatrixPosition(rt.matrixWorld);const Q=T.distanceTo(F),ct=nt.projectionMatrix.elements,Ut=rt.projectionMatrix.elements,he=ct[14]/(ct[10]-1),N=ct[14]/(ct[10]+1),ye=(ct[9]+1)/ct[5],Xt=(ct[9]-1)/ct[5],Gt=(ct[8]-1)/ct[0],dt=(Ut[8]+1)/Ut[0],Nt=he*Gt,St=he*dt,Yt=Q/(-Gt+dt),ee=Yt*-Gt;if(nt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ee),H.translateZ(Yt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ct[10]===-1)H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const ue=he+Yt,L=N+Yt,E=Nt-ee,j=St+(Q-ee),it=ye*N/L*ue,at=Xt*N/L*ue;H.projectionMatrix.makePerspective(E,j,it,at,ue,L),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function k(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,rt=H.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),U.near=_.near=y.near=nt,U.far=_.far=y.far=rt,(O!==U.near||K!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,K=U.far),U.layers.mask=H.layers.mask|6,y.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;const Q=H.parent,ct=U.cameras;k(U,Q);for(let Ut=0;Ut<ct.length;Ut++)k(ct[Ut],Q);ct.length===2?B(U,y,_):U.projectionMatrix.copy(y.projectionMatrix),V(H,U,Q)};function V(H,nt,rt){rt===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(rt.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(H){return f[H]};let W=null;function tt(H,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){const rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Q=!1;rt.length!==U.cameras.length&&(U.cameras.length=0,Q=!0);for(let N=0;N<rt.length;N++){const ye=rt[N];let Xt=null;if(d!==null)Xt=d.getViewport(ye);else{const dt=u.getViewSubImage(p,ye);Xt=dt.viewport,N===0&&(t.setRenderTargetTextures(x,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(x))}let Gt=b[N];Gt===void 0&&(Gt=new Mn,Gt.layers.enable(N),Gt.viewport=new Oe,b[N]=Gt),Gt.matrix.fromArray(ye.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ye.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),N===0&&(U.matrix.copy(Gt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Q===!0&&U.cameras.push(Gt)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const N=u.getDepthInformation(rt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<rt.length;N++){const ye=rt[N].camera;if(ye){let Xt=f[ye];Xt||(Xt=new mu,f[ye]=Xt);const Gt=u.getCameraImage(ye);Xt.sourceTexture=Gt}}}}for(let rt=0;rt<C.length;rt++){const Q=R[rt],ct=C[rt];Q!==null&&ct!==void 0&&ct.update(Q,nt,c||o)}W&&W(H,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const J=new Mu;J.setAnimationLoop(tt),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}}const Vi=new Zn,q1=new ge;function Y1(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,cu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,Vi.copy(x),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Vi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;i.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const C=S.program;i.updateUBOMapping(M,C);const R=t.render.frame;r[M.id]!==R&&(p(M),r[M.id]=R)}function h(M){const S=u();M.__bindingPointIndex=S;const x=n.createBuffer(),C=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const S=s[M.id],x=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,P=x.length;R<P;R++){const I=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,_=I.length;y<_;y++){const b=I[y];if(d(b,R,y,C)===!0){const U=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let K=0;for(let q=0;q<O.length;q++){const D=O[q],A=v(D);typeof D=="number"||typeof D=="boolean"?(b.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,U+K,b.__data)):D.isMatrix3?(b.__data[0]=D.elements[0],b.__data[1]=D.elements[1],b.__data[2]=D.elements[2],b.__data[3]=0,b.__data[4]=D.elements[3],b.__data[5]=D.elements[4],b.__data[6]=D.elements[5],b.__data[7]=0,b.__data[8]=D.elements[6],b.__data[9]=D.elements[7],b.__data[10]=D.elements[8],b.__data[11]=0):(D.toArray(b.__data,K),K+=A.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,S,x,C){const R=M.value,P=S+"_"+x;if(C[P]===void 0)return typeof R=="number"||typeof R=="boolean"?C[P]=R:C[P]=R.clone(),!0;{const I=C[P];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return C[P]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(M){const S=M.uniforms;let x=0;const C=16;for(let P=0,I=S.length;P<I;P++){const y=Array.isArray(S[P])?S[P]:[S[P]];for(let _=0,b=y.length;_<b;_++){const U=y[_],O=Array.isArray(U.value)?U.value:[U.value];for(let K=0,q=O.length;K<q;K++){const D=O[K],A=v(D),T=x%C,F=T%A.boundary,B=T+F;x+=F,B!==0&&C-B<A.storage&&(x+=C-B),U.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=A.storage}}}const R=x%C;return R>0&&(x+=C-R),M.__size=x,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class wu{constructor(t={}){const{canvas:e=pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let C=!1;this._outputColorSpace=xn;let R=0,P=0,I=null,y=-1,_=null;const b=new Oe,U=new Oe;let O=null;const K=new Qt(0);let q=0,D=e.width,A=e.height,T=1,F=null,B=null;const k=new Oe(0,0,D,A),V=new Oe(0,0,D,A);let W=!1;const tt=new Xl;let J=!1,H=!1;const nt=new ge,rt=new z,Q=new Oe,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function he(){return I===null?T:1}let N=i;function ye(w,X){return e.getContext(w,X)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){const X="webgl2";if(N=ye(X,w),N===null)throw ye(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,Gt,dt,Nt,St,Yt,ee,ue,L,E,j,it,at,st,Ft,gt,Pt,Ot,ht,Et,jt,zt,Mt,ne;function G(){Xt=new rg(N),Xt.init(),zt=new H1(N,Xt),Gt=new Zm(N,Xt,t,zt),dt=new B1(N,Xt),Gt.reversedDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),Nt=new lg(N),St=new T1,Yt=new k1(N,Xt,dt,St,Gt,zt,Nt),ee=new tg(x),ue=new sg(x),L=new pp(N),Mt=new Km(N,L),E=new og(N,L,Nt,Mt),j=new hg(N,E,L,Nt),ht=new cg(N,Gt,Yt),gt=new Qm(St),it=new w1(x,ee,ue,Xt,Gt,Mt,gt),at=new Y1(x,St),st=new R1,Ft=new U1(Xt),Ot=new $m(x,ee,ue,dt,j,d,l),Pt=new O1(x,j,Gt),ne=new j1(N,Nt,Gt,dt),Et=new Jm(N,Xt,Nt),jt=new ag(N,Xt,Nt),Nt.programs=it.programs,x.capabilities=Gt,x.extensions=Xt,x.properties=St,x.renderLists=st,x.shadowMap=Pt,x.state=dt,x.info=Nt}G();const pt=new X1(x,N);this.xr=pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(w){w!==void 0&&(T=w,this.setSize(D,A,!1))},this.getSize=function(w){return w.set(D,A)},this.setSize=function(w,X,Z=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,A=X,e.width=Math.floor(w*T),e.height=Math.floor(X*T),Z===!0&&(e.style.width=w+"px",e.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(D*T,A*T).floor()},this.setDrawingBufferSize=function(w,X,Z){D=w,A=X,T=Z,e.width=Math.floor(w*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(k)},this.setViewport=function(w,X,Z,et){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,X,Z,et),dt.viewport(b.copy(k).multiplyScalar(T).round())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,X,Z,et){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,X,Z,et),dt.scissor(U.copy(V).multiplyScalar(T).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(w){dt.setScissorTest(W=w)},this.setOpaqueSort=function(w){F=w},this.setTransparentSort=function(w){B=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,Z=!0){let et=0;if(w){let Y=!1;if(I!==null){const ft=I.texture.format;Y=ft===Bl||ft===zl||ft===Ol}if(Y){const ft=I.texture.type,yt=ft===Jn||ft===ts||ft===mr||ft===gr||ft===Ul||ft===Nl,Rt=Ot.getClearColor(),Tt=Ot.getClearAlpha(),qt=Rt.r,$t=Rt.g,Vt=Rt.b;yt?(g[0]=qt,g[1]=$t,g[2]=Vt,g[3]=Tt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=qt,v[1]=$t,v[2]=Vt,v[3]=Tt,N.clearBufferiv(N.COLOR,0,v))}else et|=N.COLOR_BUFFER_BIT}X&&(et|=N.DEPTH_BUFFER_BIT),Z&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ot.dispose(),st.dispose(),Ft.dispose(),St.dispose(),ee.dispose(),ue.dispose(),j.dispose(),Mt.dispose(),ne.dispose(),it.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Gn),pt.removeEventListener("sessionend",mc),Fi.stop()};function _t(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=Nt.autoReset,X=Pt.enabled,Z=Pt.autoUpdate,et=Pt.needsUpdate,Y=Pt.type;G(),Nt.autoReset=w,Pt.enabled=X,Pt.autoUpdate=Z,Pt.needsUpdate=et,Pt.type=Y}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ot(w){const X=w.target;X.removeEventListener("dispose",ot),Lt(X)}function Lt(w){Zt(w),St.remove(w)}function Zt(w){const X=St.get(w).programs;X!==void 0&&(X.forEach(function(Z){it.releaseProgram(Z)}),w.isShaderMaterial&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,Z,et,Y,ft){X===null&&(X=ct);const yt=Y.isMesh&&Y.matrixWorld.determinant()<0,Rt=of(w,X,Z,et,Y);dt.setMaterial(et,yt);let Tt=Z.index,qt=1;if(et.wireframe===!0){if(Tt=E.getWireframeAttribute(Z),Tt===void 0)return;qt=2}const $t=Z.drawRange,Vt=Z.attributes.position;let le=$t.start*qt,Se=($t.start+$t.count)*qt;ft!==null&&(le=Math.max(le,ft.start*qt),Se=Math.min(Se,(ft.start+ft.count)*qt)),Tt!==null?(le=Math.max(le,0),Se=Math.min(Se,Tt.count)):Vt!=null&&(le=Math.max(le,0),Se=Math.min(Se,Vt.count));const Ne=Se-le;if(Ne<0||Ne===1/0)return;Mt.setup(Y,et,Rt,Z,Tt);let Re,be=Et;if(Tt!==null&&(Re=L.get(Tt),be=jt,be.setIndex(Re)),Y.isMesh)et.wireframe===!0?(dt.setLineWidth(et.wireframeLinewidth*he()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(Y.isLine){let Wt=et.linewidth;Wt===void 0&&(Wt=1),dt.setLineWidth(Wt*he()),Y.isLineSegments?be.setMode(N.LINES):Y.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else Y.isPoints?be.setMode(N.POINTS):Y.isSprite&&be.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Wt=Y._multiDrawStarts,Le=Y._multiDrawCounts,de=Y._multiDrawCount,dn=Tt?L.get(Tt).bytesPerElement:1,os=St.get(et).currentProgram.getUniforms();for(let pn=0;pn<de;pn++)os.setValue(N,"_gl_DrawID",pn),be.render(Wt[pn]/dn,Le[pn])}else if(Y.isInstancedMesh)be.renderInstances(le,Ne,Y.count);else if(Z.isInstancedBufferGeometry){const Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Wt);be.renderInstances(le,Ne,Le)}else be.render(le,Ne)};function we(w,X,Z){w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,Rr(w,X,Z),w.side=Li,w.needsUpdate=!0,Rr(w,X,Z),w.side=Ye):Rr(w,X,Z)}this.compile=function(w,X,Z=null){Z===null&&(Z=w),f=Ft.get(Z),f.init(X),S.push(f),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();const et=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ft=Y.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const Rt=ft[yt];we(Rt,Z,Y),et.add(Rt)}else we(ft,Z,Y),et.add(ft)}),f=S.pop(),et},this.compileAsync=function(w,X,Z=null){const et=this.compile(w,X,Z);return new Promise(Y=>{function ft(){if(et.forEach(function(yt){St.get(yt).currentProgram.isReady()&&et.delete(yt)}),et.size===0){Y(w);return}setTimeout(ft,10)}Xt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ve=null;function ei(w){ve&&ve(w)}function Gn(){Fi.stop()}function mc(){Fi.start()}const Fi=new Mu;Fi.setAnimationLoop(ei),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){ve=w,pt.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},pt.addEventListener("sessionstart",Gn),pt.addEventListener("sessionend",mc),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(X),X=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,X,I),f=Ft.get(w,S.length),f.init(X),S.push(f),nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),tt.setFromProjectionMatrix(nt,$n,X.reversedDepth),H=this.localClippingEnabled,J=gt.init(this.clippingPlanes,H),m=st.get(w,M.length),m.init(),M.push(m),pt.enabled===!0&&pt.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&zo(ft,X,-1/0,x.sortObjects)}zo(w,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(F,B),Ut=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ut&&Ot.addToRenderList(m,w),this.info.render.frame++,J===!0&&gt.beginShadows();const Z=f.state.shadowsArray;Pt.render(Z,w,X),J===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,Y=m.transmissive;if(f.setupLights(),X.isArrayCamera){const ft=X.cameras;if(Y.length>0)for(let yt=0,Rt=ft.length;yt<Rt;yt++){const Tt=ft[yt];_c(et,Y,w,Tt)}Ut&&Ot.render(w);for(let yt=0,Rt=ft.length;yt<Rt;yt++){const Tt=ft[yt];gc(m,w,Tt,Tt.viewport)}}else Y.length>0&&_c(et,Y,w,X),Ut&&Ot.render(w),gc(m,w,X);I!==null&&P===0&&(Yt.updateMultisampleRenderTarget(I),Yt.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,X),Mt.resetDefaultState(),y=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],J===!0&&gt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function zo(w,X,Z,et){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||tt.intersectsSprite(w)){et&&Q.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);const yt=j.update(w),Rt=w.material;Rt.visible&&m.push(w,yt,Rt,Z,Q.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||tt.intersectsObject(w))){const yt=j.update(w),Rt=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Q.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Q.copy(yt.boundingSphere.center)),Q.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(Rt)){const Tt=yt.groups;for(let qt=0,$t=Tt.length;qt<$t;qt++){const Vt=Tt[qt],le=Rt[Vt.materialIndex];le&&le.visible&&m.push(w,yt,le,Z,Q.z,Vt)}}else Rt.visible&&m.push(w,yt,Rt,Z,Q.z,null)}}const ft=w.children;for(let yt=0,Rt=ft.length;yt<Rt;yt++)zo(ft[yt],X,Z,et)}function gc(w,X,Z,et){const Y=w.opaque,ft=w.transmissive,yt=w.transparent;f.setupLightsView(Z),J===!0&&gt.setGlobalState(x.clippingPlanes,Z),et&&dt.viewport(b.copy(et)),Y.length>0&&Ar(Y,X,Z),ft.length>0&&Ar(ft,X,Z),yt.length>0&&Ar(yt,X,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function _c(w,X,Z,et){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[et.id]===void 0&&(f.state.transmissionRenderTarget[et.id]=new es(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?br:Jn,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const ft=f.state.transmissionRenderTarget[et.id],yt=et.viewport||b;ft.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const Rt=x.getRenderTarget(),Tt=x.getActiveCubeFace(),qt=x.getActiveMipmapLevel();x.setRenderTarget(ft),x.getClearColor(K),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&Ot.render(Z);const $t=x.toneMapping;x.toneMapping=Ci;const Vt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),f.setupLightsView(et),J===!0&&gt.setGlobalState(x.clippingPlanes,et),Ar(w,Z,et),Yt.updateMultisampleRenderTarget(ft),Yt.updateRenderTargetMipmap(ft),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Se=0,Ne=X.length;Se<Ne;Se++){const Re=X[Se],be=Re.object,Wt=Re.geometry,Le=Re.material,de=Re.group;if(Le.side===Ye&&be.layers.test(et.layers)){const dn=Le.side;Le.side=hn,Le.needsUpdate=!0,vc(be,Z,et,Wt,Le,de),Le.side=dn,Le.needsUpdate=!0,le=!0}}le===!0&&(Yt.updateMultisampleRenderTarget(ft),Yt.updateRenderTargetMipmap(ft))}x.setRenderTarget(Rt,Tt,qt),x.setClearColor(K,q),Vt!==void 0&&(et.viewport=Vt),x.toneMapping=$t}function Ar(w,X,Z){const et=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,ft=w.length;Y<ft;Y++){const yt=w[Y],Rt=yt.object,Tt=yt.geometry,qt=yt.group;let $t=yt.material;$t.allowOverride===!0&&et!==null&&($t=et),Rt.layers.test(Z.layers)&&vc(Rt,X,Z,Tt,$t,qt)}}function vc(w,X,Z,et,Y,ft){w.onBeforeRender(x,X,Z,et,Y,ft),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(x,X,Z,et,w,ft),Y.transparent===!0&&Y.side===Ye&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,et,Y,w,ft),Y.side=Li,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,et,Y,w,ft),Y.side=Ye):x.renderBufferDirect(Z,X,et,Y,w,ft),w.onAfterRender(x,X,Z,et,Y,ft)}function Rr(w,X,Z){X.isScene!==!0&&(X=ct);const et=St.get(w),Y=f.state.lights,ft=f.state.shadowsArray,yt=Y.state.version,Rt=it.getParameters(w,Y.state,ft,X,Z),Tt=it.getProgramCacheKey(Rt);let qt=et.programs;et.environment=w.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(w.isMeshStandardMaterial?ue:ee).get(w.envMap||et.environment),et.envMapRotation=et.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",ot),qt=new Map,et.programs=qt);let $t=qt.get(Tt);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===yt)return Mc(w,Rt),$t}else Rt.uniforms=it.getUniforms(w),w.onBeforeCompile(Rt,x),$t=it.acquireProgram(Rt,Tt),qt.set(Tt,$t),et.uniforms=Rt.uniforms;const Vt=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=gt.uniform),Mc(w,Rt),et.needsLights=lf(w),et.lightsStateVersion=yt,et.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function xc(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=co.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Mc(w,X){const Z=St.get(w);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function of(w,X,Z,et,Y){X.isScene!==!0&&(X=ct),Yt.resetTextureUnits();const ft=X.fog,yt=et.isMeshStandardMaterial?X.environment:null,Rt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fs,Tt=(et.isMeshStandardMaterial?ue:ee).get(et.envMap||yt),qt=et.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Vt=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color;let Ne=Ci;et.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ne=x.toneMapping);const Re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=Re!==void 0?Re.length:0,Wt=St.get(et),Le=f.state.lights;if(J===!0&&(H===!0||w!==_)){const sn=w===_&&et.id===y;gt.setState(et,w,sn)}let de=!1;et.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Le.state.version||Wt.outputColorSpace!==Rt||Y.isBatchedMesh&&Wt.batching===!1||!Y.isBatchedMesh&&Wt.batching===!0||Y.isBatchedMesh&&Wt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Wt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Wt.instancing===!1||!Y.isInstancedMesh&&Wt.instancing===!0||Y.isSkinnedMesh&&Wt.skinning===!1||!Y.isSkinnedMesh&&Wt.skinning===!0||Y.isInstancedMesh&&Wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Wt.instancingMorph===!1&&Y.morphTexture!==null||Wt.envMap!==Tt||et.fog===!0&&Wt.fog!==ft||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==gt.numPlanes||Wt.numIntersection!==gt.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==$t||Wt.morphTargets!==Vt||Wt.morphNormals!==le||Wt.morphColors!==Se||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==be)&&(de=!0):(de=!0,Wt.__version=et.version);let dn=Wt.currentProgram;de===!0&&(dn=Rr(et,X,Y));let os=!1,pn=!1,js=!1;const De=dn.getUniforms(),Tn=Wt.uniforms;if(dt.useProgram(dn.program)&&(os=!0,pn=!0,js=!0),et.id!==y&&(y=et.id,pn=!0),os||_!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),De.setValue(N,"projectionMatrix",w.projectionMatrix),De.setValue(N,"viewMatrix",w.matrixWorldInverse);const un=De.map.cameraPosition;un!==void 0&&un.setValue(N,rt.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&De.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&De.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pn=!0,js=!0)}if(Y.isSkinnedMesh){De.setOptional(N,Y,"bindMatrix"),De.setOptional(N,Y,"bindMatrixInverse");const sn=Y.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),De.setValue(N,"boneTexture",sn.boneTexture,Yt))}Y.isBatchedMesh&&(De.setOptional(N,Y,"batchingTexture"),De.setValue(N,"batchingTexture",Y._matricesTexture,Yt),De.setOptional(N,Y,"batchingIdTexture"),De.setValue(N,"batchingIdTexture",Y._indirectTexture,Yt),De.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(N,"batchingColorTexture",Y._colorsTexture,Yt));const An=Z.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ht.update(Y,Z,dn),(pn||Wt.receiveShadow!==Y.receiveShadow)&&(Wt.receiveShadow=Y.receiveShadow,De.setValue(N,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Tn.envMap.value=Tt,Tn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Tn.envMapIntensity.value=X.environmentIntensity),pn&&(De.setValue(N,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&af(Tn,js),ft&&et.fog===!0&&at.refreshFogUniforms(Tn,ft),at.refreshMaterialUniforms(Tn,et,T,A,f.state.transmissionRenderTarget[w.id]),co.upload(N,xc(Wt),Tn,Yt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(co.upload(N,xc(Wt),Tn,Yt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&De.setValue(N,"center",Y.center),De.setValue(N,"modelViewMatrix",Y.modelViewMatrix),De.setValue(N,"normalMatrix",Y.normalMatrix),De.setValue(N,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const sn=et.uniformsGroups;for(let un=0,Bo=sn.length;un<Bo;un++){const Oi=sn[un];ne.update(Oi,dn),ne.bind(Oi,dn)}}return dn}function af(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function lf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,X,Z){const et=St.get(w);et.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),St.get(w.texture).__webglTexture=X,St.get(w.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Z,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const Z=St.get(w);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const cf=N.createFramebuffer();this.setRenderTarget=function(w,X=0,Z=0){I=w,R=X,P=Z;let et=!0,Y=null,ft=!1,yt=!1;if(w){const Tt=St.get(w);if(Tt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Tt.__webglFramebuffer===void 0)Yt.setupRenderTarget(w);else if(Tt.__hasExternalTextures)Yt.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Vt=w.depthTexture;if(Tt.__boundDepthTexture!==Vt){if(Vt!==null&&St.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(yt=!0);const $t=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[X])?Y=$t[X][Z]:Y=$t[X],ft=!0):w.samples>0&&Yt.useMultisampledRTT(w)===!1?Y=St.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?Y=$t[Z]:Y=$t,b.copy(w.viewport),U.copy(w.scissor),O=w.scissorTest}else b.copy(k).multiplyScalar(T).floor(),U.copy(V).multiplyScalar(T).floor(),O=W;if(Z!==0&&(Y=cf),dt.bindFramebuffer(N.FRAMEBUFFER,Y)&&et&&dt.drawBuffers(w,Y),dt.viewport(b),dt.scissor(U),dt.setScissorTest(O),ft){const Tt=St.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Tt.__webglTexture,Z)}else if(yt){const Tt=X;for(let qt=0;qt<w.textures.length;qt++){const $t=St.get(w.textures[qt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+qt,$t.__webglTexture,Z,Tt)}}else if(w!==null&&Z!==0){const Tt=St.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tt.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(w,X,Z,et,Y,ft,yt,Rt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){dt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{const qt=w.textures[Rt],$t=qt.format,Vt=qt.type;if(!Gt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-et&&Z>=0&&Z<=w.height-Y&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Rt),N.readPixels(X,Z,et,Y,zt.convert($t),zt.convert(Vt),ft))}finally{const qt=I!==null?St.get(I).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,X,Z,et,Y,ft,yt,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt)if(X>=0&&X<=w.width-et&&Z>=0&&Z<=w.height-Y){dt.bindFramebuffer(N.FRAMEBUFFER,Tt);const qt=w.textures[Rt],$t=qt.format,Vt=qt.type;if(!Gt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Rt),N.readPixels(X,Z,et,Y,zt.convert($t),zt.convert(Vt),0);const Se=I!==null?St.get(I).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,Se);const Ne=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await md(N,Ne,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(le),N.deleteSync(Ne),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,Z=0){const et=Math.pow(2,-Z),Y=Math.floor(w.image.width*et),ft=Math.floor(w.image.height*et),yt=X!==null?X.x:0,Rt=X!==null?X.y:0;Yt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,yt,Rt,Y,ft),dt.unbindTexture()};const hf=N.createFramebuffer(),uf=N.createFramebuffer();this.copyTextureToTexture=function(w,X,Z=null,et=null,Y=0,ft=null){ft===null&&(Y!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=Y,Y=0):ft=0);let yt,Rt,Tt,qt,$t,Vt,le,Se,Ne;const Re=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(Z!==null)yt=Z.max.x-Z.min.x,Rt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,qt=Z.min.x,$t=Z.min.y,Vt=Z.isBox3?Z.min.z:0;else{const An=Math.pow(2,-Y);yt=Math.floor(Re.width*An),Rt=Math.floor(Re.height*An),w.isDataArrayTexture?Tt=Re.depth:w.isData3DTexture?Tt=Math.floor(Re.depth*An):Tt=1,qt=0,$t=0,Vt=0}et!==null?(le=et.x,Se=et.y,Ne=et.z):(le=0,Se=0,Ne=0);const be=zt.convert(X.format),Wt=zt.convert(X.type);let Le;X.isData3DTexture?(Yt.setTexture3D(X,0),Le=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Yt.setTexture2DArray(X,0),Le=N.TEXTURE_2D_ARRAY):(Yt.setTexture2D(X,0),Le=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const de=N.getParameter(N.UNPACK_ROW_LENGTH),dn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),os=N.getParameter(N.UNPACK_SKIP_PIXELS),pn=N.getParameter(N.UNPACK_SKIP_ROWS),js=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,$t),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vt);const De=w.isDataArrayTexture||w.isData3DTexture,Tn=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const An=St.get(w),sn=St.get(X),un=St.get(An.__renderTarget),Bo=St.get(sn.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bo.__webglFramebuffer);for(let Oi=0;Oi<Tt;Oi++)De&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(w).__webglTexture,Y,Vt+Oi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(X).__webglTexture,ft,Ne+Oi)),N.blitFramebuffer(qt,$t,yt,Rt,le,Se,yt,Rt,N.DEPTH_BUFFER_BIT,N.NEAREST);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||St.has(w)){const An=St.get(w),sn=St.get(X);dt.bindFramebuffer(N.READ_FRAMEBUFFER,hf),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,uf);for(let un=0;un<Tt;un++)De?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,An.__webglTexture,Y,Vt+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,An.__webglTexture,Y),Tn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,ft,Ne+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,ft),Y!==0?N.blitFramebuffer(qt,$t,yt,Rt,le,Se,yt,Rt,N.COLOR_BUFFER_BIT,N.NEAREST):Tn?N.copyTexSubImage3D(Le,ft,le,Se,Ne+un,qt,$t,yt,Rt):N.copyTexSubImage2D(Le,ft,le,Se,qt,$t,yt,Rt);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Tn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Le,ft,le,Se,Ne,yt,Rt,Tt,be,Wt,Re.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,ft,le,Se,Ne,yt,Rt,Tt,be,Re.data):N.texSubImage3D(Le,ft,le,Se,Ne,yt,Rt,Tt,be,Wt,Re):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,le,Se,yt,Rt,be,Wt,Re.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,le,Se,Re.width,Re.height,be,Re.data):N.texSubImage2D(N.TEXTURE_2D,ft,le,Se,yt,Rt,be,Wt,Re);N.pixelStorei(N.UNPACK_ROW_LENGTH,de),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,os),N.pixelStorei(N.UNPACK_SKIP_ROWS,pn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,js),ft===0&&X.generateMipmaps&&N.generateMipmap(Le),dt.unbindTexture()},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&Yt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Yt.setTextureCube(w,0):w.isData3DTexture?Yt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Yt.setTexture2DArray(w,0):Yt.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){R=0,P=0,I=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Ch=["Sunburst Islands","Frostpeak Valley","Neon Harbor"],Ph=["Sunny","Cloudy","Sunset","Night","Light rain","Downpour","Snowfall","Fog"],Cs=[16730917,16760832,53693,4355327,11563775,16733830,15658731],$1=["Ace","Pip","Gramps","Sunny","Rush","Vince"],$e=[{name:"The Rookie",type:"Go-kart",desc:"Race school on four wheels. Toast marshmallows on the exhaust.",stats:[7.45,7,8,7,5,8],paint:0},{name:"Baby Boost",type:"Jet stroller",desc:"Twin turbines. Adult supervision at all times.",stats:[7.48,10,6,7,2,9],paint:5},{name:"Checkout Express",type:"Shopping cart",desc:"Twelve items or less. No speed limit.",stats:[8.55,6,3,10,3,5],paint:0},{name:"Wheel Force",type:"Sport wheelchair",desc:"Independent wheel drive. Ridiculous cornering.",stats:[7.35,9,9,6,4,10],paint:2},{name:"Land Shark",type:"Inflatable boat",desc:"The outboard thinks this is a lake.",stats:[7.85,7,5,9,5,6],paint:1},{name:"Porcelain Rocket",type:"Jet toilet",desc:"Flush for afterburners.",stats:[7,9,6,7,5,7],paint:3},{name:"Office Escape",type:"Desk chair",desc:"One last spin before the weekend.",stats:[7.48,8,4,10,2,10],paint:4},{name:"Grass Destroyer",type:"Ride-on mower",desc:"Cuts grass and corners.",stats:[7.6,5,10,5,9,6],paint:2},{name:"Rubber Trouble",type:"Giant duck",desc:"Go fast. Squeak louder.",stats:[7.21,8,5,8,2,8],paint:1},{name:"Cold Delivery",type:"Freezer",desc:"Drinks stay upright. Usually.",stats:[8.85,4,8,6,10,4],paint:3},{name:"Bathtub Express",type:"Clawfoot tub",desc:"Your personal tidal wave.",stats:[8.1,6,5,9,7,5],paint:6},{name:"Speed Cleaner",type:"Robot vacuum",desc:"Taking the clean racing line.",stats:[5.84,10,10,5,3,10],paint:2},{name:"Hot Dog Hero",type:"Food cart",desc:"Mustard included. Hold the brakes.",stats:[8.58,5,7,8,8,5],paint:0},{name:"Trash Thunder",type:"Wheelie bin",desc:"Collection day at 140 km/h.",stats:[8,8,5,8,5,6],paint:2},{name:"Sofa Supreme",type:"Leather couch",desc:"The fastest seat in the house.",stats:[10,4,8,6,10,4],paint:0}],je=[{name:"Coco Coast",length:1180,width:15,weather:0,road:[[0,2,0],[0,2,-96],[35,3,-167],[132,6,-186],[222,4,-143],[325,3,-160],[386,2,-99],[363,2,-27],[295,.2,8],[239,.2,66],[166,4,106],[64,3,104],[9,2,60]],zones:[[.2,"Asphalt"],[.3,"Concrete"],[.44,"Asphalt"],[.59,"Wood"],[.69,"Water"],[1,"Asphalt"]],ramps:[.48],pads:[.36,.89],cut:.79},{name:"Jungle Rush",length:1530,width:11.8,weather:1,road:[[0,4,0],[0,5,-100],[68,7,-181],[20,12,-265],[95,17,-337],[235,14,-289],[269,7,-182],[388,3,-116],[419,2,-21],[335,2,11],[247,4,-33],[189,9,52],[104,13,102],[14,5,74]],zones:[[.17,"Gravel"],[.29,"Mud"],[.44,"Wood"],[.55,"Gravel"],[.65,"Water"],[.81,"Grass"],[1,"Gravel"]],ramps:[.421,.699],pads:[.265,.48,.88],cut:.85},{name:"Volcano Breakout",length:1920,width:10,weather:2,road:[[0,7,0],[0,13,-110],[56,21,-146],[120,26,-103],[190,30,-148],[145,37,-212],[70,40,-253],[128,40,-340],[276,34,-309],[391,23,-342],[469,17,-250],[384,9,-171],[314,10,-73],[410,14,23],[353,19,124],[230,20,88],[124,13,137],[19,8,83]],zones:[[.23,"Asphalt"],[.34,"Metal"],[.48,"Concrete"],[.63,"Gravel"],[.8,"Metal"],[1,"Asphalt"]],ramps:[.313,.79],runways:{0:[36,72,26]},pads:[572/1920,.54,.72],cut:.65375},{name:"Snowbell Village",length:1240,width:14,weather:6,road:[[0,5,0],[0,8,-81],[-65,12,-151],[-187,13,-160],[-261,10,-235],[-359,5,-220],[-402,4,-94],[-338,5,9],[-206,6,28],[-123,4,95],[-23,4,78]],zones:[[.22,"Asphalt"],[.32,"Wood"],[.48,"Snow"],[.56,"Ice"],[.82,"Snow"],[1,"Asphalt"]],ramps:[.295],pads:[.18,.71,.945],cut:.62},{name:"Glacier Slide",length:1630,width:12,weather:1,road:[[0,23,0],[0,21,-133],[90,15,-231],[205,8,-255],[271,5,-180],[391,4,-236],[477,4,-158],[395,6,-74],[431,7,32],[341,10,115],[223,16,40],[160,21,132],[45,24,110]],zones:[[.12,"Metal"],[.25,"Snow"],[.49,"Ice"],[.54,"Snow"],[.65,"Ice"],[.74,"Wood"],[.92,"Snow"],[1,"Metal"]],ramps:[.706],pads:[.067,.683,.89],cut:.32},{name:"Avalanche Pass",length:2050,width:9.6,weather:3,road:[[0,44,0],[0,34,-135],[90,24,-189],[152,15,-90],[236,9,-100],[241,7,-218],[131,5,-296],[193,5,-383],[340,6,-371],[430,10,-287],[376,11,-135],[470,17,-25],[383,21,78],[283,28,36],[236,35,129],[92,39,126],[18,42,75]],zones:[[.135,"Snow"],[.26,"Asphalt"],[.38,"Metal"],[.51,"Wood"],[.68,"Snow"],[.79,"Ice"],[.93,"Asphalt"],[1,"Snow"]],ramps:[.46,.63],pads:[.13,.43,.577,.84],cut:.87},{name:"Mall Mayhem",length:1170,width:14,weather:0,road:[[0,3,0],[0,4,-127],[48,4,-180],[171,4,-181],[211,2,-125],[303,2,-119],[363,2,-54],[346,2,46],[261,3,89],[174,5,39],[65,5,88],[5,4,53]],zones:[[.15,"Concrete"],[.3,"Metal"],[.62,"Concrete"],[.7,"Wet"],[.89,"Asphalt"],[1,"Concrete"]],ramps:[.688],pads:[.18,.56,.91],cut:.78},{name:"Dockside Chaos",length:1730,width:11.7,weather:2,road:[[0,4,0],[0,3,-135],[83,2,-200],[154,2,-116],[259,5,-134],[277,7,-240],[407,8,-249],[481,4,-103],[393,3,-41],[437,2,73],[352,1,127],[220,2,76],[156,4,150],[65,5,142]],zones:[[.21,"Asphalt"],[.47,"Metal"],[.58,"Wood"],[.72,"Water"],[.83,"Concrete"],[1,"Asphalt"]],ramps:[.355,.535],pads:[.326,.401,.856],cut:.235},{name:"Midnight Overdrive",length:2170,width:10.4,weather:5,road:[[0,16,0],[0,20,-157],[116,25,-238],[195,31,-167],[126,37,-88],[191,41,-30],[316,39,-119],[307,30,-274],[419,17,-321],[532,8,-214],[471,5,-71],[552,4,20],[464,4,145],[347,10,91],[268,15,186],[143,21,207],[123,23,102],[38,18,82]],zones:[[.155,"Wet"],[.263,"Concrete"],[.405,"Metal"],[.54,"Wet"],[.692,"Asphalt"],[.76,"Metal"],[1,"Wet"]],ramps:[.281,.73],runways:{1:[20,82,26]},pads:[.247,.49,1554/2170,.943],cut:.65}],K1={Asphalt:[1,1],Wet:[.82,.97],Concrete:[.95,1],Wood:[.86,.95],Grass:[.7,.76],Sand:[.62,.72],Mud:[.5,.58],Snow:[.65,.82],Powder:[.4,.55],Ice:[.3,.98],Water:[.67,.78],Metal:[.8,.98],Gravel:[.72,.86]},J1=[[.53,1.24],[.8,1.26],[1.02,1.07],[.59,1.13],[.75,1.58],[.78,1.13],[.91,.84],[.76,1.5],[.79,1.32],[1.05,1.01],[.78,1.37],[.38,1.12],[.82,1.42],[.62,.99],[.85,1.21]],Z1=[3.2,1.7,2.2,1.55,1.7,3.6,2.1,1.5,1.7],hl=[["Sandbar","Sand","Coral Market","Cape Light",400,720],["Hollow Log","Wood","Ranger Camp","Canopy Bridge",78,1060],["Caldera","Metal","Crater Rim","Lava Gate",280,530],["Bell Run","Snow","Bell Tower","Summit Hotel",75,670],["Ice Chute","Ice","Polar Lab","Blue Cave",80,800],["Rescue Run","Concrete","Wind Pass","Rescue Station",1050,1630],["Express Checkout","Metal","Food Court","Fresh Produce",230,665],["Conveyor","Metal","Gantry 07","Freight Depot",310,1270],["Light Tube","Wet","Metro Gate","Skyline Tower",420,1280]],oe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Kn=n=>Math.atan2(Math.sin(n),Math.cos(n)),ce=1/60,Bs=["Off","Edge assist","Guided"];function Qi(n,t){return n===1&&t>.33&&t<.394||n===2&&t>.19&&t<.29||n===4&&t>.37&&t<.5||n===5&&t>.2&&t<.29||n===6&&(t>.13&&t<.65||t>.794&&t<.88)||n===7&&(t>.18&&t<.28||t>.75&&t<.84)||n===8&&(t>.53&&t<.695||t>.18&&t<.25)}const{sin:ci,cos:ul,abs:pe,round:no,max:He,min:Ss}=Math;class tc{id;cfg;name;length;world;blocks=[];block(t,e){this.blocks.push({x:t.position.x,z:t.position.z,r:e})}hazards=[];points=[];branch;constructor(t){this.id=t,this.cfg=je[t],this.world=Math.floor(t/3);const{road:e,name:i,length:s,width:r,zones:o,ramps:a,pads:l,cut:c}=this.cfg;this.name=i,this.length=s;const h=[[],[.16,.283,.792],[.48,.563,.66],[.41],[.18,.519],[.31,.56,.87],[.312,.516,.851],[.127,.699,.91],[.412,.811]];this.hazards=h[t].map((R,P)=>({s:no(R*s),x:I=>{const y=I*(.93+P*.12+t*.012)+P+t*.04,_=ci(y);return(t===2?ci(y+.18*_):t===5?ci(y-.25*_):t===6?Math.tanh(1.4*_)/Math.tanh(1.4):t===7?oe(1.12*_,-1,1):t===8?Math.asin(.93*_)/Math.asin(.93):_)*r*(t===5?.31:.341)}}));const u=no(s*c),p=70;this.branch={seconds:Z1[t],entry:u-p,exit:u+p,center:u,name:hl[t][0],surface:hl[t][1],half:2.75,points:[]};const d=new Rs(e.map(R=>new z(...R)),!0);d.arcLengthDivisions=s*2;const g=[],v=R=>d.getPointAt(R/s);let m=0;for(const[R,P]of a.entries()){const[I,y,_]=this.cfg.runways?.[R]??[21,60,33],b=Math.round(P*s);for(;m<=b-I-_;m+=8)g.push(v(m));const U=v(b-I),O=v(b+y);for(const K of[0,.2,.55,.8,1])g.push(U.clone().lerp(O,K));m=b+y+34}for(;m<s-3;m+=8)g.push(v(m));const f=new Rs(g,!0);f.arcLengthDivisions=s*2;const M=t%3===0?18:10,S=[];for(let R=0;R<s;R+=5){const P=new z;for(let I=-M;I<=M;I+=2)P.add(f.getPointAt((R+I+s)%s/s));S.push(P.divideScalar(M+1))}const x=new Rs(S,!0);x.arcLengthDivisions=s*2;const C=s/x.getLength();for(let R=0;R<s;R++){const P=R/s,I=x.getPointAt(P),y=x.getTangentAt(P),_=Math.atan2(y.x,-y.z),b=Kn(Math.atan2(x.getTangentAt((P+.012)%1).x,-x.getTangentAt((P+.012)%1).z)-_);let U=0,O=0;for(const q of a){const D=R-no(s*q);D<=0&&D>=-8&&(U=(8+D)*.21),O=He(O,oe((D+29)/28)*oe((85-D)/28))}const K=Kn(this.heading(x,(c+.035)%1)-this.heading(x,c))>0?1:-1;this.points.push({x:I.x*C,z:I.z*C,y:I.y+.08*ci(P*100.531),dx:ul(_),dz:ci(_),yaw:_,w:r/2+.56*ci(10*Math.PI*P)+O*1.35,bank:oe(-b*.14,-.08,.08),mat:o.find(q=>P<q[0])[1],cut:K*10*(.5+.5*ul(Math.PI*oe((R-u)/p,-1,1))),ramp:U,pad:l.some(q=>pe(R-s*q)<4)})}for(let R=this.branch.entry;R<=this.branch.exit;R++){const P=this.at(R);this.branch.points.push({x:P.x+P.dx*P.cut,z:P.z+P.dz*P.cut,y:P.y+P.bank*oe(P.cut,-P.w,P.w),offset:P.cut,s:R})}}heading(t,e){const i=t.getTangentAt(e);return Math.atan2(i.x,-i.z)}at(t){return this.points[(no(t)%this.length+this.length)%this.length]}near(t,e,i,s=!1){let r=1/0,o=i;const a=l=>{const c=this.at(l),h=(c.x-t)**2+(c.z-e)**2;h<r&&(o=l,r=h)};for(let l=i-5;l<=i+5;l++)a(l);if(s&&r>64){for(let c=0;c<this.length;c+=5)a(c);const l=o;for(let c=l-4;c<=l+4;c++)a(c)}return(o+this.length)%this.length}}class fl{track;id;stats;radius;free=!1;weather;x=0;z=0;y=0;vy=0;vx=0;vz=0;yaw=0;roll=0;pitch=0;steer=0;throttle=0;speed=0;slide=0;s=0;side=0;time=0;gate=1;safe=0;safeLane=0;air=0;trick=!1;charge=0;boost=0;drifting=!1;resets=0;surface="Asphalt";hit=0;wallTime=0;crashes=0;branch=!1;branchMiss=!1;routeSpent=!1;contacts=new Map;railSeconds=0;stuckEpisodes=0;get wallHint(){return this.railSeconds>=1.5?-Math.sign(this.side):0}land=0;shield=0;wrong=0;drifts=0;longest=0;blocked=0;grass=0;boatSection=!1;waterDistance=0;tricks=0;jump=0;distance=0;stuck=0;delay=0;laps=[];splits=[];lastLap=0;event=t=>{};constructor(t,e,i=0,s=0){this.track=t,this.id=e,this.stats=$e[e].stats,this.radius=[.94,.76,.79,.83,1.04,.8,.74,.95,.96,1,.92,.84,.91,.8,1.1][e],this.weather=t.cfg.weather,this.place(i,s)}place(t,e=0){const i=this.track.at(t);this.s=(t+this.track.length)%this.track.length,this.side=e,this.x=i.x+e*i.dx,this.z=i.z+e*i.dz,this.y=i.y+i.bank*e+i.ramp,this.yaw=i.yaw,this.vy=this.vx=this.vz=this.speed=this.air=this.boost=this.charge=this.steer=this.stuck=this.wallTime=this.wrong=this.slide=0,this.railSeconds=0,this.contacts.clear(),this.drifting=this.trick=!1}reset(){this.place(this.safe,this.track.at(this.safe).cut*this.safeLane),this.resets++,this.shield=2,this.event("Reset")}get progress(){return this.laps.length*this.track.length+(this.gate===1&&this.s>this.track.length*.85?this.s-this.track.length:this.s)}get level(){return this.charge>=2.8?3:this.charge>=1.6?2:this.charge>=.7?1:0}turbo(t){this.boost<.1&&this.event("Boost"),this.boost=He(this.boost,t)}impact(t,e="rail"){const i=this.contacts.get(e)??-1;this.contacts.set(e,this.time),t>(this.id===0?7:5)&&(this.charge=0,this.drifting=!1),!(t<1)&&(this.hit=He(this.hit,Ss(1,t/12)),!(this.time-i<.25)&&(this.crashes++,this.event("Crash")))}step(t){this.throttle=t.gas;const e=this.track,[i,s,r,o,a,l]=this.stats;this.time+=ce;for(const k of["hit","shield","boost","land","delay"])this[k]=He(0,this[k]-ce*(k==="land"?3:1));const c=e.at(this.s),h=e.branch,u=!this.free&&this.s>=h.entry&&this.s<=h.exit,p=pe(this.side-c.cut);u||(this.branchMiss=!1,this.routeSpent=!1),this.branch=u&&pe(c.cut)>c.w-.8&&p<h.half&&pe(this.side)>c.w-.6,this.branch&&this.s>=h.center-14&&!this.routeSpent&&!this.branchMiss&&this.speed>0&&(this.turbo(h.seconds),this.routeSpent=!0,this.event(h.name));const d=pe(this.side)>c.w&&!this.branch;this.surface=d?e.world===1?"Powder":e.world===2?"Gravel":e.id===0?"Sand":"Grass":c.mat,this.free&&Math.abs(Math.abs(this.side)-c.w-15-ci((c.x+c.z)*.029)*4)<2.6&&(this.surface=e.world===2?"Asphalt":e.world===1?"Snow":"Gravel"),this.branch&&(this.surface=h.surface),u&&pe(this.side)>c.w+1&&p>h.half&&pe(c.cut)>c.w&&(this.branchMiss||(this.impact(8,"divider"),this.branchMiss=!0,this.boost=0,this.speed*=.35),this.surface="Mud"),this.surface==="Asphalt"&&[4,5].includes(this.weather)&&(this.surface="Wet");let[g,v]=K1[this.surface];this.surface==="Water"&&[4,8,10].includes(this.id)&&(g=.93,v=this.id===4?1.19:1),d&&[7,13].includes(this.id)&&(v=.94),this.surface==="Ice"&&this.id===9&&(g=.89);const m=pe(this.speed),f=this.air>0;this.steer+=(t.steer-this.steer)*ce*(t.steer?10:15),this.surface==="Grass"&&(this.grass+=m*ce),this.surface==="Water"&&this.id===4?this.waterDistance+=He(0,this.speed)*ce:(this.waterDistance>=30&&(this.boatSection=!0),this.waterDistance=0),this.id===2&&m>31&&(this.steer+=.0018*ci(this.time*32));const M=this.wallTime>.08,S=t.drift&&m>7&&!f&&this.speed>0&&!M;S&&pe(this.steer)>.16&&!this.drifting&&(this.drifting=!0,this.event("Drift")),this.drifting&&!S&&(this.level&&!t.drift&&!M&&(this.turbo([0,.6,1.1,1.8][this.level]),this.drifts++,this.longest=He(this.longest,this.charge)),this.drifting=!1,this.charge=0),this.wallTime>0&&t.steer*Math.sign(this.side)<-.25&&(this.wallTime=He(.01,this.wallTime-ce*9));const C=(1.74+l*.09)*Ss(1,He(m*.26,this.wallTime>0?.62:0))/(1+.044*m);this.yaw+=this.steer*C*(this.drifting?this.id===3?1.34:1.22:1)*(f?this.id===6?.62:.38:1)*Math.sign(this.speed)*ce;let R=m>.03?Math.atan2(this.vx,-this.vz)+(this.speed<0?Math.PI:0):this.yaw,P=Kn(this.yaw-R);const I=this.drifting?4.3-o*.21:7+r*.85;R+=P*Ss(1,ce*(f?.7:I*(.38+.62*g))),this.slide=Kn(this.yaw-R),this.drifting&&pe(this.steer)>.14&&(this.charge+=ce*oe(pe(P)*6)*oe(m/13)*(.85+.025*o)*(this.id===14?.78:1)),c.pad&&pe(this.side)<2.9&&this.speed>0&&!f&&this.turbo(.86);let y=this.speed;const _=this.boost?Ss(51,36+i*1.5):(23+i*1.64)*v*(this.id===11&&!this.drifting?1+.16*oe(pe(this.steer)*3):1),b=(e.at(this.s+2).y-e.at(this.s-2).y)/4;if(!f){const k=(this.id===1&&m<16?1.18:this.id===14?.87:1)*(6.1+s*.72)*(this.delay?0:t.gas)*(.55+.45*g);y+=ce*(k+(this.boost?23:0)-t.brake*(y>0?24-a*.45:6)*(.32+.68*g)-b*6),y-=Math.sign(y)*Ss(pe(y),ce*(.85+.003*y*y)),y>_&&(y=He(_,y-ce*14)),y=oe(y,-6.94,51)}this.vx=ci(R)*y,this.vz=-ul(R)*y,this.x+=this.vx*ce,this.z+=this.vz*ce,this.distance+=pe(y)*ce;const U=this.s;this.s=e.near(this.x,this.z,U,this.free);const O=e.at(this.s);this.side=(this.x-O.x)*O.dx+(this.z-O.z)*O.dz;const K=Math.sign(this.side),q=O.w+He(0,O.cut*K)+.96-this.radius;if(!this.free&&pe(this.side)>q){const k=He(0,(this.vx*O.dx+this.vz*O.dz)*K);this.x-=(pe(this.side)-q)*K*O.dx,this.z-=(pe(this.side)-q)*K*O.dz,this.side=K*q,this.impact(k,"rail:"+K),this.wallTime=Ss(1,this.wallTime+ce);const V=oe(k/He(1,pe(y))),W=k*K*(1+(this.id===8?.58:.12)*V),tt=Math.exp(-(this.id===8?.1:.24)*V-ce*(.26+1.4*this.wallTime));this.vx=(this.vx-W*O.dx)*tt,this.vz=(this.vz-W*O.dz)*tt,y=Math.hypot(this.vx,this.vz)*Math.sign(y)}else this.wallTime=He(0,this.wallTime-2*ce);if(this.free){let k=!1;for(const V of e.blocks){const W=this.x-V.x,tt=this.z-V.z,J=this.radius+V.r;if(pe(W)>J||pe(tt)>J)continue;const H=Math.hypot(W,tt);if(H>=J||!H)continue;const nt=He(0,-(W*this.vx+tt*this.vz)/H);this.x=V.x+W/H*J,this.z=V.z+tt/H*J,this.vx+=W/H*nt*1.3,this.vz+=tt/H*nt*1.3,y=Math.sign(y)*Math.hypot(this.vx,this.vz)*.85,this.impact(nt,"prop:"+V.x),k=!0}this.blocked=k&&pe(y)<3?this.blocked+ce:0}if(!this.air){for(const k of e.hazards)if(pe(k.s-this.s)<1.3&&this.y-e.at(k.s).y<1.74&&pe(this.side-k.x(this.time))<this.radius+(e.world<2?.9:.71)){const V=this.time-(this.contacts.get("hazard:"+k.s)??-1)<.25;if(this.impact(9,"hazard:"+k.s),V)continue;y*=.74;const W=Math.sign(this.side-k.x(this.time))*3;this.vx+=W*O.dx,this.vz+=W*O.dz}}e.id===5&&this.s>1100&&this.s<1210&&(this.yaw+=.055*ce),this.speed=y;const D=oe((this.x-O.x)*O.dz-(this.z-O.z)*O.dx,-1,1),A=O.y+D*b+O.bank*oe(this.side,-O.w,O.w)+O.ramp;if(c.ramp>1.5&&!O.ramp&&y>5&&(this.vy=5.6+m*.09,this.air=ce),this.air?(this.vy-=(this.id===12?18.3:20)*ce,this.y+=this.vy*ce,this.air+=ce,t.trick&&this.air<.65&&(this.trick=!0),this.y<=A&&(this.jump=He(this.jump,this.air*m),this.land=1,this.air=0,this.y=A,this.vy=-1.9,this.trick&&(this.tricks++,this.turbo(this.id===5?1.15:.72)),this.event(this.trick?"Trick + boost":"Landing"),this.trick=!1)):(this.vy+=((A-this.y)*360-this.vy*28)*ce,this.y=He(A-.075,this.y+this.vy*ce)),this.pitch+=((this.air?this.vy*.022:b+O.ramp*.08)-this.pitch)*.16,this.roll+=((this.steer*.08+(this.drifting?.085*this.steer:0))*(m/30)+O.bank-this.roll)*.14,this.free){Math.hypot(this.x-O.x,this.z-O.z)>60||this.blocked>2.4||this.y<O.y-2?(this.reset(),this.blocked=0,this.event("Back on track")):!this.air&&!O.ramp&&Math.abs(this.side)<O.w&&(this.safe=this.s);return}const T=e.length/12;(this.gate===12?U>e.length-5&&this.s<5:U<this.gate*T&&this.s>=this.gate*T&&this.s-U<5)&&(this.splits.push(this.time),++this.gate===13&&(this.laps.push(this.time-this.lastLap),this.lastLap=this.time,this.gate=1,this.event("Lap "+(this.laps.length+1)))),!this.air&&!O.ramp&&this.s<=this.gate*T&&this.s>=this.safe&&pe(Kn(O.yaw-this.yaw))<.72&&(this.safe=this.s,this.safeLane=this.branch?1:0),this.gate===1&&this.s<5&&(this.safe=0),this.wrong=this.vx*O.dz-this.vz*O.dx<-3?this.wrong+ce:0;const B=pe(this.side)>q-.18&&t.gas>.5&&m<35/3.6;B&&this.railSeconds<1.5&&this.railSeconds+ce>=1.5&&this.stuckEpisodes++,this.railSeconds=B?this.railSeconds+ce:0,this.stuck=t.gas>.5&&m<1?this.stuck+ce:0,(this.stuck>7&&pe(t.steer)<.05||this.wrong>4)&&this.reset()}}function Tu(n,t=0,e=1,i=!1){const s=n.track,r=oe(n.speed*.56+5,7,27),o=s.at(n.s+r),a=s.hazards.find(p=>p.s-n.s>0&&p.s-n.s<r*1.75);a&&!(pe(t)>2.4&&pe(s.at(a.s).cut)>s.at(a.s).w+2)&&(t=a.x(n.time+(a.s-n.s)/He(7,n.speed))>0?-2.35:2.35);const l=Math.atan2(o.x+t*o.dx-n.x,-o.z-t*o.dz+n.z),c=Kn(l-n.yaw),h=pe(Kn(s.at(n.s+r*1.6).yaw-s.at(n.s).yaw)),u=oe(41-23*h,15,40)*e;return{gas:n.speed<u?1:0,steer:oe(c*3.9,-1,1),brake:n.speed>u+3?.82:0,drift:i&&h>.43&&pe(n.side)<3,trick:i}}function Q1(n,t,e){if(!e||n.speed<=0||t.drift||n.air)return t;const i=(1-Math.abs(t.steer))**2*oe(n.speed/6);if(e===2){const c=Tu(n,0,.84);return{...t,steer:oe(t.steer+i*c.steer,-1,1),gas:t.gas*(1-i*(1-c.gas)),brake:He(t.brake,t.gas*i*c.brake)}}const s=n.track.at(n.s),r=Math.sign(n.side),o=r*(n.vx*s.dx+n.vz*s.dz),a=pe(n.side)/(s.w+He(0,r*s.cut)),l=.21*oe((a-.5)*2.4)*oe((o+1)/4);return{...t,steer:oe(t.steer-r*i*l,-1,1)}}function Au(n,t,e,i,s,r){const o=n.filter(a=>t<=a+1e-8).length;return Math.min(o,i>=e&&!s&&r<=2*e?4:3)}function t_(n,t,e,i){const s=e==="Daily Challenge"&&[4,5].includes(i)&&![4,5].includes(je[t].weather)?1.05:1;return n.map(r=>Math.round(r*s*1e3)/1e3)}function e_(n,t,...e){return t&&(n==="Time Trial"||n==="Daily Challenge")?Au(...e):0}function n_(n,t,e,i,s,r){const o=Au(n,t,e,i,s,r);if(o===4)return"Platinum achieved!";if(t<=n[3]+1e-8){const a=[];return i<e&&a.push(e-i+" more drift boost"+(e-i===1?"":"s")),s&&a.push("no resets"),r>2*e&&a.push("at most "+2*e+" crashes"),"Platinum pace! Needs "+a.join(" · ")}return(t-n[o]).toFixed(2)+" s to "+["Bronze","Silver","Gold","Platinum"][o]}function Lh(n,t,e=t+"s"){return n+" "+(n===1?t:e)}const i_=new Set(["Escape","Enter","KeyF","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);function ec(n){const t=i=>n[i].replace(/^Key/,"").replace("Left","");return matchMedia("(pointer:coarse)").matches?["Tap ▲ for gas · ▼ brake · ◀ ▶ steer","Steer with your left thumb","Slide from gas to Drift and turn","Tap Trick in the air","Tap pause to reset"]:navigator.getGamepads?.()[0]?["RT gas · LT brake · Left stick steer","Left stick to steer","Turn and hold A, then release","X in the air","Y reset · Start pause"]:[t("gas")+" gas · "+t("brake")+" brake · "+t("left")+" / "+t("right")+" steer",t("left")+" / "+t("right")+" to steer","Turn and hold "+t("drift")+", then release",t("trick")+" in the air",t("reset")+" reset · "+t("camera")+" camera · Esc pause"]}function s_(n,t,e){const i=navigator.getGamepads?.()[0],s=a=>i?.buttons[a]?.value||0,r=(a,l="")=>e.has(a)||t.has(n.keys[a])||t.has(l);return{input:{gas:r("gas","ArrowUp")||n.auto?1:s(7),brake:r("brake","ArrowDown")?1:s(6),steer:+r("right","ArrowRight")-+r("left","ArrowLeft")||Math.sign(i?.axes[0]||0)*oe((Math.abs(i?.axes[0]||0)-.12)/.88),drift:r("drift")||!!s(0),trick:r("trick","ShiftRight")||!!s(2)},p:s,down:r}}function r_(n,t,e,i,s,r,o){const a=n.pre===0;a&&s>.65&&(n.ranked=!1),a&&(n.active+=s),i+=Math.min(.65,s),t.brake>0&&e&&(t.gas=0);const l=performance.now();for(;i>=ce;)n.step(t),i-=ce;!a&&n.pre===0&&(n.active=n.car.time+i);const c=performance.now()-l;return n.draw(i/ce,r,o),{debt:i,perf:c}}const Dh=[15,12,10,8,6,4,2,1],yr=[{name:"Lola",car:3,color:1,lane:.41,pace:1.02,drift:!1},{name:"Gus",car:0,color:3,lane:.65,pace:.94,drift:!1},{name:"Bo",car:10,color:4,lane:1.12,pace:1,drift:!1},{name:"Kiki",car:1,color:5,lane:.9,pace:.99,drift:!0},{name:"Dot",car:5,color:2,lane:1.1,pace:.98,drift:!1},{name:"Remy",car:8,color:6,lane:1.85,pace:.99,drift:!0},{name:"Lars",car:14,color:0,lane:1.55,pace:.975,drift:!1}];function o_(n,t,e,i=0){return e?[t,...yr.map(s=>s.car)].map((s,r)=>{const o=(r+i)%8;return new fl(n,s,-5.3*Math.floor(o/2)-1,o%2?2.05:-2.05)}):[new fl(n,t)]}function Ih(n,t){return n.map((e,i)=>i).sort((e,i)=>{const s=n[e],r=n[i],o=s.laps.length>=t,a=r.laps.length>=t;return o&&a?s.time-r.time:o?-1:a?1:r.progress-s.progress})}function Ru(n,t){let e=1/0;for(const i of n)i.laps.length>=t&&(e=Math.min(e,i.time));return e*1.25}function a_(n,t){if(n[0].laps.length<t)return!1;const e=Ru(n,t);return n.every(i=>i.laps.length>=t||i.time>=e)}function l_(n,t,e){n.speed>14&&t.some(i=>i!==n&&i.laps.length<e&&i.progress-n.progress>4&&i.progress-n.progress<11&&Math.abs(i.side-n.side)<1.1)&&n.turbo(.18)}function c_(n,t,e,i,s,r){const o=yr[t-1];let a=Math.sin(n.time*.31+t*3.7)*o.lane;const l=e.find(u=>u!==n&&u.laps.length<r&&u.progress>n.progress&&u.progress-n.progress<15&&Math.abs(n.side-u.side)<2);l&&(t===5&&l.progress-n.progress>6?a=l.side:(t!==3||l.progress-n.progress<5)&&(a=l.side>0?-2.42:2.42)),t===6&&n.track.at(n.s+16).cut&&(a=n.track.at(n.s+16).cut*.88);const c=s.find(u=>!u.broken&&u.i>n.s&&u.i-n.s<19);c&&(a=-Math.sign(c.x)*1.3);const h=[.73,1.005,1.09][i]*(o.pace+(t===2&&n.laps.length===r-1?.055:0));return Tu(n,a,h,o.drift&&i!==0||i===2&&[1,3,7].includes(t))}const ya=n=>n.stats[4]*(n.id===14?1.6:1);function h_(n,t){for(let e=0;e<8;e++)for(let i=0;i<e;i++){const s=n[e],r=n[i],o=Math.hypot(s.x-r.x,s.z-r.z);if(s.laps.length>=t||r.laps.length>=t||s.shield||r.shield||o>s.radius+r.radius||!o||Math.abs(s.y-r.y)>1.5)continue;const a=(s.x-r.x)/o,l=(s.z-r.z)/o,c=s.radius+r.radius-o+.002,h=ya(r)/(ya(s)+ya(r)),u=Math.max(0,(r.vx-s.vx)*a+(r.vz-s.vz)*l);s.x+=a*c*h,s.z+=l*c*h,r.x-=a*c*(1-h),r.z-=l*c*(1-h),s.vx+=a*u*h,s.vz+=l*u*h,r.vx-=a*u*(1-h),r.vz-=l*u*(1-h),s.id===13&&s.boost&&(r.vx-=a*.75,r.vz-=l*.75),r.id===13&&r.boost&&(s.vx+=a*.75,s.vz+=l*.75),s.impact(u*h,"car:"+i),r.impact(u*(1-h),"car:"+e)}}const nr=new z;function Cn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;nr.copy(t),nr[i]=0,nr.normalize();const c=.5*o/(o+a),h=1-nr.angleTo(n)/l;return Math.sign(nr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class nc extends Ui{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new z,m=.5/o;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),d[M+0]=Cn(v,c,"z","y",r,i),d[M+1]=1-Cn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[M+0]=1-Cn(v,c,"z","y",r,i),d[M+1]=1-Cn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[M+0]=1-Cn(v,c,"x","z",r,t),d[M+1]=Cn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[M+0]=1-Cn(v,c,"x","z",r,t),d[M+1]=1-Cn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[M+0]=1-Cn(v,c,"x","y",r,t),d[M+1]=1-Cn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[M+0]=Cn(v,c,"x","y",r,t),d[M+1]=1-Cn(v,c,"y","x",r,e);break}}static fromJSON(t){return new nc(t.width,t.height,t.depth,t.segments,t.radius)}}function u_(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ze;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let p=0;p<n.length;++p){const d=n[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Uh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);const g=Uh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Uh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ze(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<e;g++){const v=h.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Kt=Math.PI,wt=16775655,It=1515574,Nn=1448486,xe=16725268,Jt=16759820,ho=new Map;function f_(n){return typeof n!="number"?n:(ho.has(n)||ho.set(n,new Ws({color:n,roughness:.68})),ho.get(n))}const Fe=new Ws({color:15135738,metalness:.8,roughness:.21}),fn=new Ws({color:4543335,metalness:.66,roughness:.28});function kt(n,t=0,e=0,i=0){const s=new qe;return n.add(s),s.position.set(t,e,i),s}function ke(n,t,e,i=0,s=0,r=0){const o=new ln(t,f_(e));return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,n.add(o),o}function $(n,t,e,i,s,r,o,a,l=0){return ke(n,l?new nc(r,o,a,2,l):new Ui(r,o,a),t,e,i,s)}function bt(n,t,e,i,s,r,o=r,a=r,l=16){const c=ke(n,new Io(1,l,Math.ceil(l*.65)),t,e,i,s);return c.scale.set(r,o,a),c}function mt(n,t,e,i,s,r,o,a=r,l=20){return ke(n,new Vs(r,a,o,l),t,e,i,s)}function ie(n,t,e,i,s,r=10){const o=new z(...e),a=new z(...i),l=a.clone().sub(o),c=o.lerp(a,.5),h=mt(n,t,c.x,c.y,c.z,s,l.length(),s,r);return h.quaternion.setFromUnitVectors(new z(0,1,0),l.normalize()),h}function dl(n,t,e,i){return ke(n,new No(new Rs(e.map(s=>new z(...s))),e.length*5,i,9),t)}function di(n,t,e,i,s,r,o){return ke(n,new Uo(r,o,6,24),t,e,i,s)}function Oo(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new qd(i);return s.colorSpace=xn,s.anisotropy=4,s}function Sn(n,t,e,i,s,r,o,a="#112039",l="#ffdc32"){const c=Oo(512,128,u=>{u.fillStyle=a,u.fillRect(0,0,512,128),u.fillStyle=l,u.textAlign="center",u.font="italic 1000 93px Arial",u.fillText(t,256,98,475)}),h=ke(n,new Ni(e,i),new Je({map:c,side:Ye}),s,r,o);return h.castShadow=!1,h}function qs(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function fe(n,t=!1){const e=new Map,i=new Ws({vertexColors:!0,roughness:.67,side:Ye});n.updateWorldMatrix(!0,!0);const s=n.matrixWorld.clone().invert();return n.traverse(r=>{if(!(r instanceof ln))return;let o=r.material;const a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();if(a.applyMatrix4(new ge().multiplyMatrices(s,r.matrixWorld)),t&&(o===Fe||o===fn)||o===ho.get(o.color?.getHex())){a.deleteAttribute("uv");const l=new Float32Array(a.attributes.position.count*3);for(let c=0;c<l.length;c+=3)o.color.toArray(l,c);a.setAttribute("color",new Ze(l,3)),o=i}e.has(o)||e.set(o,[]),e.get(o).push(a)}),n.clear(),e.forEach((r,o)=>ke(n,u_(r),o)),n}function Cu(n,t,e,i=.015){const s=Oo(128,128,o=>{const a=o.createRadialGradient(64,64,4,64,64,64);a.addColorStop(0,"#000c"),a.addColorStop(.55,"#0008"),a.addColorStop(1,"#0000"),o.fillStyle=a,o.fillRect(0,0,128,128)}),r=ke(n,new Ni(t,e),new Je({map:s,transparent:!0,depthWrite:!1,color:1511721}),0,i,0);return r.rotation.x=-Kt/2,r.castShadow=!1,r}function ic(n){n.traverse(t=>{if(t instanceof ln||t instanceof Yl||t instanceof du){t.geometry.dispose();const e=t.material;e.map?.dispose(),e.dispose()}t instanceof zs&&t.dispose(),t instanceof Zl&&t.shadow.dispose()}),n.clear()}let Me,Zi=[],Pu=[65,42,58,45,72,66],Lu=!1,pl,ml,gl,uo,To,_n=0,Vn=0,Sa=0,vn=-1,_l=!1,Du=0,fo=0;const d_=[0,1,0,2,3,1,2,4,2,5,3,2,0,5,5],p_=[[47,2,3.02],[86,2.01,5.4],[104,1.51,3],[58,1.5,2.5],[39,2.07,4.2],[31,1.013,2.03]],m_={Asphalt:530,Concrete:740,Wood:186,Water:1340,Ice:2780,Snow:350,Powder:260,Gravel:1050,Metal:1960,Wet:955,Grass:835,Sand:395,Mud:290},Fn=(n,t,e=.034)=>{n.setTargetAtTime(t,Me.currentTime,e)};function Iu(n,t){Pu=n.slice(),Lu=t,Zi.forEach((e,i)=>{e.gain.cancelScheduledValues(Me.currentTime),Fn(e.gain,!i&&t?0:n[i]/100,.006)})}function wi(n,t=0){const e=Me.createGain();return e.gain.value=t,e.connect(n),e}function g_(){const n=Me.createStereoPanner();n.connect(Zi[2]);const t=wi(n),e=Me.createBiquadFilter();e.connect(t);const i=["triangle","sawtooth","sine"].map((s,r)=>{const o=Me.createOscillator();return o.type=s,o.connect(wi(e,[.71,.28,.33][r])),o.start(),o});return(s,r=0,o=0,a=0)=>{if(Fn(t.gain,r),!s)return;Fn(n.pan,Math.min(1,Math.max(-1,o)));const[l,c,h]=p_[d_[s.id]],u=1+Math.abs(s.speed)*.048+a+ +!!s.boost*.4;Fn(e.frequency,l*u*(2.7+3*s.throttle+a*4)),i.forEach((p,d)=>Fn(p.frequency,l*u*[1,c,h][d]))}}let vl=[];function __(n){Me=n;const t=Me.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=7,t.attack.value=.002;const e=Me.createWaveShaper();e.curve=Float32Array.from({length:1025},(c,h)=>.91*Math.tanh((h/512-1)*1.4)),t.connect(e).connect(Me.destination);const i=wi(t);Zi=[i,...Array.from({length:5},()=>wi(i))],Iu(Pu,Lu),vl=Array.from({length:4},g_);const s=Me.createBuffer(1,Me.sampleRate*2,Me.sampleRate),r=s.getChannelData(0);let o=143;for(let c=0;c<r.length;c++)o=Math.imul(o,1664525)+1013904223>>>0,r[c]=o/2147483648-1;const a=Me.createBufferSource();a.buffer=s,a.loop=!0,gl=Me.createBiquadFilter(),pl=wi(Zi[2]),ml=wi(Zi[3]);const l=Me.createBiquadFilter();l.frequency.value=430,a.connect(l).connect(ml),a.connect(gl).connect(pl),a.start(),To=wi(Zi[4]),uo=Me.createOscillator(),uo.connect(To),uo.start()}function Uu(){window.AudioContext&&(Me||(__(new AudioContext),window.setInterval(Nu,25)),Me instanceof AudioContext&&Me.state==="suspended"&&Me.resume())}function Ce(n,t=.1,e=5,i=.17,s=n,r="sine",o){if(!Me)return;const a=o??Me.currentTime,l=Me.createOscillator(),c=wi(Zi[e]);l.type=r,l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(s,a+t),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(i,a+.003),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),l.start(a),l.stop(a+t+.01)}function v_(n,t){if(Me)if(n==="Boost"){if(Ce(100,.44,4,.16,740,"sawtooth"),t===2&&Ce(1630,.22,4,.22),t===5)for(let e=0;e<7;e++)Ce(600+e*47,.45,4,.12,65,"triangle",Me.currentTime+e*.053);t===14&&Ce(205,.28,4,.13,90,"sawtooth")}else n==="Crash"?(Ce(124,.23,4,.28,34,"triangle"),t===8&&Ce(1190,.31,4,.23,476)):n==="Landing"?Ce(94,.21,4,.27,37):n==="Drift"?Ce(350,.25,4,.12,175,"triangle"):Ce(697,.28,4,.22,980)}function Nu(){if(vn<0||!Me)return;const n=Me.currentTime;_n<n&&(_n=n+.005);const t=[[0,7,12,10,3,7,14,12],[0,12,7,3,10,7,15,10],[0,0,7,10,0,12,10,3]][vn];for(;_n<n+.17;){const e=Vn%128>=64,i=[110,131,92][vn]*2**([0,-2,3,-5][Math.floor(Vn/8)%4]/12),s=i*2**(t[Vn%8]/12)*(e?3:2);Vn%4===0&&Ce(147,.18,1,.27,39,"sine",_n),Vn%2||Ce(i,.29,1,.22,i,"triangle",_n),Vn%8!==4&&Ce(s,vn===1?.53:.21,1,vn===2?.06:.13,s,vn===2?"sawtooth":"sine",_n),(e||_l)&&Ce(s*1.5,.19,1,.065,s*1.5,"sine",_n),Vn%32||(vn===0&&Ce(1130,.51,3,.084,810,"sine",_n),vn===1&&Ce(1200,1.4,3,.083,1190,"sine",_n),vn===2&&Ce(170,1.3,3,.071,76,"sawtooth",_n)),Du===2&&fo>5&&Ce(720+Vn%3*206,.033,2,.054,354,"triangle",_n),_n+=[.129,.165,.119][vn]*(_l?.86:1),Vn++}}function kn(n,t=!1,e=0,i=[]){if(!Me)return;(n?.track.world??-1)!==vn&&(vn=n?.track.world??-1,_n=Vn=Sa=0),fo=Math.abs(n?.speed||0),_l=t,Du=n?.id||0,vl[0](n,n?.21:0,0,e);const s=n?i.filter(r=>r!==n).map(r=>({a:r,d:Math.hypot(r.x-n.x,r.z-n.z),x:((r.x-n.x)*Math.cos(n.yaw)+(r.z-n.z)*Math.sin(n.yaw))/7})).sort((r,o)=>r.d-o.d):[];for(let r=1;r<4;r++){const o=s[r-1];vl[r](o?.a,o?.115/(1+o.d*.19):0,o?.x)}if(Fn(ml.gain,n?[.13+.05*Math.sin(n.time*1.6),.11,.17][vn]+fo*.003:0),Fn(pl.gain,n&&!n.air?.004*fo+(n.drifting?.21:0)+(n.wallTime?.15:0)+(n.surface==="Water"?.16:0):0),!n){Fn(To.gain,0);return}Fn(gl.frequency,m_[n.surface]||580),Fn(uo.frequency,280+n.level*115+Math.min(n.charge,3)*78),Fn(To.gain,n.drifting?.052:0),n.level>Sa&&Ce(710+n.level*248,.21,4,.19),Sa=n.level,Nu()}function x_(n,t,e){const i=["Crab sprint","Waterfall garage","Rooftop sofa","Warehouse disco","Jetty café","Snow cinema","Radio tower","Trophy vault","Balloon camp","Last train"],s=["Jump distance","Drift zone","Time gates"];let r=-1,o=0,a=0,l=0;const c=Math.floor(t.length*.14),h=c+110,u=(g,v,m)=>{const f=[[14,25,37],[.3,.8,1.5],[17,25,32]][g].filter(S=>v>=S).length,M=t.id+"-"+g;f>(e.challenges[M]||0)&&(e.challenges[M]=f,e.bolts+=f*10,m(s[g]+" · "+["","Bronze","Silver","Gold"][f]+" +"+f*10+" Bolts"))},p=kt(n),d=i.map((g,v)=>{const m=t.id+"-"+v,f=Math.round((v+.34)*t.length/10)+(t.id===2&&v===3?47:0),M=t.at(f),S=v%2?-1:1,x=v===0?0:S*(M.w-(v%3===2?2.25:.74)),C=kt(p,M.x+M.dx*S*(M.w+7),M.y,M.z+M.dz*S*(M.w+7));C.rotation.y=-M.yaw;const R=[16729634,2346986,12344575,Jt][v%4];if(v===0)for(let b=-2;b<=2;b++){bt(C,R,b,.39,b%2,.39,.26,.45,7);for(const U of[-1,1])bt(C,wt,b+U*.19,.68,b%2,.1)}else if(v===1){$(C,It,0,2,0,6,4,5);for(let b=0;b<11;b++)$(C,b%4?R:wt,-S*3.21,2.6,b*.56-3,.22,6,.5);$(C,Jt,0,1.28,2.56,4,2.48,.11)}else if(v===2)$(C,2310260,0,1.4,0,6,3,6),$(C,R,0,3.4,0,4,.95,2,.33),$(C,R,0,4,.82,4,1.64,.63,.27);else if(v===3){$(C,It,0,5.6,0,7,.38,8),bt(C,new Je({color:16733164}),0,4.5,0,.9);for(let b=-3;b<=3;b++)$(C,b%2?Jt:R,0,.13,b,6,.16,1)}else if(v===4||v===9)for(let b=-1;b<=1;b++)$(C,R,0,1,b*3,4,2,2.9),$(C,It,0,1.56,b*3,4.1,.74,2.52);else v===5?$(C,wt,0,3,0,5,4,.4):v===6?(mt(C,R,0,4,0,.28,9,1.2),bt(C,Jt,0,9,0,.6)):v===7?(mt(C,Jt,0,2,0,1.65,2,.3),$(C,It,0,.57,0,2,1,2)):(bt(C,R,0,5,0,2.21,2.8,2.21,8),$(C,It,0,1.7,0,1,1,1));t.block(C,2.25);const P=kt(n,M.x+M.dx*x,M.y+1.35,M.z+M.dz*x),I=di(P,Jt,0,0,0,.624,.225);I.geometry.dispose(),I.geometry=new Uo(.62,.235,8,6),di(P,wt,0,0,0,.716,.028);const y=e.found.includes(m);P.visible=!y;const _=kt(p,M.x+M.dx*(M.w+1),M.y,M.z+M.dz*(M.w+1));return _.rotation.y=-M.yaw,$(_,It,0,1.78,0,.1,3.56,.1),Sn(_,g,4.5,.89,0,3.55,.08),{obj:P,i:f,key:m,name:g,found:y}});for(const[g,v]of[[c,"TIME + DRIFT"],[h,"FINISH"]]){const m=t.at(g),f=kt(p,m.x,m.y,m.z);f.rotation.y=-m.yaw,Sn(f,v,5.5,1.22,0,6,0);for(const M of[-1,1])mt(f,Jt,M*m.w,2.8,0,.09,5.6)}return fe(p),{finds:d,names:s,step(g,v){g.air?a+=Math.abs(g.speed)/60:a&&(u(0,a,v),a=0),l<c&&g.s>=c&&g.s<c+5&&(r=g.time,o=0,v("110 m · drift & sprint")),r>=0&&g.drifting&&g.s>=c&&g.s<h&&(o+=1/60),r>=0&&l<h&&g.s>=h&&g.s<h+5&&(u(1,o,v),u(2,110/(g.time-r),v),r=-1),(g.s<c||g.s>h+5)&&(r=-1),l=g.s;for(const m of d){if(m.found)continue;const f=m.obj;f.rotation.y=g.time*2.55,f.position.y=t.at(m.i).y+1.3+Math.sin(g.time*3.47)*.24,Math.hypot(f.position.x-g.x,f.position.z-g.z)<2.36&&(m.found=!0,f.visible=!1,e.found.push(m.key),e.bolts+=30,v(m.name+"  +30 Bolts"),Ce(881,.32,4,.31,1233))}}}}const Te=[-1,1];function M_(n,t,e,i){const s=new qe,r=n,o=(a,l,c,h=0)=>{mt(s,a,h,0,0,r*l,c,r*l,32).rotation.z=Kt/2};o(Nn,1,t*.81);for(const a of Te){const l=a*t*.39;di(s,Nn,l,0,0,r*.79,r*.205).rotation.y=Kt/2,di(s,i===1?Jt:i===2?wt:3158850,l*1.31,0,0,r*.773,r*.018).rotation.y=Kt/2,di(s,Fe,l*1.23,0,0,r*.596,r*.039).rotation.y=Kt/2,o(fn,.59,.04,l*1.11),o(It,.49,.04,l*1.19),o(Fe,.21,.055,l*1.34),o(e,.136,.06,l*1.38);for(let c=0;c<6;c++){const h=Kt*c/3;$(s,e,l*1.29,Math.sin(h)*r*.36,Math.cos(h)*r*.36,.05,r*.144,r*.42).rotation.x=-h}}for(let a=0;a<30;a++){const l=Kt*a/15;$(s,2106158,0,Math.sin(l)*r,Math.cos(l)*r,t*.83,r*.036,r*(i===2?.156:.11)).rotation.x=-l}return fe(s,!0)}function y_(n,t,e,i,s){for(const[r,o,a,l]of[[0,.17,.65,s],[.23,.183,.11,Fe],[.38,.148,.22,fn],[.49,.16,.06,Fe],[.53,.126,.03,Nn],[.55,.084,.02,16733193]])mt(n,l,t,e,i+r,o,a).rotation.x=Kt/2}function Nh(n,t,e,i,s){const r=kt(n,t,e,i);r.scale.setScalar(s),bt(r,Jt,0,0,0,.24,.21,.3),bt(r,Jt,0,.21,-.16,.195),bt(r,16737280,0,.16,-.34,.119,.055,.12);for(const o of Te)bt(r,It,o*.118,.25,-.304,.027)}function S_(n,t,e,i){const s=Cs[i],r=kt(n,0,t,e);bt(r,s,0,.28,0,.305,.38,.23);const o=kt(r,0,.45,0),a=kt(r,0,.85,-.055);bt(a,wt,0,0,0,.397,.396,.406,24),bt(a,s,0,.034,0,.409,.38,.415,24),bt(a,It,0,-.024,-.124,.401,.246,.356,24),bt(a,3363186,0,.051,-.157,.392,.143,.344,24),bt(a,10941183,.12,.104,-.44,.158,.026,.033).rotation.y=-.29;for(const l of Te)mt(a,fn,l*.393,0,0,.102,.054).rotation.z=Kt/2,mt(a,Jt,l*.423,0,0,.07,.013).rotation.z=Kt/2,ie(o,s,[l*.21,0,0],[l*.34,-.25,-.23],.093),ie(o,s,[l*.34,-.25,-.23],[l*.255,-.09,-.45],.089),bt(o,wt,l*.255,-.09,-.45,.112),ie(r,It,[l*.13,.1,0],[l*.16,.07,-.44],.11),bt(r,Nn,l*.16,.05,-.48,.128,.12,.18);if(di(r,It,0,.31,-.45,.26,.031).rotation.x=-.37,i%3===1&&$(a,Jt,0,.265,-.28,.56,.038,.4,.017),i%3===2&&bt(a,wt,0,.345,.18,.14,.15,.13),i===0&&$(a,wt,0,.34,0,.1,.15,.44,.05),i===1)for(const l of Te)bt(a,s,.25*l,.33,0,.11,.21,.1);if(i===2)for(const l of Te)bt(a,wt,.26*l,-.16,-.36,.16,.06,.06);if(i===3)for(let l=0;l<7;l++)bt(a,Jt,.315*Math.sin(l*.9),.29,.31*Math.cos(l*.9),.084);if(i===4)for(let l=0;l<5;l++)mt(a,xe,0,.43,.13*l-.22,.012,.31,.117,5);if(i===5)for(const l of Te)mt(a,Jt,l*.38,.23,.07,.018,.3,.103).rotation.z=-l*.63;return a.scale.set(1,[1,.88,.99,1.08,.9,1.07][i],1),r.remove(o,a),fe(r,!0),fe(a,!0),fe(o,!0),r.add(o,a),{r,head:a,arms:o}}function E_(n){$(n,12151858,.24,1.45,.39,.49,.62,.54,.03);const t=kt(n,-.21,1.62,-.39);t.rotation.z=.64,bt(t,3778097,0,0,0,.408,.436,.4,24);for(let e=0;e<11;e++){const i=e*Kt*2/11,s=[];for(let r=1;r<=11;r++){const o=r*Kt/12,a=.401*Math.sin(o);s.push([a*Math.cos(i),.432*Math.cos(o),a*Math.sin(i)])}dl(t,1205044,s,.019)}for(const e of Te){const i=kt(n,.194+e*.116,1.63,.39+e*.104);i.rotation.z=-.32+e*.14,i.rotation.x=.32+e*.23,bt(i,15107877,0,.22,0,.124,.75,.124,20);for(let s=0;s<5;s++)bt(i,16764521,0,.2+.15*s,-.092,.104,.044,.042).rotation.z=.36}for(let e=0;e<8;e++)bt(n,e%2?8441137:4298026,-.26,1.78,.23,.103,.35,.071).rotation.set(Math.cos(e*2)*.94,0,Math.sin(e*2));for(const e of Te)mt(n,e===1?47050:15020053,e*.38,1.41,-.208,.12,.45),mt(n,Fe,e*.38,1.64,-.208,.122,.028);$(n,3517145,.32,1.475,-.54,.29,.59,.285,.02),$(n,wt,.32,1.78,-.54,.29,.11,.285,.025),mt(n,xe,.32,1.865,-.54,.072,.062)}function Fu(n,t,e=-1,i=0,s=0,r=!1){const o=new qe,a=kt(o),l=kt(a),c=kt(a),h=[],u=(_,b,U,O,K)=>{const q=kt(o,_,U,b),D=r?kt(q):M_(U,O,t,i);if(r&&(mt(D,Nn,0,0,0,U,O,U,12).rotation.z=Kt/2,mt(D,t,0,0,0,.58*U,O+.03,.58*U,10).rotation.z=Kt/2,fe(D)),q.add(D),h.push({pivot:q,spin:D,r:U,front:K}),ie(l,fn,[_*.45,.45,b],[_,U,b],.068),n===2){for(const A of Te)ie(l,Fe,[_+A*O*.6,U,b],[_+A*O*.6,U+.24,b-.1],.044);mt(l,Fe,_,U+.265,b-.08,.097,.16)}},[p,d,g]=[[.425,.62,.75],[.52,.65,.88],[.425,.62,.75],[.39,.39,.51],[.48,.57,1.03],[.68,.798,.14],[.31,.55,.41],[.48,.62,.97],[.48,.48,.87],[.42,.56,.61],[.52,.51,.94],[.41,.33,.65],[.51,.53,.89],[.44,.5,.67],[.69,.47,.75]][n];let v=.58,m=.24;$(l,fn,0,.405,0,1.14,.16,1.83,.06);for(const _ of Te){const b=[3,4,6,8,11,13].includes(n);n!==6&&(u(_*(b?.53:.715),-.765,b?.2:n===1?.239:.323,b?.19:.296,!0),u(_*(n===3?.68:.74),n===3?.21:.765,n===3?.672:n===1?.456:b&&n!==13?.23:.411,n===3?.149:.394,!1)),ie(l,t,[_*.575,.46,-.97],[_*.575,.46,1],.066),y_(l,_*p,d,g,t)}if(n===2){v=1.24,m=.26;for(const _ of Te)dl(l,Fe,[[_*.565,.45,-.82],[_*.565,.46,.85],[_*.565,.62,.98],[_*.565,1.12,.72],[_*.565,1.79,.9],[_*.565,1.99,1.2]],.05),ie(l,fn,[_*.54,.46,.16],[_*.54,1.1,.58],.052),ie(l,Fe,[_*.54,.46,.74],[_*.54,1.05,-.68],.057);ie(l,t,[-.69,2,1.2],[.69,2,1.2],.084),$(l,fn,0,1.036,0,1.06,.051,1.47);for(let _=0;_<=5;_++){const b=_/5,U=.53+b*.107,O=1.06+b*.72,K=.735+b*.15;for(const q of Te)ie(l,_===5?t:Fe,[q*U,O,-K],[q*U,O,K],_===5?.049:.018),ie(l,_===5?t:Fe,[-U,O,q*K],[U,O,q*K],_===5?.049:.018)}for(const _ of Te){for(let U=-7;U<=7;U++)ie(l,Fe,[_*.53,1.05,U*.105],[_*.637,1.79,U*.126],U%7===0?.03:.014);for(let U=-4;U<=4;U++)ie(l,Fe,[U*.108,1.05,_*.735],[U*.13,1.79,_*.885],.015);$(l,t,_*.597,1.41,-.012,.041,.348,.638,.02).rotation.z=-_*.15,Sn(l,s===1?"★ ★":s===2?"BOLT":"07",.56,.259,_*.622,1.415,-.01,"#14223a","#fff").rotation.set(0,_*Kt/2,-_*.15,"ZXY")}if(e<0)E_(c);else{const _=kt(c,.4,1.4,-.46);_.rotation.z=-.54,bt(_,15373358,0,.18,0,.119,.61,.119),bt(c,7060277,-.31,1.35,-.49,.243)}}else if(n===1){v=1.18,bt(l,t,0,1.02,0,.724,.47,1.02),$(l,t,0,1.17,0,1.416,.29,1.96,.14),$(l,wt,0,1.286,0,1.44,.112,1.976,.05);for(const _ of Te)ie(l,Fe,[_*.55,.46,.76],[_*.55,1.11,-.62],.051),ie(l,Fe,[_*.55,.46,-.65],[_*.55,1.66,1.22],.047);ie(l,It,[-.61,1.665,1.21],[.61,1.665,1.21],.076);for(let _=0;_<=6;_++){const b=_*.205,U=bt(c,_%2?t:wt,0,1.26+.76*Math.sin(b),.21+.735*Math.cos(b),.71,.144,.19);U.rotation.x=-b}Nh(c,.45,1.495,-.76,.84)}else if(n===3||n===6){if(v=n===3?.83:1.04,n===6){mt(l,Fe,0,.67,0,.115,.66);for(let _=0;_<5;_++){const b=Kt*_*.4,U=.81*Math.sin(b),O=.81*Math.cos(b);ie(l,fn,[0,.41,0],[U,.25,O],.074),u(U,O,.168,.154,O<0)}mt(c,wt,.56,1.46,-.19,.124,.257),mt(c,5317394,.56,1.59,-.19,.103,.01),di(c,wt,.68,1.48,-.19,.084,.021)}else{for(const _ of Te)di(l,new Je({color:t}),_*.823,.672,.21,.549,.023).rotation.y=Kt/2,ie(l,Fe,[_*.44,1,.54],[_*.41,.31,-.84],.046);$(l,It,0,.361,-.91,1,.092,.39,.04)}$(l,t,0,v-.089,.11,.953,.19,.89,.085),$(l,t,0,v+.39,.56,.994,.991,.25,.119).rotation.x=.14;for(const _ of Te)ie(l,fn,[_*.47,v,0],[_*.47,v+.319,0],.047),$(l,Nn,_*.495,v+.336,.057,.16,.098,.716,.046)}else if(n===4){v=.69,bt(l,It,0,.517,0,.967,.266,1.47);for(let _=0;_<20;_++){const b=_*Kt/10,U=(_+1)*Kt/10,O=[.83*Math.sin(b),.814,1.18*Math.cos(b)],K=[.83*Math.sin(U),.814,1.18*Math.cos(U)];ie(l,_%5===0?It:t,O,K,.252,16),bt(l,t,...O,.251)}for(const _ of Te)ie(l,wt,[_*.969,1,-.85],[_*.969,1,.8],.032),bt(l,xe,_*.964,1,.75,.124,.056,.38);$(l,fn,0,.899,1.33,.41,.871,.35,.105),di(c,xe,.27,1.27,.957,.288,.081)}else if(n===5)v=1.116,mt(l,wt,0,.676,0,.35,.461,.437),bt(l,wt,0,.945,-.13,.613,.357,.776),bt(l,t,0,1.184,-.13,.601,.114,.795),bt(l,wt,0,1.23,-.13,.51,.096,.658),$(l,wt,0,1.286,.708,1.04,.975,.481,.073),$(l,t,0,1.77,.708,1.07,.099,.495,.04),mt(l,Fe,.29,1.84,.7,.081,.06),mt(l,wt,.661,1.24,.52,.175,.26).rotation.z=Kt/2,mt(l,7885106,.798,1.24,.52,.051,.018).rotation.z=Kt/2,bt(c,wt,0,1.565,.411,.54,.61,.053);else if(n===7){v=.883,m=.351,$(l,t,0,.89,-.564,1.26,.791,1.11,.205),$(l,It,0,.791,-1.115,1.01,.38,.092,.044);for(let _=-3;_<=3;_++)$(l,Fe,_*.119,.783,-1.172,.032,.32,.029);for(const _ of Te)bt(l,wt,_*.385,1.061,-1.081,.157,.078,.037);$(l,Nn,0,1.06,.769,.93,.66,.246,.114),$(l,It,0,.769,1.181,1.346,.664,.596,.106),mt(l,t,.556,.263,0,.721,.181),mt(l,fn,.52,1.331,-.413,.073,.742)}else if(n===8){v=1.59,m=.408,bt(l,t,0,.91,0,.945,.719,1.179,24),bt(l,t,0,1.538,-.689,.666,.675,.659,24),bt(l,16738560,0,1.392,-1.26,.46,.155,.349);for(const _ of Te)bt(l,t,_*.807,1,.063,.251,.337,.665),bt(l,Nn,_*.292,1.702,-1.218,.314,.255,.137),bt(l,3623270,_*.292,1.732,-1.244,.299,.21,.127),bt(l,wt,_*.32,1.803,-1.362,.106,.015,.007);$(l,Nn,0,1.768,-1.311,.401,.066,.05),bt(c,xe,0,.966,1.245,.633,.088,.056)}else if(n===9||n===13){v=n===9?1.26:1.36,$(l,t,0,.938,0,1.46,n===13?1.387:1.006,1.85,.129),$(l,It,0,v+.086,0,1.477,.111,1.9,.052),$(c,n===9?wt:t,0,v+.219,.6,1.554,.174,1.16,.072).rotation.x=.28;for(const _ of Te)for(let b=0;b<6;b++)$(l,fn,_*.735,.821+b*.062,.438,.016,.034,.507);for(let _=-2;_<=2;_++){const b=$(l,n===9?9562879:13144404,_*.231,v+.163,-.591,.252,.323,.261,.042);b.rotation.z=_*.35}if(n===9){for(let _=-2;_<=2;_++)mt(l,9363199,.25*_,.91,-.97,.099,.44+.1*Math.cos(_*3),.01,5);$(l,wt,0,1.26,-.97,1.7,.25,.21,.08)}else for(const _ of Te)$(l,Jt,.57*_,1,-.952,.19,1.1,.08).rotation.z=-_*.18,mt(l,It,_*.84,1.53,-.09,.13,1.18).rotation.x=Kt/2;n===13&&Sn(l,"RECYCLE",.83,.37,0,1,.934,"#00604f","#ffffff")}else if(n===10){v=1.049,bt(l,t,0,.875,0,.864,.541,1.308,24),bt(l,wt,0,1.224,0,.94,.161,1.368),bt(c,2604258,0,1.296,0,.817,.098,1.243),dl(l,Jt,[[0,1.11,-1.127],[0,1.71,-1.186],[0,1.749,-.932],[0,1.592,-.88]],.046);for(let _=0;_<26;_++)bt(c,wt,Math.sin(_*2.04)*.633,1.37,Math.cos(_*2.04)*.94,.116+.044*Math.sin(_*4));Nh(c,.537,1.52,-.472,.75)}else if(n===11){v=.683,mt(l,It,0,.467,0,1.12,.412,1.12,48),mt(l,t,0,.598,0,1.14,.107,1.14,48),mt(l,wt,0,.69,0,1.107,.155,1.107,48),mt(l,It,0,.843,.53,.284,.173),$(l,Nn,0,.494,-1.045,.654,.195,.194,.064);for(const _ of Te){bt(l,t,_*.159,.517,-1.148,.036,.06,.02);for(let b=0;b<6;b++)$(c,It,_*.781,.177,-.752,.841,.04,.058).rotation.y=Kt*b/6}}else if(n===12){v=1.27,$(l,Fe,0,.94,0,1.442,1.094,1.807,.094),$(l,t,0,.979,0,1.461,.422,1.835,.043),Sn(l,"HOT DOGS",1.226,.311,0,.984,.932,"#e63713","#ffed76"),mt(l,wt,.63,2.139,.731,.041,2.03);for(let _=0;_<12;_++)ke(c,new Vs(.03,1.26,.566,1,1,!1,_*Kt/6,Kt/6),_%2?wt:xe,.31,2.866,.43);for(const _ of Te)mt(l,_===1?xe:Jt,.559*_,1.634,-.56,.099,.396),mt(l,wt,.559*_,1.875,-.56,.02,.11,.089);for(let _=-2;_<=2;_++)bt(l,12403993,_*.163,1.551,-.644,.069,.066,.253)}else if(n===14){v=.972,$(l,t,0,.759,0,2.316,.64,1.528,.206),$(l,t,0,1.287,.608,2.249,1.05,.469,.225);for(const _ of Te)$(l,t,_*.977,1.068,0,.431,.662,1.541,.21),$(l,t,_*.436,1.078,-.11,.851,.24,1.161,.116),$(c,_===1?Jt:wt,_*.598,1.435,.21,.532,.52,.236,.114).rotation.z=.28*_;mt(l,Jt,.998,1.698,.672,.025,1.578),mt(l,16766301,.998,2.353,.672,.181,.4,.337),$(l,It,-.995,1.417,-.148,.164,.063,.389,.03)}else{v=.48,$(l,t,0,.54,-.71,1.02,.384,.84,.177).rotation.x=-.18,$(l,wt,0,.716,-.74,.192,.053,.59,.026).rotation.x=-.18,$(l,Nn,0,.332,-1.09,1.74,.163,.221,.071),$(l,t,0,.414,-1.106,1.777,.09,.208,.044),$(l,It,0,.743,.54,.743,.837,.2,.1).rotation.x=.23;for(const _ of Te){$(l,t,_*.707,.48,0,.38,.355,.843,.124),ie(l,fn,[_*.55,.51,.78],[_*.55,1.11,1.06],.04);for(let b=0;b<5;b++)$(l,Fe,_*.245,.76+b*.05,.817,.37,.026,.345)}$(l,t,0,1.13,1.06,1.64,.093,.343,.036),Sn(l,"WW",.554,.174,0,.535,-1.134).rotation.y=Kt}const f=kt(a,0,.45,-.74);n===14&&$(f,t,0,0,-.35,1.46,.22,.77,.08);const M=kt(a);if([6,9,10,13].includes(n))for(let _=0;_<8;_++){const b=Math.sin(_*2.5)*.66,U=.78+_*.13,O=1.3+_*.17;n===6||n===13?$(M,_%2?wt:Jt,b,U,O,.21,.19,.025).rotation.z=_:bt(M,n===9?wt:10615551,b,U,O,.07+.031*(_%4),.11,.1,7)}fe(M);const S=e>=0?S_(a,v,m,e):void 0;fe(l,!0),fe(c,!0);const[x,C]=J1[n],R=Sn(a,["07","★","WW"][s],.52,.28,0,x,C);R.name="badge-"+s;const P=kt(a),I=new Je({color:[5176063,16747304,8649215,11531383][n%4]});P.position.set(0,d,g+.55);for(const _ of Te)bt(P,I,_*p,0,.36,.115,.115,.46,9);fe(P),P.visible=!1;function y(_,b,U=!1,O=!1){const K=b?.speed||0,q=b?.air||0,D=b?.steer||0,A=b?.hit||0;for(const{pivot:T,spin:F,r:B,front:k}of h)T.rotation.y=k?-D*.47+(n===2?Math.sin(82*_)*K*.0014:0):0,T.position.y=B-Math.min(.131,q*.63),F.rotation.x=-(b?.distance||0)/B;if(a.position.y=Math.sin(_*29)*(.004+Math.abs(K)*41e-5)-(b?.land||0)*.073,a.rotation.z=(b?.roll||0)+Math.sin(_*37)*A*.17,a.rotation.x=b?.pitch||0,c.rotation.z=-D*.054+.021*Math.sin(_*5),c.position.y=Math.sin(_*6)*.014+A*.109,c.rotation.x=n===1&&b?.boost?.147:0,n===8&&(c.position.y=.97,c.rotation.z=_*(K+.8),c.children[0].position.y=-.966),n===11&&(c.rotation.y=_*4),n===12&&(c.scale.x=1+Math.min(q,.6)),n===4&&b?.surface==="Water")for(const{pivot:T}of h)T.position.y=.52;if((b?.boost||U)&&[5,9,13].includes(n)&&(c.rotation.x=.187),n===10&&(c.rotation.x=(b?.pitch||0)*.9+Math.sin(_*8)*K*.0016),f.rotation.x=b?.boost||U?.26:-.2,M.visible=!!(U||b?.boost||b?.drifting||q),M.position.y=.18*Math.sin(_*8),M.rotation.z=.25*Math.sin(_*6),S){const T=Math.sin(_*(5+e));S.arms.rotation.x=O?[2.1+.25*T,1.7,.79+.5*T,2.63,2+T,.99][e]:0,S.arms.rotation.z=O?[0,T*.7,0,.44,0,-.6*T][e]:0,S.r.rotation.z=O?.18*T:-D*.197,S.head.rotation.y=-D*.36+Math.sin(_*1.96)*.081,S.r.rotation.y=b?.trick||n===6&&q?Math.min(1,q*1.55)*2*Kt:0}P.visible=U||!!b?.boost,P.scale.z=1+.096*Math.sin(_*50)}return{root:o,animate:y}}function po(n=0){const t=new qe;mt(t,5780533,0,1,0,.17,2,.34,7);for(let e=0;e<5;e++){const i=1.92-.244*e;mt(t,1459277,0,2.01+e*1.1,0,.08,2.54,i,9);const s=Math.sin(n*4+e)*.23;mt(t,[15005439,15203071,13825279][n%3],s,2.23+e*1.1,-.11,.01,2.32,i*(.82+.12*Math.cos(n+e*3)),7).rotation.z=s*.8,e%2===n%2&&bt(t,wt,i*.48,1.54+e*1.1,i*.5,i*.35,.15,i*.29,5)}return fe(t)}function b_(n,t,e,i,s){const{world:r,id:o,length:a}=t,l=qs(o+56),c=kt(n),h=D=>new Je({color:D,side:Ye}),u=h(2158591),p=h(16727220),d=h(16760115),g=h(16776633),v=h(16732684),m=[];function f(D,A,T,F){const B=t.at(A);D.position.set(B.x+T*B.dx,B.y+F,B.z+T*B.dz),D.rotation.y=-B.yaw}for(let D=0;D<a;D+=5){const A=t.at(D),T=D/a,F=A.w+Math.abs(A.cut),B=!i&&Qi(o,T);if(B){const k=kt(c);f(k,D,0,0);const V=o===4?5816297:o===6?15917760:3356245;$(k,V,0,7.35,0,2*F+4,1,6.7),$(k,o===2?d:u,0,6.78,0,F*1.55,.12,.32);for(const W of[-1,1])if($(k,V,W*(F+1.56),3,0,1.31,8,6.82),$(k,o===2?d:o===6?p:u,W*(F+.81),3,0,.12,6.7,.16),o===6){$(k,4154775,W*(F+.72),2.36,0,.16,4,4.3);for(let tt=0;tt<4;tt++){$(k,wt,W*(F+.567),.92+tt*.91,0,.51,.12,4.12);for(let J=0;J<8;J++)$(k,[xe,Jt,503954,wt,7819263,4111103][(tt+J+Math.floor(D/87))%6],W*(F+.46),1.26+tt*.91,J*.51-1.81,.27,.39+.24*l(),.362)}}else if(o!==7&&o!==8){const tt=ke(k,new wo(1),V,W*(F+1.648),4.8,1);tt.scale.set(1.75,2.7,2.98),tt.rotation.x=T*24}}for(const k of[-1,1]){if(D%25===0&&!t.cfg.ramps.some(V=>Math.abs(V*a-D)<64)&&!Qi(o,(D+12)/a)&&!Qi(o,(D-12)/a)&&(e||r===1||r===2)&&!B){const V=kt(c);f(V,D,k*(F+1.43),-.41),mt(V,It,0,2.5,0,.103,5,.169,7),ie(V,It,[0,5,0],[-k*1.4,5.36,0],.091),$(V,r===1?d:u,-k*1.54,5.27,0,1.11,.213,.517)}if(o===2&&D%10===0&&!B){const V=kt(c);f(V,D,k*(F+5.81),-4);const W=6+l()*12+(k>0?6:0);mt(V,4602188,0,W*.5,0,2.44,W,5.1,6),mt(V,2432567,0,W*.53,0,1.38,W*1.16,3.4,6);let tt=l()*2-1;for(let J=1;J<=5;J++){const H=tt+l()*2.9-1.45;ie(V,v,[-k*(5.3-.5*(J-1)),W*(J-1)/5,tt],[-k*(5.3-.5*J),W*J/5,H],.08+l()*.16,4),tt=H}}if(o===1&&D%10===0&&!B){const V=kt(c);f(V,D,k*(F+4.1),-.44),i&&t.block(V,1.15),mt(V,5980722,0,5,0,.72,10,1.36,8);for(let W=0;W<4;W++)bt(V,[356665,3315229,353857,7645732][W],l()*3,8.46+W*1.175,l()*4-2,4.75,2.42,4.4,8);ie(V,3431458,[0,9,0],[-k*3,3.3,l()*4-2],.081)}if(r===1&&D%20===0&&!B){const V=kt(c);if(f(V,D,k*(F+4),-.5),bt(V,15069695,0,0,0,3,1.71,5.38,9),o===3&&D%80===0){for(let W=0;W<3;W++)bt(V,wt,0,1.78+1.16*W,0,1.034-W*.19);mt(V,It,0,4.81,0,.45,.66),mt(V,It,0,4.54,0,.72,.11),ie(V,xe,[0,4.13,0],[-k*1.12,4.13,0],.154)}else if(o===4)for(let W=0;W<4;W++)mt(V,W%2?7000831:9759226,W*.513,1.81,0,.041,5+l()*7,1,5).rotation.z=k*(W-2)*.26}if(r===2&&!B&&D%15===0){const V=kt(c);if(f(V,D,k*(F+8.5),-.44),i&&t.block(V,o===7?3.6:5.1),o===7){for(let W=0;W<1+D%4;W++){$(V,[15029025,1603479,13120321,2517338][(D+W)%4],0,1.73+3.5*W,0,5.2,3.44,12);for(let tt=-5;tt<=5;tt++)$(V,It,-k*2.62,1.73+W*3.5,tt,.06,2.6+l()*.71,.111)}D%120===0&&(mt(V,Jt,0,11,0,.61,22,.92,6),$(V,Jt,-k*5,21,0,21,1.11,1),ie(V,It,[0,26,0],[-k*14,21,0],.094))}else{const W=o===8?22+l()*48:6+l()*10;$(V,o===8?1777225:8491436,0,W/2-1,0,10,W+2,12);for(let tt=0;tt<W-2;tt+=3)for(let J=-2;J<=2;J++)$(V,l()>.74?tt%2?p:g:3425399,-k*5.036,2+tt,J*2.15,.134,.82+.87*l(),1.19+D%4*.19);$(V,D%2?u:p,-k*5.16,W-.29,0,.2,.43,12.18),D%45===0&&(Sn(V,["KICK","BOLT","MINT","POP!","RUSH","WAVE","NOVA","AXLE","LOOP","ZAP"][(D/45+o+(k+1)*2)%10],8,2,-k*5.3,4.66,0,"#271433","#56ffff").rotation.y=-k*Kt/2)}}}if(r===1&&D%270===0){const k=kt(c);f(k,D,0,0),ie(k,It,[-36,11,0],[36,11,0],.043);const V=new qe;$(V,xe,0,0,0,2.25,2,1.97,.13),$(V,1191746,0,.26,0,2.27,.946,2),ie(V,It,[0,.82,0],[0,2.5,0],.084),m.push({obj:V,i:D,x:0,h:8.5,range:30,rate:.18})}}const M=[xe,1690527,16734723,13313858,4900863,xe,16070766,Jt,9578990],S=hl[o],x=M[o],C=Math.round(t.cfg.ramps[0]*a),R=[];function P(D,A,T=!1){const F=kt(T?n:c);return f(F,D,A,0),F}for(const D of[0,1]){const A=D?S[5]:S[4],T=D?1:-1,F=t.at(A).w+Math.abs(t.at(A).cut),B=P(A,T*(F+5)),k=[7,11,10,12,9,7,5,15,18][o];if(i&&t.block(B,3),o===0&&D||o===3&&!D||o===8){for(let V=0;V<5;V++)mt(B,V%2?x:wt,0,(V+.5)*k/5,0,3-V*.22,k/5,3.22-V*.22,8);mt(B,g,0,k+1,0,1.7,2),mt(B,x,0,k+3,0,.1,2,3,8),o===3&&(mt(B,g,0,k-2,2,1.41,.3).rotation.x=Kt/2,ie(B,It,[0,k-2,2.2],[.7,k-1.3,2.2],.11),ie(B,It,[0,k-2,2.2],[-1,k-2,2.2],.1))}else if(o===1&&D||o===2||o===7&&!D){const V=-T*(F+5);for(const W of[0,2*V])$(B,x,W,k*.5,0,1.3,k+3,1.3),ie(B,It,[W,k+2,0],[V,k-1,0],.14);$(B,o===2?d:o===7?Jt:9785388,V,k+1,0,Math.abs(V)*2+3,.83,2);for(let W=-6;W<=6;W++)$(B,g,V*(1+W/7),k+.52,0,.12,.22,1.9)}else if(o===5&&!D)for(let V=-2;V<=2;V++){mt(B,It,0,3,V*6,.07,6);for(let W=0;W<4;W++)mt(B,W%2?wt:xe,W*.7,6,V*6,.6-W*.09,.74,.69-W*.09,8).rotation.z=-Kt/2}else{const V=o===0||o===6;$(B,D?2638947:6313068,0,k/2-1,0,7,k+2,10);for(let W=0;W<9;W++)$(B,W%2?wt:x,0,k,W*1.3-5,9,.6,1.3);for(let W=1;W<k-1;W+=2)for(let tt=-4;tt<5;tt+=2)$(B,V?W%3===0?p:u:g,-T*3.54,W,tt,.1,1,1.3);if(V)for(let W=0;W<9;W++)bt(B,[xe,Jt,10078464][W%3],-T*4,1,W-4,.52,.53,.5,7)}Sn(B,D?S[3]:S[2],6,1.4,-T*2.7,4.4,3.9,"#182045","#ffe895").rotation.y=-T*.59}if(o===0||o===2||o===7||o===8){const D=t.at(C).w;for(const A of[-1,1])for(let T=0;T<6;T++){const F=P(C+T*6,A*(D+5));if(o===8)$(F,T%2?p:u,-A*4.5,4.8,0,.4,10,.4),$(F,T%2?p:u,-A*(5+D/2),9.8,0,D+.6,.35,.4);else{$(F,o===0?u:o===2?d:9327441,0,-.28,0,10,.34,6.7);for(let B=0;B<5;B++)$(F,o===0?wt:o===2?xe:Jt,l()*7-3.5,-.09,B-2,.21,.03,1.9).rotation.y=.52;o===7&&$(F,T%2?x:12989473,1,1.1,0,3,2.4,5.8)}}if(!o){const A=P(C+95,27);mt(A,6504777,0,6,0,6,34,29,11),mt(A,d,0,23,0,6,.7)}}if(o===1){const D=P(C+12,-t.at(C+12).w-2);for(let A=-12;A<=12;A++)$(D,A%4?7004415:wt,0,8,A,1.3,17,1.18),bt(D,wt,1,.45,A,1.42,.6,1.34,7)}const I=new Je({color:13697023,transparent:!0,opacity:.08,depthWrite:!1});if(o===3||o===4)for(let D=o===3?14:Math.round(a*.38);D<(o===3?250:a*.495);D+=14){const A=t.at(D).w,T=P(D,0);if(o===3){ie(T,It,[-A,7,0],[A,7,0],.048);for(let F=-6;F<=6;F++)bt(T,F%2?g:d,F*A/6,6.86,0,.2,.25,.2,6)}else{for(let B=-2;B<=2;B++)$(T,g,B*1.25,6.68,0,.62,.05,3.4);const F=ke(T,new Vs(1.8,3,7,7),I,0,3.5,0);F.rotation.z=.35}}if(!i)for(let D=t.branch.center-16;D<=t.branch.center+16;D+=4){const A=t.at(D),T=P(D,A.cut);if(o===1||o===8||o===6&&D===t.branch.center){const F=o===1?8405282:o===8?u:xe;for(const B of[-1,1])$(T,F,B*3.7,3.7,0,.85,8,o===1?4.5:.38);if($(T,F,0,7.6,0,8,.71,o===1?4.5:.4),o===6){const B=P(D,A.cut-3.5,!0),k=kt(B,0,1.4);$(k,wt,2.8,0,0,5.6,.22,.22);for(let V=0;V<6;V++)$(k,xe,.4+V,0,0,.4,.23,.23);R.push(V=>{k.rotation.z=1.43+.07*Math.sin(V*5)})}}if(o===7)for(const F of[-1,1])$(T,wt,.86*F,.13,0,2,.06,.22).rotation.y=F*.55}const y=m.length?fe(m[0].obj).children.map(D=>{const A=D,T=new zs(A.geometry,A.material,m.length);return T.frustumCulled=!1,n.add(T),T}):[],_=t.hazards.map(D=>{const A=kt(n);if(o===6||o===7||o===8){$(A,o===7?Jt:It,0,.61,0,1.41,.74,1.24,.095);for(const F of[-1,1]){for(const B of[-1,1])mt(A,It,.63*F,.29,B*.47,.292,.19).rotation.z=Kt/2;$(A,d,F*.418,.79,.661,.27,.15,.069)}$(A,o===6?xe:Jt,0,1.23,-.1,1.12,.53,.81,.081),o===7&&$(A,It,0,1.46,-.65,1.21,2.67,.121)}else ke(A,new wo(.932,1),o===1?8667428:r===1?13691903:4599879),o===2&&$(A,d,0,0,.88,.69,.099,.05);if(o===2||o===5){const F=P(D.s,0,!0);mt(F,4469332,0,.08,0,1.04,.03,1.04,10),R.push(B=>f(F,D.s,D.x(B),t.at(D.s).bank*D.x(B)))}if(o===6){const F=P(D.s,t.at(D.s).w+1.6,!0);for(let B=0;B<4;B++)$(F,B%2?p:u,0,1+B,0,1.4,.24,4);$(F,It,.5,2.4,0,.2,5,4),R.push(B=>{F.rotation.z=.15*(1+Math.sin(B*3))})}fe(A);const T=t.at(D.s-33).w;for(const F of[-1,1]){const B=kt(c);f(B,D.s-33,F*(T+.97),0),$(B,It,0,1.39,0,.091,2.8,.11),$(B,d,0,2.15,0,1.36,1.36,.15).rotation.z=Kt*.25,$(B,It,0,2.32,.097,.16,.706,.051),$(B,It,0,1.76,.097,.16,.16,.051)}return{obj:A,h:D}});fe(c);const b=new Float32Array(1250*3);for(let D=0;D<b.length;D++)b[D]=l()*40-20;const U=new ze;U.setAttribute("position",new Ze(b,3));const O=s===6||o===5,K=[4,5].includes(s),q=new Yl(U,new ql({size:O?.097:.061,color:O?wt:10410751,opacity:.71,transparent:!0}));if(q.visible=O||K,n.add(q),K){const D=new Float32Array(b.length*2);for(let T=0;T<b.length;T+=3)D.set([b[T],b[T+1],b[T+2],b[T]+.06,b[T+1]-.61,b[T+2]],T*2);const A=new Xd(new ze().setAttribute("position",new Ze(D,3)),new fu({color:11914495,transparent:!0,opacity:.37,depthWrite:!1}));q.add(A)}return(D,A)=>{v.color.setRGB(1,.11+.08*Math.sin(D*3),.008),R.forEach(T=>T(D));for(const{obj:T,h:F}of _)f(T,F.s,F.x(D),t.at(F.s).bank*F.x(D)+(r<2?.91:0)),r<2&&(T.rotation.z=-F.x(D));m.forEach((T,F)=>{f(T.obj,T.i,T.x+Math.sin(D*T.rate)*T.range,T.h),T.obj.updateMatrix(),y.forEach(B=>B.setMatrixAt(F,T.obj.matrix))}),y.forEach(T=>T.instanceMatrix.needsUpdate=!0),q.visible&&(q.position.copy(A.position),q.position.y-=D*(K?17:2)%12)}}const{sin:hi,cos:xl}=Math,w_=2*Kt;function Ou(n,t,e=0,i=2,s=!1){const r=e===3||e===5,o=e===2,a=e===6,l=[1,4,7].includes(e),c=r?1644620:o?6573725:a?6847918:l?5083583:30437,h=r?8669855:o?16758136:a?16766654:l?14345453:16776153,u=r?3421321:o?16414588:a?10862063:l?10470379:7266303;n.background=new Qt(u),n.fog=new Vl(r?3815280:u,s?.011:e===7?.014:.0045);const p=ke(n,new Io(550,32,24),new Qn({side:hn,depthWrite:!1,uniforms:{a:{value:new Qt(h)},b:{value:new Qt(u)},c:{value:new Qt(c)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v; uniform vec3 a,b,c;void main(){
 vec3 d=normalize(v);float h=max(0.,d.y);
 vec3 col=mix(mix(a,b,smoothstep(-.05,.115,h)),c,pow(smoothstep(.06,.48,h),.58));
 col+=vec3(1.,.84,.55)*pow(max(0.,dot(d,normalize(vec3(.6,.42,-1.)))),14.)*.45;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));p.castShadow=!1,p.renderOrder=-5;const d=new xu(r?13222399:15398911,r?8086973:16768963,r?1.31:1.39);n.add(d);const g=new Zl(r?10336511:o?16762019:16773590,r?1.53:2.26);g.position.set(-14,21,9),g.castShadow=i>0,n.add(g,g.target);const v=s?6:i===1?16:24;Object.assign(g.shadow.camera,{left:-v,right:v,bottom:-v,top:v,near:.2,far:125}),g.shadow.camera.updateProjectionMatrix(),g.shadow.mapSize.setScalar([512,1024,2048,3072][i]),g.shadow.normalBias=.024,g.shadow.bias=-25e-5;const m=Oo(512,256,f=>{const M=f.createLinearGradient(0,0,0,256);for(const[S,x]of["#73c8ff","#c9ecff","#ffffff","#16253c","#a6bccc","#526276","#f6d484"].entries())M.addColorStop([0,.34,.47,.51,.57,.8,1][S],x);f.fillStyle=M,f.fillRect(0,0,512,256);for(let S=0;S<6;S++)f.fillStyle=S%2?"#fff":"#20314a",f.fillRect(S*91,48,37,104)});return m.mapping=vo,n.environment=m,n.environmentIntensity=r?.45:.76,t.shadowMap.enabled=i>0,t.shadowMap.type=Xh,(f,M,S=0)=>{g.intensity=(r?1.53:2.26)*(1-.72*S),d.intensity=(r?1.31:1.39)+.23*S,p.position.copy(M.position),s||(g.position.copy(f).add(new z(-27,45,21)),g.target.position.copy(f))}}function zu(n,t,e=!1,i=!1){const s=new Qn({uniforms:{time:{value:0},a:{value:new Qt(i?16730112:e?1386598:57292)},b:{value:new Qt(i?6229781:e?7615093:30144)}},vertexShader:"varying vec3 pos;uniform float time;void main(){vec3 p=position;p.z+=.05*sin(time*1.4+p.x*.8+p.y*.3)+.038*cos(p.y*1.4+time);vec4 wp=modelMatrix*vec4(p,1.);pos=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}",fragmentShader:`varying vec3 pos;uniform vec3 a,b;uniform float time;
 void main(){vec2 q=pos.xz;float d=length(pos-cameraPosition);float f=sin(q.x*1.5+time+sin(q.y*4.))+cos(q.y*5.+time*1.4)+.65*sin(10.*q.y+cos(q.x*3.+time*.7));
 vec3 col=mix(a,b,smoothstep(6.,83.,d+f*5.));col+=smoothstep(1.85,2.55,f)*.61*(1.-smoothstep(22.,110.,d));
 gl_FragColor=vec4(mix(col,b,smoothstep(120.,420.,d)),1.);
 #include <colorspace_fragment>
 }`}),r=ke(n,new Ni(1800,1800,160,160),s,0,t,0);return r.rotation.x=-Kt/2,r.castShadow=!1,o=>s.uniforms.time.value=o}function Ao(){const n=new qe,t=qs(711);for(let e=0;e<13;e++){const i=e/13;mt(n,e%2?9916979:11955256,.74*i*i,.23+e*.434,0,.174-.061*i,.47,.237-.063*i,9).rotation.z=-i*.27}for(let e=0;e<14;e++){const i=e*2.41,s=2.52+t()*1.49,r=e<9?1.36+t():3.57,o=kt(n,.67,5.6,0);o.rotation.y=i;const a=[],l=(h,u)=>[s*h,r*h-(e<9?3.35:3.04)*h*h-Math.abs(u)*.27,u*Math.pow(Math.sin(h*Kt),.67)*.53];for(let h=0;h<13;h++){const u=h/13,p=(h+1)/13;for(const d of[-1,1]){const g=l(u,0),v=l(Math.min(1,u+.103),d),m=l(p,0),f=l(Math.min(1,p+.088),d);a.push(...g,...v,...m,...v,...f,...m)}}const c=new ze;c.setAttribute("position",new _e(a,3)),c.computeVertexNormals(),ke(o,c,[32840,6007844,2596153,8898858,34890][e%5])}for(let e=0;e<4;e++)bt(n,7684139,.62+xl(e*1.7)*.26,5.42,hi(e*1.7)*.26,.214,.265,.21,8);return fe(n)}function sc(n,t=!1){const e=new qe;if($(e,t?n&10185561|6565921:n,0,1.9,0,5.67,3.8,4.6),t){for(let i=0;i<12;i++)$(e,i%2?7423013:9462333,0,.26+i*.3,0,5.86,.28,4.66);$(e,6435106,1.76,4.4,-1.5,.61,2.5,.78),$(e,wt,1.76,5.68,-1.5,.75,.14,.89)}for(const i of[-1,1])$(e,t?15267839:12075817,i*1.58,4.29,0,3.68,t?.54:.25,5.69).rotation.z=-i*.424,$(e,wt,i*1.58,4.12,.01,3.68,.17,5.7).rotation.z=-i*.424,$(e,wt,i*1.68,2,2.36,1.25,1.76,.18),$(e,t?new Je({color:16759351}):1986920,i*1.68,2,2.48,1.05,1.5,.11),$(e,wt,i*1.68,2,2.58,.08,1.5,.08),$(e,wt,i*2.72,1.8,2.31,.16,3.71,.21);$(e,7681570,0,1.38,2.34,1.29,2.81,.25);for(let i=-6;i<=6;i++)$(e,t?11851503:i%2?wt:xe,i*.42,3,2.992,.424,.14,1.49).rotation.x=.32;return fe(e)}function Bu(n,t=!1,e=0,i=!1){const s=qs(521),r=kt(n),o=kt(n),a=kt(n),l=t?1:5;for(let c=0;c<24;c++){const h=c*2.4,u=t?65+s()*56:265+s()*100,p=hi(h)*u,d=xl(h)*u,g=kt(o,p,(7+s()*17)*l,d);for(let v=0;v<8;v++)bt(g,i?5655177:16775930,(s()-.5)*22*l,s()*2*l,0,(2+s()*6)*l,(.86+s()*2.35)*l,4*l,10)}for(let c=0;c<24;c++){const h=c*2.399,u=t?63+s()*25:267+s()*87,p=t?3+s()*6:22+s()*62,d=hi(h)*u,g=xl(h)*u;mt(r,e?5596313:1473651,d,p/2-2,g,p*.33,p*1.1,p*1.74,8),e===1&&mt(r,wt,d,p*.91,g,p*.08,p*.57,p*.76,7)}if(e===0){const c=kt(r,t?11:87,-.8,t?-56:-241);c.scale.setScalar(t?.56:5.3),mt(c,1538660,0,2.6,0,11,6,23,14),mt(c,4277851,0,8,0,4.29,5.87,12,14),mt(c,4802139,0,12,0,2.69,3.61,5.37,14),mt(c,16739123,0,13.829,0,2.71,.25);for(let h=0;h<13;h++)bt(c,14607341,h*.523,14+h*.673,0,.79+h*.146,.86+h*.113,1.73,10)}for(let c=0;c<7;c++){const h=kt(a,(s()-.5)*34,4+s()*6,-18-s()*12);for(const u of[-1,1])ie(h,It,[0,0,0],[u*.48,.196,0],.033,5)}return fe(r),fe(o),fe(a),r.children.concat(o.children).forEach(c=>c.castShadow=!1),(c,h)=>{o.position.set(hi(c*.015)*11+h.position.x*.77,0,h.position.z*.77),t||r.position.set(h.position.x*.84,0,h.position.z*.84),a.position.set(h.position.x+hi(c*.23)*6,h.position.y+hi(c*.6),h.position.z)}}function ku(n,t,e,i,s){mt(n,16244112,t,e+1.26,i,.043,2.52);for(let r=0;r<12;r++)ke(n,new Vs(.031,1.72,.63,1,1,!1,r*Kt/6,Kt/6),r%2?wt:s,t,e+2.43,i)}function Ml(n,t,e,i){const s=kt(n,t,e,i);bt(s,wt,0,0,0,1.74,.42,.68),$(s,2573168,0,.22,0,2.69,.16,.9),mt(s,It,0,2.25,0,.034,4);for(const r of[-1,1]){const o=new ze;o.setAttribute("position",new _e([r*.08,4,0,r*.09,.72,0,r*1.45,.72,0],3)),o.computeVertexNormals(),ke(s,o,new Ws({color:r===1?xe:wt,side:Ye}))}return s}function T_(n){const t=zu(n,-.91),e=Bu(n,!0),i=kt(n);$(i,16765832,0,-.64,1,54,1.21,15);for(let l=0;l<36;l++)$(i,l%4===0?11824704:13141330,(l-18)*.62,-.077,1,.609,.14,11);for(let l=-4;l<=4;l++)if(mt(i,9130032,l*3.21,.35,-4.24,.123,1.36),mt(i,wt,l*3.21,.895,-4.24,.137,.133),l<4)for(const c of[.4,.75])ie(i,14468747,[l*3.21,c,-4.24],[(l+1)*3.21,c,-4.24],.036);mt(i,It,0,.106,0,2.536,.233,2.59,96),mt(i,Jt,0,.193,0,2.55,.087,2.55,96),mt(i,2964044,0,.266,0,2.52,.101,2.55,96),mt(i,4477545,0,.32,0,2.299,.019,2.299,96);for(let l=0;l<56;l++)ke(i,new Kl(2.335,2.448,3,1,l*w_/56,.071),l%7===0?Jt:8492196,0,.329,0).rotation.x=-Kt/2;fe(i),Cu(n,4.46,4.15,.335);const s=[];for(const[l,c,h,u]of[[4.38,-2.81,1.36,.31],[6,-4.6,1.21,.34],[-6.23,-3,1.47,-.3],[-4.4,-4,.91,-.23],[-8,-3,1.12,-.26]]){const p=Ao();n.add(p),p.position.set(l,-.18,c),p.scale.setScalar(h),p.rotation.z=u,s.push({p,tilt:u})}const r=kt(n);for(const l of[-1,1]){bt(r,16768664,l*21,-1.68,-13,14,2,6);for(let c=0;c<4;c++){const h=Ao();n.add(h),h.position.set(l*(10+c*3),-.24,-12+c),h.scale.setScalar(.57+c*.097),h.rotation.y=c*3;const u=sc(c%2?16763954:379575);n.add(u),u.position.set(l*(13+c*4),0,-14),u.scale.setScalar(.78)}ku(r,l*9,0,-11,l>0?xe:Jt)}const o=Ml(r,-5,-.86,-21);Ml(r,8,-.86,-31);const a=kt(n);for(let l=0;l<26;l++){const c=-13+l*.784,h=4.7+Math.pow(c+3,2)*.022;ie(a,It,[c,h,-5.55],[c+.81,4.7+Math.pow(c+3.784,2)*.022,-5.55],.017),mt(a,[Jt,xe,wt,40891][l%4],c+.36,h-.287,-5.55,.36,.64,0,3)}return fe(a),(l,c)=>{t(l),e(l,c),o.position.y=-.86+.08*hi(l),o.rotation.z=hi(l)*.04;for(const{p:h,tilt:u}of s)h.rotation.z=u+.016*hi(l*1.2)}}const A_={Asphalt:"#4f5666",Wet:"#343e5d",Concrete:"#888a94",Wood:"#ae693b",Water:"#22cddd",Grass:"#82bc42",Sand:"#ffd786",Snow:"#dceaff",Powder:"#edf5ff",Ice:"#7accfa",Gravel:"#b28455",Metal:"#485569",Mud:"#764637",Pad:"#00b3cc",Ramp:"#f54d1b",Kerb:"#fc3c1a",Rail:"#1d3148",Lava:"#402833"};function R_(n){const t=qs(19),e=Oo(512,512,i=>{i.fillStyle=A_[n],i.fillRect(0,0,512,512);for(let s=0;s<25e3;s++)i.fillStyle=s%2?"#fff2":"#0002",i.fillRect(t()*512,t()*512,t()*3,t()*2);if(n==="Wood"||n==="Metal")for(let s=0;s<16;s++){i.fillStyle="#241717ad",i.fillRect(0,s*32,512,2),i.fillStyle="#fff4",i.fillRect(0,s*32+2,512,2);for(let r=0;r<29;r++)i.fillStyle=r%3?"#0001":"#fff2",i.fillRect(t()*512,s*32+t()*31,t()*204,1);for(const r of[19,493])i.fillStyle="#201324",i.fillRect(r,s*32+15,4,4)}else if(n==="Pad"||n==="Ramp")for(let s=0;s<3;s++)i.strokeStyle=n==="Pad"?"#bfffff":"#ffea55",i.lineWidth=53,i.beginPath(),i.moveTo(9,s*171+129),i.lineTo(256,s*171+31),i.lineTo(503,s*171+129),i.stroke();else if(n==="Kerb"||n==="Rail")i.fillStyle="#fff6e6",i.fillRect(0,0,512,256);else if(n==="Ice"||n==="Water")for(let s=0;s<42;s++){i.strokeStyle="#fff8",i.lineWidth=2,i.beginPath();let r=t()*512,o=t()*512;i.moveTo(r,o);for(let a=0;a<7;a++)i.lineTo(r+=t()*38,o+=(t()-.5)*(n==="Ice"?72:9));i.stroke()}else if(n==="Asphalt"||n==="Wet"){for(const s of[97,155,357,415])i.fillStyle="#1415232c",i.fillRect(s,0,10,512);for(let s=0;s<7;s++)i.fillStyle="#00000009",i.fillRect(t()*512,t()*512,t()*110,t()*30)}});return e.wrapS=e.wrapT=xo,new Ws({map:e,side:Ye,roughness:["Wet","Ice","Water"].includes(n)?.21:.83,metalness:n==="Metal"?.41:0})}function Hu(n,t,e,i,s=!1){const{world:r,id:o,length:a}=t,l=qs(443+o),c=i===3||i===5,h=zu(n,0,c,o===2),u=Bu(n,!1,r,c),p=b_(n,t,c,s,i),d={Line:new Je({color:16775387,side:Ye}),Edge:new Je({color:c?4648959:16762380,side:Ye})},g=new Map,v=kt(n),m=(A,T,F=0)=>[A.x+A.dx*T,A.y+A.bank*oe(T,-A.w,A.w)+F,A.z+A.dz*T];function f(A,T,F,B,k=0,V=k,W=10,tt=!1){g.has(A)||g.set(A,{xyz:[],uv:[]});const{xyz:J,uv:H}=g.get(A),nt=t.at(T),rt=t.at(T+1),Q=tt?nt.ramp:0,ct=tt?rt.ramp:0,Ut=m(nt,F(nt),k+Q),he=m(nt,B(nt),V+Q),N=m(rt,F(rt),k+ct),ye=m(rt,B(rt),V+ct);J.push(...Ut,...he,...N,...he,...ye,...N);const Xt=T/W,Gt=(T+1)/W;H.push(0,Xt,1,Xt,0,Gt,1,Xt,1,Gt,0,Gt)}function M(A,T,F,B=0,k=0){const V=t.at(T);A.position.fromArray(m(V,F,B)),A.rotation.y=-V.yaw+k}const S=r===1?[po(0),po(1),po(2)]:[Ao()],x=[16759858,15884867,641983,16575687].map(A=>sc(A,o===3)),C=[],R=x.map(()=>[]),P=[];function I(A,T,F){if(T.length)for(const B of A.children){const k=new zs(B.geometry,B.material,T.length);if(T.forEach((V,W)=>k.setMatrixAt(W,V)),n.add(k),F){const V=new Pe;k.frustumCulled=!1,P.push((W,tt)=>{T.forEach((J,H)=>{J.decompose(V.position,V.quaternion,V.scale),F(V,W,H,tt),V.updateMatrix(),k.setMatrixAt(H,V.matrix)}),k.instanceMatrix.needsUpdate=!0})}}}const y=[];d.Pink=new Je({color:16733117,opacity:.26,transparent:!0,depthWrite:!1,side:Ye}),d.Cyan=new Je({color:6488063,opacity:.33,transparent:!0,depthWrite:!1,side:Ye});const _=[],b=kt(n);for(let A=0;A<a;A++){const T=t.at(A),F=A/a,B=T.mat==="Asphalt"&&[4,5].includes(i)?"Wet":T.mat,k=["Water","Wood"].includes(B),V=Kn(t.at(A+10).yaw-T.yaw);f(B,A,J=>-J.w,J=>J.w),T.ramp&&t.at(A+1).ramp&&f("Ramp",A,J=>-J.w,J=>J.w,.03,.03,8,!0);const W=t.branch;if(A>=W.entry&&A<W.exit){const J=W.half;f(W.surface,A,H=>H.cut-J,H=>H.cut+J,.055,.055);for(const H of[-J,J])f("Edge",A,nt=>nt.cut+H-.08,nt=>nt.cut+H+.08,.07,.07);if(Math.abs(A-W.center+14)<4&&f("Pad",A,H=>H.cut-J,H=>H.cut+J,.081,.081,8),A===W.entry){const H=Sn(n,W.name.toUpperCase(),4.8,1.2,0,0,0);M(H,A,Math.sign(t.at(W.center).cut)*(T.w+1.8),2.9)}if(Math.abs(T.cut)>T.w+J+.9&&A%3===0){const H=$(v,Jt,0,0,0,.31,.43,1.5);M(H,A,T.cut-Math.sign(T.cut)*(J+.48),.18)}}T.pad&&f("Pad",A,()=>-3,()=>3,.042,.042,8),A%8<4&&!k&&!T.pad&&o!==6&&["Asphalt","Wet","Concrete"].includes(B)&&f("Line",A,()=>-.085,()=>.085,.018);for(const J of[-1,1]){const H=Q=>J*Q.w+(Q.cut*J>0?Q.cut:0);B==="Water"&&f("Line",A,Q=>J*(Q.w-.95),Q=>J*(Q.w-.85+.32*Math.cos(A)),.05,.05),o===8&&B==="Wet"&&A%21<16&&f(A%42<21?"Cyan":"Pink",A,Q=>J*(Q.w-1.8+.25*Math.sin(A)),Q=>J*(Q.w-.95),.017),o===6&&A%25<2&&f("Edge",A,()=>J*3,()=>J*4,.025);const nt=r===1?"Powder":r===2?"Concrete":o===2?"Lava":o===1?"Grass":"Sand";if((!k||s)&&(f(nt,A,Q=>J*Q.w,Q=>H(Q)+J*(s?65:12),-.04,s?-.19:-.4),s||f(nt,A,Q=>H(Q)+J*12,Q=>H(Q)+J*17,-.4,-7)),s){if(A%6===0&&A%120>70){const ct=$(v,wt,0,0,0,.27,.83,5.8);M(ct,A,52*J,.38);for(let Ut=-2;Ut<=2;Ut+=2)t.block({position:{x:ct.position.x+Ut*T.dz,z:ct.position.z-Ut*T.dx}},.93)}const Q=ct=>J*(ct.w+15+Math.sin((ct.x+ct.z)*.029)*4);f(r===1?"Snow":r===2?"Asphalt":"Gravel",A,ct=>Q(ct)-2.6,ct=>Q(ct)+2.6,.014,.014)}if(f("Line",A,Q=>J*(Q.w-.57),Q=>J*(Q.w-.45),.023),f(k?"Edge":"Kerb",A,Q=>J*(Q.w-.41),Q=>J*Q.w,.04,.04,4),s||(f(k?"Wood":"Rail",A,Q=>H(Q)+J*.48,Q=>H(Q)+J*.48,-.25,k?.86:.51,6),f("Edge",A,Q=>H(Q)+J*.48,Q=>H(Q)+J*.64,k?.86:.51,k?.89:.55)),A%5===0&&k&&!s){const Q=$(v,7357491,0,0,0,.28,2.96,.31);M(Q,A,H(T)+J*.63,-.28)}if(A%13===0&&V*J<-.082&&!s){const Q=Sn(n,J===1?"❮❮❮":"❯❯❯",3.4,1.47,0,0,0),ct=Qi(o,F),Ut=ct?.59:1.98;M(Q,A,H(T)+J*Ut,1.54,J*(ct?-1.45:-.71));const he=$(v,It,0,0,0,.14,1.53,.14);M(he,A,H(T)+J*Ut,.62)}if(k)continue;const rt=o===0?F>.168&&F<.365:o===3&&(F<.22||F>.865);if(A%13===0&&rt){const Q=x[(A+(J+1))%4].clone();M(Q,A,H(T)+J*6.9,-.37,-J*Kt/2),Q.scale.setScalar(1.25+l()*.68),s&&t.block(Q,2.56*Q.scale.x),Q.updateMatrix(),R[(A+(J+1))%4].push(Q.matrix.clone());const ct=kt(v);if(M(ct,A,H(T)+J*2.94,-.1),o===3)continue;ku(ct,0,0,0,A%2?51900:Jt),$(ct,9848105,0,.48,0,1.5,.96,2.21);for(let Ut=0;Ut<9;Ut++)bt(ct,[xe,Jt,6797079][Ut%3],l()-.5,1,l()*2-1,.23,.22,.21,6)}if(r!==2&&o!==2&&!(o===4&&F>.35&&F<.52)&&A%(e===0||o===1?27:14)===0&&!rt){const Q=new Pe;M(Q,A,H(T)+J*(2.3+l()*7),-.54,l()*6),Q.scale.setScalar(.79+l()*1.05),Q.rotation.z=-J*l()*.26,Q.updateMatrix(),s&&t.block(Q,.36*Q.scale.x),C.push(Q.matrix.clone())}if(r===0&&o!==2&&A%7===0&&!rt){const Q=kt(v);M(Q,A,H(T)+J*(1.55+l()*5),-.33);for(let ct=0;ct<5;ct++)bt(Q,ct%2?7908889:493131,0,.46,0,.19,.57+l(),.33,6).rotation.set(l()*2-1,0,l()*2-1)}if((A<74||A>a-41)&&A%6===0){const Q=new Pe;M(Q,A,H(T)+J*1.61,-.04,-J*Kt/2),Q.updateMatrix(),y.push(Q.matrix.clone())}if(A%41===0&&F<.165){const Q=kt(v);M(Q,A,H(T)+J*1.88),mt(Q,It,0,3,0,.052,6),$(Q,A%2?Jt:xe,0,4.15,0,.115,3.82,1.21)}}const tt=t.cfg.ramps.some(J=>A>=a*J-9&&A<a*J+65);if(A%89===39&&!k&&!tt&&!T.cut){const J=kt(n),H=(T.w-1.23)*(A%2?1:-1);$(J,9917485,0,.51,0,1.16,.94,1.07);for(const nt of[-1,1]){$(J,15376460,0,.52,.56*nt,1.42,.15,.041).rotation.z=nt*.65;for(let rt=0;rt<3;rt++)bt(J,rt%2?xe:Jt,rt*.338-.34,1.04,nt*.25,.21)}fe(J),M(J,A,H),_.push({obj:J,i:A,x:H,broken:0})}}g.forEach(({xyz:A,uv:T},F)=>{const B=new ze;B.setAttribute("position",new _e(A,3)),B.setAttribute("uv",new _e(T,2)),B.computeVertexNormals();const k=ke(n,B,d[F]||R_(F));k.castShadow=!1});const U=new qe,O=new qe;mt(U,6636587,0,2.1,0,.2,4.2,.31,5),mt(U,r?2515059:4887851,0,4,0,.13,5,1.87,6),$(O,9980201,0,1.9,0,5.7,3.8,4.7),mt(O,o===3?wt:13386786,0,4,0,.18,2.5,4.4,4).rotation.y=Kt/4;function K(A,T,F){if(!F.length)return;const B=(k,V)=>{for(const W of V.children){const tt=new zs(W.geometry,W.material,F.length);tt.frustumCulled=!1,n.add(tt);const J=new z;P.push((H,nt)=>{let rt=0;for(const Q of F){const ct=J.setFromMatrixPosition(Q).distanceToSquared(nt.position);ct>49e3||k!==ct<[38,62,88,124][e]**2||tt.setMatrixAt(rt++,Q)}tt.count=rt,tt.visible=rt>0,tt.instanceMatrix.needsUpdate=!0})}};B(!0,A),B(!1,T)}fe(U),fe(O),S.forEach((A,T)=>K(A,U,C.filter((F,B)=>B%S.length===T))),x.forEach((A,T)=>K(A,O,R[T]));for(let A=0;A<3;A++){const T=new qe,F=[Jt,xe,498876][A];mt(T,F,0,1,0,.28,.8,.19,6),bt(T,16758634,0,1.6,0,.26,.27,.24,7),mt(T,F,0,1.79,0,.22,.17,.28,7);for(const B of[-1,1])ie(T,It,[B*.12,.73,0],[B*.16,.07,0],.09,5),ie(T,F,[B*.23,1.27,0],[B*.48,1.69,.08],.08,5),bt(T,16758634,B*.48,1.69,.08,.09,.09,.09,5);I(fe(T),y.filter((B,k)=>k%3===A),(B,k,V,W)=>{B.position.distanceTo(W.position)<28&&(B.position.y+=.38*Math.abs(Math.sin(5*k+V+A)))})}if(o===0||o===7){const A=new qe;Ml(A,0,0,0),I(fe(A),[86,202,612,755].map((T,F)=>{const B=new Pe;return M(B,T,F%2?42:-36),B.position.y=.12,B.updateMatrix(),B.matrix.clone()}),(T,F,B)=>{T.position.y+=Math.sin(F*2+B)*.16,T.translateZ(6*Math.sin(F*.21+B))})}if(r===0||o===7){const A=new qe;for(const T of[-1,1])ie(A,wt,[0,0,0],[T*.85,.33,0],.076,5);I(fe(A),Array.from({length:17},(T,F)=>new ge().makeTranslation(F*2,9+F%4,-22-F*3)),(T,F,B,k)=>{T.position.add(k.position),T.position.y+=Math.sin(2*F+B),T.position.x-=18+9*Math.sin(.29*F),T.rotation.z=.27*Math.cos(B+F*2)})}if(o===7){const A=new qe;$(A,Jt,5,0,0,14,1,1),ie(A,It,[10,0,0],[10,-5,0],.06,5),$(A,xe,10,-6,0,4,2,2),I(fe(A),[300,640,1190,1480].map(T=>{const F=t.at(T);return new ge().makeTranslation(F.x+16*F.dx,F.y+19,F.z+16*F.dz)}),(T,F,B)=>{T.rotation.y=.5*Math.sin(F*.24+B)})}const q=kt(n);for(let A=0;A<22;A++){const T=A*2.4,F=Math.cos(T)*143,B=Math.sin(T)*143,k=7+16*l();r?r===1?($(q,10249551,F,4,B,11,10,9),mt(q,wt,F,11,B,1,5,10,4)):($(q,3688050,F,k/2,B,12,k,12),$(q,1699551,F,k,B,12.3,.42,12.3)):mt(q,1476213,F,-2,B,7,11,17,8)}if(fe(q),P.push((A,T)=>q.position.set(T.position.x,0,T.position.z)),r===2){const A=new qe;$(A,wt,0,0,0,8,2.6,2.7),$(A,1257046,0,.35,0,8.05,.94,2.75),$(A,xe,0,-1,0,8.04,.36,2.76);const T=t.at(t.length*.35);I(fe(A),Array.from({length:6},(F,B)=>new ge().makeTranslation(T.x+B*8.3,T.y+18,T.z)),(F,B)=>{F.position.x+=110*Math.sin(B*.19)})}M(b,0,0);const D=t.at(0).w;for(let A=0;A<3;A++)for(let T=0;T<30;T++)$(b,(A+T)%2===0?It:wt,((T+.5)/15-1)*D,.045,A*.48-.48,2*D/30,.036,.48);for(const A of[-1,1])$(b,It,A*(D+.19),3,0,.61,6,.74),$(b,Jt,A*(D+.19),2,.41,.49,3.9,.04);$(b,It,0,5.97,0,D*2+1.4,1.46,.79),$(b,Jt,0,5.29,.39,D*2+1.41,.12,.12),Sn(b,"WRONG WHEELS",7.09,1.31,0,5.97,.414);for(const A of[-1,1])for(let T=0;T<3;T++)for(let F=0;F<7;F++)$(b,(T+F)%2?It:wt,A*(4.33+F*.453),5.53+.45*T,.421,.454,.451,.062);return fe(b),fe(v),{items:_,update:(A,T)=>{h(A),u(A,T),p(A,T),P.forEach(F=>F(A,T))}}}function Pi(n,t=!0){return new Promise(e=>{if(typeof document>"u"){e(!1);return}const i=document.createElement("dialog");i.className="decision",i.innerHTML='<form method="dialog"><p></p><div class="row">'+(t?'<button value="no" autofocus>Cancel</button>':"")+'<button class="primary" value="yes" data-confirm>Continue</button></div></form>',i.querySelector("p").textContent=n,i.onclose=()=>{const s=i.returnValue==="yes";i.remove(),e(s)},document.body.append(i),i.showModal()})}const ks="3.0",Pn="wrong-wheels",rc=Pn+".previous";let cn=null;function yl(n,t){return[ks,n.mode==="Daily Challenge"?n.day:"TT",n.track,n.laps,n.weather,n.vehicle,t.assist,+t.auto].join("/")}function C_(n){const t=n.split("/");return(t[0]==="1.0"&&t.length===6||["2.0",ks].includes(t[0])&&t.length===8&&/^[012]$/.test(t[6])&&/^[01]$/.test(t[7]))&&/^(TT|\d{4}-\d{2}-\d{2})$/.test(t[1])&&/^[0-8]$/.test(t[2])&&/^[1-5]$/.test(t[3])&&/^[0-7]$/.test(t[4])&&/^(?:[0-9]|1[0-4])$/.test(t[5])}const oc={gas:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",drift:"Space",trick:"ShiftLeft",reset:"KeyR",camera:"KeyC",look:"KeyQ",map:"KeyM",photo:"KeyP",interact:"KeyE"};function Ps(){return{version:2,vehicle:2,driver:0,bolts:0,unlocked:[0,1,2,3,4],colors:$e.map(n=>n.paint),tire:0,decal:0,quality:2,assist:1,aidPicked:!1,offered:!1,tutorialPrize:!1,auto:!1,shake:!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,shakePower:65,vibration:!0,adaptive:!0,ghost:!0,monitor:!1,muted:!1,volumes:[65,42,58,45,72,66],keys:{...oc},records:{},challenges:{},medalTracks:[],tricks:0,bestDrifts:0,grass:0,tropics:!1,snowWin:!1,boat:!1,mall:!1,finished:0,wins:0,meters:0,drifts:0,longest:0,jump:0,tutorial:!1,found:[],attempts:{},cups:{},cup:null}}function Sr(n){const t=JSON.parse(n);if(!t||typeof t!="object"||![0,1,2].includes(t.version))throw Error("Invalid save");const e=Ps();t.version<2&&typeof t.assist=="boolean"&&(t.assist=t.assist?1:0);for(const s of["records","attempts","cups","keys","challenges"])if(s in t&&(!t[s]||typeof t[s]!="object"||Array.isArray(t[s])))throw Error("Invalid "+s);for(const s of["found","unlocked","colors","volumes"])if(s in t&&!Array.isArray(t[s]))throw Error("Invalid "+s);for(const s of["grass","tricks","bestDrifts","bolts","vehicle","finished","drifts","wins","meters","longest","jump","driver","quality","assist","tire","decal"])if(s in t&&(!Number.isFinite(t[s])||t[s]<0))throw Error("Invalid "+s);for(const s of Object.keys(e))typeof t[s]==typeof e[s]&&t[s]!=null&&Array.isArray(e[s])===Array.isArray(t[s])&&Object.assign(e,{[s]:t[s]});const i=(s,r)=>Number.isInteger(s)&&s>=0&&s<r;if(!i(e.vehicle,$e.length)||!i(e.driver,6)||!i(e.quality,4)||!i(e.assist,3)||!i(e.tire,3)||!i(e.decal,3)||!i(e.bolts,1e9))throw Error("Invalid selection");"aidPicked"in t||(e.aidPicked=!0),e.version=2,e.keys=Object.fromEntries(Object.entries(oc).map(([s,r])=>[s,typeof e.keys[s]=="string"&&/^[A-Za-z0-9]{1,22}$/.test(e.keys[s])?e.keys[s]:r])),e.found=e.found.filter(s=>typeof s=="string"&&/^[0-8]-[0-9]$/.test(s)),(!Number.isFinite(e.shakePower)||e.shakePower<0||e.shakePower>100)&&(e.shakePower=65);for(const[s,r]of Object.entries(e.challenges))(!/^[0-8]-[012]$/.test(s)||!i(r,4))&&delete e.challenges[s];e.medalTracks=[...new Set(e.medalTracks.filter(s=>i(s,9)))],e.unlocked=[...new Set([...Ps().unlocked,...e.unlocked.filter(s=>i(s,$e.length))])];for(const[s,r]of Object.entries(e.attempts))i(r,1e8)||delete e.attempts[s];for(const[s,r]of Object.entries(e.cups))i(r,136)||delete e.cups[s];e.colors=$e.map((s,r)=>i(e.colors[r],7)?e.colors[r]:s.paint),e.volumes=Ps().volumes.map((s,r)=>i(e.volumes[r],101)?e.volumes[r]:s);for(const[s,r]of Object.entries(e.records))if(!C_(s)||!r||!Number.isFinite(r.time)||!Number.isFinite(r.lap)||!(r.time>0)||!Array.isArray(r.splits)||!r.splits.every(Number.isFinite)||!i(r.medal,5))throw Error("Invalid record");if(e.cup&&(!i(e.cup.next,je.length)||!Array.isArray(e.cup.points)||e.cup.points.length!==8||!e.cup.points.every(Number.isFinite)||!i(e.cup.start,9)||!i(e.cup.end,9)||!i(e.cup.level,3)))throw Error("Invalid cup");return e}function P_(){cn=null;let n=null;try{return n=localStorage.getItem(Pn),n===null?Ps():Sr(n)}catch{let t=null,e=!1;try{const i=localStorage.getItem(rc);i!==null&&(Sr(i),t=i)}catch{}if(n!==null)try{const i=Object.keys(localStorage).find(s=>s.startsWith(Pn+".damaged.")&&localStorage.getItem(s)===n)??Pn+".damaged."+Date.now();localStorage.setItem(i,n),e=localStorage.getItem(i)===n}catch{}return cn={raw:n,backup:t,saved:e},Ps()}}function L_(n){if(!cn)try{const t=localStorage.getItem(Pn);t!==null&&(Sr(t),t!==JSON.stringify(n)&&localStorage.setItem(rc,t)),localStorage.setItem(Pn,JSON.stringify(n))}catch{Pi("Save unavailable. Your last save is unchanged. Export progress in Settings.",!1)}}async function D_(n){if(!cn)return;const t=n?JSON.stringify(Ps()):cn.backup;if(t!==null&&await Pi(n?"Start over with a new save?":"Restore the last readable save?"))try{Sr(t),localStorage.setItem(Pn,t),location.reload()}catch{Pi("Could not restore. Download your original save first.",!1)}}function Gu(n,t){const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([n],{type:"application/json"})),e.download=t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e3)}function I_(){cn?.raw!=null&&Gu(cn.raw,"wrong-wheels-original.json")}async function ac(n,t){if("indexedDB"in window)return new Promise(e=>{const i=indexedDB.open("wrong-wheels",1);i.onupgradeneeded=()=>i.result.createObjectStore("ghosts"),i.onerror=()=>e(void 0),i.onsuccess=()=>{const s=i.result,r=s.transaction("ghosts",t?"readwrite":"readonly"),o=r.objectStore("ghosts"),a=t?o.put(t,n):o.get(n);r.oncomplete=()=>{s.close(),e(t||a.result)},r.onabort=()=>{s.close(),e(void 0)}}})}function U_(n=new Date().toISOString().slice(0,10)){let t=711;for(const e of n+ks)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return{day:n,car:t%$e.length,track:(t>>>8)%je.length,weather:(t>>>15)%8,laps:1+(t>>>19)%3}}async function N_(n){const t={};for(const e of Object.keys(n.records)){const i=await ac(e);i&&(t[e]=i)}Gu(JSON.stringify({...n,ghosts:t}),"wrong-wheels.json")}function Fh(){const n=document.createElement("input");n.type="file",n.accept=".json",n.onchange=async()=>{try{const t=await n.files[0].text(),e=Sr(t),i=JSON.parse(t).ghosts||{},s={};for(const a of Object.keys(e.records)){const l=i[a];if(l){if(!Array.isArray(l)||l.length<2||l.length>12e4||!l.every((c,h)=>Array.isArray(c)&&c.length===12&&c.every(Number.isFinite)&&(!h||c[0]>=l[h-1][0])))throw Error("Bad replay");s[a]=l}}if(!await Pi("Replace the local save and all ghosts?"))return;const r=JSON.stringify(e),o=localStorage.getItem(Pn);!cn&&o!==null&&localStorage.setItem(rc,o),await new Promise((a,l)=>{const c=indexedDB.open(Pn,1);c.onupgradeneeded=()=>c.result.createObjectStore("ghosts"),c.onerror=()=>l(c.error),c.onsuccess=()=>{const h=c.result,u=h.transaction("ghosts","readwrite");u.oncomplete=()=>{h.close(),a()},u.onabort=()=>{h.close();try{o===null?localStorage.removeItem(Pn):localStorage.setItem(Pn,o)}finally{l(u.error)}};try{const p=u.objectStore("ghosts");p.clear();for(const[d,g]of Object.entries(s))p.put(g,d);localStorage.setItem(Pn,r)}catch{u.abort()}}}),location.reload()}catch{Pi("Could not import this save.",!1)}},n.click()}const an=n=>n&&Number.isFinite(n)?Math.floor(n/60)+":"+(n%60).toFixed(3).padStart(6,"0"):"–:––.–––",ur=["You",...yr.map(n=>n.name)],Oh=new WeakMap;function lc(n,t,e=[],i=[]){let s=Oh.get(n);if(!s||s.track!==t||s.base.width!==n.width||s.base.height!==n.height){const p=document.createElement("canvas");p.width=n.width,p.height=n.height;const d=p.getContext("2d"),g=t.points;let v=1/0,m=-1/0,f=1/0,M=-1/0;for(const C of g)v=Math.min(v,C.x),m=Math.max(m,C.x),f=Math.min(f,C.z),M=Math.max(M,C.z);const S=Math.min((n.width-44)/(m-v),(n.height-44)/(M-f));d.resetTransform(),d.clearRect(0,0,n.width,n.height),d.translate(n.width*.5-S*(v+m)*.5,n.height*.5-S*(f+M)*.5),d.beginPath();for(const C of g)d.lineTo(C.x*S,C.z*S);d.closePath();const x=t.branch.points;d.moveTo(x[0].x*S,x[0].z*S);for(const C of x)d.lineTo(C.x*S,C.z*S);d.lineJoin="round",d.strokeStyle="#111c39",d.lineWidth=15,d.stroke(),d.strokeStyle="white",d.lineWidth=7,d.stroke(),d.beginPath();for(const C of x)d.lineTo(C.x*S,C.z*S);d.strokeStyle="#fcac17",d.lineWidth=3,d.stroke(),s={base:p,track:t,k:S,x:n.width*.5-S*(v+m)*.5,y:n.height*.5-S*(f+M)*.5},Oh.set(n,s)}const r=n.getContext("2d"),{base:o,k:a,x:l,y:c}=s;r.resetTransform(),r.clearRect(0,0,n.width,n.height),r.drawImage(o,0,0),r.translate(l,c);function h(p,d,g,v){r.beginPath(),r.arc(p*a,d*a,v,0,2*Kt),r.fillStyle=g,r.fill(),r.strokeStyle="#101b32",r.lineWidth=3,r.stroke()}h(0,0,"#ff5d27",9);for(const p of i){const d=t.at(p);h(d.x,d.z,"#ffcb00",7)}for(const p of e.slice(1))h(p.x,p.z,"#38f7ff",7);const u=e[0];u&&(r.translate(u.x*a,u.z*a),r.rotate(u.yaw),r.beginPath(),r.moveTo(0,-17),r.lineTo(12,12),r.lineTo(0,8),r.lineTo(-12,12),r.closePath(),r.fillStyle="#ffda29",r.fill(),r.stroke())}function F_(n){const e=new Float32Array(840).fill(-500),i=new Float32Array(3*280),s=new Float32Array(3*280),r=new Float32Array(280),o=new ze,a=new Ze(e,3),l=new Ze(i,3);o.setAttribute("position",a),o.setAttribute("color",l);const c=new Yl(o,new ql({vertexColors:!0,size:.122,transparent:!0,opacity:.85}));c.frustumCulled=!1,n.add(c);let h=0;return(u,p,d,g)=>{const v=new Qt(g);for(;d-- >0;){const f=h++%280,M=f%2?1:-1;a.setXYZ(f,u.x+Math.cos(u.yaw)*M*.61-Math.sin(u.yaw),u.y+.25,u.z+Math.sin(u.yaw)*M*.61+Math.cos(u.yaw)),l.setXYZ(f,v.r,v.g,v.b),r[f]=.49;const S=u.surface==="Water"||u.surface==="Wet",x=S?M*(2+Math.random()*3):(Math.random()-.5)*5;s.set([Math.cos(u.yaw)*x,Math.random()*(u.surface==="Wet"?1.7:4),Math.sin(u.yaw)*x],3*f)}let m=0;for(let f=0;f<280;f++)if(r[f]>0){m++,r[f]-=p,s[3*f+1]-=p*11;for(let M=f*3;M<f*3+3;M++)e[M]+=s[M]*p;r[f]<=0&&(e[f*3+1]=-500)}return a.needsUpdate=l.needsUpdate=!0,m}}function ir(n){return[n.time,n.x,n.y,n.z,n.yaw,n.steer,n.speed,n.distance,n.charge,n.boost,n.roll,n.pitch]}function O_(n,t,e,i,s,r,o){const a=o?.track??new tc(s.track),l=s.mode==="Free Roam",c=["Quick Race","Championship"].includes(s.mode),h=o?.env??Hu(n,a,i.quality,s.weather,l),u=Ou(n,e,s.weather,i.quality),p=new Je({color:1381154,opacity:.37,transparent:!0,depthWrite:!1}),d=new zs(new Ni(.159,.67).rotateX(-Kt/2),p,260);d.count=0,d.frustumCulled=!1,n.add(d);const g=new Pe;let v=0,m=0;const f=F_(n),M=yl(s,i),S=o_(a,s.vehicle,c),x=S[0];x.free=l;function C(V,W){V.weather=s.weather;const tt=Fu(V.id,Cs[W?yr[W-1].color:i.colors[V.id]],W?W%6:i.driver,W?0:i.tire,W?0:i.decal,!!W);n.add(tt.root);const J=Cu(n,2.96,3.41),H=kt(n);return H.visible=!1,W&&($(H,Cs[yr[W-1].color],0,.74,0,1.6,1,2),$(H,2498874,0,.26,0,1.85,.35,1.72),$(H,16183004,0,1.55,0,.57,.65,.65)),{...tt,sh:J,far:H,prev:ir(V)}}const R=S.map(C);let P=0;const I=new fl(a,s.vehicle);let y,_=[];const b=[ir(x)];i.ghost&&i.records[M]&&!c&&!l&&ac(M).then(V=>{if(!V?.length||!n.children.length)return;_=V,y=C(I,0),y.sh.visible=!1;const W=new Je({color:4716031,transparent:!0,opacity:.235,depthWrite:!1});y.root.traverse(tt=>{tt instanceof ln&&(tt.material=W,tt.castShadow=!1)})});let U="",O=0,K=0,q=0,D=x.yaw;function A(V,W=1.23){U=V,O=x.time+W}const T=new Set,F={turn:!1,drift:!1,trick:!1,finish:!1,misses:0};x.event=V=>{if(V==="Trick + boost"&&(F.trick=!0),V==="Reset"&&F.misses++,v_(V,x.id),i.vibration&&(V==="Crash"||V==="Boost")){const W=V==="Crash";navigator.getGamepads?.()[0]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:W?130:90,strongMagnitude:W?.73:.15,weakMagnitude:.38}).catch(()=>{})}if(["Crash","Landing"].includes(V)){K=.12;return}V!=="Drift"&&A(V)};const B=l?x_(n,a,i):void 0,k={roam:B,lessons:F,car:x,drivers:S,track:a,key:M,tape:b,free:l,bots:c,say:A,view:0,pre:l?0:r?3:5.4,done:!1,particles:0,steps:0,active:0,ranked:!0,rank:()=>Ih(S,s.laps),limit:()=>Ru(S,s.laps),get settling(){return c&&!k.done&&x.laps.length>=s.laps},podium(){R.forEach(rt=>rt.far.visible=!1);const V=Ih(S,s.laps).slice(0,3),W=kt(n,0,150,0),tt=qs(13);for(const[rt,Q]of V.entries()){const ct=[0,-3.5,3.5][rt],Ut=[1.75,1.1,.7][rt];$(W,[Jt,11257567,13996386][rt],ct,Ut*.5,0,3.35,Ut,3.2),Sn(W,String(rt+1)+"  "+ur[Q],2.3,.56,ct,Ut-.34,1.63);const he=R[Q].root;W.add(he),he.visible=!0,he.position.set(ct,Ut,0),he.rotation.set(0,Math.PI+ct*.09,0)}const J=new zs(new Ui(.09,.18,.03),new Je,128);W.add(J);const H=Array.from({length:128},(rt,Q)=>(J.setColorAt(Q,new Qt(Cs[Q%7])),[tt()*14-7,tt()*10,tt()*6-3])),nt=new Pe;return rt=>{t.position.set(Math.sin(rt)*1.7,154,Math.max(12,10/t.aspect)),t.lookAt(0,152,0);for(const[Q,ct]of V.entries())R[ct].animate(rt,void 0,!1,!0);H.forEach(([Q,ct,Ut],he)=>{nt.position.set(Q,((ct+12-rt*3)%10+10)%10,Ut),nt.rotation.set(rt*4,he+rt,rt*7),nt.updateMatrix(),J.setMatrixAt(he,nt.matrix)}),J.instanceMatrix.needsUpdate=!0}},get message(){return x.wrong>1.85?"Wrong way":x.time<O?U:""},resultCamera(V){const W=R[0].root.position,tt=x.yaw+2.37+.27*Math.sin(V*.37);t.fov=t.aspect<1?64:46,t.aspect>1?t.setViewOffset(innerWidth,innerHeight,-.21*innerWidth,0,innerWidth,innerHeight):t.setViewOffset(innerWidth,innerHeight,0,.23*innerHeight,innerWidth,innerHeight),t.position.set(W.x-Math.sin(tt)*5.5,W.y+2.5,W.z+Math.cos(tt)*5.5),t.lookAt(W.x,W.y+1.1,W.z),t.updateProjectionMatrix()},get ghost(){return!!y},step(V){if(!k.done){if(k.pre>0){const W=k.pre;k.pre=Math.max(0,W-ce),Math.ceil(W)!==Math.ceil(k.pre)&&k.pre<3&&Ce(k.pre===0?959:458,.24),q=V.gas?q+ce:0,k.pre||(q>0&&q<.46?(x.turbo(.76),A("Perfect start!")):q>.65&&(x.delay=.36,A("Too early!",1.6),Ce(170,.3,4,.2,65)));return}k.steps++;for(const[W,tt]of S.entries()){if(!l&&(tt.laps.length>=s.laps||c&&W&&tt.time>=k.limit()))continue;R[W].prev=ir(tt);const J=tt.splits.length;let H={...V};W?H=c_(tt,W,S,s.level,h.items,s.laps):l||(H=Q1(tt,H,i.assist)),c&&l_(tt,S,s.laps);const nt=tt.drifting;if(tt.step(H),!W&&s.mode==="Tutorial"&&(tt.s>60&&tt.s<245&&Math.abs(V.steer)>.18&&Math.abs(tt.side)<a.at(tt.s).w&&(F.turn=!0),tt.drifts>0&&(F.drift=!0),nt&&!tt.drifting&&!F.drift&&F.misses++,tt.laps.length&&(F.finish=!0)),!W&&!l){for(const rt of a.hazards){const Q=tt.laps.length+"/"+rt.s;rt.s>tt.s&&rt.s-tt.s<=94&&!T.has(Q)&&(T.add(Q),A(a.id===5?"Avalanche · keep clear":a.id===6?"Scanner crossing":"Crossing ahead",1.6),Ce(a.id===6?1420:690,.3,4,.18,450))}tt.s===a.branch.entry-30&&!T.has("route"+tt.laps.length)&&(T.add("route"+tt.laps.length),A((a.at(a.branch.center).cut<0?"← ":"→ ")+a.branch.name))}if(B&&B.step(tt,A),!W&&tt.drifting&&!tt.air&&tt.distance>m+.36){const rt=a.at(tt.s);for(const Q of[-1,1])g.position.set(tt.x+.638*Q*Math.cos(tt.yaw),rt.y+rt.bank*(tt.side+.638*Q)+.069,tt.z+.638*Q*Math.sin(tt.yaw)),g.rotation.set(tt.pitch,-tt.yaw,rt.bank,"YXZ"),g.updateMatrix(),d.setMatrixAt(v++%260,g.matrix);m=tt.distance,d.count=Math.min(v,260),d.instanceMatrix.needsUpdate=!0}if(!W&&!l&&!c&&k.steps%5===0&&b.push(ir(tt)),!W&&!l&&tt.splits.length!==J&&J%12!==11){const rt=i.records[M]?.splits[J];A("CP "+(J%12+1)+" / 12"+(rt?"   "+(tt.time>rt?"+":"")+(tt.time-rt).toFixed(3)+" s":""))}for(const rt of h.items)Math.abs(rt.i-tt.s)<1.4&&Math.abs(tt.y-a.at(rt.i).y)<1.3&&Math.abs(rt.x-tt.side)<1.15&&!rt.broken&&(rt.broken=tt.time,tt.speed*=.94,tt.impact(4,"crate:"+rt.i),W||f(tt,0,44,16750633));!l&&!W&&x.laps.length===s.laps&&(k.done=!c,b.at(-1)?.[0]!==x.time&&b.push(ir(x)))}c&&(h_(S,s.laps),k.done=a_(S,s.laps))}},draw(V,W,tt){for(const[dt,Nt]of S.entries()){const{root:St,animate:Yt,prev:ee,sh:ue}=R[dt];if(St.position.set(Ho.lerp(ee[1],Nt.x,V),Ho.lerp(ee[2],Nt.y,V),Ho.lerp(ee[3],Nt.z,V)),dt){const j=Math.hypot(Nt.x-x.x,Nt.z-x.z)<[70,96,132,176][i.quality]&&Nt.laps.length<s.laps,it=R[dt].far;if(it.visible=j&&Math.hypot(Nt.x-x.x,Nt.z-x.z)>[34,46,60,60][i.quality],St.visible=j&&!it.visible,ue.visible=j,it.visible&&(it.position.copy(St.position),it.rotation.y=-Nt.yaw),!j)continue}St.rotation.y=-ee[4]-Kn(Nt.yaw-ee[4])*V,St.visible&&Yt(Nt.time+k.pre,Nt);const L=a.at(Nt.s);ue.position.set(Nt.x,L.y+L.bank*oe(Nt.side,-L.w,L.w)+L.ramp+.075,Nt.z);const E=oe((Nt.y-ue.position.y)/5);ue.scale.setScalar(1-E*.54),ue.material.opacity=.68-.54*E,ue.rotation.set(-Kt/2+(a.at(Nt.s+2).y-a.at(Nt.s-2).y)/4,-L.yaw,L.bank,"YZX")}if(y){const dt=Math.min(_.length-2,Math.floor(x.time*12));if(dt>=0){const Nt=_[dt],St=_[dt+1],Yt=oe((x.time-Nt[0])/Math.max(ce,St[0]-Nt[0])),ee=Nt.map((ue,L)=>ue+(St[L]-ue)*Yt);y.root.position.set(ee[1],ee[2],ee[3]),y.root.rotation.y=-ee[4],Object.assign(I,{steer:ee[5],speed:ee[6],distance:ee[7],charge:ee[8],boost:ee[9],roll:ee[10],pitch:ee[11]}),y.animate(x.time,I),y.root.visible=Math.hypot(ee[1]-x.x,ee[3]-x.z)>1.54}}for(const dt of h.items)if(dt.broken){const Nt=x.time-dt.broken;dt.obj.position.y=a.at(dt.i).y+Math.max(0,6*Nt-8*Nt*Nt),dt.obj.rotation.z=Nt*6,dt.obj.visible=Nt<.8,Nt>12&&(dt.obj.visible=!0,dt.broken=0,dt.obj.rotation.z=0)}const J=Math.abs(x.speed),H=R[0].root.position,nt=Kn(x.yaw-x.slide*.48-D);D+=nt*oe(1-Math.exp(-W*9));const rt=D+(tt?Kt:0),Q=k.view===1?1.96:k.view===2?-1.1:0,ct=5.46+J*.035+Q+(x.boost&&i.shake?.58:0),Ut=3.06+Q*.39+(x.id===2?.78:.26)+J*.021,he=oe((k.pre-3)/2.4),N=rt+he*2.41,ye=a.at(x.s),Xt=(a.at(x.s+9).y-ye.y)/9;if(t.position.set(H.x-Math.sin(N)*ct,H.y+Ut+he*3.55-Xt*3,H.z+Math.cos(N)*ct),!l&&he===0){const dt=a.at(x.s+(tt?ct:-ct)),Nt=(t.position.x-dt.x)*dt.dx+(t.position.z-dt.z)*dt.dz,St=Nt-oe(Nt,-dt.w+Math.min(0,dt.cut)+.5,dt.w+Math.max(0,dt.cut)-.5);t.position.x-=St*dt.dx,t.position.z-=St*dt.dz,t.position.y=Math.max(dt.y+1.34,t.position.y);const Yt=H.y+1.18,ee=t.position.x-H.x,ue=t.position.z-H.z,L=t.position.y-Yt;for(let E=1;E<=20;E++){const j=E/20,it=x.s+(tt?1:-1)*ct*j,at=a.at(it),st=H.x+ee*j,Ft=H.z+ue*j,gt=Yt+L*j,Pt=Math.abs((st-at.x)*at.dx+(Ft-at.z)*at.dz);if((Qi(a.id,(it-4)/a.length)||Qi(a.id,(it+4)/a.length))&&gt>at.y+6.32||Pt>at.w+Math.abs(at.cut)+.26){const ht=Math.max(.21,(E-1)/20);t.position.set(H.x+ee*ht,Yt+L*ht,H.z+ue*ht);break}}}K=Math.max(0,K-W),i.shake&&(t.position.y+=K*i.shakePower/100*Math.sin(x.time*150)),t.lookAt(H.x+Math.sin(rt)*3.9*(1-he),H.y+1.24+Xt*4.8,H.z-Math.cos(rt)*3.9*(1-he)),t.fov+=(56+J*.32+(x.boost&&i.shake?7:0)+(t.aspect<1?15:0)-t.fov)*.14,t.updateProjectionMatrix(),h.update(x.time,t),P+=((!l&&Qi(a.id,x.s/a.length)?1:0)-P)*(1-Math.exp(-W*5)),u(H,t,P);const Gt=x.drifting||x.boost||x.land||x.hit||["Water","Snow","Sand","Powder","Mud","Wet"].includes(x.surface);k.particles=f(x,W,Gt&&J>2?2+i.quality*2:0,x.drifting?[12304849,2329343,16740864,11547391][x.level]:x.hit?Jt:x.boost?5962495:x.surface==="Sand"?16764278:14744575),kn(x,x.laps.length===s.laps-1,Math.min(q,1),S)}};return k}const z_=["Light knocks preserve your drift charge.","Fastest launch from a standing start.","Long slides with a high-speed wobble.","Tightest turns while drifting.","The outboard runs fastest on water.","Land a trick for a stronger boost.","Steer more precisely in midair.","Cuts across grass almost at full speed.","Bounces off rails with less speed loss.","Extra grip on ice.","Glides over water and sloshes in turns.","Carry extra speed through turns without drifting.","The umbrella buys more airtime.","Boost to nudge rivals aside.","Heavy and stable, hard to push."],Sl=n=>100+n*20;function B_(n,t){return t<5||t>=15||n.unlocked.includes(t)||n.bolts<Sl(t)?!1:(n.bolts-=Sl(t),n.unlocked.push(t),!0)}function cc(n){const t=[n.tricks,n.bestDrifts,n.grass,+n.tropics,+n.snowWin,+n.boat,+n.mall,n.finished,n.drifts,n.medalTracks.length];return["Land one trick","Drift boosts in one race","Metres on grass","Finish an island race","Win in Frostpeak","Cross water in Land Shark","Finish Mall Mayhem","Finish eight races","Total drift boosts","Medals on different tracks"].map((e,i)=>{const s=[1,5,500,1,1,1,1,8,25,9][i],r=Math.min(s,Math.floor(t[i]));return{id:i+5,text:e+" · "+r+"/"+s,done:r>=s,n:r,max:s}})}function k_(n,t){n.tropics||=t.track<3,n.snowWin||=t.won&&t.track>=3&&t.track<6,n.mall||=t.track===6,n.boat||=t.boat,n.tricks+=t.tricks,n.bestDrifts=Math.max(n.bestDrifts,t.drifts),n.grass+=t.grass,t.medal&&!n.medalTracks.includes(t.track)&&n.medalTracks.push(t.track);const e=cc(n).filter(i=>i.done&&!n.unlocked.includes(i.id)).map(i=>i.id);return n.unlocked.push(...e),e}const Ls=["Finish","Bronze","Silver","Gold","Platinum"],Vu=n=>n?'<span role="img" aria-label="'+Ls[n]+'" class="award m'+n+'">★</span>':"";function H_(n,t){const i=n.map((r,o)=>r-(n[o-1]||0)).map((r,o)=>t?.[o]?r-(t[o]-(t[o-1]||0)):r),s=r=>"S"+(i.indexOf(r)%12+1)+" "+(r>0&&t?"+":"")+r.toFixed(2)+" s";return"<p>"+(t?"Best / weakest vs PB":"Shortest / longest sector")+" · "+s(Math.min(...i))+" / "+s(Math.max(...i))+"</p>"}function Wu(n,t,e,i){const s=Object.entries(n.records).filter(([a])=>{const l=a.split("/");return e?l[0]!==ks:l[0]===ks&&+l[6]===t&&+l[7]==+i}),r=$e.map((a,l)=>"<tr><th>"+a.name+"</th>"+je.map((c,h)=>{const u=s.filter(([d])=>+d.split("/")[2]===h&&+d.split("/")[5]===l),p=Math.max(0,...u.map(([,d])=>d.medal));return"<td>"+(u.length?vt("entry-"+(l*9+h),Vu(p)||"✓"):"·")+"</td>"}).join("")+"</tr>").join(""),o=[["First finish",n.finished,1],["Drift club",n.drifts,5],["Air mail · m",n.jump,21],["Winner",n.wins,1],["Explorer",n.found.length,10],["Cup finalist",Object.keys(n.cups).length,1]];return{entries:s,html:Ae(vt("archive",e?"Return to current":"Archive"),vt("play","Play","play","primary"))+(e?"<h2>Archive · 1.0 &amp; 2.0</h2>":ui("filter",Bs,t)+vt("filterAuto",i?"Auto gas":"Manual gas"))+'<p id="entry">Select a medal for times. Columns follow track order.</p><div class="recordgrid"><table><thead><tr><th>Vehicle</th>'+je.map((a,l)=>'<th title="'+a.name+'">'+(l+1)+"</th>").join("")+"</tr></thead><tbody>"+r+"</tbody></table></div><h2>Achievements</h2>"+o.map(([a,l,c])=>"<p>"+(l>=c?"★":"◇")+" "+a+" · "+Math.min(Math.floor(l),c)+" / "+c+"</p>").join("")}}function G_(n,t){return n.filter(([e])=>+e.split("/")[2]+9*+e.split("/")[5]===t).map(([e,i])=>{const[s,r,o,a,,l]=e.split("/");return[s,r,je[+o].name,$e[+l].name,a+(a==="1"?" lap":" laps"),an(i.time),Ls[i.medal]].join(" · ")}).join(" | ")}function V_({race:n,options:t,save:e,limits:i,panel:s,old:r,rank:o,valid:a,pb:l,medal:c,tutorial:h,mastered:u,earned:p,standings:d,more:g,bolt:v}){const{car:m,bots:f,lessons:M}=n,S=cc(e).filter(C=>!e.unlocked.includes(C.id)).sort((C,R)=>R.n/R.max-C.n/C.max)[0],x=Math.min(...m.laps,r?.lap||1/0);s(l?"Personal best!":f?"Position "+o+" / 8":"Finish",`${n.ranked?"":"<p>Unranked · Long interruption. No time or ghost saved.</p>"}<div class="heroTime">${a?Vu(c):""}<strong>${an(m.time)}</strong> ${a?Ls[c]:""}</div>
 ${h?"<h2>"+(u?"Driving licence earned":"Practice complete")+"</h2>"+["turn","drift","trick","finish"].map(C=>C+" "+(M[C]?"✓":"skipped")).join(" · "):""}
 <p>${m.laps.map((C,R)=>"L"+(R+1)+" "+an(C)+" (+"+(C-x).toFixed(2)+")").join(" · ")}</p>
 ${H_(m.splits,r?.splits)}
 ${a?'<p class="goal">'+n_(i(t.track,t.laps),m.time,t.laps,m.drifts,m.resets,m.crashes)+"</p>":""}
 ${a?"<p>Platinum "+an(i(t.track,t.laps)[3])+" · Drifts "+m.drifts+"/"+t.laps+" · Crashes "+m.crashes+"/"+2*t.laps+" · Resets "+m.resets+" (max 0)</p>":""}
 ${r&&a?"<p>Δ "+(m.time-r.time).toFixed(3)+" s</p>":""}
 ${p.map(C=>"<p>Unlocked · "+$e[C].name+"</p>").join("")}
 <div class="winnings">${v} +<b id="reward">0</b> Bolts · ${S?$e[S.id].name+" · "+S.text:"Collection complete"}</div>${d}
 <div class="stick">
 ${Ae(g?vt("continue","Next race","","primary"):t.mode==="Championship"?vt("cup","New cup"):vt("restart","Again","","primary"),vt("garage","Change vehicle"),vt("home","Menu"))}
 ${t.mode==="Daily Challenge"&&n.ranked?vt("share","Copy result"):["Time Trial","Quick Race"].includes(t.mode)?vt("advance","Next track","chevrons-right"):""}</div>`)}const hc=n=>'<i data-lucide="'+n+'"></i>';function vt(n,t,e="",i=""){return'<button class="'+i+'" data-act="'+n+'" aria-label="'+(t.replace(/<[^>]+>/g," ").replaceAll('"',"&quot;").trim()||n)+'">'+(e?hc(e):"")+(t?"<span>"+t+"</span>":"")+"</button>"}function Ae(...n){return'<div class="row">'+n.join("")+"</div>"}function ui(n,t,e){return Ae(...t.map((i,s)=>vt(n+"-"+s,i,"",e===s?"selected":"")))}function El(n=new Date){return new Date(864e5-n.getTime()%864e5-1).toISOString().slice(11,19)}const zh=["Easy","Medium","Hard"];function W_(n,t,e,i,s){const r=U_(),o=n==="Daily Challenge",a=n==="Championship",l=n==="Free Roam",c=a||n==="Quick Race";o&&Object.assign(t,{track:r.track,vehicle:r.car,laps:r.laps,weather:r.weather,day:r.day}),a&&(t.track-=t.track%3,t.weather=je[t.track].weather);const h=t.track,u=je[h],p=Math.floor(h/3),d=e.records[yl(t,e)],g=window.previews?.[h]||"./tracks/"+h+".jpg";return s(n,`${!o&&!l&&!a?Ae(...["Time Trial","Quick Race"].map(v=>vt(v,v,"",n===v?"selected":""))):""}
 ${o?"<p>"+r.day+" UTC · Attempt "+((e.attempts[r.day]||0)+1)+' · <span id="utc">'+El()+"</span> to 00:00 UTC</p>":ui("world",Ch,p)}
 ${!a&&!o?ui("track",je.slice(p*3,p*3+3).map((v,m)=>{const f=p*3+m,M=e.records[yl({...t,track:f,weather:v.weather},e)];return v.name+(l||c?"":"<small>"+an(i(f,t.laps)[2])+" Gold · "+(M?Ls[M.medal]:"—")+"</small>")}),h%3):""}
 <article style="background-image:linear-gradient(90deg,#07142e38,#07142eda 66%),url('${g}')"><button id="toggle" data-act="toggleMap" aria-label="Switch map and diorama"><canvas hidden id="map" width="304" height="176"></canvas><span>View map</span></button><div><small>${Ch[p]} · ${zh[h%3]}</small>
 <h2>${a?"World Cup":u.name}</h2>${u.length} m · ${Ph[t.weather]}<p>${[...new Set(u.zones.map(v=>v[1]))].join(" · ")}</p>
 ${!l&&!c?"Best "+an(d?.time)+" "+(d?Ls[d.medal]:""):""}</div></article>
 ${n==="Time Trial"?ui("laps",["1 lap","3 laps","5 laps"],[1,3,5].indexOf(t.laps)):""}
 ${!l&&!c?"<small>Steering "+Bs[e.assist]+(e.auto?" · Auto gas":"")+" · "+i(h,t.laps).map((v,m)=>Ls[m+1]+" "+an(v)).join(" · ")+"</small><small>Platinum also needs "+t.laps+" completed drift"+(t.laps>1?"s":"")+", no resets and at most "+2*t.laps+" crashes.</small>":""}
 ${c?"<small>AI difficulty · Finish limit is the winning time + 25%</small>"+ui("level",zh,t.level):""}
 ${l?ui("weather",Ph,t.weather):""}
 ${Ae(vt("garage",$e[t.vehicle].name,"warehouse"),vt("start",l?"Explore":"Start · "+t.laps+(t.laps===1?" lap":" laps"),"flag","primary"))}
 ${a?Ae(vt("tour","All tracks"),e.cup?vt("continue","Resume cup"):""):""}
 <small class="tip">${ec(e.keys).join(" · ")}</small>
 ${e.tutorial?"":Ae(vt("tutorial","Learn to race"),vt("skip","Skip tutorial"))}`),h}function X_(){const n=[];let t=0,e=0;return(i,s,r,o)=>{if(!t){t=e=i;return}if(n.push(i-e),e=i,i-t<6e4)return;const a=n.sort((c,h)=>h-c),l=a.slice(0,Math.ceil(n.length*.01));return{track:"Midnight Overdrive",players:8,quality:s,width:r,height:o,adaptive:!1,steering:"Guided",elapsedMs:i-t,frames:n.length,fps:n.length*1e3/(i-t),low1:l.length*1e3/l.reduce((c,h)=>c+h),longestFrameMs:a[0],browser:navigator.userAgent,build:document.querySelector("meta[name=build]")?.content}}}function q_(n){return(n<=0?"▲ −":"▼ +")+Math.abs(n).toFixed(2)+" s"}function Y_(n,t){return["•","I","II","III"][n]+" "+Math.min(100,Math.floor(t/2.8*100))+"%"}function io(n,t){n.dataset.last!==t&&(n.innerHTML=t,n.dataset.last=t)}const Ke=n=>document.getElementById(n);function j_({race:n,options:t,save:e,renderer:i,ui:s,panel:r,pause:o,persist:a,fps:l,perf:c,loadTime:h}){const{car:u,track:p,pre:d,free:g,bots:v}=n,m=t.mode==="Tutorial",f=e.records[n.key],M=u.splits.length-1,S=f?.splits[M],x=S?q_(u.splits[M]-S):"";Ke("split").textContent=x&&u.time-u.splits[M]<2.4?x:"",Ke("charge").textContent=u.drifting?Y_(u.level,u.charge):"",s.classList.toggle("thrust",(!!u.boost||u.speed>130/3.6)&&e.shake),Ke("arc").style.setProperty("--speed",oe(Math.abs(u.speed)/51)*232+"deg"),io(Ke("speed"),""+Math.round(Math.abs(u.speed)*3.6)),Ke("boost").style.background="linear-gradient(90deg,"+["#51f0ee","#1daaff","#ff9020","#b740ff"][u.level]+" "+oe(u.boost?u.boost/1.8:u.charge/2.8)*100+"%,#ffffff32 0)",io(Ke("lap"),g?"Finds "+n.roam.finds.filter(b=>b.found).length+" / 10":(v?n.rank().indexOf(0)+1+" / 8 · ":"")+"Lap "+Math.min(t.laps,u.laps.length+1)+" / "+t.laps);const C=g?p.name:an(u.time)+"<small>Lap "+an(u.time-u.lastLap)+(u.laps.length?" · Best "+an(Math.min(...u.laps)):"")+"<br>PB "+an(f?.time)+(n.ghost?" ◈ "+(x||"—"):"")+(n.ranked?"":" · UNRANKED")+"</small>";if(v||io(Ke("time"),C),v){const b=n.rank(),U=b.indexOf(0),O=K=>{const q=n.drivers[b[K]];return q?ur[b[K]]+" "+(K<U?"+":"−")+(Math.abs(u.progress-q.progress)/Math.max(8,(Math.abs(u.speed)+Math.abs(q.speed))*.5)).toFixed(1)+"s":"—"};io(Ke("time"),an(u.time)+"<small>↑ "+O(U-1)+" · ↓ "+O(U+1)+"</small>")}const R=d>3?"":d>0?""+Math.ceil(d):u.time<.78&&!g?"GO!":"";Ke("count").textContent!==R&&(Ke("count").innerHTML="<b>"+R+"</b>"),Ke("prompt").textContent=d>3?p.name:n.message||(u.boost?"Boost":u.air?"Airborne":u.drifting?"Drift "+["","I","II","III"][u.level]:"");const P=window.matchMedia("(pointer:coarse)").matches,I=navigator.getGamepads?.()[0],y=b=>e.keys[b].replace("Key","").replace("Left",""),_=ec(e.keys);if(m){const b=n.lessons;Ke("lessons").textContent=[["Steer",b.turn],["Boost",b.drift],["Trick",b.trick],["Finish",b.finish]].map(([U,O])=>(O?"✓ ":"○ ")+U).join(" · ")}if(Ke("hint").textContent=d>3?P?"Tap to skip":I?"A to skip":"Enter to skip":d>0||u.time<(P?1.2:4)?_[0]:m?u.s<160?_[1]:u.s<435?_[2]:u.s<632?_[3]:"Cross the finish line":g&&!P?"E  Garage  ·  P  Photo  ·  M  Map":"",m&&n.lessons.misses>=2&&!n.lessons.drift&&(Ke("hint").textContent=_[2]+" when I lights up"),u.wallHint){const b=u.wallHint>0;if(Ke("hint").textContent=u.railSeconds>=5?"Reset · "+(P?"Tap pause":I?"Y":y("reset")):"Steer "+(b?"right":"left")+" · "+(P?b?"▶":"◀":I?"Left stick":y(b?"right":"left")),!e.offered&&e.finished<2&&e.assist!==2&&(u.stuckEpisodes>=2||u.railSeconds>6)){e.offered=!0,a(),o(),r("Need a hand?","<p>Guided helps you steer and brake. Hold the throttle to follow the track.</p>"+Ae(vt("guidance","Use Guided & restart","","primary"),vt("resume","Keep driving")),"resume");return}}if(lc(Ke("map"),p,n.drivers,n.roam?.finds.filter(b=>!b.found).map(b=>b.i)),e.monitor){const b=i.info;Ke("perf").textContent=Math.round(l)+" fps · "+(1e3/l).toFixed(1)+" ms · "+b.render.calls+" draws · "+b.render.triangles+" tris · "+n.drivers.length+" cars · "+n.particles+" fx · "+c.toFixed(2)+" ms sim · "+b.memory.textures+" textures · "+Math.round(h)+" ms load"}}const Xu=[null,"adaptive","ghost","shake","monitor","auto","vibration"];function $_(n,t){const e=s=>{const r=n[Xu[s]];return vt("set-"+s,["","Adaptive","Ghost","Camera FX","Monitor","Auto gas","Vibration"][s]+(r?" ✓":""),"",r?"selected":"")},i=[ui("quality",["Low","Medium","High","Ultra"],n.quality)+Ae(e(1),e(3),e(4))+'<label>Camera shake<input type="range" data-shake value="'+n.shakePower+'"></label>',"<p>Records are separate for each aid and auto gas setting.</p>"+ui("aid",Bs,n.assist)+Ae(e(2),e(5)),Ae(vt("mute",n.muted?"Unmute":"Mute"))+n.volumes.map((s,r)=>"<label>"+["Master","Music","Vehicles","Ambient","Effects","UI"][r]+'<input type="range" data-vol="'+r+'" value="'+s+'"></label>').join(""),"<p>Select a command to rebind</p>"+Ae(...Object.entries(n.keys).map(([s,r])=>vt("key-"+s,s+" "+r.replace("Key",""))))+Ae(e(6),vt("resetControls","Reset controls"),vt("tutorial","Tutorial")),Ae(vt("export","Export"),vt("import","Import"))+"<hr><p>Permanent removal of records, progress and ghosts</p>"+vt("wipe","Delete all local data","","danger")];return ui("tab",["Graphics","Driving","Sound","Controls","Data"],t)+i[t]+"<small>Physics "+ks+" · Build "+(document.querySelector("meta[name=build]")?.content.slice(0,12)||"development")+"</small>"}const qu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Yu=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Yu(s);i.appendChild(r)}),i},K_=(n,t={})=>{const i={...qu,...t};return Yu(["svg",i,n])};const J_=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Z_=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",Q_=n=>n.flatMap(Z_).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),tv=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Bh=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=tv(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=J_(n),l={...qu,"data-lucide":s,...i,...a},c=Q_(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const h=K_(o,l);return n.parentNode?.replaceChild(h,n)};const ev=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const nv=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]];const iv=[["path",{d:"m15 18-6-6 6-6"}]];const sv=[["path",{d:"m9 18 6-6-6-6"}]];const rv=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];const ov=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];const av=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];const lv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];const cv=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const hv=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const uv=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const fv=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];const dv=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const pv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const mv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const gv=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];const _v=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>Bh(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>Bh(o,{nameAttr:"icon-name",icons:n,attrs:e})))}};let Wi;function vv(n,t){Wi||(Wi=new wu({antialias:!0,alpha:!0})),Wi.setSize(440,290,!1),Wi.domElement.id="mini",n.prepend(Wi.domElement);const e=new Wl,i=new Jl(-6.4,6.4,4.22,-4.22,.01,50);i.position.set(-3,7,11),i.lookAt(0,1.05,0);const s=new Zl(16772798,2.21);s.position.set(4,10,5),e.add(s,new xu(15859711,16770781,1.56));const r=t.world,o=kt(e),a=kt(o);mt(a,2111067,0,-.52,0,5,.68,4.77,48),mt(a,[40140,8109288,3556998][r],0,-.12,0,5,.24,5,48),mt(a,[16765554,15529983,5399953][r],0,0,0,4.36,.34,4.77,48);const l=kt(o);$(l,xe,0,.12,0,.542,.233,.32,.064),$(l,wt,0,.274,0,.263,.113,.248,.04);for(const d of[-1,1])for(const g of[-1,1])bt(l,It,.174*d,.075,.152*g,.083);const c=t.points.filter((d,g)=>g%30===0),h=new Ii().setFromPoints(c.map(d=>new z(d.x,0,d.z))).getCenter(new z),u=4.07/Math.max(...c.map(d=>Math.hypot(d.x-h.x,d.z-h.z))),p=new Rs(c.map(d=>new z((d.x-h.x)*u,.197,(d.z-h.z)*u)),!0);if(ke(a,new No(p,128,.159,8,!0),It),r===2)for(let d=0;d<12;d++){const g=(d%4-1.5)*.81,v=(Math.floor(d/4)-1)*.86,m=.91+3.1*Math.sin(d*17)**2;$(a,d%2?2697040:4408452,g,m/2,v,.714,m,.778);for(let f=.3;f<m;f+=.39)$(a,d%2?16332462:4122111,g,f,v,.735,.078,.791)}else{for(let g=0;g<(r?3:1);g++){const v=g===0?0:g===1?1.5:-1.5,m=g?2.17:3.81;mt(a,r?6977180:2584409,v,m*.51,-.61,.49,m,1.756,9),mt(a,r?wt:4802144,v,m*.911,-.61,r?.021:.49,m*.416,1.07,9),r||mt(a,xe,0,m*1.13,-.61,.48,.11)}for(let g=0;g<7;g++){const v=g*2.31,m=r?po():Ao();o.add(m),m.position.set(2.44*Math.cos(v),.19,2.1*Math.sin(v)),m.scale.setScalar(.223+g*.009)}const d=sc(Jt,!!r);d.scale.setScalar(.241),d.position.set(0,.175,1.53),o.add(d),r?ie(a,It,[-3.4,2.04,0],[2.4,4.06,0],.034):$(a,3727359,.72,1.27,.71,.47,2.6,.56).rotation.x=-.31}return fe(a),{dispose:()=>ic(e),draw:d=>{if(!Wi.domElement.clientWidth)return;const g=d*.099%1;l.position.copy(p.getPointAt(g));const v=p.getTangentAt(g);l.rotation.y=-Math.atan2(v.z,v.x),o.rotation.y=.39*Math.sin(d*.44)+.36,Wi.render(e,i)}}}const xv=[{1:[52.3,42.2,37.6,36.5],2:[101.9,82.2,73.3,71.1],3:[151.8,122.5,108.8,105.5],5:[251,202.6,179.7,174.2]},{1:[76.1,61.4,54.5,50.6],2:[150.3,121.4,107.5,99.6],3:[224.4,181.2,160,148.5],5:[372.5,300.7,265.1,246]},{1:[89.3,72.1,62.7,61.1],2:[175.8,141.9,123.3,120.3],3:[262.4,211.8,183.8,179.5],5:[435.7,351.6,305,297.7]},{1:[56.2,45.4,40.5,39.4],2:[110,88.8,79,76.8],3:[163.9,132.3,117.4,114.1],5:[271.8,219.4,194.8,189.3]},{1:[78.4,63.3,55.2,54.1],2:[154.1,124.4,108.5,106.2],3:[229.6,185.4,161.6,158.2],5:[380.8,307.4,268,262.3]},{1:[96.5,77.9,68,66.4],2:[190.4,153.7,134.1,131.4],3:[284.4,229.6,200,196.2],5:[471.7,380.7,332,325.6]},{1:[52.5,42.4,37.7,36.6],2:[102.4,82.7,73.4,71.2],3:[152.4,123,108.7,105.4],5:[252.3,203.6,179.8,174.3]},{1:[80.7,65.1,56.8,55.2],2:[158.8,128.2,111.8,108.2],3:[236.7,191,166.7,161.6],5:[392.5,316.8,276.3,268.4]},{1:[100.7,81.3,71.1,69.4],2:[198.7,160.4,139.7,136.8],3:[296.6,239.4,208.4,204.1],5:[492.5,397.5,346,339]}],Mv=X_();let Ti=new URLSearchParams(location.search).has("bench"),Ro,ju=0,Ds,Ln;const yv={Play:hv,CalendarDays:nv,Globe:av,Warehouse:gv,Trophy:dv,Timer:fv,Settings:uv,Volume2:pv,VolumeX:mv,Maximize:cv,ChevronRight:sv,ChevronLeft:iv,ChevronsRight:rv,ArrowLeft:ev,Lock:lv,Flag:ov},Di=document.querySelector("canvas"),bn=document.querySelector("main");function Sv(){try{return new wu({canvas:Di,antialias:!0,powerPreference:"high-performance"})}catch(n){throw bn.innerHTML='<div class="scrim"><section><h1>WebGL 2 unavailable</h1><p>Enable hardware acceleration or try a different browser.</p></section></div>',n}}const pi=Sv();Di.addEventListener("webglcontextlost",n=>{n.preventDefault(),Dt="interrupted",kn(),wn.clear(),Hn.clear(),bn.innerHTML='<div class="scrim"><section><h1>Graphics interrupted</h1><p>Reload to restart the game. Finished races are saved locally.</p><button data-act="reload">Reload</button></section></div>'});let Ge=new Wl,te=new Mn(35,1,.05,800),Dt="home",Ue=2,mi=0,Ai=!1,Ys=2,yn,$u,Ku;const uc='<b class="bolt"></b>';let Co;function ti(n){Co?.dispose(),Co=void 0,bn.classList.remove("thrust");const t=document.activeElement?.dataset.act;Dt!=="race"&&(Hn.clear(),is.clear()),bn.innerHTML=n,t&&bn.querySelector('[data-act="'+CSS.escape(t)+'"]')?.focus({preventScroll:!0}),_v({icons:yv}),fc()}function fc(){const n=innerWidth,t=innerHeight,e=n/t<.94;pi.setPixelRatio(Math.min([.7,1,1.3,1.65][Ys],devicePixelRatio*dr)),pi.setSize(n,t,!1),te.aspect=n/t,te.clearViewOffset(),(Dt==="home"||Dt==="garage")&&(te.fov=e?Math.max(41,29*t/n):Math.max(32,37*1.52*t/n),te.position.set(0,2.51,Ue===12?8.1:6.68),te.lookAt(0,Ue===12?1.89:1.48,0),te.setViewOffset(n,t,e?0:-.162*n,Dt==="garage"?(e?.266:.071)*t:e?.094*t:0,n,t)),window.matchMedia("(pointer:coarse)").matches&&n>t&&Dt==="race"&&te.setViewOffset(n,t,0,.14*t,n,t),te.updateProjectionMatrix()}function Ju(){Ro=void 0,Lo=void 0,pi.renderLists.dispose(),Ge.environment?.dispose(),ic(Ge),Ge=new Wl,te=new Mn(35,1,.05,800)}function Zu(){yn?.root.parent===Ge&&(Ge.remove(yn.root),ic(yn.root)),yn=Fu(Ue,Cs[lt.colors[Ue]],Dt==="garage"?lt.driver:-1,lt.tire,lt.decal),yn.root.position.y=.34,Ge.add(yn.root)}function ws(){Ct=void 0,Dt="home",(!yn||yn.root.parent!==Ge)&&(Ju(),Ku=Ou(Ge,pi,0,Ys,!0),$u=T_(Ge)),Zu(),ti(`<div class="tint"></div>
 <header><div class="currency">${uc} ${mi}</div>${vt("audio","",Ai?"volume-x":"volume-2")}${vt("fullscreen","","maximize")}${vt("settings","","settings")}</header>
 <div class="home"><div class="brand">
 <div class="logo"><i></i><strong>WRONG</strong><strong>WHEELS</strong></div>
 <div class="tag">IF IT ROLLS, IT RACES.</div></div>
 <nav>${vt("play","Play","play","primary")}${vt("daily","Daily Challenge","calendar-days")}${vt("roam","Free Roam","globe")}${vt("garage","Garage","warehouse")}${vt("cup","Championship","trophy")}${vt("records","Records","timer")}${vt("settings","Settings","settings")}</nav>
 </div>
 <div class="switch">${vt("prev","","chevron-left")}<button class="current" data-act="garage"><small>VEHICLE &nbsp; ${String(Ue+1).padStart(2,"0")} / ${$e.length}</small><span>${$e[Ue].name}</span></button>${vt("next","","chevron-right")}</div>
 <footer><kbd>↑</kbd><kbd>↓</kbd> Navigate <kbd>Enter</kbd> Select</footer>`)}function bl(n,t){const e=xv[n];return t_(e[String(t)],n,Bt.mode,Bt.weather)}let lt=P_(),Ct,Bt={mode:"Time Trial",laps:3,weather:0,vehicle:lt.vehicle,track:0,level:1,day:""};Ue=lt.vehicle;Ai=lt.muted;Ys=lt.quality;mi=lt.bolts;const wn=new Set,Hn=new Set;let wl=0,Tl=1,Qu=0,Er=-1,fr=0,Po=0,Al=0,sr=60,kh=0,Rl=0,tf=0,dr=1;function Ie(){lt.vehicle=Ue,lt.muted=Ai,lt.bolts=mi,L_(lt),Iu(lt.volumes,Ai)}function pr(){return lt.unlocked.includes(Ue)}function gi(n,t,e="home"){ti('<div class="scrim '+Dt+'"><section>'+Ae(vt(e,"","arrow-left"),"<h1>"+n+"</h1>")+t+"</section></div>")}function or(){yn.root.parent!==Ge&&ws(),Dt="garage",Zu();const n=$e[Ue],t=window.fleet,e=$e.map((s,r)=>'<button data-act="choose-'+r+'" class="'+(Ue===r?"active":"")+'" title="'+s.name+'"><img draggable="false" alt="'+s.name+'" src="'+(t?.[r]||"./fleet/"+r+".webp")+'">'+(lt.unlocked.includes(r)?"":hc("lock"))+"</button>").join("");ti(`<aside>${Ae(vt(Ln?"goExplore":"home","","arrow-left"),"<h1>Garage</h1>")}
 <h2>${n.name}</h2><strong>${n.type}</strong><p>${z_[Ue]}${pr()?"":"<br>Or earn it · "+cc(lt)[Ue-5].text}</p>
 ${n.stats.map((s,r)=>'<div class="stat">'+["Speed","Accel","Grip","Drift","Weight","Handling"][r]+'<meter min="0" max="10" value="'+s+'"></meter></div>').join("")}
 ${Ae(...Cs.map((s,r)=>'<button class="paint '+(lt.colors[Ue]===r?"on":"")+'" style="background:#'+s.toString(16).padStart(6,"0")+'" data-act="paint-'+r+'" aria-label="Paint '+r+'"></button>'))}
 ${Ae(vt("driver",$1[lt.driver]),vt("tire","Cosmetic tires "+(lt.tire+1)),vt("decal","Badge "+(lt.decal+1)))}
 ${Ae(vt("rev","Test boost"),pr()?vt("play","Race","flag","primary"):vt("buy","Buy · "+Ev(),"lock","primary"))}
 ${Ln&&pr()?vt("exploreBack","Back to exploring","","primary"):""}
 <small>${uc} ${mi} &nbsp; Drag to rotate · Scroll to zoom</small></aside>
 <div class="strip">${e}</div><div class="switch">${vt("prev","","chevron-left")}<button class="current" data-act="next"><small>${Ue+1} / ${$e.length}</small>${n.name}</button>${vt("next","","chevron-right")}</div>`);const i=bn.querySelector(".strip .active");i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.clientWidth/2}const Ev=()=>Sl(Ue);function Wn(n=Bt.mode,t=!1){if(!pr()&&n!=="Daily Challenge"&&n!=="Tutorial"){or();return}Dt="select",t&&(Bt.mode=n,Bt.vehicle=Ue,Bt.laps=3,Bt.weather=je[Bt.track].weather);const e=W_(n,Bt,lt,bl,gi);ns("start").parentElement.classList.add("stick");const s=new tc(e);lc(On("map"),s),Co=vv(On("toggle"),s)}const On=n=>document.getElementById(n);function Yi(n=!1){wn.clear(),Hn.clear(),kn(),Dt="loading",Rl=performance.now();const t=Bt;t.mode==="Daily Challenge"&&(lt.attempts[t.day]=(lt.attempts[t.day]||0)+1,Ie()),ti('<div class="scrim loading"><div><div class="loadingCar"><b></b><b></b></div><h1>'+je[t.track].name+'</h1><progress max="5" value="0"></progress><p>Release a charged drift for a boost.</p></div></div>'),requestAnimationFrame(()=>requestAnimationFrame(async()=>{Ju();const e=Ge,i=document.querySelector("progress"),s=async l=>(i.value=l,await new Promise(c=>requestAnimationFrame(()=>c())),Dt==="loading"&&Ge===e);if(!await s(1))return;const r=new tc(t.track);if(!await s(2))return;const o=Hu(Ge,r,Ys,t.weather,t.mode==="Free Roam");if(!await s(3)||(Ct=O_(Ge,te,pi,Ti?{...lt,assist:2}:lt,t,n,{track:r,env:o}),!await s(4)))return;Ln&&t.mode==="Free Roam"&&(Ct.car.place(Ln.safe,0),Ct.car.safe=Ln.safe,Ln=void 0);const a=Ge;await pi.compileAsync(a,te),!(Ge!==a||Dt!=="loading")&&(i.value=5,tf=performance.now()-Rl,Al=0,Po=performance.now(),Cl())}))}function Cl(){Dt="race",ti(`<div class="hud"><div class="lap">${vt("pause","Ⅱ")}<span id="lap"></span></div>
 <div id="split"></div><div id="charge"></div><div id="rotate">Rotate for a wider view</div><div id="lessons"></div><div id="time"></div><div id="prompt"></div><div id="count"></div>
 <canvas id="map" width="304" height="184"></canvas><div class="dial"><div id="arc"></div><b id="speed">0</b> km/h<div id="boost"></div></div>
 <div id="hint"></div><div id="perf"></div>
 ${Bt.mode==="Tutorial"?vt("skiprace","Skip tutorial"):""}
 ${Ct.free?'<div class="tools">'+vt("map","Map")+vt("garage","Garage")+vt("photo","Photo")+"</div>":""}<div class="touch">${["left","right","brake","trick","drift","gas"].map((n,t)=>'<button data-input="'+n+'">'+["◀","▶","▼","Trick","Drift","▲"][t]+"</button>").join("")}</div></div>`)}function Tr(){Dt="pause",kn(),wn.clear(),Hn.clear(),gi("Paused",Ae(vt("resume","Resume","play","primary"),Bt.mode==="Championship"?lt.cup?.retries?"":vt("restart","Restart · 1 left"):vt("restart","Restart"),vt("resetCar","Reset car"),vt("home","Main menu"))+"<p>"+ec(lt.keys).join(" · ")+"</p>","resume")}function Hh(){Dt="result",kn(),Ce(551,.8,4,.36,1100);const{car:n,key:t,bots:e}=Ct,i=Ct.rank(),s=i.indexOf(0)+1,r=lt.records[t],o=Ct.ranked&&["Time Trial","Daily Challenge"].includes(Bt.mode),a=o&&(!r||r.time>n.time),l=e_(Bt.mode,Ct.ranked,bl(Bt.track,Bt.laps),n.time,Bt.laps,n.drifts,n.resets,n.crashes);a?(lt.records[t]={time:n.time,lap:Math.min(r?.lap||1/0,...n.laps),splits:n.splits,medal:Math.max(l,r?.medal??0)},ac(t,Ct.tape)):o&&(r.lap=Math.min(r.lap,...n.laps),r.medal=Math.max(r.medal,l));const c=Bt.mode==="Tutorial",h=Ct.lessons,u=c&&h.turn&&h.drift&&h.trick&&h.finish,p=u&&!lt.tutorialPrize;p&&(lt.tutorialPrize=!0),lt.finished++,lt.meters+=n.distance,lt.drifts+=n.drifts,lt.longest=Math.max(n.longest,lt.longest),lt.jump=Math.max(n.jump,lt.jump),e&&s===1&&lt.wins++,Bt.mode==="Tutorial"&&(lt.tutorial=!0);let d=c?p?150:0:50+l*20+(a?50:0)+(e?60+(8-s)*12:0),g="",v=!1;if(Bt.mode==="Championship"&&lt.cup){const M=lt.cup;if(i.forEach((S,x)=>M.points[S]+=Dh[x]),g="<p>"+i.slice().sort((S,x)=>M.points[x]-M.points[S]).map(S=>ur[S]+" "+M.points[S]).join(" · ")+"</p>",M.retries=0,++M.next<=M.end)v=!0;else{const S=1+M.points.filter(x=>x>M.points[0]).length;g="<h2>"+hc("trophy")+" Cup · "+S+" / 8</h2>"+g,d+=180,lt.cups[M.start+"-"+M.end]=M.points[0],lt.cup=null}}const m=k_(lt,{track:Bt.track,won:e&&s===1,drifts:n.drifts,grass:n.grass,boat:n.boatSection,medal:l,tricks:n.tricks});if(mi+=d,Ie(),e){const M=Ct.limit();Ro=Ct.podium(),ju=performance.now(),Dt="podium",ti('<div class="podium"><h1>'+ur[i[0]]+" wins</h1>"+vt("skipPodium","Results ›","","primary")+"</div>"),Lo=()=>{Dt="result",g='<table class="timing"><tr><th>Rank</th><th>Driver</th><th>Time</th><th>Gap</th><th>Pts</th></tr>'+i.map((x,C)=>{const R=Ct.drivers[x],P=R.laps.length>=Bt.laps&&R.time<=M;return'<tr class="'+(x?"":"goal")+'"><td>'+(C+1)+"</td><td>"+ur[x]+"</td><td>"+(P?an(R.time):"DNF")+"</td><td>"+(P&&C?"+"+(R.time-Ct.drivers[i[0]].time).toFixed(3):"—")+"</td><td>"+Dh[C]+"</td></tr>"}).join("")+"</table><small>Limit "+an(M)+" · DNF ordered by distance</small>"+g,f()};return}f();function f(){V_({race:Ct,options:Bt,save:lt,limits:bl,panel:gi,old:r,rank:s,valid:o,pb:a,medal:l,tutorial:c,mastered:u,earned:m,standings:g,more:v,bolt:uc});const M=On("reward"),S=performance.now();function x(){if(!M?.isConnected)return;const C=oe((performance.now()-S)/650);M.textContent=String(Math.round(d*(1-(1-C)**3))),C<1&&requestAnimationFrame(x)}x()}}let Lo,Pl=0,mo=!1,Ll=Number(lt.assist),go=lt.auto;function so(){Dt="records";const n=Wu(lt,Ll,mo,go);gi("Local records","<p>"+Lh(lt.finished,"finish","finishes")+" · "+Lh(lt.wins,"win")+" · "+(lt.meters/1e3).toFixed(1)+" km · "+lt.found.length+" finds</p>"+n.html)}function li(){Dt="settings",gi("Settings",$_(lt,Pl))}let Xn="";bn.oninput=n=>{const t=n.target;t.hasAttribute("data-shake")&&(lt.shakePower=+t.value,Ie()),t.dataset.vol&&(lt.volumes[+t.dataset.vol]=+t.value,Ie())};function en(n){if(document.querySelector("dialog[open]"))return;if(n==="skipPodium"){Lo?.(),Lo=void 0;return}if(n==="resetControls"){lt.keys={...oc},Ie(),li();return}if(n==="swap"||n==="cancelSwap"){if(n==="swap"&&Ds){const{first:s,other:r,code:o}=Ds;lt.keys[r]=lt.keys[s],lt.keys[s]=o,Ie()}Ds=void 0,li();return}if(n==="resetCar"){Ct.pre||Ct.car.reset(),en("resume");return}if((n==="exploreBack"||n==="goExplore")&&Ln){if(!pr()){Pi("Choose an unlocked vehicle first.",!1);return}Object.assign(Bt,{mode:"Free Roam",vehicle:Ue,track:Ln.track,weather:Ln.weather}),Yi(!0);return}if(cn){n==="original"&&I_(),n==="import"&&Fh(),(n==="restore"||n==="fresh")&&D_(n==="fresh"),n==="reload"&&location.reload();return}Uu(),Ce(562,.09,5,.17,830),n==="reload"&&location.reload();const[t,e]=n.split("-"),i=+e;if(t==="welcome"&&Bs[i]){lt.assist=i,lt.aidPicked=!0,Ie(),ws();return}if(n==="autoWelcome"){lt.auto=!lt.auto,rf();return}if(n==="guidance"){lt.assist=2,Ie(),Yi(!0);return}if((n==="home"||n==="skiprace")&&(Ti=!1,Xn="",n==="skiprace"&&(lt.tutorial=!0),kn(),Ie(),ws()),n==="audio"&&(Ai=!Ai,Ie(),ws()),n==="garage"&&Ct?.free&&["race","travel","pause"].includes(Dt)&&(Ln={safe:Ct.car.safe,track:Bt.track,weather:Bt.weather}),(n==="home"||n==="play")&&(Ln=void 0),n==="garage"&&(kn(),or()),n==="tab-"+i){Pl=i,li();return}if(n==="mute"){Ai=!Ai,Ie(),li();return}if(n==="archive"){mo=!mo,so();return}if(t==="filter"){Ll=i,so();return}if(n==="filterAuto"){go=!go,so();return}if(t==="entry"){On("entry").textContent=G_(Wu(lt,Ll,mo,go).entries,i);return}if(n==="settings"&&(Pl=0,li()),n==="records"&&so(),n==="toggleMap"){const s=On("map");s.hidden=!s.hidden,On("mini").hidden=!s.hidden,On("toggle").querySelector("span").textContent=s.hidden?"View map":"View world"}if(n==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()),t==="choose"&&(Ue=i,Ie(),or()),(n==="next"||n==="prev")&&(Ue=(Ue+(n==="next"?1:-1)+$e.length)%$e.length,Ie(),Dt==="garage"?or():ws()),["paint","driver","tire","decal","buy"].includes(t)){if(t==="paint"&&(lt.colors[Ue]=i),t==="driver"&&(lt.driver=(lt.driver+1)%6),t==="tire"&&(lt.tire=(lt.tire+1)%3),t==="decal"&&(lt.decal=(lt.decal+1)%3),t==="buy")if(lt.bolts=mi,B_(lt,Ue))mi=lt.bolts;else{Pi("Earn Bolts by finishing races.",!1);return}Ie(),or()}if(t==="rev"&&(Qu=performance.now()+1150,Ce(85,1,2,.55,491,"triangle")),t==="aid"&&Number.isInteger(i)&&Bs[i]&&(lt.assist=i,Ie(),li()),t==="quality"||t==="set"){if(t==="quality")Ys=lt.quality=i,dr=1;else{const s=Xu[i];s&&(lt[s]=!lt[s])}Ie(),li()}if(t==="key"&&(Xn=e,ns(n).textContent="Press key"),t==="export"&&N_(lt),t==="import"&&Fh(),t==="wipe"&&Pi("Permanently delete your save and all ghosts?").then(s=>{if(s){localStorage.removeItem("wrong-wheels"),localStorage.removeItem("wrong-wheels.previous");for(const r of Object.keys(localStorage))r.startsWith("wrong-wheels.damaged.")&&localStorage.removeItem(r);indexedDB.deleteDatabase("wrong-wheels"),location.reload()}}),n==="play"&&Wn("Time Trial",!0),n==="daily"&&Wn("Daily Challenge",!0),n==="roam"&&Wn("Free Roam",!0),n==="cup"&&Wn("Championship",!0),n==="tutorial"&&(Object.assign(Bt,{mode:"Tutorial",vehicle:0,track:0,laps:1,weather:0}),Yi()),n==="skip"&&(lt.tutorial=!0,Ie(),Wn()),(n==="Quick Race"||n==="Time Trial")&&Wn(n,!0),["track","world","level","weather","laps"].includes(t)&&(t==="track"||t==="world"?(Bt.track=t==="track"?Math.floor(Bt.track/3)*3+i:i*3,Bt.weather=je[Bt.track].weather):t==="level"?Bt.level=i:t==="weather"?Bt.weather=i:Bt.laps=1+i*2,Wn()),(n==="start"||n==="tour")&&(Bt.mode==="Championship"&&(n==="tour"&&(Bt.track=0),lt.cup={next:Bt.track,start:Bt.track,end:n==="tour"?je.length-1:Bt.track+2,points:Array(8).fill(0),level:Bt.level},Bt.weather=je[Bt.track].weather,Ie()),Yi()),n==="continue"&&lt.cup&&(Bt.track=lt.cup.next,Bt.level=lt.cup.level,Bt.weather=je[Bt.track].weather,Yi()),n==="restart"){if(Bt.mode==="Championship"&&lt.cup){if(lt.cup.retries)return;lt.cup.retries=1,Ie()}Yi(!0)}n==="advance"&&(Bt.track=(Bt.track+1)%je.length,Wn(Bt.mode,!0)),n==="pause"&&Tr(),n==="resume"&&(te.zoom=1,wn.clear(),Po=performance.now(),Cl()),n==="photo"&&Ct.free&&(Dt="photo",kn(),wn.clear(),ti('<div class="photoTools"><small>WASD move · Q/E height · Arrows turn · Wheel zoom · Enter save</small>'+Ae(vt("photoZoom","Zoom"),vt("snap","Save PNG","","primary"),vt("resume","Back"))+"</div>")),n==="photoZoom"&&(te.zoom=te.zoom>2?.7:te.zoom+.4,te.updateProjectionMatrix()),n==="snap"&&nf(),n==="map"&&Ct.roam?(Dt="travel",kn(),wn.clear(),Hn.clear(),gi("Fast travel","<p>"+Ct.roam.names.map((s,r)=>s+" · "+["—","Bronze","Silver","Gold"][lt.challenges[Bt.track+"-"+r]||0]).join(" / ")+'</p><canvas id="map" width="420" height="226"></canvas>'+Ae(...Ct.roam.finds.map((s,r)=>s.found?vt("travel-"+r,s.name):""))+Ae(vt("grid","Race here"),vt("garage","Garage"),vt("resume","Resume","","primary")),"resume"),lc(On("map"),Ct.track,Ct.drivers,Ct.roam.finds.map(s=>s.i))):n==="map"&&On("map").classList.toggle("large"),t==="travel"&&Ct.roam?.finds[i]?.found&&(Ct.car.safe=Ct.roam.finds[i].i,Ct.car.reset(),Cl()),n==="grid"&&Wn("Time Trial",!0),n==="share"&&Ct.ranked&&navigator.clipboard.writeText("Wrong Wheels · "+Bt.day+" · "+Ct.track.name+" · "+an(Ct.car.time)).then(()=>ns(n).textContent="Copied")}const ns=n=>bn.querySelector('[data-act="'+n+'"]');function ef(n){if(Dt==="result"&&(n===lt.keys.reset||n==="Enter"&&!bn.contains(document.activeElement)))return en(ns("continue")?"continue":ns("restart")?"restart":"cup");if(Dt==="podium")return en("skipPodium");if(Dt==="welcome"&&n==="Escape")return en("welcome-1");if(n==="KeyF"&&en("fullscreen"),Dt==="race"){const e=lt.keys;n==="Escape"&&Tr(),n==="Enter"&&Ct.pre>3&&(Ct.pre=3),n===e.reset&&!Ct.pre&&Ct.car.reset(),n===e.camera&&(Ct.view=(Ct.view+1)%3),n===e.map&&en("map"),n===e.photo&&Ct.free&&en("photo"),n===e.interact&&Ct.free&&en("garage");return}if(Dt==="photo"){(n==="Escape"||n===lt.keys.photo)&&en("resume"),n==="Enter"&&nf();return}if(Dt==="loading")return;if(n==="Escape"&&Dt==="garage"&&Ln)return en("goExplore");if(n==="Escape"&&Ds)return en("cancelSwap");if(n==="Escape")return en(Dt==="pause"||Dt==="travel"?"resume":"home");(n==="ArrowLeft"||n==="ArrowRight")&&(Dt==="home"||Dt==="garage")&&en(n==="ArrowLeft"?"prev":"next");const t=Array.from(bn.querySelectorAll("button,input")).filter(e=>e.offsetWidth&&e.offsetHeight);if(document.activeElement instanceof HTMLInputElement&&["ArrowLeft","ArrowRight"].includes(n)){const e=document.activeElement;e.value=String(+e.value+(n==="ArrowLeft"?-5:5)),e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(n==="ArrowDown"||n==="ArrowUp"){let e=t.indexOf(document.activeElement);t[e===-1?0:(e+(n==="ArrowUp"?-1:1)+t.length)%t.length].focus()}if(n==="Enter"){const e=document.activeElement?.dataset.act;if(document.activeElement instanceof HTMLInputElement)return;en(e||(Dt==="select"?"start":Dt==="pause"?"resume":"play"))}}window.addEventListener("keydown",n=>{if(!document.querySelector("dialog[open]")){if(Xn){if(n.preventDefault(),i_.has(n.code)){n.code==="Escape"?(Xn="",li()):ns("key-"+Xn).textContent="Reserved · try again";return}const t=Object.keys(lt.keys).find(e=>e!==Xn&&lt.keys[e]===n.code);if(t){Ds={first:Xn,other:t,code:n.code},Xn="",gi("Key already used","<p>"+n.code+" controls "+t+". Swap with "+Ds.first+"?</p>"+Ae(vt("swap","Swap","","primary"),vt("cancelSwap","Cancel")),"cancelSwap");return}lt.keys[Xn]=n.code,Xn="",Ie(),li();return}(Dt==="race"||n.code==="Enter"||n.code.startsWith("Arrow"))&&n.preventDefault(),n.repeat||(Uu(),wn.add(n.code),ef(n.code))}});window.addEventListener("keyup",n=>wn.delete(n.code));window.addEventListener("blur",()=>{wn.clear(),Hn.clear(),Dt==="race"&&Tr()});window.addEventListener("pointerdown",n=>{const t=n.target;Dt==="race"&&Ct.pre>3&&(Ct.pre=3),t.dataset.input&&(is.set(n.pointerId,t.dataset.input),dc(),t.setPointerCapture(n.pointerId)),t===Di&&Dt==="photo"&&(Er=n.pointerId,fr=n.clientX,te.rotation.order="YXZ"),t===Di&&Dt==="garage"&&(Er=n.pointerId,fr=n.clientX)});const is=new Map;function dc(){Hn.clear();for(const n of is.values())Hn.add(n),n==="drift"&&Hn.add("gas")}function pc(){is.clear(),Hn.clear(),wn.clear(),Er=-1,_o=0}window.addEventListener("resize",pc);window.addEventListener("blur",pc);document.addEventListener("visibilitychange",()=>{pc(),document.hidden&&Dt==="race"&&Tr()});window.addEventListener("pointermove",n=>{if(is.has(n.pointerId)){const t=document.elementFromPoint(n.clientX,n.clientY)?.dataset.input;is.set(n.pointerId,t||""),dc()}Er===n.pointerId&&(Dt==="photo"?(te.rotation.y-=(n.clientX-fr)*.005,te.rotation.x=oe(te.rotation.x-n.movementY*.005,-1.45,1.45)):wl+=(n.clientX-fr)*.012,fr=n.clientX)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>{is.delete(t.pointerId),dc(),Er=-1});function nf(){pi.render(Ge,te);const n=document.createElement("a");n.download="Wrong-Wheels-"+Ct.track.id+".png",n.href=Di.toDataURL("image/png"),n.click()}function bv(n){const t=(i,s)=>+wn.has(i)-+wn.has(s);te.rotation.order="YXZ",te.rotation.y+=t("ArrowLeft","ArrowRight")*n,te.rotation.x=oe(te.rotation.x+t("ArrowUp","ArrowDown")*n,-1.45,1.45),te.translateX(t("KeyD","KeyA")*14*n),te.translateZ(t("KeyS","KeyW")*14*n),te.position.y+=t("KeyE","KeyQ")*10*n;const e=Ct.car;te.position.x=oe(te.position.x,e.x-40,e.x+40),te.position.z=oe(te.position.z,e.z-40,e.z+40),te.position.y=oe(te.position.y,e.y+.28,e.y+29)}Di.onwheel=n=>{Dt==="photo"&&(te.zoom=oe(te.zoom-n.deltaY*.001,.49,3.1),te.updateProjectionMatrix()),Dt==="garage"&&(Tl=oe(Tl-n.deltaY*7e-4,.68,1.35))};let Gh=!1,Vh=0,_o=0;function sf(n){if(Dt==="select"&&Bt.mode==="Daily Challenge"){Bt.day!==new Date().toISOString().slice(0,10)&&Wn("Daily Challenge",!0);const r=On("utc");r&&r.textContent!==El()&&(r.textContent=El())}const t=n*.001,e=Math.max(0,(n-Po)*.001),i=Math.min(.14,e),s=navigator.getGamepads?.()[0]?.buttons;if(s||(_o=0),s){let r=0;for(const[o,a]of[[9,"Escape"],[0,"Enter"],[1,"Escape"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"]])s[o]?.pressed&&(r|=1<<o,!(_o&1<<o)&&(Dt!=="race"||o===9)&&ef(a));_o=r}if(Po=n,e>0&&(sr+=.06*(1/e-sr)),!Ti&&Dt==="race"&&lt.adaptive&&n-Rl>2500&&Math.floor(t)!==Vh){Vh=Math.floor(t);const r=oe(dr+(sr<34?-.12:sr>57?.04:0),.55,1);r!==dr&&(dr=r,fc())}if(Dt==="result"&&!Ct.bots&&Ct.resultCamera(t),Dt==="podium"&&Ro){const r=(performance.now()-ju)/1e3;Ro(r),r>2.4&&en("skipPodium")}else if(Dt==="settling"){const r=performance.now();for(;!Ct.done&&performance.now()-r<6;)Ct.step({gas:0,brake:0,steer:0,drift:!1,trick:!1});Ct.done&&Hh()}else if(yn?.root.parent===Ge){const r=Dt==="garage";yn.root.rotation.y=r?wl+2.17+Math.sin(t*.35)*.51:2.17+.145*Math.sin(t*.36),te.zoom=r?Tl*(innerHeight>innerWidth?.92:.81):1,te.updateProjectionMatrix(),yn.animate(t,void 0,Qu>n),$u(t,te),Ku(yn.root.position,te)}else if(Dt==="race"){const{input:r,p:o,down:a}=s_(lt,wn,Hn);Ti&&Object.assign(r,{gas:1,brake:0,steer:0,drift:!1,trick:!1}),!Ti&&o(3)&&!Gh&&!Ct.pre&&Ct.car.reset(),o(0)&&Ct.pre>3&&(Ct.pre=3),Gh=!!o(3);const l=r_(Ct,r,lt.auto,Al,e,i,a("look")||!!o(4));if(Al=l.debt,kh=l.perf,Ct.free&&lt.bolts>mi&&(mi=lt.bolts,Ie()),j_({race:Ct,options:Bt,save:lt,renderer:pi,ui:bn,panel:gi,pause:Tr,persist:Ie,fps:sr,perf:kh,loadTime:tf}),Ti&&Ct.car.speed>.14){const c=Mv(n,Ys,Di.width,Di.height);if(c){Dt="bench",kn();const h=JSON.stringify(c,null,2);gi("60 s benchmark",'<pre id="benchmark"></pre><a class="download" download="wrong-wheels-benchmark.json">Save JSON</a>'),On("benchmark").textContent=h,bn.querySelector(".download").href="data:application/json;charset=utf-8,"+encodeURIComponent(h),Ti=!1}}Ct.settling&&(Dt="settling",kn(),ti('<div class="podium"><h1>Finish!</h1><p>Waiting for the field…</p></div>')),Ct.done&&(Hh(),wl=0)}Dt==="photo"&&bv(i),Co?.draw(t),pi.render(Ge,te),requestAnimationFrame(sf)}Ie();bn.addEventListener("click",n=>{const t=n.target.closest("button");t?.dataset.act&&en(t.dataset.act)});window.addEventListener("resize",fc);function rf(){Dt="welcome";const n=matchMedia("(pointer:coarse)").matches;ti('<div class="scrim"><section class="welcome"><small>WRONG WHEELS &nbsp; / &nbsp; FIRST DRIVE</small><h1>Choose your steering</h1><p>You can change it anytime in Settings.</p><div class="choices">'+[2,1,0].map(t=>vt("welcome-"+t,"<strong>"+Bs[t]+"</strong><span>"+["All you","Nudges you off the rails","Steers with you"][t]+"</span>","",t===1?"primary":"")).join("")+"</div>"+(n?vt("autoWelcome","Auto gas "+(lt.auto?"✓":"Off")):"")+"</section></div>"),ns("welcome-1").focus()}ws();Ti&&!cn?(Object.assign(Bt,{mode:"Quick Race",vehicle:2,level:1,track:8,laps:3,weather:je[8].weather}),Yi()):!cn&&!lt.aidPicked&&rf();cn&&(Dt="recovery",ti('<div class="scrim"><section><h1>Save recovery</h1><p>The save could not be read. Automatic saving is paused. Your original is unchanged.</p><p>'+(cn.saved?"A separate local copy was saved.":"Download a copy before replacing your save.")+"</p>"+Ae(cn.raw!==null?vt("original","Download original"):"",vt("import","Import backup","","primary"))+Ae(cn.backup!==null?vt("restore","Restore previous"):"",vt("reload","Retry"),vt("fresh","Start over"))+"</section></div>"));requestAnimationFrame(sf);
