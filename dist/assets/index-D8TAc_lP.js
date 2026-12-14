var qd=Object.defineProperty;var $d=(o,t,e)=>t in o?qd(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var ui=(o,t,e)=>$d(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const vc="180",fo={ROTATE:0,DOLLY:1,PAN:2},lo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,Wc=1,jd=2,xc=1,yc=2,Di=3,cs=0,yn=1,he=2,as=0,ci=1,De=2,Xc=3,Yc=4,Kd=5,Ms=100,Jd=101,Qd=102,t0=103,e0=104,n0=200,i0=201,s0=202,o0=203,yl=204,wl=205,r0=206,a0=207,l0=208,c0=209,h0=210,u0=211,d0=212,f0=213,p0=214,Ml=0,_l=1,bl=2,yo=3,Sl=4,Tl=5,El=6,Al=7,ku=0,m0=1,g0=2,ls=0,v0=1,x0=2,y0=3,wc=4,w0=5,M0=6,_0=7,Bu=300,wo=301,Mo=302,Cl=303,Pl=304,ma=306,Rs=1e3,bs=1001,Rl=1002,Gn=1003,b0=1004,ar=1005,Kn=1006,ba=1007,ss=1008,_i=1009,Hu=1010,Gu=1011,Zo=1012,Mc=1013,Ds=1014,vi=1015,sr=1016,_c=1017,bc=1018,jo=1020,Vu=35902,Wu=35899,Xu=1021,Yu=1022,Jn=1023,Ko=1026,Jo=1027,Sc=1028,Tc=1029,qu=1030,Ec=1031,Ac=1033,$r=33776,Zr=33777,jr=33778,Kr=33779,Dl=35840,Ll=35841,Il=35842,Ul=35843,zl=36196,Fl=37492,Nl=37496,Ol=37808,kl=37809,Bl=37810,Hl=37811,Gl=37812,Vl=37813,Wl=37814,Xl=37815,Yl=37816,ql=37817,$l=37818,Zl=37819,jl=37820,Kl=37821,Jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,ic=36285,sc=36286,S0=3200,oc=3201,$u=0,T0=1,is="",Qe="srgb",_o="srgb-linear",na="linear",Ue="srgb",Hs=7680,qc=519,E0=512,A0=513,C0=514,Zu=515,P0=516,R0=517,D0=518,L0=519,rc=35044,I0=35048,$c="300 es",xi=2e3,ia=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jr=Math.PI/180,ac=180/Math.PI;function Oi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[o&255]+mn[o>>8&255]+mn[o>>16&255]+mn[o>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ve(o,t,e){return Math.max(t,Math.min(e,o))}function U0(o,t){return(o%t+t)%t}function Sa(o,t,e){return(1-e)*o+e*t}function mi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ze(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const z0={DEG2RAD:Jr};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,m*x);p=Math.sin(p*T)/E,a=Math.sin(a*T)/E}const w=a*x;if(l=l*p+d*w,c=c*p+f*w,h=h*p+g*w,u=u*p+v*w,p===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new _,Zc=new Ee;class me{constructor(t,e,n,i,s,r,a,l,c){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],y=i[4],w=i[7],E=i[2],T=i[5],P=i[8];return s[0]=r*v+a*x+l*E,s[3]=r*p+a*y+l*T,s[6]=r*m+a*w+l*P,s[1]=c*v+h*x+u*E,s[4]=c*p+h*y+u*T,s[7]=c*m+h*w+u*P,s[2]=d*v+f*x+g*E,s[5]=d*p+f*y+g*T,s[8]=d*m+f*w+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new me;function ju(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function sa(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function F0(){const o=sa("canvas");return o.style.display="block",o}const jc={};function Qo(o){o in jc||(jc[o]=!0,console.warn(o))}function N0(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Kc=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ue&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ue&&(i.r=po(i.r),i.g=po(i.g),i.b=po(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Qo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Qo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[_o]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),o}const Ae=O0();function ki(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gs;class k0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=sa("canvas")),Gs.width=t.width,Gs.height=t.height;const i=Gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ki(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Aa(i[r].image)):s.push(Aa(i[r]))}else s=Aa(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Aa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?k0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let H0=0;const Ca=new _;class wn extends Fs{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=bs,i=bs,s=Kn,r=ss,a=Jn,l=_i,c=wn.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Oi(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Bu;wn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,i=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,w=(f+1)/2,E=(m+1)/2,T=(h+d)/4,P=(u+v)/4,R=(g+p)/4;return y>w&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=P/n):w>E?w<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),n=T/i,s=R/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=P/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class G0 extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new wn(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ls extends G0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ku extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class V0 extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ni):ni.fromBufferAttribute(s,r),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Do),cr.subVectors(this.max,Do),Vs.subVectors(t.a,Do),Ws.subVectors(t.b,Do),Xs.subVectors(t.c,Do),Xi.subVectors(Ws,Vs),Yi.subVectors(Xs,Ws),fs.subVectors(Vs,Xs);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!Pa(e,Vs,Ws,Xs,cr)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Vs,Ws,Xs,cr))?!1:(hr.crossVectors(Xi,Yi),e=[hr.x,hr.y,hr.z],Pa(e,Vs,Ws,Xs,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ti=[new _,new _,new _,new _,new _,new _,new _,new _],ni=new _,lr=new Ns,Vs=new _,Ws=new _,Xs=new _,Xi=new _,Yi=new _,fs=new _,Do=new _,cr=new _,hr=new _,ps=new _;function Pa(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ps.fromArray(o,s);const a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const W0=new Ns,Lo=new _,Ra=new _;class bi{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);const e=Lo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Ra)),this.expandByPoint(Lo.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ei=new _,Da=new _,ur=new _,qi=new _,La=new _,dr=new _,Ia=new _;class or{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Da.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(Da);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ur),a=qi.dot(this.direction),l=-qi.dot(ur),c=qi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Da).addScaledVector(ur,d),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,i,s){La.subVectors(e,t),dr.subVectors(n,t),Ia.crossVectors(La,dr);let r=this.direction.dot(Ia),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qi.subVectors(this.origin,t);const l=a*this.direction.dot(dr.crossVectors(qi,dr));if(l<0)return null;const c=a*this.direction.dot(La.cross(qi));if(c<0||l+c>r)return null;const h=-a*qi.dot(Ia);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p)}set(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ys.setFromMatrixColumn(t,0).length(),s=1/Ys.setFromMatrixColumn(t,1).length(),r=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,Y0)}lookAt(t,e,n){const i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),$i.crossVectors(n,kn),$i.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),$i.crossVectors(n,kn)),$i.normalize(),fr.crossVectors(kn,$i),i[0]=$i.x,i[4]=fr.x,i[8]=kn.x,i[1]=$i.y,i[5]=fr.y,i[9]=kn.y,i[2]=$i.z,i[6]=fr.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],w=n[11],E=n[15],T=i[0],P=i[4],R=i[8],S=i[12],M=i[1],I=i[5],F=i[9],N=i[13],W=i[2],X=i[6],$=i[10],K=i[14],k=i[3],ut=i[7],ct=i[11],ht=i[15];return s[0]=r*T+a*M+l*W+c*k,s[4]=r*P+a*I+l*X+c*ut,s[8]=r*R+a*F+l*$+c*ct,s[12]=r*S+a*N+l*K+c*ht,s[1]=h*T+u*M+d*W+f*k,s[5]=h*P+u*I+d*X+f*ut,s[9]=h*R+u*F+d*$+f*ct,s[13]=h*S+u*N+d*K+f*ht,s[2]=g*T+v*M+p*W+m*k,s[6]=g*P+v*I+p*X+m*ut,s[10]=g*R+v*F+p*$+m*ct,s[14]=g*S+v*N+p*K+m*ht,s[3]=x*T+y*M+w*W+E*k,s[7]=x*P+y*I+w*X+E*ut,s[11]=x*R+y*F+w*$+E*ct,s[15]=x*S+y*N+w*K+E*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+p*(+e*c*u-e*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*c-v*d*c+v*l*f-a*p*f-u*l*m+a*d*m,y=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,w=h*v*c-g*u*c+g*a*f-r*v*f-h*a*m+r*u*m,E=g*u*l-h*v*l-g*a*d+r*v*d+h*a*p-r*u*p,T=e*x+n*y+i*w+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=x*P,t[1]=(v*d*s-u*p*s-v*i*f+n*p*f+u*i*m-n*d*m)*P,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*P,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*P,t[4]=y*P,t[5]=(h*p*s-g*d*s+g*i*f-e*p*f-h*i*m+e*d*m)*P,t[6]=(g*l*s-r*p*s-g*i*c+e*p*c+r*i*m-e*l*m)*P,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*P,t[8]=w*P,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*m-e*u*m)*P,t[10]=(r*v*s-g*a*s+g*n*c-e*v*c-r*n*m+e*a*m)*P,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*f-e*a*f)*P,t[12]=E*P,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*p+e*u*p)*P,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*p-e*a*p)*P,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,g=s*u,v=r*h,p=r*u,m=a*u,x=l*c,y=l*h,w=l*u,E=n.x,T=n.y,P=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+w)*E,i[2]=(g-y)*E,i[3]=0,i[4]=(f-w)*T,i[5]=(1-(d+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+y)*P,i[9]=(p-x)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ys.set(i[0],i[1],i[2]).length();const r=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ii.copy(this);const c=1/s,h=1/r,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=xi,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(r-s),v=r*s/(r-s);else if(a===xi)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===ia)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(r-s),v=r/(r-s);else if(a===xi)g=-2/(r-s),v=-(r+s)/(r-s);else if(a===ia)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ys=new _,ii=new Pe,X0=new _(0,0,0),Y0=new _(1,1,1),$i=new _,fr=new _,kn=new _,Qc=new Pe,th=new Ee;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let q0=0;const eh=new _,qs=new Ee,Ai=new Pe,pr=new _,Io=new _,$0=new _,Z0=new Ee,nh=new _(1,0,0),ih=new _(0,1,0),sh=new _(0,0,1),oh={type:"added"},j0={type:"removed"},$s={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Ge extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new _,e=new Pn,n=new Ee,i=new _(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new me}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Io,pr,this.up):Ai.lookAt(pr,Io,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ge.DEFAULT_UP=new _(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new _,Ci=new _,za=new _,Pi=new _,Zs=new _,js=new _,rh=new _,Fa=new _,Na=new _,Oa=new _,ka=new Ne,Ba=new Ne,Ha=new Ne;class Zn{constructor(t=new _,e=new _,n=new _){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){si.subVectors(i,e),Ci.subVectors(n,e),za.subVectors(t,e);const r=si.dot(si),a=si.dot(Ci),l=si.dot(za),c=Ci.dot(Ci),h=Ci.dot(za),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(r,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return ka.setScalar(0),Ba.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(t,e),Ba.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ka,s.x),r.addScaledVector(Ba,s.y),r.addScaledVector(Ha,s.z),r}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Ci.subVectors(t,e),si.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),si.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Zn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Zs.subVectors(i,n),js.subVectors(s,n),Fa.subVectors(t,n);const l=Zs.dot(Fa),c=js.dot(Fa);if(l<=0&&c<=0)return e.copy(n);Na.subVectors(t,i);const h=Zs.dot(Na),u=js.dot(Na);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Zs,r);Oa.subVectors(t,s);const f=Zs.dot(Oa),g=js.dot(Oa);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(js,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return rh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(rh,a);const m=1/(p+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(Zs,r).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Ga(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class O{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=U0(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ga(r,s,t+1/3),this.g=Ga(r,s,t),this.b=Ga(r,s,t-1/3)}return Ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ae.workingToColorSpace(gn.copy(this),t),Math.round(ve(gn.r*255,0,255))*65536+Math.round(ve(gn.g*255,0,255))*256+Math.round(ve(gn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,s=gn.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Qe){Ae.workingToColorSpace(gn.copy(this),t);const e=gn.r,n=gn.g,i=gn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(mr);const n=Sa(Zi.h,mr.h,e),i=Sa(Zi.s,mr.s,e),s=Sa(Zi.l,mr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new O;O.NAMES=Ju;let K0=0;class hs extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ci,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=wl,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new O(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ce extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new O(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new _,gr=new ft;let J0=0;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Qu extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class td extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class It extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Q0=0;const qn=new Pe,Va=new Ge,Ks=new _,Bn=new Ns,Uo=new Ns,un=new _;class ce extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?td:Qu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Bn.min,Uo.min),Bn.expandByPoint(un),un.addVectors(Bn.max,Uo.max),Bn.expandByPoint(un)):(Bn.expandByPoint(Uo.min),Bn.expandByPoint(Uo.max))}Bn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)un.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(un));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),un.add(Ks)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new _,l[R]=new _;const c=new _,h=new _,u=new _,d=new ft,f=new ft,g=new ft,v=new _,p=new _;function m(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(v),a[S].add(v),a[M].add(v),l[R].add(p),l[S].add(p),l[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const M=x[R],I=M.start,F=M.count;for(let N=I,W=I+F;N<W;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new _,w=new _,E=new _,T=new _;function P(R){E.fromBufferAttribute(i,R),T.copy(E);const S=a[R];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),w.crossVectors(T,S);const I=w.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,S=x.length;R<S;++R){const M=x[R],I=M.start,F=M.count;for(let N=I,W=I+F;N<W;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new _,s=new _,r=new _,a=new _,l=new _,c=new _,h=new _,u=new _;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ce,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new Pe,ms=new or,vr=new bi,lh=new _,xr=new _,yr=new _,wr=new _,Wa=new _,Mr=new _,ch=new _,_r=new _;class U extends Ge{constructor(t=new ce,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Mr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Wa.fromBufferAttribute(u,t),r?Mr.addScaledVector(Wa,h):Mr.addScaledVector(Wa.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),ms.copy(t.ray).recast(t.near),!(vr.containsPoint(ms.origin)===!1&&(ms.intersectSphere(vr,lh)===null||ms.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ah.copy(s).invert(),ms.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,E=y;w<E;w+=3){const T=a.getX(w),P=a.getX(w+1),R=a.getX(w+2);i=br(this,m,t,n,c,h,u,T,P,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),w=a.getX(p+2);i=br(this,r,t,n,c,h,u,x,y,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,E=y;w<E;w+=3){const T=w,P=w+1,R=w+2;i=br(this,m,t,n,c,h,u,T,P,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,w=p+2;i=br(this,r,t,n,c,h,u,x,y,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function tf(o,t,e,n,i,s,r,a){let l;if(t.side===yn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===cs,a),l===null)return null;_r.copy(a),_r.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:o}}function br(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,xr),o.getVertexPosition(l,yr),o.getVertexPosition(c,wr);const h=tf(o,t,e,n,xr,yr,wr,ch);if(h){const u=new _;Zn.getBarycoord(ch,xr,yr,wr,u),i&&(h.uv=Zn.getInterpolatedAttribute(i,a,l,c,u,new ft)),s&&(h.uv1=Zn.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.normal=Zn.getInterpolatedAttribute(r,a,l,c,u,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new _,materialIndex:0};Zn.getNormal(xr,yr,wr,d.normal),h.face=d,h.barycoord=u}return h}class _e extends ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(v,p,m,x,y,w,E,T,P,R,S){const M=w/P,I=E/R,F=w/2,N=E/2,W=T/2,X=P+1,$=R+1;let K=0,k=0;const ut=new _;for(let ct=0;ct<$;ct++){const ht=ct*I-N;for(let Ht=0;Ht<X;Ht++){const Lt=Ht*M-F;ut[v]=Lt*x,ut[p]=ht*y,ut[m]=W,c.push(ut.x,ut.y,ut.z),ut[v]=0,ut[p]=0,ut[m]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Ht/P),u.push(1-ct/R),K+=1}}for(let ct=0;ct<R;ct++)for(let ht=0;ht<P;ht++){const Ht=d+ht+X*ct,Lt=d+ht+X*(ct+1),Wt=d+(ht+1)+X*(ct+1),jt=d+(ht+1)+X*ct;l.push(Ht,Lt,jt),l.push(Lt,Wt,jt),k+=6}a.addGroup(f,k,S),f+=k,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bo(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(o){const t={};for(let e=0;e<o.length;e++){const n=bo(o[e]);for(const i in n)t[i]=n[i]}return t}function ef(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function ed(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const nd={clone:bo,merge:Tn};var nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class id extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new _,hh=new ft,uh=new ft;class En extends id{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,hh,uh),e.subVectors(uh,hh)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Js=-90,Qs=1;class of extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(Js,Qs,t,e);i.layers=this.layers,this.add(i);const s=new En(Js,Qs,t,e);s.layers=this.layers,this.add(s);const r=new En(Js,Qs,t,e);r.layers=this.layers,this.add(r);const a=new En(Js,Qs,t,e);a.layers=this.layers,this.add(a);const l=new En(Js,Qs,t,e);l.layers=this.layers,this.add(l);const c=new En(Js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class sd extends wn{constructor(t=[],e=wo,n,i,s,r,a,l,c,h){super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rf extends Ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _e(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:as});s.uniforms.tEquirect.value=e;const r=new U(i,s),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=Kn),new of(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class nt extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const af={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(af)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Co{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new O(t),this.density=e}clone(){return new Co(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ga extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new _;class oa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rn extends hs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new O(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let to;const zo=new _,eo=new _,no=new _,io=new ft,Fo=new ft,od=new Pe,Sr=new _,No=new _,Tr=new _,dh=new ft,Ya=new ft,fh=new ft;class vn extends Ge{constructor(t=new Rn){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lf(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new oa(n,3,0,!1)),to.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=to,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Er(Sr.set(-.5,-.5,0),no,r,eo,i,s),Er(No.set(.5,-.5,0),no,r,eo,i,s),Er(Tr.set(.5,.5,0),no,r,eo,i,s),dh.set(0,0),Ya.set(1,0),fh.set(1,1);let a=t.ray.intersectTriangle(Sr,No,Tr,!1,zo);if(a===null&&(Er(No.set(-.5,.5,0),no,r,eo,i,s),Ya.set(0,1),a=t.ray.intersectTriangle(Sr,Tr,No,!1,zo),a===null))return;const l=t.ray.origin.distanceTo(zo);l<t.near||l>t.far||e.push({distance:l,point:zo.clone(),uv:Zn.getInterpolation(zo,Sr,No,Tr,dh,Ya,fh,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Er(o,t,e,n,i,s){io.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Fo.x=s*io.x-i*io.y,Fo.y=i*io.x+s*io.y):Fo.copy(io),o.copy(t),o.x+=Fo.x,o.y+=Fo.y,o.applyMatrix4(od)}class rd extends wn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=Gn,h=Gn,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ph extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const so=new Pe,mh=new Pe,Ar=[],gh=new Ns,cf=new Pe,Oo=new U,ko=new bi;class ts extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),gh.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),ko.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,so),mh.multiplyMatrices(n,so),Oo.matrixWorld=mh,Oo.raycast(t,Ar);for(let r=0,a=Ar.length;r<a;r++){const l=Ar[r];l.instanceId=s,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rd(new Float32Array(i*this.count),i,this.count,Sc,vi));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new _,hf=new _,uf=new me;class Ii{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=qa.subVectors(n,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||uf.getNormalMatrix(t),i=this.coplanarPoint(qa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new bi,df=new ft(.5,.5),Cr=new _;class Rc{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,s=new Ii,r=new Ii){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],x=s[12],y=s[13],w=s[14],E=s[15];if(i[0].setComponents(c-r,f-h,m-g,E-x).normalize(),i[1].setComponents(c+r,f+h,m+g,E+x).normalize(),i[2].setComponents(c+a,f+u,m+v,E+y).normalize(),i[3].setComponents(c-a,f-u,m-v,E-y).normalize(),n)i[4].setComponents(l,d,p,w).normalize(),i[5].setComponents(c-l,f-d,m-p,E-w).normalize();else if(i[4].setComponents(c-l,f-d,m-p,E-w).normalize(),e===xi)i[5].setComponents(c+l,f+d,m+p,E+w).normalize();else if(e===ia)i[5].setComponents(l,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);const e=df.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Cr.x=i.normal.x>0?t.max.x:t.min.x,Cr.y=i.normal.y>0?t.max.y:t.min.y,Cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ra extends hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new O(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new _,la=new _,vh=new Pe,Bo=new or,Pr=new bi,$a=new _,xh=new _;class ad extends Ge{constructor(t=new ce,e=new ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)aa.fromBufferAttribute(e,i-1),la.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=aa.distanceTo(la);t.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=s,t.ray.intersectsSphere(Pr)===!1)return;vh.copy(i).invert(),Bo.copy(t.ray).applyMatrix4(vh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),x=h.getX(v+1),y=Rr(this,t,Bo,l,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=Rr(this,t,Bo,l,v,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=Rr(this,t,Bo,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Rr(this,t,Bo,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rr(o,t,e,n,i,s,r){const a=o.geometry.attributes.position;if(aa.fromBufferAttribute(a,i),la.fromBufferAttribute(a,s),e.distanceSqToSegment(aa,la,$a,xh)>n)return;$a.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo($a);if(!(c<t.near||c>t.far))return{distance:c,point:xh.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const yh=new _,wh=new _;class ld extends ad{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)yh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yh.distanceTo(wh);t.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mo extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new O(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mh=new Pe,lc=new or,Dr=new bi,Lr=new _;class Bi extends Ge{constructor(t=new ce,e=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=s,t.ray.intersectsSphere(Dr)===!1)return;Mh.copy(i).invert(),lc.copy(t.ray).applyMatrix4(Mh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);Lr.fromBufferAttribute(u,p),_h(Lr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)Lr.fromBufferAttribute(u,g),_h(Lr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _h(o,t,e,n,i,s,r){const a=lc.distanceSqToPoint(o);if(a<e){const l=new _;lc.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class us extends wn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cd extends wn{constructor(t,e,n=Ds,i,s,r,a=Gn,l=Gn,c,h=Ko,u=1){if(h!==Ko&&h!==Jo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hd extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class va extends ce{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+s,v=i+1,p=new _,m=new _;for(let x=0;x<=g;x++){let y=0,w=0,E=0,T=0;if(x<=n){const S=x/n,M=S*Math.PI/2;w=-h-t*Math.cos(M),E=t*Math.sin(M),T=-t*Math.cos(M),y=S*u}else if(x<=n+s){const S=(x-n)/s;w=-h+S*e,E=t,T=0,y=u+S*d}else{const S=(x-n-s)/n,M=S*Math.PI/2;w=h+t*Math.sin(M),E=t*Math.cos(M),T=t*Math.sin(M),y=u+d+S*u}const P=Math.max(0,Math.min(1,y/f));let R=0;x===0?R=.5/i:x===g&&(R=-.5/i);for(let S=0;S<=i;S++){const M=S/i,I=M*Math.PI*2,F=Math.sin(I),N=Math.cos(I);m.x=-E*N,m.y=w,m.z=E*F,a.push(m.x,m.y,m.z),p.set(-E*N,T,E*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(M+R,P)}if(x>0){const S=(x-1)*v;for(let M=0;M<i;M++){const I=S+M,F=S+M+1,N=x*v+M,W=x*v+M+1;r.push(I,F,N),r.push(F,W,N)}}}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class fn extends ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new _,h=new ft;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pt extends ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function x(){const w=new _,E=new _;let T=0;const P=(e-t)/n;for(let R=0;R<=s;R++){const S=[],M=R/s,I=M*(e-t)+t;for(let F=0;F<=i;F++){const N=F/i,W=N*l+a,X=Math.sin(W),$=Math.cos(W);E.x=I*X,E.y=-M*n+p,E.z=I*$,u.push(E.x,E.y,E.z),w.set(X,P,$).normalize(),d.push(w.x,w.y,w.z),f.push(N,1-M),S.push(g++)}v.push(S)}for(let R=0;R<i;R++)for(let S=0;S<s;S++){const M=v[S][R],I=v[S+1][R],F=v[S+1][R+1],N=v[S][R+1];(t>0||S!==0)&&(h.push(M,I,N),T+=3),(e>0||S!==s-1)&&(h.push(I,F,N),T+=3)}c.addGroup(m,T,0),m+=T}function y(w){const E=g,T=new ft,P=new _;let R=0;const S=w===!0?t:e,M=w===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let F=0;F<=i;F++){const W=F/i*l+a,X=Math.cos(W),$=Math.sin(W);P.x=S*$,P.y=p*M,P.z=S*X,u.push(P.x,P.y,P.z),d.push(0,M,0),T.x=X*.5+.5,T.y=$*.5*M+.5,f.push(T.x,T.y),g++}for(let F=0;F<i;F++){const N=E+F,W=I+F;w===!0?h.push(W,W+1,N):h.push(W+1,W,N),R+=3}c.addGroup(m,R,w===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class We extends Pt{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new We(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new _,w=new _,E=new _;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],w),f(e[T+2],E),l(y,w,E,x)}function l(x,y,w,E){const T=E+1,P=[];for(let R=0;R<=T;R++){P[R]=[];const S=x.clone().lerp(w,R/T),M=y.clone().lerp(w,R/T),I=T-R;for(let F=0;F<=I;F++)F===0&&R===T?P[R][F]=S:P[R][F]=S.clone().lerp(M,F/I)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const M=Math.floor(S/2);S%2===0?(d(P[R][M+1]),d(P[R+1][M]),d(P[R][M])):(d(P[R][M+1]),d(P[R+1][M+1]),d(P[R+1][M]))}}function c(x){const y=new _;for(let w=0;w<s.length;w+=3)y.x=s[w+0],y.y=s[w+1],y.z=s[w+2],y.normalize().multiplyScalar(x),s[w+0]=y.x,s[w+1]=y.y,s[w+2]=y.z}function h(){const x=new _;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const w=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;r.push(w,1-E)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],w=r[x+2],E=r[x+4],T=Math.max(y,w,E),P=Math.min(y,w,E);T>.9&&P<.1&&(y<.2&&(r[x+0]+=1),w<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const w=x*3;y.x=t[w+0],y.y=t[w+1],y.z=t[w+2]}function g(){const x=new _,y=new _,w=new _,E=new _,T=new ft,P=new ft,R=new ft;for(let S=0,M=0;S<s.length;S+=9,M+=6){x.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),T.set(r[M+0],r[M+1]),P.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),E.copy(x).add(y).add(w).divideScalar(3);const I=p(E);v(T,M+0,x,I),v(P,M+2,y,I),v(R,M+4,w,I)}}function v(x,y,w,E){E<0&&x.x===1&&(r[y]=x.x-1),w.x===0&&w.z===0&&(r[y]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.vertices,t.indices,t.radius,t.details)}}class So extends rr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new ft:new _);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new _,i=[],s=[],r=[],a=new _,l=new Pe;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new _)}s[0]=new _,r[0]=new _;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ve(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ve(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends Si{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ff extends Dc{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Ir=new _,Za=new Lc,ja=new Lc,Ka=new Lc;class Ic extends Si{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new _){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ir.subVectors(i[0],i[1]).add(i[0]),c=Ir);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ir.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Za.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Za.calc(l),ja.calc(l),Ka.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new _().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bh(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function pf(o,t){const e=1-o;return e*e*t}function mf(o,t){return 2*(1-o)*o*t}function gf(o,t){return o*o*t}function Yo(o,t,e,n){return pf(o,t)+mf(o,e)+gf(o,n)}function vf(o,t){const e=1-o;return e*e*e*t}function xf(o,t){const e=1-o;return 3*e*e*o*t}function yf(o,t){return 3*(1-o)*o*o*t}function wf(o,t){return o*o*o*t}function qo(o,t,e,n,i){return vf(o,t)+xf(o,e)+yf(o,n)+wf(o,i)}class ud extends Si{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(qo(t,i.x,s.x,r.x,a.x),qo(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends Si{constructor(t=new _,e=new _,n=new _,i=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(qo(t,i.x,s.x,r.x,a.x),qo(t,i.y,s.y,r.y,a.y),qo(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fd extends Si{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends Si{constructor(t=new _,e=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new _){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends Si{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Yo(t,i.x,s.x,r.x),Yo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uc extends Si{constructor(t=new _,e=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Yo(t,i.x,s.x,r.x),Yo(t,i.y,s.y,r.y),Yo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(bh(a,l.x,c.x,h.x,u.x),bh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var ca=Object.freeze({__proto__:null,ArcCurve:ff,CatmullRomCurve3:Ic,CubicBezierCurve:ud,CubicBezierCurve3:dd,EllipseCurve:Dc,LineCurve:fd,LineCurve3:Mf,QuadraticBezierCurve:pd,QuadraticBezierCurve3:Uc,SplineCurve:md});class _f extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ca[i.type]().fromJSON(i))}return this}}class Is extends _f{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fd(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new pd(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new ud(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new md(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new Dc(t,e,n,i,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cn extends Is{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Is().fromJSON(i))}return this}}function bf(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=gd(o,0,i,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=Cf(o,t,s,e)),o.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=o[d],g=o[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return tr(s,r,e,a,l,c,0),r}function gd(o,t,e,n,i){let s;if(i===kf(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=Sh(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Sh(r/n|0,o[r],o[r+1],s);return s&&To(s,s.next)&&(nr(s),s=s.next),s}function Us(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(To(e,e.next)||$e(e.prev,e,e.next)===0)){if(nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function tr(o,t,e,n,i,s,r){if(!o)return;!r&&s&&If(o,n,i,s);let a=o;for(;o.prev!==o.next;){const l=o.prev,c=o.next;if(s?Tf(o,n,i,s):Sf(o)){t.push(l.i,o.i,c.i),nr(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Ef(Us(o),t),tr(o,t,e,n,i,s,2)):r===2&&Af(o,t,e,n,i,s):tr(Us(o),t,e,n,i,s,1);break}}}function Sf(o){const t=o.prev,e=o,n=o.next;if($e(t,e,n)>=0)return!1;const i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,r),u=Math.min(a,l,c),d=Math.max(i,s,r),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vo(i,a,s,l,r,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tf(o,t,e,n){const i=o.prev,s=o,r=o.next;if($e(i,s,r)>=0)return!1;const a=i.x,l=s.x,c=r.x,h=i.y,u=s.y,d=r.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),p=Math.max(h,u,d),m=cc(f,g,t,e,n),x=cc(v,p,t,e,n);let y=o.prevZ,w=o.nextZ;for(;y&&y.z>=m&&w&&w.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Vo(a,h,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==i&&w!==r&&Vo(a,h,l,u,c,d,w.x,w.y)&&$e(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Vo(a,h,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==i&&w!==r&&Vo(a,h,l,u,c,d,w.x,w.y)&&$e(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ef(o,t){let e=o;do{const n=e.prev,i=e.next.next;!To(n,i)&&xd(n,e,e.next,i)&&er(n,i)&&er(i,n)&&(t.push(n.i,e.i,i.i),nr(e),nr(e.next),e=o=i),e=e.next}while(e!==o);return Us(e)}function Af(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ff(r,a)){let l=yd(r,a);r=Us(r,r.next),l=Us(l,l.next),tr(r,t,e,n,i,s,0),tr(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function Cf(o,t,e,n){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,c=gd(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zf(c))}i.sort(Pf);for(let s=0;s<i.length;s++)e=Rf(i[s],e);return e}function Pf(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Rf(o,t){const e=Df(o,t);if(!e)return t;const n=yd(e,o);return Us(n,n.next),Us(e,e.next)}function Df(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,r;if(To(o,e))return e;do{if(To(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vd(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);er(e,o)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&Lf(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function Lf(o,t){return $e(o.prev,o,t.prev)<0&&$e(t.next,o,o.next)<0}function If(o,t,e,n){let i=o;do i.z===0&&(i.z=cc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Uf(i)}function Uf(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function cc(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function zf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function vd(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Vo(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&vd(o,t,e,n,i,s,r,a)}function Ff(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Nf(o,t)&&(er(o,t)&&er(t,o)&&Of(o,t)&&($e(o.prev,o,t.prev)||$e(o,t.prev,t))||To(o,t)&&$e(o.prev,o,o.next)>0&&$e(t.prev,t,t.next)>0)}function $e(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function To(o,t){return o.x===t.x&&o.y===t.y}function xd(o,t,e,n){const i=zr($e(o,t,e)),s=zr($e(o,t,n)),r=zr($e(e,n,o)),a=zr($e(e,n,t));return!!(i!==s&&r!==a||i===0&&Ur(o,e,t)||s===0&&Ur(o,n,t)||r===0&&Ur(e,o,n)||a===0&&Ur(e,t,n))}function Ur(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function zr(o){return o>0?1:o<0?-1:0}function Nf(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&xd(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function er(o,t){return $e(o.prev,o,o.next)<0?$e(o,t,o.next)>=0&&$e(o,o.prev,t)>=0:$e(o,t,o.prev)<0||$e(o,o.next,t)<0}function Of(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function yd(o,t){const e=hc(o.i,o.x,o.y),n=hc(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Sh(o,t,e,n){const i=hc(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function hc(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kf(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class Bf{static triangulate(t,e,n=2){return bf(t,e,n)}}class Fi{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Fi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Th(t),Eh(n,t);let r=t.length;e.forEach(Th);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Eh(n,e[l]);const a=Bf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Th(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Eh(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class hi extends ce{constructor(t=new Cn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new It(i,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Hf;let y,w=!1,E,T,P,R;m&&(y=m.getSpacedPoints(h),w=!0,d=!1,E=m.computeFrenetFrames(h,!1),T=new _,P=new _,R=new _),d||(p=0,f=0,g=0,v=0);const S=a.extractPoints(c);let M=S.shape;const I=S.holes;if(!Fi.isClockWise(M)){M=M.reverse();for(let et=0,j=I.length;et<j;et++){const q=I[et];Fi.isClockWise(q)&&(I[et]=q.reverse())}}function N(et){const q=10000000000000001e-36;let Z=et[0];for(let yt=1;yt<=et.length;yt++){const rt=yt%et.length,wt=et[rt],zt=wt.x-Z.x,Jt=wt.y-Z.y,D=zt*zt+Jt*Jt,b=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(Z.x),Math.abs(Z.y)),G=q*b*b;if(D<=G){et.splice(rt,1),yt--;continue}Z=wt}}N(M),I.forEach(N);const W=I.length,X=M;for(let et=0;et<W;et++){const j=I[et];M=M.concat(j)}function $(et,j,q){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(j,q)}const K=M.length;function k(et,j,q){let Z,yt,rt;const wt=et.x-j.x,zt=et.y-j.y,Jt=q.x-et.x,D=q.y-et.y,b=wt*wt+zt*zt,G=wt*D-zt*Jt;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(b),at=Math.sqrt(Jt*Jt+D*D),J=j.x-zt/Y,Ot=j.y+wt/Y,vt=q.x-D/at,kt=q.y+Jt/at,Ft=((vt-J)*D-(kt-Ot)*Jt)/(wt*D-zt*Jt);Z=J+wt*Ft-et.x,yt=Ot+zt*Ft-et.y;const mt=Z*Z+yt*yt;if(mt<=2)return new ft(Z,yt);rt=Math.sqrt(mt/2)}else{let Y=!1;wt>Number.EPSILON?Jt>Number.EPSILON&&(Y=!0):wt<-Number.EPSILON?Jt<-Number.EPSILON&&(Y=!0):Math.sign(zt)===Math.sign(D)&&(Y=!0),Y?(Z=-zt,yt=wt,rt=Math.sqrt(b)):(Z=wt,yt=zt,rt=Math.sqrt(b/2))}return new ft(Z/rt,yt/rt)}const ut=[];for(let et=0,j=X.length,q=j-1,Z=et+1;et<j;et++,q++,Z++)q===j&&(q=0),Z===j&&(Z=0),ut[et]=k(X[et],X[q],X[Z]);const ct=[];let ht,Ht=ut.concat();for(let et=0,j=W;et<j;et++){const q=I[et];ht=[];for(let Z=0,yt=q.length,rt=yt-1,wt=Z+1;Z<yt;Z++,rt++,wt++)rt===yt&&(rt=0),wt===yt&&(wt=0),ht[Z]=k(q[Z],q[rt],q[wt]);ct.push(ht),Ht=Ht.concat(ht)}let Lt;if(p===0)Lt=Fi.triangulateShape(X,I);else{const et=[],j=[];for(let q=0;q<p;q++){const Z=q/p,yt=f*Math.cos(Z*Math.PI/2),rt=g*Math.sin(Z*Math.PI/2)+v;for(let wt=0,zt=X.length;wt<zt;wt++){const Jt=$(X[wt],ut[wt],rt);Tt(Jt.x,Jt.y,-yt),Z===0&&et.push(Jt)}for(let wt=0,zt=W;wt<zt;wt++){const Jt=I[wt];ht=ct[wt];const D=[];for(let b=0,G=Jt.length;b<G;b++){const Y=$(Jt[b],ht[b],rt);Tt(Y.x,Y.y,-yt),Z===0&&D.push(Y)}Z===0&&j.push(D)}}Lt=Fi.triangulateShape(et,j)}const Wt=Lt.length,jt=g+v;for(let et=0;et<K;et++){const j=d?$(M[et],Ht[et],jt):M[et];w?(P.copy(E.normals[0]).multiplyScalar(j.x),T.copy(E.binormals[0]).multiplyScalar(j.y),R.copy(y[0]).add(P).add(T),Tt(R.x,R.y,R.z)):Tt(j.x,j.y,0)}for(let et=1;et<=h;et++)for(let j=0;j<K;j++){const q=d?$(M[j],Ht[j],jt):M[j];w?(P.copy(E.normals[et]).multiplyScalar(q.x),T.copy(E.binormals[et]).multiplyScalar(q.y),R.copy(y[et]).add(P).add(T),Tt(R.x,R.y,R.z)):Tt(q.x,q.y,u/h*et)}for(let et=p-1;et>=0;et--){const j=et/p,q=f*Math.cos(j*Math.PI/2),Z=g*Math.sin(j*Math.PI/2)+v;for(let yt=0,rt=X.length;yt<rt;yt++){const wt=$(X[yt],ut[yt],Z);Tt(wt.x,wt.y,u+q)}for(let yt=0,rt=I.length;yt<rt;yt++){const wt=I[yt];ht=ct[yt];for(let zt=0,Jt=wt.length;zt<Jt;zt++){const D=$(wt[zt],ht[zt],Z);w?Tt(D.x,D.y+y[h-1].y,y[h-1].x+q):Tt(D.x,D.y,u+q)}}}it(),lt();function it(){const et=i.length/3;if(d){let j=0,q=K*j;for(let Z=0;Z<Wt;Z++){const yt=Lt[Z];Mt(yt[2]+q,yt[1]+q,yt[0]+q)}j=h+p*2,q=K*j;for(let Z=0;Z<Wt;Z++){const yt=Lt[Z];Mt(yt[0]+q,yt[1]+q,yt[2]+q)}}else{for(let j=0;j<Wt;j++){const q=Lt[j];Mt(q[2],q[1],q[0])}for(let j=0;j<Wt;j++){const q=Lt[j];Mt(q[0]+K*h,q[1]+K*h,q[2]+K*h)}}n.addGroup(et,i.length/3-et,0)}function lt(){const et=i.length/3;let j=0;bt(X,j),j+=X.length;for(let q=0,Z=I.length;q<Z;q++){const yt=I[q];bt(yt,j),j+=yt.length}n.addGroup(et,i.length/3-et,1)}function bt(et,j){let q=et.length;for(;--q>=0;){const Z=q;let yt=q-1;yt<0&&(yt=et.length-1);for(let rt=0,wt=h+p*2;rt<wt;rt++){const zt=K*rt,Jt=K*(rt+1),D=j+Z+zt,b=j+yt+zt,G=j+yt+Jt,Y=j+Z+Jt;Ut(D,b,G,Y)}}}function Tt(et,j,q){l.push(et),l.push(j),l.push(q)}function Mt(et,j,q){$t(et),$t(j),$t(q);const Z=i.length/3,yt=x.generateTopUV(n,i,Z-3,Z-2,Z-1);z(yt[0]),z(yt[1]),z(yt[2])}function Ut(et,j,q,Z){$t(et),$t(j),$t(Z),$t(j),$t(q),$t(Z);const yt=i.length/3,rt=x.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);z(rt[0]),z(rt[1]),z(rt[3]),z(rt[1]),z(rt[2]),z(rt[3])}function $t(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function z(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ca[i.type]().fromJSON(i)),new hi(n,t.options)}}const Hf={generateTopUV:function(o,t,e,n,i){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ft(s,r),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(o,t,e,n,i,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new ft(r,1-l),new ft(c,1-u),new ft(d,1-g),new ft(v,1-m)]:[new ft(a,1-l),new ft(h,1-u),new ft(f,1-g),new ft(p,1-m)]}};function Gf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yi extends rr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yi(t.radius,t.detail)}}class zc extends ce{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ve(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new _,d=new ft,f=new _,g=new _,v=new _;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*h*i,w=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*w,u.y=t[T].y,u.z=t[T].x*E,r.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const P=l[3*T+0]*w,R=l[3*T+1],S=l[3*T+0]*E;c.push(P,R,S)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const w=y+x*t.length,E=w,T=w+t.length,P=w+t.length+1,R=w+1;s.push(E,T,R),s.push(P,R,T)}this.setIndex(s),this.setAttribute("position",new It(r,3)),this.setAttribute("uv",new It(a,2)),this.setAttribute("normal",new It(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.points,t.segments,t.phiStart,t.phiLength)}}class Cs extends rr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cs(t.radius,t.detail)}}class Hn extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*d-r;for(let y=0;y<c;y++){const w=y*u-s;g.push(w,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const y=x+c*m,w=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;f.push(y,w,T),f.push(w,E,T)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hi extends ce{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new _,g=new ft;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,y=x,w=x+n+1,E=x+n+2,T=x+1;a.push(y,w,T),a.push(w,E,T)}}this.setIndex(a),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ss extends ce{constructor(t=new Cn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new It(i,3)),this.setAttribute("normal",new It(s,3)),this.setAttribute("uv",new It(r,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Fi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];Fi.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=Fi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],y=x[0]+u,w=x[1]+u,E=x[2]+u;n.push(y,w,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Vf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const r=e[t.shapes[i]];n.push(r)}return new Ss(n,t.curveSegments)}}function Vf(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){const i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}class pe extends ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new _,d=new _,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let w=0;m===0&&r===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(i+T*s)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(i+T*s)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(T+w,1-y),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=h[m][x+1],w=h[m][x],E=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&f.push(y,w,T),(m!==n-1||l<Math.PI)&&f.push(w,E,T)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tn extends ce{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new _,u=new _,d=new _;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Eo extends ce{constructor(t=new Uc(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new _,l=new _,c=new ft;let h=new _;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function v(){for(let y=0;y<e;y++)p(y);p(s===!1?e:0),x(),m()}function p(y){h=t.getPointAt(y/e,h);const w=r.normals[y],E=r.binormals[y];for(let T=0;T<=i;T++){const P=T/i*Math.PI*2,R=Math.sin(P),S=-Math.cos(P);l.x=S*w.x+R*E.x,l.y=S*w.y+R*E.y,l.z=S*w.z+R*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let w=1;w<=i;w++){const E=(i+1)*(y-1)+(w-1),T=(i+1)*y+(w-1),P=(i+1)*y+w,R=(i+1)*(y-1)+w;g.push(E,T,R),g.push(T,P,R)}}function x(){for(let y=0;y<=e;y++)for(let w=0;w<=i;w++)c.x=y/e,c.y=w/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Eo(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Et extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new O(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new O(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uc extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wf extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xa extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new O(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wd extends xa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new O(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new Pe,Ah=new _,Ch=new _;class Md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ph=new Pe,Ho=new _,Qa=new _;class Xf extends Md{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ho.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ho),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,n.coordinateSystem,n.reversedDepth)}}class Vn extends xa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _d extends id{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yf extends Md{constructor(){super(new _d(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qr extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bd extends xa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class qf extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Rh=new Pe;class Sd{constructor(t,e,n=0,i=1/0){this.ray=new or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(t,e=!0,n=[]){return dc(t,this,n,e),n.sort(Dh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)dc(t[i],this,n,e);return n.sort(Dh),n}}function Dh(o,t){return o.distance-t.distance}function dc(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)dc(s[r],t,e,!0)}}class Lh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $f extends Fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ih(o,t,e,n){const i=Zf(n);switch(e){case Xu:return o*t;case Sc:return o*t/i.components*i.byteLength;case Tc:return o*t/i.components*i.byteLength;case qu:return o*t*2/i.components*i.byteLength;case Ec:return o*t*2/i.components*i.byteLength;case Yu:return o*t*3/i.components*i.byteLength;case Jn:return o*t*4/i.components*i.byteLength;case Ac:return o*t*4/i.components*i.byteLength;case $r:case Zr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case jr:case Kr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(o,16)*Math.max(t,8)/4;case Dl:case Il:return Math.max(o,8)*Math.max(t,8)/2;case zl:case Fl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Ql:case tc:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(o/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zf(o){switch(o){case _i:case Hu:return{byteLength:1,components:1};case Zo:case Gu:case sr:return{byteLength:2,components:1};case _c:case bc:return{byteLength:2,components:4};case Ds:case Mc:case vi:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);function Td(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function jf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:op,batching_vertex:rp,begin_vertex:ap,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:yp,common:wp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:_p,displacementmap_pars_vertex:bp,displacementmap_vertex:Sp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Pp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Dp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Vp,envmap_vertex:Ip,fog_vertex:Up,fog_pars_vertex:zp,fog_fragment:Fp,fog_pars_fragment:Np,gradientmap_pars_fragment:Op,lightmap_pars_fragment:kp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:Yp,lights_phong_pars_fragment:qp,lights_physical_fragment:$p,lights_physical_pars_fragment:Zp,lights_fragment_begin:jp,lights_fragment_maps:Kp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:om,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:vm,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Im,shadowmap_vertex:Um,shadowmask_pars_fragment:zm,skinbase_vertex:Fm,skinning_pars_vertex:Nm,skinning_vertex:Om,skinnormal_vertex:km,specularmap_fragment:Bm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:Ym,uv_pars_vertex:qm,uv_vertex:$m,worldpos_vertex:Zm,background_vert:jm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:og,equirect_vert:rg,equirect_frag:ag,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:xg,meshphong_frag:yg,meshphysical_vert:wg,meshphysical_frag:Mg,meshtoon_vert:_g,meshtoon_frag:bg,points_vert:Sg,points_frag:Tg,shadow_vert:Eg,shadow_frag:Ag,sprite_vert:Cg,sprite_frag:Pg},Nt={common:{diffuse:{value:new O(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new O(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new O(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new O(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},pi={basic:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new O(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new O(0)},specular:{value:new O(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Tn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new O(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Tn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new O(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Tn([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Tn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Tn([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Tn([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Tn([Nt.common,Nt.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Tn([Nt.lights,Nt.fog,{color:{value:new O(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};pi.physical={uniforms:Tn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new O(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new O(0)},specularColor:{value:new O(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Fr={r:0,b:0,g:0},vs=new Pn,Rg=new Pe;function Dg(o,t,e,n,i,s,r){const a=new O(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function v(y){let w=!1;const E=g(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),w=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function p(y,w){const E=g(w);E&&(E.isCubeTexture||E.mapping===ma)?(h===void 0&&(h=new U(new _e(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:bo(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(w.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(vs)),h.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ue,(u!==E||d!==E.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new U(new Hn(2,2),new Mn({name:"BackgroundMaterial",uniforms:bo(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,w){y.getRGB(Fr,ed(o)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,w,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),l=w,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:p,dispose:x}}function Lg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(M,I,F,N,W){let X=!1;const $=u(N,F,I);s!==$&&(s=$,c(s.object)),X=f(M,N,F,W),X&&g(M,N,F,W),W!==null&&t.update(W,o.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,w(M,I,F,N),W!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return o.createVertexArray()}function c(M){return o.bindVertexArray(M)}function h(M){return o.deleteVertexArray(M)}function u(M,I,F){const N=F.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let X=W[I.id];X===void 0&&(X={},W[I.id]=X);let $=X[N];return $===void 0&&($=d(l()),X[N]=$),$}function d(M){const I=[],F=[],N=[];for(let W=0;W<e;W++)I[W]=0,F[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,I,F,N){const W=s.attributes,X=I.attributes;let $=0;const K=F.getAttributes();for(const k in K)if(K[k].location>=0){const ct=W[k];let ht=X[k];if(ht===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ct===void 0||ct.attribute!==ht||ht&&ct.data!==ht.data)return!0;$++}return s.attributesNum!==$||s.index!==N}function g(M,I,F,N){const W={},X=I.attributes;let $=0;const K=F.getAttributes();for(const k in K)if(K[k].location>=0){let ct=X[k];ct===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));const ht={};ht.attribute=ct,ct&&ct.data&&(ht.data=ct.data),W[k]=ht,$++}s.attributes=W,s.attributesNum=$,s.index=N}function v(){const M=s.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){const F=s.newAttributes,N=s.enabledAttributes,W=s.attributeDivisors;F[M]=1,N[M]===0&&(o.enableVertexAttribArray(M),N[M]=1),W[M]!==I&&(o.vertexAttribDivisor(M,I),W[M]=I)}function x(){const M=s.newAttributes,I=s.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==M[F]&&(o.disableVertexAttribArray(F),I[F]=0)}function y(M,I,F,N,W,X,$){$===!0?o.vertexAttribIPointer(M,I,F,W,X):o.vertexAttribPointer(M,I,F,N,W,X)}function w(M,I,F,N){v();const W=N.attributes,X=F.getAttributes(),$=I.defaultAttributeValues;for(const K in X){const k=X[K];if(k.location>=0){let ut=W[K];if(ut===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){const ct=ut.normalized,ht=ut.itemSize,Ht=t.get(ut);if(Ht===void 0)continue;const Lt=Ht.buffer,Wt=Ht.type,jt=Ht.bytesPerElement,it=Wt===o.INT||Wt===o.UNSIGNED_INT||ut.gpuType===Mc;if(ut.isInterleavedBufferAttribute){const lt=ut.data,bt=lt.stride,Tt=ut.offset;if(lt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<k.locationSize;Mt++)m(k.location+Mt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)p(k.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,Lt);for(let Mt=0;Mt<k.locationSize;Mt++)y(k.location+Mt,ht/k.locationSize,Wt,ct,bt*jt,(Tt+ht/k.locationSize*Mt)*jt,it)}else{if(ut.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt);o.bindBuffer(o.ARRAY_BUFFER,Lt);for(let lt=0;lt<k.locationSize;lt++)y(k.location+lt,ht/k.locationSize,Wt,ct,ht*jt,ht/k.locationSize*lt*jt,it)}}else if($!==void 0){const ct=$[K];if(ct!==void 0)switch(ct.length){case 2:o.vertexAttrib2fv(k.location,ct);break;case 3:o.vertexAttrib3fv(k.location,ct);break;case 4:o.vertexAttrib4fv(k.location,ct);break;default:o.vertexAttrib1fv(k.location,ct)}}}}x()}function E(){R();for(const M in n){const I=n[M];for(const F in I){const N=I[F];for(const W in N)h(N[W].object),delete N[W];delete I[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const F in I){const N=I[F];for(const W in N)h(N[W].object),delete N[W];delete I[F]}delete n[M.id]}function P(M){for(const I in n){const F=n[I];if(F[M.id]===void 0)continue;const N=F[M.id];for(const W in N)h(N[W].object),delete N[W];delete F[M.id]}}function R(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Ig(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ug(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==Jn&&n.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const R=P===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==_i&&n.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vi&&!R)}function l(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),p=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:E,maxSamples:T}}function zg(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Ii,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=o.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const x=s?0:n,y=x*4;let w=m.clippingState||null;l.value=w,w=h(g,d,y,f);for(let E=0;E!==y;++E)w[E]=e[E];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,w=f;y!==v;++y,w+=4)r.copy(u[y]).applyMatrix4(x,a),r.normal.toArray(p,w),p[w+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Fg(o){let t=new WeakMap;function e(r,a){return a===Cl?r.mapping=wo:a===Pl&&(r.mapping=Mo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Cl||a===Pl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new rf(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const co=4,Uh=[.125,.215,.35,.446,.526,.582],_s=20,tl=new _d,zh=new O;let el=null,nl=0,il=0,sl=!1;const ws=(1+Math.sqrt(5))/2,oo=1/ws,Fh=[new _(-ws,oo,0),new _(ws,oo,0),new _(-oo,0,ws),new _(oo,0,ws),new _(0,ws,-oo),new _(0,ws,oo),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],Ng=new _;class Nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=Ng}=s;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wo||t.mapping===Mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:sr,format:Jn,colorSpace:_o,depthBuffer:!1},i=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=kg(s,t,e)}return i}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,i,s){const l=new En(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zh),u.toneMapping=ls,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Ce({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),p=new U(new _e,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(zh),m=!0);for(let y=0;y<6;y++){const w=y%3;w===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):w===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const E=this._cubeSize;Nr(i,w*E,y>2?E:0,E,E),u.setRenderTarget(i),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===wo||t.mapping===Mo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new U(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fh[(i-s-1)%Fh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new U(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_s-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):_s;p>_s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_s}`);const m=[];let x=0;for(let P=0;P<_s;++P){const R=P/v,S=Math.exp(-R*R/2);m.push(S),P===0?x+=S:P<p&&(x+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const w=this._sizeLods[i],E=3*w*(i>y-co?i-y+co:0),T=4*(this._cubeSize-w);Nr(e,E,T,3*w,2*w),l.setRenderTarget(e),l.render(u,tl)}}function Og(o){const t=[],e=[],n=[];let i=o;const s=o-co+1+Uh.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-co?l=Uh[r-o+co-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,R=T>2?0:-1,S=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];x.set(S,v*g*T),y.set(d,p*g*T);const M=[T,T,T,T,T,T];w.set(M,m*g*T)}const E=new ce;E.setAttribute("position",new we(x,v)),E.setAttribute("uv",new we(y,p)),E.setAttribute("faceIndex",new we(w,m)),t.push(E),i>co&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(o,t,e){const n=new Ls(o,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function kg(o,t,e){const n=new Float32Array(_s),i=new _(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function kh(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Bh(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Bg(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Cl||l===Pl,h=l===wo||l===Mo;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nh(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Nh(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Hg(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Qo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gg(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,w=x.length;y<w;y+=3){const E=x[y+0],T=x[y+1],P=x[y+2];d.push(E,T,T,P,P,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,w=x.length/3-1;y<w;y+=3){const E=y+0,T=y+1,P=y+2;d.push(E,T,T,P,P,E)}}else return;const p=new(ju(d)?td:Qu)(d,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vg(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wg(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xg(o,t,e){const n=new WeakMap,i=new Ne;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;g===!0&&(w=1),v===!0&&(w=2),p===!0&&(w=3);let E=a.attributes.position.count*w,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const P=new Float32Array(E*T*4*u),R=new Ku(P,E,T,u);R.type=vi,R.needsUpdate=!0;const S=w*4;for(let I=0;I<u;I++){const F=m[I],N=x[I],W=y[I],X=E*T*4*I;for(let $=0;$<F.count;$++){const K=$*S;g===!0&&(i.fromBufferAttribute(F,$),P[X+K+0]=i.x,P[X+K+1]=i.y,P[X+K+2]=i.z,P[X+K+3]=0),v===!0&&(i.fromBufferAttribute(N,$),P[X+K+4]=i.x,P[X+K+5]=i.y,P[X+K+6]=i.z,P[X+K+7]=0),p===!0&&(i.fromBufferAttribute(W,$),P[X+K+8]=i.x,P[X+K+9]=i.y,P[X+K+10]=i.z,P[X+K+11]=W.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ft(E,T)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Yg(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Ed=new wn,Hh=new cd(1,1),Ad=new Ku,Cd=new V0,Pd=new sd,Gh=[],Vh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function Po(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Gh[i];if(s===void 0&&(s=new Float32Array(i),Gh[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function ln(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function cn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ya(o,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function qg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function $g(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;o.uniform2fv(this.addr,t),cn(e,t)}}function Zg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;o.uniform3fv(this.addr,t),cn(e,t)}}function jg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;o.uniform4fv(this.addr,t),cn(e,t)}}function Kg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Yh.set(n),o.uniformMatrix2fv(this.addr,!1,Yh),cn(e,n)}}function Jg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Xh.set(n),o.uniformMatrix3fv(this.addr,!1,Xh),cn(e,n)}}function Qg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Wh.set(n),o.uniformMatrix4fv(this.addr,!1,Wh),cn(e,n)}}function t1(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function e1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;o.uniform2iv(this.addr,t),cn(e,t)}}function n1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;o.uniform3iv(this.addr,t),cn(e,t)}}function i1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;o.uniform4iv(this.addr,t),cn(e,t)}}function s1(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function o1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;o.uniform2uiv(this.addr,t),cn(e,t)}}function r1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;o.uniform3uiv(this.addr,t),cn(e,t)}}function a1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;o.uniform4uiv(this.addr,t),cn(e,t)}}function l1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Hh.compareFunction=Zu,s=Hh):s=Ed,e.setTexture2D(t||s,i)}function c1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Cd,i)}function h1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Pd,i)}function u1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ad,i)}function d1(o){switch(o){case 5126:return qg;case 35664:return $g;case 35665:return Zg;case 35666:return jg;case 35674:return Kg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return o1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(o,t){o.uniform1fv(this.addr,t)}function p1(o,t){const e=Po(t,this.size,2);o.uniform2fv(this.addr,e)}function m1(o,t){const e=Po(t,this.size,3);o.uniform3fv(this.addr,e)}function g1(o,t){const e=Po(t,this.size,4);o.uniform4fv(this.addr,e)}function v1(o,t){const e=Po(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function x1(o,t){const e=Po(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function y1(o,t){const e=Po(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function w1(o,t){o.uniform1iv(this.addr,t)}function M1(o,t){o.uniform2iv(this.addr,t)}function _1(o,t){o.uniform3iv(this.addr,t)}function b1(o,t){o.uniform4iv(this.addr,t)}function S1(o,t){o.uniform1uiv(this.addr,t)}function T1(o,t){o.uniform2uiv(this.addr,t)}function E1(o,t){o.uniform3uiv(this.addr,t)}function A1(o,t){o.uniform4uiv(this.addr,t)}function C1(o,t,e){const n=this.cache,i=t.length,s=ya(e,i);ln(n,s)||(o.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Ed,s[r])}function P1(o,t,e){const n=this.cache,i=t.length,s=ya(e,i);ln(n,s)||(o.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Cd,s[r])}function R1(o,t,e){const n=this.cache,i=t.length,s=ya(e,i);ln(n,s)||(o.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Pd,s[r])}function D1(o,t,e){const n=this.cache,i=t.length,s=ya(e,i);ln(n,s)||(o.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ad,s[r])}function L1(o){switch(o){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return v1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return w1;case 35667:case 35671:return M1;case 35668:case 35672:return _1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return T1;case 36295:return E1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return D1}}class I1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}}class U1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}}class z1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function qh(o,t){o.seq.push(t),o.map[t.id]=t}function F1(o,t,e){const n=o.name,i=n.length;for(ol.lastIndex=0;;){const s=ol.exec(n),r=ol.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){qh(e,c===void 0?new I1(a,o,t):new U1(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new z1(a),qh(e,u)),e=u}}}class ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);F1(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function $h(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const N1=37297;let O1=0;function k1(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Zh=new me;function B1(o){Ae._getMatrix(Zh,Ae.workingColorSpace,o);const t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(o)){case na:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function jh(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+k1(o.getShaderSource(t),a)}else return s}function H1(o,t){const e=B1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G1(o,t){let e;switch(t){case v0:e="Linear";break;case x0:e="Reinhard";break;case y0:e="Cineon";break;case wc:e="ACESFilmic";break;case M0:e="AgX";break;case _0:e="Neutral";break;case w0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new _;function V1(){Ae.getLuminanceCoefficients(Or);const o=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function X1(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y1(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Wo(o){return o!==""}function Kh(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(o){return o.replace(q1,Z1)}const $1=new Map;function Z1(o,t){let e=ge[t];if(e===void 0){const n=$1.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}const j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(o){return o.replace(j1,K1)}function K1(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tu(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Q1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wo:case Mo:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t2(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Mo&&(t="ENVMAP_MODE_REFRACTION"),t}function e2(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function n2(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function i2(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=J1(e),c=Q1(e),h=t2(e),u=e2(e),d=n2(e),f=W1(e),g=X1(s),v=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?ge.tonemapping_pars_fragment:"",e.toneMapping!==ls?G1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,H1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),r=fc(r),r=Kh(r,e),r=Jh(r,e),a=fc(a),a=Kh(a,e),a=Jh(a,e),r=Qh(r),a=Qh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+r,w=x+m+a,E=$h(i,i.VERTEX_SHADER,y),T=$h(i,i.FRAGMENT_SHADER,w);i.attachShader(v,E),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function P(I){if(o.debug.checkShaderErrors){const F=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(E)||"",W=i.getShaderInfoLog(T)||"",X=F.trim(),$=N.trim(),K=W.trim();let k=!0,ut=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,E,T);else{const ct=jh(i,E,"vertex"),ht=jh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ct+`
`+ht)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||K==="")&&(ut=!1);ut&&(I.diagnostics={runnable:k,programLog:X,vertexShader:{log:$,prefix:p},fragmentShader:{log:K,prefix:m}})}i.deleteShader(E),i.deleteShader(T),R=new ta(i,v),S=Y1(i,v)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,N1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let s2=0;class o2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new r2(t),e.set(t,n)),n}}class r2{constructor(t){this.id=s2++,this.code=t,this.usedTimes=0}}function a2(o,t,e,n,i,s,r){const a=new Pc,l=new o2,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,I,F,N){const W=F.fog,X=N.geometry,$=S.isMeshStandardMaterial?F.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),k=K&&K.mapping===ma?K.image.height:null,ut=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=ct!==void 0?ct.length:0;let Ht=0;X.morphAttributes.position!==void 0&&(Ht=1),X.morphAttributes.normal!==void 0&&(Ht=2),X.morphAttributes.color!==void 0&&(Ht=3);let Lt,Wt,jt,it;if(ut){const Se=pi[ut];Lt=Se.vertexShader,Wt=Se.fragmentShader}else Lt=S.vertexShader,Wt=S.fragmentShader,l.update(S),jt=l.getVertexShaderID(S),it=l.getFragmentShaderID(S);const lt=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Ut=!!S.map,$t=!!S.matcap,z=!!K,et=!!S.aoMap,j=!!S.lightMap,q=!!S.bumpMap,Z=!!S.normalMap,yt=!!S.displacementMap,rt=!!S.emissiveMap,wt=!!S.metalnessMap,zt=!!S.roughnessMap,Jt=S.anisotropy>0,D=S.clearcoat>0,b=S.dispersion>0,G=S.iridescence>0,Y=S.sheen>0,at=S.transmission>0,J=Jt&&!!S.anisotropyMap,Ot=D&&!!S.clearcoatMap,vt=D&&!!S.clearcoatNormalMap,kt=D&&!!S.clearcoatRoughnessMap,Ft=G&&!!S.iridescenceMap,mt=G&&!!S.iridescenceThicknessMap,Ct=Y&&!!S.sheenColorMap,te=Y&&!!S.sheenRoughnessMap,Vt=!!S.specularMap,At=!!S.specularColorMap,ne=!!S.specularIntensityMap,A=at&&!!S.transmissionMap,L=at&&!!S.thicknessMap,B=!!S.gradientMap,xt=!!S.alphaMap,st=S.alphaTest>0,ot=!!S.alphaHash,Bt=!!S.extensions;let Qt=ls;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Qt=o.toneMapping);const Le={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:Lt,fragmentShader:Wt,defines:S.defines,customVertexShaderID:jt,customFragmentShaderID:it,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_o,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:$t,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:j,bumpMap:q,normalMap:Z,displacementMap:d&&yt,emissiveMap:rt,normalMapObjectSpace:Z&&S.normalMapType===T0,normalMapTangentSpace:Z&&S.normalMapType===$u,metalnessMap:wt,roughnessMap:zt,anisotropy:Jt,anisotropyMap:J,clearcoat:D,clearcoatMap:Ot,clearcoatNormalMap:vt,clearcoatRoughnessMap:kt,dispersion:b,iridescence:G,iridescenceMap:Ft,iridescenceThicknessMap:mt,sheen:Y,sheenColorMap:Ct,sheenRoughnessMap:te,specularMap:Vt,specularColorMap:At,specularIntensityMap:ne,transmission:at,transmissionMap:A,thicknessMap:L,gradientMap:B,opaque:S.transparent===!1&&S.blending===ci&&S.alphaToCoverage===!1,alphaMap:xt,alphaTest:st,alphaHash:ot,combine:S.combine,mapUv:Ut&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:j&&v(S.lightMap.channel),bumpMapUv:q&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:rt&&v(S.emissiveMap.channel),metalnessMapUv:wt&&v(S.metalnessMap.channel),roughnessMapUv:zt&&v(S.roughnessMap.channel),anisotropyMapUv:J&&v(S.anisotropyMap.channel),clearcoatMapUv:Ot&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:te&&v(S.sheenRoughnessMap.channel),specularMapUv:Vt&&v(S.specularMap.channel),specularColorMapUv:At&&v(S.specularColorMap.channel),specularIntensityMapUv:ne&&v(S.specularIntensityMap.channel),transmissionMapUv:A&&v(S.transmissionMap.channel),thicknessMapUv:L&&v(S.thicknessMap.channel),alphaMapUv:xt&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||Jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Ut||xt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===Ue,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===Ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(o.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function w(S){const M=g[S.type];let I;if(M){const F=pi[M];I=nd.clone(F.uniforms)}else I=S.uniforms;return I}function E(S,M){let I;for(let F=0,N=h.length;F<N;F++){const W=h[F];if(W.cacheKey===M){I=W,++I.usedTimes;break}}return I===void 0&&(I=new i2(o,M,S,s),h.push(I)),I}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:R}}function l2(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function c2(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function eu(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function nu(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,p){let m=o[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},o[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||c2),n.length>1&&n.sort(d||eu),i.length>1&&i.sort(d||eu)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function h2(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new nu,o.set(n,[r])):i>=s.length?(r=new nu,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function u2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new _,color:new O};break;case"SpotLight":e={position:new _,direction:new _,color:new O,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new O,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new O,groundColor:new O};break;case"RectAreaLight":e={color:new O,position:new _,halfWidth:new _,halfHeight:new _};break}return o[t.id]=e,e}}}function d2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let f2=0;function p2(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function m2(o){const t=new u2,e=d2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);const i=new _,s=new Pe,r=new Pe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,y=0,w=0,E=0,T=0,P=0;c.sort(p2);for(let S=0,M=c.length;S<M;S++){const I=c[S],F=I.color,N=I.intensity,W=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],N);P++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=$,f++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(F).multiplyScalar(N),$.distance=W,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[v]=$;const K=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,K.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,I.castShadow){const k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=X,w++}v++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(F).multiplyScalar(N),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=$,p++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const K=I.shadow,k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(N),$.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=$,m++}}p>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==w||R.numSpotMaps!==E||R.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=w+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=w,R.numSpotMaps=E,R.numLightProbes=P,n.version=f2++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),u++}else if(y.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const w=n.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function iu(o){const t=new m2(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function g2(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new iu(o),t.set(i,[a])):s>=r.length?(a=new iu(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const v2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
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
}`;function y2(o,t,e){let n=new Rc;const i=new ft,s=new ft,r=new Ne,a=new uc({depthPacking:oc}),l=new Wf,c={},h=e.maxTextureSize,u={[cs]:yn,[yn]:cs,[he]:he},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:v2,fragmentShader:x2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ce;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let m=this.type;this.render=function(T,P,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=o.getRenderTarget(),M=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),F=o.state;F.setBlending(as),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=m!==Di&&this.type===Di,W=m===Di&&this.type!==Di;for(let X=0,$=T.length;X<$;X++){const K=T[X],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ut=k.getFrameExtents();if(i.multiply(ut),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ut.x),i.x=s.x*ut.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ut.y),i.y=s.y*ut.y,k.mapSize.y=s.y)),k.map===null||N===!0||W===!0){const ht=this.type!==Di?{minFilter:Gn,magFilter:Gn}:{};k.map!==null&&k.map.dispose(),k.map=new Ls(i.x,i.y,ht),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const ct=k.getViewportCount();for(let ht=0;ht<ct;ht++){const Ht=k.getViewport(ht);r.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),F.viewport(r),k.updateMatrices(K,ht),n=k.getFrustum(),w(P,R,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Di&&x(k,R),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,o.setRenderTarget(S,M,I)};function x(T,P){const R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ls(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(P,null,R,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(P,null,R,f,v,null)}function y(T,P,R,S){let M=null;const I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?l:a,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=M.uuid,N=P.uuid;let W=c[F];W===void 0&&(W={},c[F]=W);let X=W[N];X===void 0&&(X=M.clone(),W[N]=X,P.addEventListener("dispose",E)),M=X}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Di?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=o.properties.get(M);F.light=R}return M}function w(T,P,R,S,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const N=t.update(T),W=T.material;if(Array.isArray(W)){const X=N.groups;for(let $=0,K=X.length;$<K;$++){const k=X[$],ut=W[k.materialIndex];if(ut&&ut.visible){const ct=y(T,ut,S,M);T.onBeforeShadow(o,T,P,R,N,ct,k),o.renderBufferDirect(R,null,N,ct,T,k),T.onAfterShadow(o,T,P,R,N,ct,k)}}}else if(W.visible){const X=y(T,W,S,M);T.onBeforeShadow(o,T,P,R,N,X,null),o.renderBufferDirect(R,null,N,X,T,null),T.onAfterShadow(o,T,P,R,N,X,null)}}const F=T.children;for(let N=0,W=F.length;N<W;N++)w(F[N],P,R,S,M)}function E(T){T.target.removeEventListener("dispose",E);for(const R in c){const S=c[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const w2={[Ml]:_l,[bl]:El,[Sl]:Al,[yo]:Tl,[_l]:Ml,[El]:bl,[Al]:Sl,[Tl]:yo};function M2(o,t){function e(){let A=!1;const L=new Ne;let B=null;const xt=new Ne(0,0,0,0);return{setMask:function(st){B!==st&&!A&&(o.colorMask(st,st,st,st),B=st)},setLocked:function(st){A=st},setClear:function(st,ot,Bt,Qt,Le){Le===!0&&(st*=Qt,ot*=Qt,Bt*=Qt),L.set(st,ot,Bt,Qt),xt.equals(L)===!1&&(o.clearColor(st,ot,Bt,Qt),xt.copy(L))},reset:function(){A=!1,B=null,xt.set(-1,0,0,0)}}}function n(){let A=!1,L=!1,B=null,xt=null,st=null;return{setReversed:function(ot){if(L!==ot){const Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),L=ot;const Qt=st;st=null,this.setClear(Qt)}},getReversed:function(){return L},setTest:function(ot){ot?lt(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(ot){B!==ot&&!A&&(o.depthMask(ot),B=ot)},setFunc:function(ot){if(L&&(ot=w2[ot]),xt!==ot){switch(ot){case Ml:o.depthFunc(o.NEVER);break;case _l:o.depthFunc(o.ALWAYS);break;case bl:o.depthFunc(o.LESS);break;case yo:o.depthFunc(o.LEQUAL);break;case Sl:o.depthFunc(o.EQUAL);break;case Tl:o.depthFunc(o.GEQUAL);break;case El:o.depthFunc(o.GREATER);break;case Al:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=ot}},setLocked:function(ot){A=ot},setClear:function(ot){st!==ot&&(L&&(ot=1-ot),o.clearDepth(ot),st=ot)},reset:function(){A=!1,B=null,xt=null,st=null,L=!1}}}function i(){let A=!1,L=null,B=null,xt=null,st=null,ot=null,Bt=null,Qt=null,Le=null;return{setTest:function(Se){A||(Se?lt(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Se){L!==Se&&!A&&(o.stencilMask(Se),L=Se)},setFunc:function(Se,ti,Wn){(B!==Se||xt!==ti||st!==Wn)&&(o.stencilFunc(Se,ti,Wn),B=Se,xt=ti,st=Wn)},setOp:function(Se,ti,Wn){(ot!==Se||Bt!==ti||Qt!==Wn)&&(o.stencilOp(Se,ti,Wn),ot=Se,Bt=ti,Qt=Wn)},setLocked:function(Se){A=Se},setClear:function(Se){Le!==Se&&(o.clearStencil(Se),Le=Se)},reset:function(){A=!1,L=null,B=null,xt=null,st=null,ot=null,Bt=null,Qt=null,Le=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,y=null,w=null,E=null,T=null,P=new O(0,0,0),R=0,S=!1,M=null,I=null,F=null,N=null,W=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,K=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=K>=2);let ut=null,ct={};const ht=o.getParameter(o.SCISSOR_BOX),Ht=o.getParameter(o.VIEWPORT),Lt=new Ne().fromArray(ht),Wt=new Ne().fromArray(Ht);function jt(A,L,B,xt){const st=new Uint8Array(4),ot=o.createTexture();o.bindTexture(A,ot),o.texParameteri(A,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(A,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Bt=0;Bt<B;Bt++)A===o.TEXTURE_3D||A===o.TEXTURE_2D_ARRAY?o.texImage3D(L,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,st):o.texImage2D(L+Bt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,st);return ot}const it={};it[o.TEXTURE_2D]=jt(o.TEXTURE_2D,o.TEXTURE_2D,1),it[o.TEXTURE_CUBE_MAP]=jt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[o.TEXTURE_2D_ARRAY]=jt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),it[o.TEXTURE_3D]=jt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),lt(o.DEPTH_TEST),r.setFunc(yo),q(!1),Z(Wc),lt(o.CULL_FACE),et(as);function lt(A){h[A]!==!0&&(o.enable(A),h[A]=!0)}function bt(A){h[A]!==!1&&(o.disable(A),h[A]=!1)}function Tt(A,L){return u[A]!==L?(o.bindFramebuffer(A,L),u[A]=L,A===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=L),A===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=L),!0):!1}function Mt(A,L){let B=f,xt=!1;if(A){B=d.get(L),B===void 0&&(B=[],d.set(L,B));const st=A.textures;if(B.length!==st.length||B[0]!==o.COLOR_ATTACHMENT0){for(let ot=0,Bt=st.length;ot<Bt;ot++)B[ot]=o.COLOR_ATTACHMENT0+ot;B.length=st.length,xt=!0}}else B[0]!==o.BACK&&(B[0]=o.BACK,xt=!0);xt&&o.drawBuffers(B)}function Ut(A){return g!==A?(o.useProgram(A),g=A,!0):!1}const $t={[Ms]:o.FUNC_ADD,[Jd]:o.FUNC_SUBTRACT,[Qd]:o.FUNC_REVERSE_SUBTRACT};$t[t0]=o.MIN,$t[e0]=o.MAX;const z={[n0]:o.ZERO,[i0]:o.ONE,[s0]:o.SRC_COLOR,[yl]:o.SRC_ALPHA,[h0]:o.SRC_ALPHA_SATURATE,[l0]:o.DST_COLOR,[r0]:o.DST_ALPHA,[o0]:o.ONE_MINUS_SRC_COLOR,[wl]:o.ONE_MINUS_SRC_ALPHA,[c0]:o.ONE_MINUS_DST_COLOR,[a0]:o.ONE_MINUS_DST_ALPHA,[u0]:o.CONSTANT_COLOR,[d0]:o.ONE_MINUS_CONSTANT_COLOR,[f0]:o.CONSTANT_ALPHA,[p0]:o.ONE_MINUS_CONSTANT_ALPHA};function et(A,L,B,xt,st,ot,Bt,Qt,Le,Se){if(A===as){v===!0&&(bt(o.BLEND),v=!1);return}if(v===!1&&(lt(o.BLEND),v=!0),A!==Kd){if(A!==p||Se!==S){if((m!==Ms||w!==Ms)&&(o.blendEquation(o.FUNC_ADD),m=Ms,w=Ms),Se)switch(A){case ci:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case De:o.blendFunc(o.ONE,o.ONE);break;case Xc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yc:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case ci:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case De:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}x=null,y=null,E=null,T=null,P.set(0,0,0),R=0,p=A,S=Se}return}st=st||L,ot=ot||B,Bt=Bt||xt,(L!==m||st!==w)&&(o.blendEquationSeparate($t[L],$t[st]),m=L,w=st),(B!==x||xt!==y||ot!==E||Bt!==T)&&(o.blendFuncSeparate(z[B],z[xt],z[ot],z[Bt]),x=B,y=xt,E=ot,T=Bt),(Qt.equals(P)===!1||Le!==R)&&(o.blendColor(Qt.r,Qt.g,Qt.b,Le),P.copy(Qt),R=Le),p=A,S=!1}function j(A,L){A.side===he?bt(o.CULL_FACE):lt(o.CULL_FACE);let B=A.side===yn;L&&(B=!B),q(B),A.blending===ci&&A.transparent===!1?et(as):et(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),s.setMask(A.colorWrite);const xt=A.stencilWrite;a.setTest(xt),xt&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),rt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function q(A){M!==A&&(A?o.frontFace(o.CW):o.frontFace(o.CCW),M=A)}function Z(A){A!==Zd?(lt(o.CULL_FACE),A!==I&&(A===Wc?o.cullFace(o.BACK):A===jd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),I=A}function yt(A){A!==F&&($&&o.lineWidth(A),F=A)}function rt(A,L,B){A?(lt(o.POLYGON_OFFSET_FILL),(N!==L||W!==B)&&(o.polygonOffset(L,B),N=L,W=B)):bt(o.POLYGON_OFFSET_FILL)}function wt(A){A?lt(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function zt(A){A===void 0&&(A=o.TEXTURE0+X-1),ut!==A&&(o.activeTexture(A),ut=A)}function Jt(A,L,B){B===void 0&&(ut===null?B=o.TEXTURE0+X-1:B=ut);let xt=ct[B];xt===void 0&&(xt={type:void 0,texture:void 0},ct[B]=xt),(xt.type!==A||xt.texture!==L)&&(ut!==B&&(o.activeTexture(B),ut=B),o.bindTexture(A,L||it[A]),xt.type=A,xt.texture=L)}function D(){const A=ct[ut];A!==void 0&&A.type!==void 0&&(o.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function G(){try{o.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Y(){try{o.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function at(){try{o.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{o.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ot(){try{o.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function vt(){try{o.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function kt(){try{o.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ft(){try{o.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function mt(){try{o.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ct(A){Lt.equals(A)===!1&&(o.scissor(A.x,A.y,A.z,A.w),Lt.copy(A))}function te(A){Wt.equals(A)===!1&&(o.viewport(A.x,A.y,A.z,A.w),Wt.copy(A))}function Vt(A,L){let B=c.get(L);B===void 0&&(B=new WeakMap,c.set(L,B));let xt=B.get(A);xt===void 0&&(xt=o.getUniformBlockIndex(L,A.name),B.set(A,xt))}function At(A,L){const xt=c.get(L).get(A);l.get(L)!==xt&&(o.uniformBlockBinding(L,xt,A.__bindingPointIndex),l.set(L,xt))}function ne(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ut=null,ct={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,y=null,w=null,E=null,T=null,P=new O(0,0,0),R=0,S=!1,M=null,I=null,F=null,N=null,W=null,Lt.set(0,0,o.canvas.width,o.canvas.height),Wt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:lt,disable:bt,bindFramebuffer:Tt,drawBuffers:Mt,useProgram:Ut,setBlending:et,setMaterial:j,setFlipSided:q,setCullFace:Z,setLineWidth:yt,setPolygonOffset:rt,setScissorTest:wt,activeTexture:zt,bindTexture:Jt,unbindTexture:D,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Ft,texImage3D:mt,updateUBOMapping:Vt,uniformBlockBinding:At,texStorage2D:vt,texStorage3D:kt,texSubImage2D:Y,texSubImage3D:at,compressedTexSubImage2D:J,compressedTexSubImage3D:Ot,scissor:Ct,viewport:te,reset:ne}}function _2(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return f?new OffscreenCanvas(D,b):sa("canvas")}function v(D,b,G){let Y=1;const at=Jt(D);if((at.width>G||at.height>G)&&(Y=G/Math.max(at.width,at.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(Y*at.width),Ot=Math.floor(Y*at.height);u===void 0&&(u=g(J,Ot));const vt=b?g(J,Ot):u;return vt.width=J,vt.height=Ot,vt.getContext("2d").drawImage(D,0,0,J,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+J+"x"+Ot+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){o.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(D,b,G,Y,at=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=b;if(b===o.RED&&(G===o.FLOAT&&(J=o.R32F),G===o.HALF_FLOAT&&(J=o.R16F),G===o.UNSIGNED_BYTE&&(J=o.R8)),b===o.RED_INTEGER&&(G===o.UNSIGNED_BYTE&&(J=o.R8UI),G===o.UNSIGNED_SHORT&&(J=o.R16UI),G===o.UNSIGNED_INT&&(J=o.R32UI),G===o.BYTE&&(J=o.R8I),G===o.SHORT&&(J=o.R16I),G===o.INT&&(J=o.R32I)),b===o.RG&&(G===o.FLOAT&&(J=o.RG32F),G===o.HALF_FLOAT&&(J=o.RG16F),G===o.UNSIGNED_BYTE&&(J=o.RG8)),b===o.RG_INTEGER&&(G===o.UNSIGNED_BYTE&&(J=o.RG8UI),G===o.UNSIGNED_SHORT&&(J=o.RG16UI),G===o.UNSIGNED_INT&&(J=o.RG32UI),G===o.BYTE&&(J=o.RG8I),G===o.SHORT&&(J=o.RG16I),G===o.INT&&(J=o.RG32I)),b===o.RGB_INTEGER&&(G===o.UNSIGNED_BYTE&&(J=o.RGB8UI),G===o.UNSIGNED_SHORT&&(J=o.RGB16UI),G===o.UNSIGNED_INT&&(J=o.RGB32UI),G===o.BYTE&&(J=o.RGB8I),G===o.SHORT&&(J=o.RGB16I),G===o.INT&&(J=o.RGB32I)),b===o.RGBA_INTEGER&&(G===o.UNSIGNED_BYTE&&(J=o.RGBA8UI),G===o.UNSIGNED_SHORT&&(J=o.RGBA16UI),G===o.UNSIGNED_INT&&(J=o.RGBA32UI),G===o.BYTE&&(J=o.RGBA8I),G===o.SHORT&&(J=o.RGBA16I),G===o.INT&&(J=o.RGBA32I)),b===o.RGB&&(G===o.UNSIGNED_INT_5_9_9_9_REV&&(J=o.RGB9_E5),G===o.UNSIGNED_INT_10F_11F_11F_REV&&(J=o.R11F_G11F_B10F)),b===o.RGBA){const Ot=at?na:Ae.getTransfer(Y);G===o.FLOAT&&(J=o.RGBA32F),G===o.HALF_FLOAT&&(J=o.RGBA16F),G===o.UNSIGNED_BYTE&&(J=Ot===Ue?o.SRGB8_ALPHA8:o.RGBA8),G===o.UNSIGNED_SHORT_4_4_4_4&&(J=o.RGBA4),G===o.UNSIGNED_SHORT_5_5_5_1&&(J=o.RGB5_A1)}return(J===o.R16F||J===o.R32F||J===o.RG16F||J===o.RG32F||J===o.RGBA16F||J===o.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function w(D,b){let G;return D?b===null||b===Ds||b===jo?G=o.DEPTH24_STENCIL8:b===vi?G=o.DEPTH32F_STENCIL8:b===Zo&&(G=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ds||b===jo?G=o.DEPTH_COMPONENT24:b===vi?G=o.DEPTH_COMPONENT32F:b===Zo&&(G=o.DEPTH_COMPONENT16),G}function E(D,b){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Gn&&D.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function T(D){const b=D.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function P(D){const b=D.target;b.removeEventListener("dispose",P),M(b)}function R(D){const b=n.get(D);if(b.__webglInit===void 0)return;const G=D.source,Y=d.get(G);if(Y){const at=Y[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(D),Object.keys(Y).length===0&&d.delete(G)}n.remove(D)}function S(D){const b=n.get(D);o.deleteTexture(b.__webglTexture);const G=D.source,Y=d.get(G);delete Y[b.__cacheKey],r.memory.textures--}function M(D){const b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let at=0;at<b.__webglFramebuffer[Y].length;at++)o.deleteFramebuffer(b.__webglFramebuffer[Y][at]);else o.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)o.deleteFramebuffer(b.__webglFramebuffer[Y]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=D.textures;for(let Y=0,at=G.length;Y<at;Y++){const J=n.get(G[Y]);J.__webglTexture&&(o.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(G[Y])}n.remove(D)}let I=0;function F(){I=0}function N(){const D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function W(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function X(D,b){const G=n.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(G,D,b);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,G.__webglTexture,o.TEXTURE0+b)}function $(D,b){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){it(G,D,b);return}e.bindTexture(o.TEXTURE_2D_ARRAY,G.__webglTexture,o.TEXTURE0+b)}function K(D,b){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){it(G,D,b);return}e.bindTexture(o.TEXTURE_3D,G.__webglTexture,o.TEXTURE0+b)}function k(D,b){const G=n.get(D);if(D.version>0&&G.__version!==D.version){lt(G,D,b);return}e.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+b)}const ut={[Rs]:o.REPEAT,[bs]:o.CLAMP_TO_EDGE,[Rl]:o.MIRRORED_REPEAT},ct={[Gn]:o.NEAREST,[b0]:o.NEAREST_MIPMAP_NEAREST,[ar]:o.NEAREST_MIPMAP_LINEAR,[Kn]:o.LINEAR,[ba]:o.LINEAR_MIPMAP_NEAREST,[ss]:o.LINEAR_MIPMAP_LINEAR},ht={[E0]:o.NEVER,[L0]:o.ALWAYS,[A0]:o.LESS,[Zu]:o.LEQUAL,[C0]:o.EQUAL,[D0]:o.GEQUAL,[P0]:o.GREATER,[R0]:o.NOTEQUAL};function Ht(D,b){if(b.type===vi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===ba||b.magFilter===ar||b.magFilter===ss||b.minFilter===Kn||b.minFilter===ba||b.minFilter===ar||b.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,ut[b.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,ut[b.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,ut[b.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,ct[b.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gn||b.minFilter!==ar&&b.minFilter!==ss||b.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");o.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Lt(D,b){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",T));const Y=b.source;let at=d.get(Y);at===void 0&&(at={},d.set(Y,at));const J=W(b);if(J!==D.__cacheKey){at[J]===void 0&&(at[J]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,G=!0),at[J].usedTimes++;const Ot=at[D.__cacheKey];Ot!==void 0&&(at[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(b)),D.__cacheKey=J,D.__webglTexture=at[J].texture}return G}function Wt(D,b,G){return Math.floor(Math.floor(D/G)/b)}function jt(D,b,G,Y){const J=D.updateRanges;if(J.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,G,Y,b.data);else{J.sort((mt,Ct)=>mt.start-Ct.start);let Ot=0;for(let mt=1;mt<J.length;mt++){const Ct=J[Ot],te=J[mt],Vt=Ct.start+Ct.count,At=Wt(te.start,b.width,4),ne=Wt(Ct.start,b.width,4);te.start<=Vt+1&&At===ne&&Wt(te.start+te.count-1,b.width,4)===At?Ct.count=Math.max(Ct.count,te.start+te.count-Ct.start):(++Ot,J[Ot]=te)}J.length=Ot+1;const vt=o.getParameter(o.UNPACK_ROW_LENGTH),kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Ft=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let mt=0,Ct=J.length;mt<Ct;mt++){const te=J[mt],Vt=Math.floor(te.start/4),At=Math.ceil(te.count/4),ne=Vt%b.width,A=Math.floor(Vt/b.width),L=At,B=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ne),o.pixelStorei(o.UNPACK_SKIP_ROWS,A),e.texSubImage2D(o.TEXTURE_2D,0,ne,A,L,B,G,Y,b.data)}D.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,vt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ft)}}function it(D,b,G){let Y=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=o.TEXTURE_3D);const at=Lt(D,b),J=b.source;e.bindTexture(Y,D.__webglTexture,o.TEXTURE0+G);const Ot=n.get(J);if(J.version!==Ot.__version||at===!0){e.activeTexture(o.TEXTURE0+G);const vt=Ae.getPrimaries(Ae.workingColorSpace),kt=b.colorSpace===is?null:Ae.getPrimaries(b.colorSpace),Ft=b.colorSpace===is||vt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let mt=v(b.image,!1,i.maxTextureSize);mt=zt(b,mt);const Ct=s.convert(b.format,b.colorSpace),te=s.convert(b.type);let Vt=y(b.internalFormat,Ct,te,b.colorSpace,b.isVideoTexture);Ht(Y,b);let At;const ne=b.mipmaps,A=b.isVideoTexture!==!0,L=Ot.__version===void 0||at===!0,B=J.dataReady,xt=E(b,mt);if(b.isDepthTexture)Vt=w(b.format===Jo,b.type),L&&(A?e.texStorage2D(o.TEXTURE_2D,1,Vt,mt.width,mt.height):e.texImage2D(o.TEXTURE_2D,0,Vt,mt.width,mt.height,0,Ct,te,null));else if(b.isDataTexture)if(ne.length>0){A&&L&&e.texStorage2D(o.TEXTURE_2D,xt,Vt,ne[0].width,ne[0].height);for(let st=0,ot=ne.length;st<ot;st++)At=ne[st],A?B&&e.texSubImage2D(o.TEXTURE_2D,st,0,0,At.width,At.height,Ct,te,At.data):e.texImage2D(o.TEXTURE_2D,st,Vt,At.width,At.height,0,Ct,te,At.data);b.generateMipmaps=!1}else A?(L&&e.texStorage2D(o.TEXTURE_2D,xt,Vt,mt.width,mt.height),B&&jt(b,mt,Ct,te)):e.texImage2D(o.TEXTURE_2D,0,Vt,mt.width,mt.height,0,Ct,te,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){A&&L&&e.texStorage3D(o.TEXTURE_2D_ARRAY,xt,Vt,ne[0].width,ne[0].height,mt.depth);for(let st=0,ot=ne.length;st<ot;st++)if(At=ne[st],b.format!==Jn)if(Ct!==null)if(A){if(B)if(b.layerUpdates.size>0){const Bt=Ih(At.width,At.height,b.format,b.type);for(const Qt of b.layerUpdates){const Le=At.data.subarray(Qt*Bt/At.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,st,0,0,Qt,At.width,At.height,1,Ct,Le)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,mt.depth,Ct,At.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,st,Vt,At.width,At.height,mt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?B&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,mt.depth,Ct,te,At.data):e.texImage3D(o.TEXTURE_2D_ARRAY,st,Vt,At.width,At.height,mt.depth,0,Ct,te,At.data)}else{A&&L&&e.texStorage2D(o.TEXTURE_2D,xt,Vt,ne[0].width,ne[0].height);for(let st=0,ot=ne.length;st<ot;st++)At=ne[st],b.format!==Jn?Ct!==null?A?B&&e.compressedTexSubImage2D(o.TEXTURE_2D,st,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(o.TEXTURE_2D,st,Vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?B&&e.texSubImage2D(o.TEXTURE_2D,st,0,0,At.width,At.height,Ct,te,At.data):e.texImage2D(o.TEXTURE_2D,st,Vt,At.width,At.height,0,Ct,te,At.data)}else if(b.isDataArrayTexture)if(A){if(L&&e.texStorage3D(o.TEXTURE_2D_ARRAY,xt,Vt,mt.width,mt.height,mt.depth),B)if(b.layerUpdates.size>0){const st=Ih(mt.width,mt.height,b.format,b.type);for(const ot of b.layerUpdates){const Bt=mt.data.subarray(ot*st/mt.data.BYTES_PER_ELEMENT,(ot+1)*st/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ot,mt.width,mt.height,1,Ct,te,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ct,te,mt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Vt,mt.width,mt.height,mt.depth,0,Ct,te,mt.data);else if(b.isData3DTexture)A?(L&&e.texStorage3D(o.TEXTURE_3D,xt,Vt,mt.width,mt.height,mt.depth),B&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ct,te,mt.data)):e.texImage3D(o.TEXTURE_3D,0,Vt,mt.width,mt.height,mt.depth,0,Ct,te,mt.data);else if(b.isFramebufferTexture){if(L)if(A)e.texStorage2D(o.TEXTURE_2D,xt,Vt,mt.width,mt.height);else{let st=mt.width,ot=mt.height;for(let Bt=0;Bt<xt;Bt++)e.texImage2D(o.TEXTURE_2D,Bt,Vt,st,ot,0,Ct,te,null),st>>=1,ot>>=1}}else if(ne.length>0){if(A&&L){const st=Jt(ne[0]);e.texStorage2D(o.TEXTURE_2D,xt,Vt,st.width,st.height)}for(let st=0,ot=ne.length;st<ot;st++)At=ne[st],A?B&&e.texSubImage2D(o.TEXTURE_2D,st,0,0,Ct,te,At):e.texImage2D(o.TEXTURE_2D,st,Vt,Ct,te,At);b.generateMipmaps=!1}else if(A){if(L){const st=Jt(mt);e.texStorage2D(o.TEXTURE_2D,xt,Vt,st.width,st.height)}B&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,te,mt)}else e.texImage2D(o.TEXTURE_2D,0,Vt,Ct,te,mt);p(b)&&m(Y),Ot.__version=J.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function lt(D,b,G){if(b.image.length!==6)return;const Y=Lt(D,b),at=b.source;e.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+G);const J=n.get(at);if(at.version!==J.__version||Y===!0){e.activeTexture(o.TEXTURE0+G);const Ot=Ae.getPrimaries(Ae.workingColorSpace),vt=b.colorSpace===is?null:Ae.getPrimaries(b.colorSpace),kt=b.colorSpace===is||Ot===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let ot=0;ot<6;ot++)!Ft&&!mt?Ct[ot]=v(b.image[ot],!0,i.maxCubemapSize):Ct[ot]=mt?b.image[ot].image:b.image[ot],Ct[ot]=zt(b,Ct[ot]);const te=Ct[0],Vt=s.convert(b.format,b.colorSpace),At=s.convert(b.type),ne=y(b.internalFormat,Vt,At,b.colorSpace),A=b.isVideoTexture!==!0,L=J.__version===void 0||Y===!0,B=at.dataReady;let xt=E(b,te);Ht(o.TEXTURE_CUBE_MAP,b);let st;if(Ft){A&&L&&e.texStorage2D(o.TEXTURE_CUBE_MAP,xt,ne,te.width,te.height);for(let ot=0;ot<6;ot++){st=Ct[ot].mipmaps;for(let Bt=0;Bt<st.length;Bt++){const Qt=st[Bt];b.format!==Jn?Vt!==null?A?B&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,0,0,Qt.width,Qt.height,Vt,Qt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,ne,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,0,0,Qt.width,Qt.height,Vt,At,Qt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt,ne,Qt.width,Qt.height,0,Vt,At,Qt.data)}}}else{if(st=b.mipmaps,A&&L){st.length>0&&xt++;const ot=Jt(Ct[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,xt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(mt){A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ct[ot].width,Ct[ot].height,Vt,At,Ct[ot].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Ct[ot].width,Ct[ot].height,0,Vt,At,Ct[ot].data);for(let Bt=0;Bt<st.length;Bt++){const Le=st[Bt].image[ot].image;A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,0,0,Le.width,Le.height,Vt,At,Le.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,ne,Le.width,Le.height,0,Vt,At,Le.data)}}else{A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Vt,At,Ct[ot]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Vt,At,Ct[ot]);for(let Bt=0;Bt<st.length;Bt++){const Qt=st[Bt];A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,0,0,Vt,At,Qt.image[ot]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Bt+1,ne,Vt,At,Qt.image[ot])}}}p(b)&&m(o.TEXTURE_CUBE_MAP),J.__version=at.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function bt(D,b,G,Y,at,J){const Ot=s.convert(G.format,G.colorSpace),vt=s.convert(G.type),kt=y(G.internalFormat,Ot,vt,G.colorSpace),Ft=n.get(b),mt=n.get(G);if(mt.__renderTarget=b,!Ft.__hasExternalTextures){const Ct=Math.max(1,b.width>>J),te=Math.max(1,b.height>>J);at===o.TEXTURE_3D||at===o.TEXTURE_2D_ARRAY?e.texImage3D(at,J,kt,Ct,te,b.depth,0,Ot,vt,null):e.texImage2D(at,J,kt,Ct,te,0,Ot,vt,null)}e.bindFramebuffer(o.FRAMEBUFFER,D),rt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,at,mt.__webglTexture,0,yt(b)):(at===o.TEXTURE_2D||at>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Y,at,mt.__webglTexture,J),e.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(D,b,G){if(o.bindRenderbuffer(o.RENDERBUFFER,D),b.depthBuffer){const Y=b.depthTexture,at=Y&&Y.isDepthTexture?Y.type:null,J=w(b.stencilBuffer,at),Ot=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=yt(b);rt(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt,J,b.width,b.height):G?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt,J,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,J,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,D)}else{const Y=b.textures;for(let at=0;at<Y.length;at++){const J=Y[at],Ot=s.convert(J.format,J.colorSpace),vt=s.convert(J.type),kt=y(J.internalFormat,Ot,vt,J.colorSpace),Ft=yt(b);G&&rt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ft,kt,b.width,b.height):rt(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ft,kt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,kt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Mt(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const at=Y.__webglTexture,J=yt(b);if(b.depthTexture.format===Ko)rt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,at,0,J):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,at,0);else if(b.depthTexture.format===Jo)rt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,at,0,J):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Ut(D){const b=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",at)};Y.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=Y}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?Mt(b.__webglFramebuffer[0],D):Mt(b.__webglFramebuffer,D)}else if(G){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=o.createRenderbuffer(),Tt(b.__webglDepthbuffer[Y],D,!1);else{const at=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Y];o.bindRenderbuffer(o.RENDERBUFFER,J),o.framebufferRenderbuffer(o.FRAMEBUFFER,at,o.RENDERBUFFER,J)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Tt(b.__webglDepthbuffer,D,!1);else{const at=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,J),o.framebufferRenderbuffer(o.FRAMEBUFFER,at,o.RENDERBUFFER,J)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function $t(D,b,G){const Y=n.get(D);b!==void 0&&bt(Y.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),G!==void 0&&Ut(D)}function z(D){const b=D.texture,G=n.get(D),Y=n.get(b);D.addEventListener("dispose",P);const at=D.textures,J=D.isWebGLCubeRenderTarget===!0,Ot=at.length>1;if(Ot||(Y.__webglTexture===void 0&&(Y.__webglTexture=o.createTexture()),Y.__version=b.version,r.memory.textures++),J){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let kt=0;kt<b.mipmaps.length;kt++)G.__webglFramebuffer[vt][kt]=o.createFramebuffer()}else G.__webglFramebuffer[vt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)G.__webglFramebuffer[vt]=o.createFramebuffer()}else G.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let vt=0,kt=at.length;vt<kt;vt++){const Ft=n.get(at[vt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&rt(D)===!1){G.__webglMultisampledFramebuffer=o.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){const kt=at[vt];G.__webglColorRenderbuffer[vt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);const Ft=s.convert(kt.format,kt.colorSpace),mt=s.convert(kt.type),Ct=y(kt.internalFormat,Ft,mt,kt.colorSpace,D.isXRRenderTarget===!0),te=yt(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Ct,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=o.createRenderbuffer(),Tt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(J){e.bindTexture(o.TEXTURE_CUBE_MAP,Y.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)bt(G.__webglFramebuffer[vt][kt],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt);else bt(G.__webglFramebuffer[vt],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(b)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let vt=0,kt=at.length;vt<kt;vt++){const Ft=at[vt],mt=n.get(Ft);let Ct=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ct=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Ct,mt.__webglTexture),Ht(Ct,Ft),bt(G.__webglFramebuffer,D,Ft,o.COLOR_ATTACHMENT0+vt,Ct,0),p(Ft)&&m(Ct)}e.unbindTexture()}else{let vt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(vt,Y.__webglTexture),Ht(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)bt(G.__webglFramebuffer[kt],D,b,o.COLOR_ATTACHMENT0,vt,kt);else bt(G.__webglFramebuffer,D,b,o.COLOR_ATTACHMENT0,vt,0);p(b)&&m(vt),e.unbindTexture()}D.depthBuffer&&Ut(D)}function et(D){const b=D.textures;for(let G=0,Y=b.length;G<Y;G++){const at=b[G];if(p(at)){const J=x(D),Ot=n.get(at).__webglTexture;e.bindTexture(J,Ot),m(J),e.unbindTexture()}}}const j=[],q=[];function Z(D){if(D.samples>0){if(rt(D)===!1){const b=D.textures,G=D.width,Y=D.height;let at=o.COLOR_BUFFER_BIT;const J=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=n.get(D),vt=b.length>1;if(vt)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const kt=D.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=o.STENCIL_BUFFER_BIT)),vt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);const mt=n.get(b[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,mt,0)}o.blitFramebuffer(0,0,G,Y,0,0,G,Y,at,o.NEAREST),l===!0&&(j.length=0,q.length=0,j.push(o.COLOR_ATTACHMENT0+Ft),D.depthBuffer&&D.resolveDepthBuffer===!1&&(j.push(J),q.push(J),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),vt)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);const mt=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,mt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const b=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function yt(D){return Math.min(i.maxSamples,D.samples)}function rt(D){const b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(D){const b=r.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function zt(D,b){const G=D.colorSpace,Y=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==_o&&G!==is&&(Ae.getTransfer(G)===Ue?(Y!==Jn||at!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=$t,this.setupRenderTarget=z,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=rt}function b2(o,t){function e(n,i=is){let s;const r=Ae.getTransfer(i);if(n===_i)return o.UNSIGNED_BYTE;if(n===_c)return o.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return o.BYTE;if(n===Gu)return o.SHORT;if(n===Zo)return o.UNSIGNED_SHORT;if(n===Mc)return o.INT;if(n===Ds)return o.UNSIGNED_INT;if(n===vi)return o.FLOAT;if(n===sr)return o.HALF_FLOAT;if(n===Xu)return o.ALPHA;if(n===Yu)return o.RGB;if(n===Jn)return o.RGBA;if(n===Ko)return o.DEPTH_COMPONENT;if(n===Jo)return o.DEPTH_STENCIL;if(n===Sc)return o.RED;if(n===Tc)return o.RED_INTEGER;if(n===qu)return o.RG;if(n===Ec)return o.RG_INTEGER;if(n===Ac)return o.RGBA_INTEGER;if(n===$r||n===Zr||n===jr||n===Kr)if(r===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ll||n===Il||n===Ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Fl||n===Nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zl||n===Fl)return r===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===kl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===$l||n===Zl||n===jl||n===Kl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ol)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Ql||n===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jl)return r===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T2=`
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

}`;class E2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:S2,fragmentShader:T2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A2 extends Fs{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new E2,m={},x=e.getContextAttributes();let y=null,w=null;const E=[],T=[],P=new ft;let R=null;const S=new En;S.viewport=new Ne;const M=new En;M.viewport=new Ne;const I=[S,M],F=new qf;let N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=E[it];return lt===void 0&&(lt=new Xa,E[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=E[it];return lt===void 0&&(lt=new Xa,E[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=E[it];return lt===void 0&&(lt=new Xa,E[it]=lt),lt.getHandSpace()};function X(it){const lt=T.indexOf(it.inputSource);if(lt===-1)return;const bt=E[lt];bt!==void 0&&(bt.update(it.inputSource,it.frame,c||r),bt.dispatchEvent({type:it.type,data:it.inputSource}))}function $(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",K);for(let it=0;it<E.length;it++){const lt=T[it];lt!==null&&(T[it]=null,E[it].disconnect(lt))}N=null,W=null,p.reset();for(const it in m)delete m[it];t.setRenderTarget(y),f=null,d=null,u=null,i=null,w=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){s=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(it){if(i=it,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",$),i.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Tt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?Jo:Ko,Tt=x.stencil?jo:Ds);const Ut={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ls(d.textureWidth,d.textureHeight,{format:Jn,type:_i,depthTexture:new cd(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ls(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(it){for(let lt=0;lt<it.removed.length;lt++){const bt=it.removed[lt],Tt=T.indexOf(bt);Tt>=0&&(T[Tt]=null,E[Tt].disconnect(bt))}for(let lt=0;lt<it.added.length;lt++){const bt=it.added[lt];let Tt=T.indexOf(bt);if(Tt===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=T.length){T.push(bt),Tt=Ut;break}else if(T[Ut]===null){T[Ut]=bt,Tt=Ut;break}if(Tt===-1)break}const Mt=E[Tt];Mt&&Mt.connect(bt)}}const k=new _,ut=new _;function ct(it,lt,bt){k.setFromMatrixPosition(lt.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);const Tt=k.distanceTo(ut),Mt=lt.projectionMatrix.elements,Ut=bt.projectionMatrix.elements,$t=Mt[14]/(Mt[10]-1),z=Mt[14]/(Mt[10]+1),et=(Mt[9]+1)/Mt[5],j=(Mt[9]-1)/Mt[5],q=(Mt[8]-1)/Mt[0],Z=(Ut[8]+1)/Ut[0],yt=$t*q,rt=$t*Z,wt=Tt/(-q+Z),zt=wt*-q;if(lt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(zt),it.translateZ(wt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Mt[10]===-1)it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Jt=$t+wt,D=z+wt,b=yt-zt,G=rt+(Tt-zt),Y=et*z/D*Jt,at=j*z/D*Jt;it.projectionMatrix.makePerspective(b,G,Y,at,Jt,D),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ht(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(i===null)return;let lt=it.near,bt=it.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),F.near=M.near=S.near=lt,F.far=M.far=S.far=bt,(N!==F.near||W!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,W=F.far),F.layers.mask=it.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const Tt=it.parent,Mt=F.cameras;ht(F,Tt);for(let Ut=0;Ut<Mt.length;Ut++)ht(Mt[Ut],Tt);Mt.length===2?ct(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),Ht(it,F,Tt)};function Ht(it,lt,bt){bt===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(bt.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ac*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(it){return m[it]};let Lt=null;function Wt(it,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Tt=!1;bt.length!==F.cameras.length&&(F.cameras.length=0,Tt=!0);for(let z=0;z<bt.length;z++){const et=bt[z];let j=null;if(f!==null)j=f.getViewport(et);else{const Z=u.getViewSubImage(d,et);j=Z.viewport,z===0&&(t.setRenderTargetTextures(w,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(w))}let q=I[z];q===void 0&&(q=new En,q.layers.enable(z),q.viewport=new Ne,I[z]=q),q.matrix.fromArray(et.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(et.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(j.x,j.y,j.width,j.height),z===0&&(F.matrix.copy(q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Tt===!0&&F.cameras.push(q)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const z=u.getDepthInformation(bt[0]);z&&z.isValid&&z.texture&&p.init(z,i.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<bt.length;z++){const et=bt[z].camera;if(et){let j=m[et];j||(j=new hd,m[et]=j);const q=u.getCameraImage(et);j.sourceTexture=q}}}}for(let bt=0;bt<E.length;bt++){const Tt=T[bt],Mt=E[bt];Tt!==null&&Mt!==void 0&&Mt.update(Tt,lt,c||r)}Lt&&Lt(it,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const jt=new Td;jt.setAnimationLoop(Wt),this.setAnimationLoop=function(it){Lt=it},this.dispose=function(){}}}const xs=new Pn,C2=new Pe;function P2(o,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ed(o)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,y,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,w=x.envMapRotation;y&&(p.envMap.value=y,xs.copy(w),xs.x*=-1,xs.y*=-1,xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),p.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(xs)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R2(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const w=y.program;n.uniformBlockBinding(x,w)}function c(x,y){let w=i[x.id];w===void 0&&(g(x),w=h(x),i[x.id]=w,x.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(x,E);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const w=o.createBuffer(),E=x.__size,T=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,E,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,w),w}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],w=x.uniforms,E=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let T=0,P=w.length;T<P;T++){const R=Array.isArray(w[T])?w[T]:[w[T]];for(let S=0,M=R.length;S<M;S++){const I=R[S];if(f(I,T,S,E)===!0){const F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let X=0;X<N.length;X++){const $=N[X],K=v($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,o.bufferSubData(o.UNIFORM_BUFFER,F+W,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,y,w,E){const T=x.value,P=y+"_"+w;if(E[P]===void 0)return typeof T=="number"||typeof T=="boolean"?E[P]=T:E[P]=T.clone(),!0;{const R=E[P];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[P]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(x){const y=x.uniforms;let w=0;const E=16;for(let P=0,R=y.length;P<R;P++){const S=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,I=S.length;M<I;M++){const F=S[M],N=Array.isArray(F.value)?F.value:[F.value];for(let W=0,X=N.length;W<X;W++){const $=N[W],K=v($),k=w%E,ut=k%K.boundary,ct=k+ut;w+=ut,ct!==0&&E-ct<K.storage&&(w+=E-ct),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=K.storage}}}const T=w%E;return T>0&&(w+=E-T),x.__size=w,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const w=r.indexOf(y.__bindingPointIndex);r.splice(w,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Rd{constructor(t={}){const{canvas:e=F0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let E=!1;this._outputColorSpace=Qe;let T=0,P=0,R=null,S=-1,M=null;const I=new Ne,F=new Ne;let N=null;const W=new O(0);let X=0,$=e.width,K=e.height,k=1,ut=null,ct=null;const ht=new Ne(0,0,$,K),Ht=new Ne(0,0,$,K);let Lt=!1;const Wt=new Rc;let jt=!1,it=!1;const lt=new Pe,bt=new _,Tt=new Ne,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function $t(){return R===null?k:1}let z=n;function et(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vc}`),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",st,!1),z===null){const H="webgl2";if(z=et(H,C),z===null)throw et(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let j,q,Z,yt,rt,wt,zt,Jt,D,b,G,Y,at,J,Ot,vt,kt,Ft,mt,Ct,te,Vt,At,ne;function A(){j=new Hg(z),j.init(),Vt=new b2(z,j),q=new Ug(z,j,t,Vt),Z=new M2(z,j),q.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),yt=new Wg(z),rt=new l2,wt=new _2(z,j,Z,rt,q,Vt,yt),zt=new Fg(w),Jt=new Bg(w),D=new jf(z),At=new Lg(z,D),b=new Gg(z,D,yt,At),G=new Yg(z,b,D,yt),mt=new Xg(z,q,wt),vt=new zg(rt),Y=new a2(w,zt,Jt,j,q,At,vt),at=new P2(w,rt),J=new h2,Ot=new g2(j),Ft=new Dg(w,zt,Jt,Z,G,f,l),kt=new y2(w,G,q),ne=new R2(z,yt,q,Z),Ct=new Ig(z,j,yt),te=new Vg(z,j,yt),yt.programs=Y.programs,w.capabilities=q,w.extensions=j,w.properties=rt,w.renderLists=J,w.shadowMap=kt,w.state=Z,w.info=yt}A();const L=new A2(w,z);this.xr=L,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=j.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=j.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize($,K,!1))},this.getSize=function(C){return C.set($,K)},this.setSize=function(C,H,Q=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,K=H,e.width=Math.floor(C*k),e.height=Math.floor(H*k),Q===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set($*k,K*k).floor()},this.setDrawingBufferSize=function(C,H,Q){$=C,K=H,k=Q,e.width=Math.floor(C*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,H,Q,tt){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,H,Q,tt),Z.viewport(I.copy(ht).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,H,Q,tt){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,H,Q,tt),Z.scissor(F.copy(Ht).multiplyScalar(k).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){Z.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Q=!0){let tt=0;if(C){let V=!1;if(R!==null){const St=R.texture.format;V=St===Ac||St===Ec||St===Tc}if(V){const St=R.texture.type,Gt=St===_i||St===Ds||St===Zo||St===jo||St===_c||St===bc,Zt=Ft.getClearColor(),Xt=Ft.getClearAlpha(),oe=Zt.r,ae=Zt.g,ie=Zt.b;Gt?(g[0]=oe,g[1]=ae,g[2]=ie,g[3]=Xt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=oe,v[1]=ae,v[2]=ie,v[3]=Xt,z.clearBufferiv(z.COLOR,0,v))}else tt|=z.COLOR_BUFFER_BIT}H&&(tt|=z.DEPTH_BUFFER_BIT),Q&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ft.dispose(),J.dispose(),Ot.dispose(),rt.dispose(),zt.dispose(),Jt.dispose(),G.dispose(),At.dispose(),ne.dispose(),Y.dispose(),L.dispose(),L.removeEventListener("sessionstart",Wn),L.removeEventListener("sessionend",gt),qt.stop()};function B(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=yt.autoReset,H=kt.enabled,Q=kt.autoUpdate,tt=kt.needsUpdate,V=kt.type;A(),yt.autoReset=C,kt.enabled=H,kt.autoUpdate=Q,kt.needsUpdate=tt,kt.type=V}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){const H=C.target;H.removeEventListener("dispose",ot),Bt(H)}function Bt(C){Qt(C),rt.remove(C)}function Qt(C){const H=rt.get(C).programs;H!==void 0&&(H.forEach(function(Q){Y.releaseProgram(Q)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Q,tt,V,St){H===null&&(H=Mt);const Gt=V.isMesh&&V.matrixWorld.determinant()<0,Zt=Hd(C,H,Q,tt,V);Z.setMaterial(tt,Gt);let Xt=Q.index,oe=1;if(tt.wireframe===!0){if(Xt=b.getWireframeAttribute(Q),Xt===void 0)return;oe=2}const ae=Q.drawRange,ie=Q.attributes.position;let ye=ae.start*oe,Ie=(ae.start+ae.count)*oe;St!==null&&(ye=Math.max(ye,St.start*oe),Ie=Math.min(Ie,(St.start+St.count)*oe)),Xt!==null?(ye=Math.max(ye,0),Ie=Math.min(Ie,Xt.count)):ie!=null&&(ye=Math.max(ye,0),Ie=Math.min(Ie,ie.count));const Ze=Ie-ye;if(Ze<0||Ze===1/0)return;At.setup(V,tt,Zt,Q,Xt);let Ve,Oe=Ct;if(Xt!==null&&(Ve=D.get(Xt),Oe=te,Oe.setIndex(Ve)),V.isMesh)tt.wireframe===!0?(Z.setLineWidth(tt.wireframeLinewidth*$t()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(V.isLine){let se=tt.linewidth;se===void 0&&(se=1),Z.setLineWidth(se*$t()),V.isLineSegments?Oe.setMode(z.LINES):V.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else V.isPoints?Oe.setMode(z.POINTS):V.isSprite&&Oe.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Qo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const se=V._multiDrawStarts,Xe=V._multiDrawCounts,Te=V._multiDrawCount,Nn=Xt?D.get(Xt).bytesPerElement:1,Bs=rt.get(tt).currentProgram.getUniforms();for(let On=0;On<Te;On++)Bs.setValue(z,"_gl_DrawID",On),Oe.render(se[On]/Nn,Xe[On])}else if(V.isInstancedMesh)Oe.renderInstances(ye,Ze,V.count);else if(Q.isInstancedBufferGeometry){const se=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xe=Math.min(Q.instanceCount,se);Oe.renderInstances(ye,Ze,Xe)}else Oe.render(ye,Ze)};function Le(C,H,Q){C.transparent===!0&&C.side===he&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,Os(C,H,Q),C.side=cs,C.needsUpdate=!0,Os(C,H,Q),C.side=he):Os(C,H,Q)}this.compile=function(C,H,Q=null){Q===null&&(Q=C),m=Ot.get(Q),m.init(H),y.push(m),Q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),C!==Q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const tt=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const St=V.material;if(St)if(Array.isArray(St))for(let Gt=0;Gt<St.length;Gt++){const Zt=St[Gt];Le(Zt,Q,V),tt.add(Zt)}else Le(St,Q,V),tt.add(St)}),m=y.pop(),tt},this.compileAsync=function(C,H,Q=null){const tt=this.compile(C,H,Q);return new Promise(V=>{function St(){if(tt.forEach(function(Gt){rt.get(Gt).currentProgram.isReady()&&tt.delete(Gt)}),tt.size===0){V(C);return}setTimeout(St,10)}j.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Se=null;function ti(C){Se&&Se(C)}function Wn(){qt.stop()}function gt(){qt.start()}const qt=new Td;qt.setAnimationLoop(ti),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(C){Se=C,L.setAnimationLoop(C),C===null?qt.stop():qt.start()},L.addEventListener("sessionstart",Wn),L.addEventListener("sessionend",gt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(H),H=L.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,H,R),m=Ot.get(C,y.length),m.init(H),y.push(m),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Wt.setFromProjectionMatrix(lt,xi,H.reversedDepth),it=this.localClippingEnabled,jt=vt.init(this.clippingPlanes,it),p=J.get(C,x.length),p.init(),x.push(p),L.enabled===!0&&L.isPresenting===!0){const St=w.xr.getDepthSensingMesh();St!==null&&fe(St,H,-1/0,w.sortObjects)}fe(C,H,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(ut,ct),Ut=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Ut&&Ft.addToRenderList(p,C),this.info.render.frame++,jt===!0&&vt.beginShadows();const Q=m.state.shadowsArray;kt.render(Q,C,H),jt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=p.opaque,V=p.transmissive;if(m.setupLights(),H.isArrayCamera){const St=H.cameras;if(V.length>0)for(let Gt=0,Zt=St.length;Gt<Zt;Gt++){const Xt=St[Gt];en(tt,V,C,Xt)}Ut&&Ft.render(C);for(let Gt=0,Zt=St.length;Gt<Zt;Gt++){const Xt=St[Gt];ei(p,C,Xt,Xt.viewport)}}else V.length>0&&en(tt,V,C,H),Ut&&Ft.render(C),ei(p,C,H);R!==null&&P===0&&(wt.updateMultisampleRenderTarget(R),wt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(w,C,H),At.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],jt===!0&&vt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function fe(C,H,Q,tt){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Wt.intersectsSprite(C)){tt&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const Gt=G.update(C),Zt=C.material;Zt.visible&&p.push(C,Gt,Zt,Q,Tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Wt.intersectsObject(C))){const Gt=G.update(C),Zt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Tt.copy(Gt.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(Zt)){const Xt=Gt.groups;for(let oe=0,ae=Xt.length;oe<ae;oe++){const ie=Xt[oe],ye=Zt[ie.materialIndex];ye&&ye.visible&&p.push(C,Gt,ye,Q,Tt.z,ie)}}else Zt.visible&&p.push(C,Gt,Zt,Q,Tt.z,null)}}const St=C.children;for(let Gt=0,Zt=St.length;Gt<Zt;Gt++)fe(St[Gt],H,Q,tt)}function ei(C,H,Q,tt){const V=C.opaque,St=C.transmissive,Gt=C.transparent;m.setupLightsView(Q),jt===!0&&vt.setGlobalState(w.clippingPlanes,Q),tt&&Z.viewport(I.copy(tt)),V.length>0&&pn(V,H,Q),St.length>0&&pn(St,H,Q),Gt.length>0&&pn(Gt,H,Q),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function en(C,H,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Ls(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?sr:_i,minFilter:ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const St=m.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||I;St.setSize(Gt.z*w.transmissionResolutionScale,Gt.w*w.transmissionResolutionScale);const Zt=w.getRenderTarget(),Xt=w.getActiveCubeFace(),oe=w.getActiveMipmapLevel();w.setRenderTarget(St),w.getClearColor(W),X=w.getClearAlpha(),X<1&&w.setClearColor(16777215,.5),w.clear(),Ut&&Ft.render(Q);const ae=w.toneMapping;w.toneMapping=ls;const ie=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),jt===!0&&vt.setGlobalState(w.clippingPlanes,tt),pn(C,Q,tt),wt.updateMultisampleRenderTarget(St),wt.updateRenderTargetMipmap(St),j.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ie=0,Ze=H.length;Ie<Ze;Ie++){const Ve=H[Ie],Oe=Ve.object,se=Ve.geometry,Xe=Ve.material,Te=Ve.group;if(Xe.side===he&&Oe.layers.test(tt.layers)){const Nn=Xe.side;Xe.side=yn,Xe.needsUpdate=!0,Fn(Oe,Q,tt,se,Xe,Te),Xe.side=Nn,Xe.needsUpdate=!0,ye=!0}}ye===!0&&(wt.updateMultisampleRenderTarget(St),wt.updateRenderTargetMipmap(St))}w.setRenderTarget(Zt,Xt,oe),w.setClearColor(W,X),ie!==void 0&&(tt.viewport=ie),w.toneMapping=ae}function pn(C,H,Q){const tt=H.isScene===!0?H.overrideMaterial:null;for(let V=0,St=C.length;V<St;V++){const Gt=C[V],Zt=Gt.object,Xt=Gt.geometry,oe=Gt.group;let ae=Gt.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),Zt.layers.test(Q.layers)&&Fn(Zt,H,Q,Xt,ae,oe)}}function Fn(C,H,Q,tt,V,St){C.onBeforeRender(w,H,Q,tt,V,St),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(w,H,Q,tt,C,St),V.transparent===!0&&V.side===he&&V.forceSinglePass===!1?(V.side=yn,V.needsUpdate=!0,w.renderBufferDirect(Q,H,tt,V,C,St),V.side=cs,V.needsUpdate=!0,w.renderBufferDirect(Q,H,tt,V,C,St),V.side=he):w.renderBufferDirect(Q,H,tt,V,C,St),C.onAfterRender(w,H,Q,tt,V,St)}function Os(C,H,Q){H.isScene!==!0&&(H=Mt);const tt=rt.get(C),V=m.state.lights,St=m.state.shadowsArray,Gt=V.state.version,Zt=Y.getParameters(C,V.state,St,H,Q),Xt=Y.getProgramCacheKey(Zt);let oe=tt.programs;tt.environment=C.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(C.isMeshStandardMaterial?Jt:zt).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,oe===void 0&&(C.addEventListener("dispose",ot),oe=new Map,tt.programs=oe);let ae=oe.get(Xt);if(ae!==void 0){if(tt.currentProgram===ae&&tt.lightsStateVersion===Gt)return Vc(C,Zt),ae}else Zt.uniforms=Y.getUniforms(C),C.onBeforeCompile(Zt,w),ae=Y.acquireProgram(Zt,Xt),oe.set(Xt,ae),tt.uniforms=Zt.uniforms;const ie=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ie.clippingPlanes=vt.uniform),Vc(C,Zt),tt.needsLights=Vd(C),tt.lightsStateVersion=Gt,tt.needsLights&&(ie.ambientLightColor.value=V.state.ambient,ie.lightProbe.value=V.state.probe,ie.directionalLights.value=V.state.directional,ie.directionalLightShadows.value=V.state.directionalShadow,ie.spotLights.value=V.state.spot,ie.spotLightShadows.value=V.state.spotShadow,ie.rectAreaLights.value=V.state.rectArea,ie.ltc_1.value=V.state.rectAreaLTC1,ie.ltc_2.value=V.state.rectAreaLTC2,ie.pointLights.value=V.state.point,ie.pointLightShadows.value=V.state.pointShadow,ie.hemisphereLights.value=V.state.hemi,ie.directionalShadowMap.value=V.state.directionalShadowMap,ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ie.spotShadowMap.value=V.state.spotShadowMap,ie.spotLightMatrix.value=V.state.spotLightMatrix,ie.spotLightMap.value=V.state.spotLightMap,ie.pointShadowMap.value=V.state.pointShadowMap,ie.pointShadowMatrix.value=V.state.pointShadowMatrix),tt.currentProgram=ae,tt.uniformsList=null,ae}function ks(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=ta.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Vc(C,H){const Q=rt.get(C);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Hd(C,H,Q,tt,V){H.isScene!==!0&&(H=Mt),wt.resetTextureUnits();const St=H.fog,Gt=tt.isMeshStandardMaterial?H.environment:null,Zt=R===null?w.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_o,Xt=(tt.isMeshStandardMaterial?Jt:zt).get(tt.envMap||Gt),oe=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ae=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ie=!!Q.morphAttributes.position,ye=!!Q.morphAttributes.normal,Ie=!!Q.morphAttributes.color;let Ze=ls;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=w.toneMapping);const Ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Oe=Ve!==void 0?Ve.length:0,se=rt.get(tt),Xe=m.state.lights;if(jt===!0&&(it===!0||C!==M)){const _n=C===M&&tt.id===S;vt.setState(tt,C,_n)}let Te=!1;tt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Xe.state.version||se.outputColorSpace!==Zt||V.isBatchedMesh&&se.batching===!1||!V.isBatchedMesh&&se.batching===!0||V.isBatchedMesh&&se.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&se.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&se.instancing===!1||!V.isInstancedMesh&&se.instancing===!0||V.isSkinnedMesh&&se.skinning===!1||!V.isSkinnedMesh&&se.skinning===!0||V.isInstancedMesh&&se.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&se.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&se.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&se.instancingMorph===!1&&V.morphTexture!==null||se.envMap!==Xt||tt.fog===!0&&se.fog!==St||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==vt.numPlanes||se.numIntersection!==vt.numIntersection)||se.vertexAlphas!==oe||se.vertexTangents!==ae||se.morphTargets!==ie||se.morphNormals!==ye||se.morphColors!==Ie||se.toneMapping!==Ze||se.morphTargetsCount!==Oe)&&(Te=!0):(Te=!0,se.__version=tt.version);let Nn=se.currentProgram;Te===!0&&(Nn=Os(tt,H,V));let Bs=!1,On=!1,Ro=!1;const Ye=Nn.getUniforms(),Xn=se.uniforms;if(Z.useProgram(Nn.program)&&(Bs=!0,On=!0,Ro=!0),tt.id!==S&&(S=tt.id,On=!0),Bs||M!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ye.setValue(z,"projectionMatrix",C.projectionMatrix),Ye.setValue(z,"viewMatrix",C.matrixWorldInverse);const Ln=Ye.map.cameraPosition;Ln!==void 0&&Ln.setValue(z,bt.setFromMatrixPosition(C.matrixWorld)),q.logarithmicDepthBuffer&&Ye.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ye.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,On=!0,Ro=!0)}if(V.isSkinnedMesh){Ye.setOptional(z,V,"bindMatrix"),Ye.setOptional(z,V,"bindMatrixInverse");const _n=V.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ye.setValue(z,"boneTexture",_n.boneTexture,wt))}V.isBatchedMesh&&(Ye.setOptional(z,V,"batchingTexture"),Ye.setValue(z,"batchingTexture",V._matricesTexture,wt),Ye.setOptional(z,V,"batchingIdTexture"),Ye.setValue(z,"batchingIdTexture",V._indirectTexture,wt),Ye.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&Ye.setValue(z,"batchingColorTexture",V._colorsTexture,wt));const Yn=Q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&mt.update(V,Q,Nn),(On||se.receiveShadow!==V.receiveShadow)&&(se.receiveShadow=V.receiveShadow,Ye.setValue(z,"receiveShadow",V.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Xn.envMap.value=Xt,Xn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(Xn.envMapIntensity.value=H.environmentIntensity),On&&(Ye.setValue(z,"toneMappingExposure",w.toneMappingExposure),se.needsLights&&Gd(Xn,Ro),St&&tt.fog===!0&&at.refreshFogUniforms(Xn,St),at.refreshMaterialUniforms(Xn,tt,k,K,m.state.transmissionRenderTarget[C.id]),ta.upload(z,ks(se),Xn,wt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ta.upload(z,ks(se),Xn,wt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ye.setValue(z,"center",V.center),Ye.setValue(z,"modelViewMatrix",V.modelViewMatrix),Ye.setValue(z,"normalMatrix",V.normalMatrix),Ye.setValue(z,"modelMatrix",V.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const _n=tt.uniformsGroups;for(let Ln=0,_a=_n.length;Ln<_a;Ln++){const ds=_n[Ln];ne.update(ds,Nn),ne.bind(ds,Nn)}}return Nn}function Gd(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Vd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,H,Q){const tt=rt.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),rt.get(C.texture).__webglTexture=H,rt.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const Q=rt.get(C);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0};const Wd=z.createFramebuffer();this.setRenderTarget=function(C,H=0,Q=0){R=C,T=H,P=Q;let tt=!0,V=null,St=!1,Gt=!1;if(C){const Xt=rt.get(C);if(Xt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(z.FRAMEBUFFER,null),tt=!1;else if(Xt.__webglFramebuffer===void 0)wt.setupRenderTarget(C);else if(Xt.__hasExternalTextures)wt.rebindTextures(C,rt.get(C.texture).__webglTexture,rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ie=C.depthTexture;if(Xt.__boundDepthTexture!==ie){if(ie!==null&&rt.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(C)}}const oe=C.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Gt=!0);const ae=rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[H])?V=ae[H][Q]:V=ae[H],St=!0):C.samples>0&&wt.useMultisampledRTT(C)===!1?V=rt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?V=ae[Q]:V=ae,I.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else I.copy(ht).multiplyScalar(k).floor(),F.copy(Ht).multiplyScalar(k).floor(),N=Lt;if(Q!==0&&(V=Wd),Z.bindFramebuffer(z.FRAMEBUFFER,V)&&tt&&Z.drawBuffers(C,V),Z.viewport(I),Z.scissor(F),Z.setScissorTest(N),St){const Xt=rt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Xt.__webglTexture,Q)}else if(Gt){const Xt=H;for(let oe=0;oe<C.textures.length;oe++){const ae=rt.get(C.textures[oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+oe,ae.__webglTexture,Q,Xt)}}else if(C!==null&&Q!==0){const Xt=rt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(C,H,Q,tt,V,St,Gt,Zt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Xt=Xt[Gt]),Xt){Z.bindFramebuffer(z.FRAMEBUFFER,Xt);try{const oe=C.textures[Zt],ae=oe.format,ie=oe.type;if(!q.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-tt&&Q>=0&&Q<=C.height-V&&(C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Zt),z.readPixels(H,Q,tt,V,Vt.convert(ae),Vt.convert(ie),St))}finally{const oe=R!==null?rt.get(R).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(C,H,Q,tt,V,St,Gt,Zt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Xt=Xt[Gt]),Xt)if(H>=0&&H<=C.width-tt&&Q>=0&&Q<=C.height-V){Z.bindFramebuffer(z.FRAMEBUFFER,Xt);const oe=C.textures[Zt],ae=oe.format,ie=oe.type;if(!q.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Zt),z.readPixels(H,Q,tt,V,Vt.convert(ae),Vt.convert(ie),0);const Ie=R!==null?rt.get(R).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,Ie);const Ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await N0(z,Ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.deleteBuffer(ye),z.deleteSync(Ze),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Q=0){const tt=Math.pow(2,-Q),V=Math.floor(C.image.width*tt),St=Math.floor(C.image.height*tt),Gt=H!==null?H.x:0,Zt=H!==null?H.y:0;wt.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Gt,Zt,V,St),Z.unbindTexture()};const Xd=z.createFramebuffer(),Yd=z.createFramebuffer();this.copyTextureToTexture=function(C,H,Q=null,tt=null,V=0,St=null){St===null&&(V!==0?(Qo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=V,V=0):St=0);let Gt,Zt,Xt,oe,ae,ie,ye,Ie,Ze;const Ve=C.isCompressedTexture?C.mipmaps[St]:C.image;if(Q!==null)Gt=Q.max.x-Q.min.x,Zt=Q.max.y-Q.min.y,Xt=Q.isBox3?Q.max.z-Q.min.z:1,oe=Q.min.x,ae=Q.min.y,ie=Q.isBox3?Q.min.z:0;else{const Yn=Math.pow(2,-V);Gt=Math.floor(Ve.width*Yn),Zt=Math.floor(Ve.height*Yn),C.isDataArrayTexture?Xt=Ve.depth:C.isData3DTexture?Xt=Math.floor(Ve.depth*Yn):Xt=1,oe=0,ae=0,ie=0}tt!==null?(ye=tt.x,Ie=tt.y,Ze=tt.z):(ye=0,Ie=0,Ze=0);const Oe=Vt.convert(H.format),se=Vt.convert(H.type);let Xe;H.isData3DTexture?(wt.setTexture3D(H,0),Xe=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(wt.setTexture2DArray(H,0),Xe=z.TEXTURE_2D_ARRAY):(wt.setTexture2D(H,0),Xe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const Te=z.getParameter(z.UNPACK_ROW_LENGTH),Nn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Bs=z.getParameter(z.UNPACK_SKIP_PIXELS),On=z.getParameter(z.UNPACK_SKIP_ROWS),Ro=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,ae),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);const Ye=C.isDataArrayTexture||C.isData3DTexture,Xn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const Yn=rt.get(C),_n=rt.get(H),Ln=rt.get(Yn.__renderTarget),_a=rt.get(_n.__renderTarget);Z.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let ds=0;ds<Xt;ds++)Ye&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(C).__webglTexture,V,ie+ds),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.get(H).__webglTexture,St,Ze+ds)),z.blitFramebuffer(oe,ae,Gt,Zt,ye,Ie,Gt,Zt,z.DEPTH_BUFFER_BIT,z.NEAREST);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||rt.has(C)){const Yn=rt.get(C),_n=rt.get(H);Z.bindFramebuffer(z.READ_FRAMEBUFFER,Xd),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,Yd);for(let Ln=0;Ln<Xt;Ln++)Ye?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yn.__webglTexture,V,ie+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yn.__webglTexture,V),Xn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_n.__webglTexture,St,Ze+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_n.__webglTexture,St),V!==0?z.blitFramebuffer(oe,ae,Gt,Zt,ye,Ie,Gt,Zt,z.COLOR_BUFFER_BIT,z.NEAREST):Xn?z.copyTexSubImage3D(Xe,St,ye,Ie,Ze+Ln,oe,ae,Gt,Zt):z.copyTexSubImage2D(Xe,St,ye,Ie,oe,ae,Gt,Zt);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xn?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Xe,St,ye,Ie,Ze,Gt,Zt,Xt,Oe,se,Ve.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Xe,St,ye,Ie,Ze,Gt,Zt,Xt,Oe,Ve.data):z.texSubImage3D(Xe,St,ye,Ie,Ze,Gt,Zt,Xt,Oe,se,Ve):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,ye,Ie,Gt,Zt,Oe,se,Ve.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,ye,Ie,Ve.width,Ve.height,Oe,Ve.data):z.texSubImage2D(z.TEXTURE_2D,St,ye,Ie,Gt,Zt,Oe,se,Ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,Te),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bs),z.pixelStorei(z.UNPACK_SKIP_ROWS,On),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ro),St===0&&H.generateMipmaps&&z.generateMipmap(Xe),Z.unbindTexture()},this.initRenderTarget=function(C){rt.get(C).__webglFramebuffer===void 0&&wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?wt.setTextureCube(C,0):C.isData3DTexture?wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?wt.setTexture2DArray(C,0):wt.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){T=0,P=0,R=null,Z.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}const su={type:"change"},Nc={type:"start"},Dd={type:"end"},kr=new or,ou=new Ii,D2=Math.cos(70*z0.DEG2RAD),rn=new _,In=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rl=1e-6;class L2 extends $f{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fo.ROTATE,MIDDLE:fo.DOLLY,RIGHT:fo.PAN},this.touches={ONE:lo.ROTATE,TWO:lo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new Ee,this._lastTargetPosition=new _,this._quat=new Ee().setFromUnitVectors(t.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lh,this._sphericalDelta=new Lh,this._scale=1,this._panOffset=new _,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new _,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U2.bind(this),this._onPointerDown=I2.bind(this),this._onPointerUp=z2.bind(this),this._onContextMenu=G2.bind(this),this._onMouseWheel=O2.bind(this),this._onKeyDown=k2.bind(this),this._onTouchStart=B2.bind(this),this._onTouchMove=H2.bind(this),this._onMouseDown=F2.bind(this),this._onMouseMove=N2.bind(this),this._interceptControlDown=V2.bind(this),this._interceptControlUp=W2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(su),this.update(),this.state=Fe.NONE}update(t=null){const e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),i<-Math.PI?i+=In:i>Math.PI&&(i-=In),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=rn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new _(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new _(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(kr.origin.copy(this.object.position),kr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kr.direction))<D2?this.object.lookAt(this.target):(ou.setFromNormalAndCoplanarPoint(this.object.up,this.target),kr.intersectPlane(ou,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rl||this._lastTargetPosition.distanceToSquared(this.target)>rl?(this.dispatchEvent(su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;rn.copy(i).sub(this.target);let s=rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function I2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function U2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function z2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dd),this.state=Fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function F2(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Fe.DOLLY;break;case fo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Fe.ROTATE}break;case fo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Nc)}function N2(o){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function O2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(o.preventDefault(),this.dispatchEvent(Nc),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Dd))}function k2(o){this.enabled!==!1&&this._handleKeyDown(o)}function B2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case lo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Fe.TOUCH_ROTATE;break;case lo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case lo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Fe.TOUCH_DOLLY_PAN;break;case lo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Nc)}function H2(o){switch(this._trackPointer(o),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Fe.NONE}}function G2(o){this.enabled!==!1&&o.preventDefault()}function V2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ee=(o,t,e)=>Math.min(e,Math.max(t,o)),jn=(o,t,e)=>o+(t-o)*e,X2=(o,t,e)=>ee((e-o)/(t-o),0,1),le=(o,t,e)=>{const n=X2(o,t,e);return n*n*(3-2*n)},al=(o,t,e,n)=>jn(o,t,1-Math.exp(-e*n)),wa=o=>1-Math.pow(1-o,3),ru=o=>o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,Y2=o=>{if(o===0||o===1)return o;const t=2*Math.PI/3;return Math.pow(2,-10*o)*Math.sin((o*10-.75)*t)+1},_t=Math.PI*2;function Me(o){let t=o>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zs(o=1337){const t=Me(o),e=new Uint8Array(512),n=new Uint8Array(256);for(let r=0;r<256;r++)n[r]=r;for(let r=255;r>0;r--){const a=Math.floor(t()*(r+1)),l=n[r];n[r]=n[a],n[a]=l}for(let r=0;r<512;r++)e[r]=n[r&255];const i=r=>r*r*r*(r*(r*6-15)+10),s=(r,a,l)=>{switch(r&7){case 0:return a+l;case 1:return-a+l;case 2:return a-l;case 3:return-a-l;case 4:return a;case 5:return-a;case 6:return l;default:return-l}};return function(a,l){const c=Math.floor(a)&255,h=Math.floor(l)&255,u=a-Math.floor(a),d=l-Math.floor(l),f=i(u),g=i(d),v=e[e[c]+h],p=e[e[c]+h+1],m=e[e[c+1]+h],x=e[e[c+1]+h+1],y=jn(s(v,u,d),s(m,u-1,d),f),w=jn(s(p,u,d-1),s(x,u-1,d-1),f);return jn(y,w,g)*.7071}}function wi(o,t,e,n=4,i=2,s=.5){let r=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=o(t*a,e*a)*r,c+=r,r*=s,a*=i;return l/c}function $o(o,t,e,n,i){const s=o-e,r=t-n;return Math.exp(-(s*s+r*r)/(2*i*i))}const de={radius:9.4,seed:20261207,topY:.12},Rt={x:3.9,z:2.3,waterY:.62,radius:2.08},Mi={width:1.44,shore:1.08,banks:1.72,startY:Rt.waterY-.012,endY:.43},Ke={x:.814,z:.581},au=9.52,Re={x:Ke.x*au,z:Ke.z*au,y:.43},ao=.24,Xo=.95,lu=ao*Math.tan(Xo/2),li={x:-2.35,z:1.7,height:1.03},Ld=[{id:"hazel",name:"Hazel Cottage",subtitle:"a warm little burrow",x:-4.25,z:2.35,rotation:.42,type:"cottage"},{id:"round",name:"The Round House",subtitle:"soup always on the stove",x:-1.5,z:3.8,rotation:.12,type:"round"},{id:"tower",name:"Fern Tower",subtitle:"where the stars come to read",x:-.7,z:.75,rotation:-.32,type:"tower"}],Qn={x:-3.55,z:-1.65},$n={x:-6.15,z:-1.15},ho={x:-3.15,z:4.4},es={x:-1.35,z:-4.15},ll={x:9.5,z:4.4,y:6.3},Sn={camera:{x:17.8,y:9.6,z:21.8},target:{x:.1,y:.2,z:0},intro:{x:24.5,y:16.5,z:29.5}},os={main:[{x:-4,z:3.25},{x:-2.85,z:3.95},{x:-1.35,z:4.3},{x:.15,z:3.7},{x:1.55,z:3.15},{x:2.85,z:2.85}],tower:[{x:-2.35,z:3.75},{x:-1.9,z:2.55},{x:-1.3,z:1.75},{x:-1,z:1.25}]},Br=[{x:Rt.x+.837*2,z:Rt.z+.55*2},{x:6.05,z:3.78},{x:Re.x-Ke.x*1.35,z:Re.z-Ke.z*1.35},{x:Re.x-Ke.x*.75,z:Re.z-Ke.z*.75},{x:Re.x,z:Re.z}],cu=64,He=(()=>{const o=[Br[0],...Br,Br[Br.length-1]],t=o.length-3,e=[];for(let n=0;n<=cu;n++){const i=n/cu,s=i*t,r=Math.min(Math.floor(s),t-1),a=s-r,l=o[r],c=o[r+1],h=o[r+2],u=o[r+3],d=a*a,f=d*a,g=.5*(2*c.x+(-l.x+h.x)*a+(2*l.x-5*c.x+4*h.x-u.x)*d+(-l.x+3*c.x-3*h.x+u.x)*f),v=.5*(2*c.z+(-l.z+h.z)*a+(2*l.z-5*c.z+4*h.z-u.z)*d+(-l.z+3*c.z-3*h.z+u.z)*f);e.push({x:g,z:v,t:i})}return e})();function ea(o){return Mi.startY+(Mi.endY-Mi.startY)*le(0,1,o)}function rs(o){const t=ee(o,0,1),e=.9+.1*le(0,.1,t);return Mi.width*e*(.95+.05*Math.sin(t*Math.PI*2)+.035*Math.sin(t*29+1.2))}function Ni(o,t){let e={dist:1/0,t:0,x:0,z:0};for(let n=0;n<He.length-1;n++){const i=He[n],s=He[n+1],r=s.x-i.x,a=s.z-i.z,l=r*r+a*a||1,c=ee(((o-i.x)*r+(t-i.z)*a)/l,0,1),h=i.x+r*c,u=i.z+a*c,d=Math.hypot(o-h,t-u);d<e.dist&&(e={dist:d,t:i.t+(s.t-i.t)*c,x:h,z:u})}return e}function zi(o,t){return Math.hypot(o-Rt.x,t-Rt.z)}const ha={sunny:{label:"Sunny",blurb:"Clear skies and a soft breeze."},rainy:{label:"Rainy",blurb:"A gentle rain settles in."},snowy:{label:"Snowy",blurb:"Quiet snow drifts over the hills."},stormy:{label:"Stormy",blurb:"Thunder rolls across the island."}},xe=_t;class q2{constructor({container:t,lowPower:e=!1}){ui(this,"resize",()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(this.pixelRatio)});this.container=t,this.lowPower=e,this.dprCap=e?1.15:1.5,this.pixelRatio=Math.min(window.devicePixelRatio||1,this.dprCap),this.frameTimes=[],this.qualityTimer=0,this.qualityStep=0,this.slowChecks=0,this.shadowFrame=0,this.onPixelRatioChange=null,this.onQualityStep=null,this.renderer=new Rd({antialias:!e,powerPreference:"high-performance",stencil:!1,alpha:!1}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t.clientWidth,t.clientHeight,!1),this.renderer.outputColorSpace=Qe,this.renderer.toneMapping=wc,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=e?xc:yc,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.domElement.classList.add("world-canvas"),this.renderer.domElement.setAttribute("aria-label","A tiny floating island. Drag to orbit, scroll to zoom."),t.appendChild(this.renderer.domElement),this.scene=new ga,this.camera=new En(41,1,.4,420),this.camera.position.set(Sn.intro.x,Sn.intro.y,Sn.intro.z),this.controls=new L2(this.camera,this.renderer.domElement),this.controls.target.set(Sn.target.x,Sn.target.y,Sn.target.z),this.controls.enableDamping=!0,this.controls.dampingFactor=.062,this.controls.enablePan=!1,this.controls.minDistance=10.5,this.controls.maxDistance=43,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.42,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.8,this.controls.enabled=!1,this.controls.update(),this.homePosition=new _(Sn.camera.x,Sn.camera.y,Sn.camera.z),this.homeTarget=new _(Sn.target.x,Sn.target.y,Sn.target.z),this.introActive=!0,this.introTime=0,this.introDuration=3.4,this.introFrom=new _(Sn.intro.x,Sn.intro.y,Sn.intro.z),this.introTo=this.homePosition.clone(),this.introTarget=this.homeTarget.clone(),this.tweenActive=!1,this.tweenTime=0,this.tweenDuration=1.4,this.tweenFromPos=new _,this.tweenToPos=new _,this.tweenFromTarget=new _,this.tweenToTarget=new _,this.camera.lookAt(this.controls.target),this.controls.addEventListener("start",()=>this.skipIntro()),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),window.addEventListener("orientationchange",this.resize),this.resize()}skipIntro(){this.introActive&&(this.introActive=!1,this.camera.position.copy(this.homePosition),this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update())}flyHome(t=1.6){this.introActive&&this.skipIntro(),this.tweenActive=!0,this.tweenTime=0,this.tweenDuration=t,this.tweenFromPos.copy(this.camera.position),this.tweenToPos.copy(this.homePosition),this.tweenFromTarget.copy(this.controls.target),this.tweenToTarget.copy(this.homeTarget),this.controls.enabled=!1}update(t){if(this.introActive){this.introTime+=t;const e=ee(this.introTime/this.introDuration,0,1),n=ru(e);this.camera.position.lerpVectors(this.introFrom,this.introTo,n),this.camera.lookAt(this.introTarget),e>=1&&(this.introActive=!1,this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update());return}if(this.tweenActive){this.tweenTime+=t;const e=ee(this.tweenTime/this.tweenDuration,0,1),n=ru(e);this.camera.position.lerpVectors(this.tweenFromPos,this.tweenToPos,n),this.controls.target.lerpVectors(this.tweenFromTarget,this.tweenToTarget,n),this.camera.lookAt(this.controls.target),e>=1&&(this.tweenActive=!1,this.controls.enabled=!0,this.controls.update());return}this.controls.update()}render(){const t=this.lowPower?3:2;this.shadowFrame=(this.shadowFrame+1)%t,this.shadowFrame===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera)}noteFrame(t){if(this.introActive||this.tweenActive||(this.frameTimes.push(t),this.frameTimes.length>90&&this.frameTimes.shift(),this.qualityTimer+=t,this.qualityTimer<2.4||this.frameTimes.length<40))return;this.qualityTimer=0;const e=this.frameTimes.reduce((n,i)=>n+i,0)/this.frameTimes.length;e>.034&&this.pixelRatio>1?this.setPixelRatio(Math.max(1,this.pixelRatio-.3)):e<.0155&&this.pixelRatio<this.dprCap&&this.setPixelRatio(Math.min(this.dprCap,this.pixelRatio+.15)),e>.042&&this.pixelRatio<=1.01?(this.slowChecks+=1,this.slowChecks>=2&&this.qualityStep<2&&(this.qualityStep+=1,this.slowChecks=0,this.onQualityStep&&this.onQualityStep(this.qualityStep))):this.slowChecks=0,this.frameTimes.length=0}setPixelRatio(t){const e=Math.round(t*100)/100;Math.abs(e-this.pixelRatio)<.02||(this.pixelRatio=e,this.renderer.setPixelRatio(e),this.resize(),this.onPixelRatioChange&&this.onPixelRatioChange(e))}dispose(){this.resizeObserver.disconnect(),window.removeEventListener("orientationchange",this.resize),this.controls.dispose(),this.renderer.dispose()}}const $2=zs(de.seed),Id=zs(de.seed+91),Hr=zs(de.seed+411);function Z2(o,t){let e=.62;return e+=1.5*$o(o,t,-3.4,-3.7,2.35),e+=.52*$o(o,t,4.55,-4.05,1.75),e+=.36*$o(o,t,-6.1,1.15,1.6),e+=.27*wi($2,o*.31+4.2,t*.31-2.1,4),e+=.09*wi(Id,o*1.12,t*1.12,2),e}function Yt(o,t){let e=Z2(o,t);const n=zi(o,t),i=$o(o,t,li.x,li.z,2.9),s=li.height+.045*wi(Id,o*.9,t*.9,2);e=jn(e,s,le(0,1,i)*.9);const r=1-le(2.4,4.4,n);e=jn(e,.85,r*.72);const a=Math.hypot(o,t)/de.radius,l=$o(o,t,Re.x,Re.z,1.45),c=le(.855,.995,a);if(e=jn(e,.18+.025*wi(Hr,o*1.7,t*1.7,2),c*(1-l*.86)*.96),n<3.1){const u=.1+.54*le(.3,2.15,n),d=1-le(1.85,3.1,n);e=jn(e,u,d*.97)}const h=Ni(o,t);if(h.dist<Mi.banks){const u=ea(h.t),d=rs(h.t)*.5,f=(Hr(h.t*6.7+11.3,2.4)-.5)*.05,g=d+f,v=g+.06,p=Math.min(Mi.banks-.3,g+.34),m=u-.19,x=(wi(Hr,o*4.3+2.1,t*4.3-5.7,2)-.5)*.022;let y;if(h.dist<=g){const w=le(0,g,h.dist);y=m+(u-.006-m)*w}else if(h.dist<=v){const w=le(g,v,h.dist);y=u-.006+.078*w}else if(h.dist<=p){const w=le(v,p,h.dist);y=u+.072+.048*w+x}else{const w=le(p,Mi.banks,h.dist);y=jn(u+.12+x,e,w)}e=y}if(n<2.35){const u=.025*Hr(o*2.2+8,t*2.2-3);e=Math.min(e,.1+.54*le(.3,2.15,n)+u*le(1.1,2.2,n))}return n<Rt.radius+.2&&(e=Math.min(e,Rt.waterY-.05)),Math.max(e,-.4)}function hu(o,t,e=.08){const n=Yt(o-e,t),i=Yt(o+e,t),s=Yt(o,t-e),r=Yt(o,t+e),a=n-i,l=s-r,c=2*e,h=Math.hypot(a,c,l)||1;return{x:a/h,y:c/h,z:l/h}}function j2(o,t){const e=zi(o,t);return ee(1-le(Rt.radius-.35,Rt.radius+.75,e),0,1)}function zn(o,t=0,e={}){const n={value:t},{mode:i="dust",deadColor:s="#6d5f4d",greyColor:r="#8d8c84",snowColor:a="#dde8f2",strength:l=.9}=e;return o.userData.snowUniform=n,o.onBeforeCompile=c=>{c.uniforms.uSnow=n,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        varying float vSnowUp;
        varying vec3 vSnowWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSnowUp = normal.y;
        vSnowWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uSnow;
        varying float vSnowUp;
        varying vec3 vSnowWorld;
        float snowHash(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float grain = snowHash(floor(vSnowWorld.xz * 7.0 + vSnowWorld.y * 3.1));
          float snowMask = smoothstep(0.1, 0.72, vSnowUp) * uSnow;
          vec3 snowTint = vec3(${new O(a).r.toFixed(4)}, ${new O(a).g.toFixed(4)}, ${new O(a).b.toFixed(4)});
          ${i==="leaf"?`
          // Deciduous canopies die back to grey-brown in the cold. Individual
          // branches vary, so a few trees read almost silver while the rest
          // keep a rust-brown leaf.
          float winter = smoothstep(0.14, 0.66, uSnow);
          vec3 deadLeaf = vec3(${new O(s).r.toFixed(4)}, ${new O(s).g.toFixed(4)}, ${new O(s).b.toFixed(4)});
          vec3 greyLeaf = vec3(${new O(r).r.toFixed(4)}, ${new O(r).g.toFixed(4)}, ${new O(r).b.toFixed(4)});
          vec3 winterLeaf = mix(deadLeaf, greyLeaf, smoothstep(0.48, 0.92, grain));
          diffuseColor.rgb = mix(diffuseColor.rgb, winterLeaf, winter * (0.9 + grain * 0.1));
          diffuseColor.rgb = mix(diffuseColor.rgb, greyLeaf, winter * step(0.7, grain) * 0.3);
          snowMask *= 0.62 + grain * 0.5;
          `:i==="pine"?`
          // Pines hold their needles but the green goes cold and sooty.
          float winter = smoothstep(0.08, 0.62, uSnow);
          vec3 pineWinter = mix(vec3(0.13, 0.17, 0.14), vec3(0.27, 0.31, 0.28), grain);
          pineWinter = mix(pineWinter, vec3(${new O(r).r.toFixed(4)}, ${new O(r).g.toFixed(4)}, ${new O(r).b.toFixed(4)}), step(0.78, grain) * 0.55);
          diffuseColor.rgb = mix(diffuseColor.rgb, pineWinter, winter * 0.9);
          snowMask *= 0.55 + grain * 0.55;
          `:""}
          diffuseColor.rgb = mix(diffuseColor.rgb, snowTint, clamp(snowMask, 0.0, 1.0) * ${l.toFixed(3)});
        }`)},o.customProgramCacheKey=()=>`tinysnow-${i}-${l}-${a}-${s}-${r}`,n}function K2({skyColor:o=new O("#cfe3e8"),waterColor:t=new O("#4ea3a0"),deepColor:e=new O("#1f5f6d"),sunColor:n=new O("#ffedc0")}={}){const i=nd.merge([Nt.fog,{uTime:{value:0},uSky:{value:o.clone()},uWater:{value:t.clone()},uDeep:{value:e.clone()},uSunColor:{value:n.clone()},uSunDir:{value:new _(.4,.8,.2).normalize()},uOpacity:{value:.82},uShoreFoam:{value:1},uWaves:{value:1},uRain:{value:0},uFreeze:{value:0},uSeed:{value:Math.random()*10}}]),s=`
    #include <fog_pars_vertex>
    uniform float uTime;
    uniform float uWaves;
    uniform float uFreeze;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWave;

    void main() {
      vUv = uv;
      vec3 p = position;
      float phaseX = p.x * 2.8 + uTime * 1.4 + uSeed;
      float phaseY = p.y * 2.2 + uTime * 1.1;
      float w1 = sin(phaseX) * cos(phaseY);
      float w2 = sin((p.x + p.y) * 4.6 - uTime * 2.2) * 0.35;
      float mobile = 1.0 - clamp(uFreeze, 0.0, 1.0) * 0.94;
      float wave = (w1 + w2) * 0.032 * uWaves * mobile;
      p.z += wave;
      vWave = wave;

      float dx = cos(phaseX) * cos(phaseY) * 2.8 * 0.032 * uWaves * mobile;
      float dy = -sin(phaseX) * sin(phaseY) * 2.2 * 0.032 * uWaves * mobile;
      vec3 localN = normalize(vec3(-dx, -dy, 1.0));
      vNormalW = normalize(normalMatrix * localN);

      vec4 worldPosition = modelMatrix * vec4(p, 1.0);
      vWorldPos = worldPosition.xyz;
      vec4 mvPosition = viewMatrix * worldPosition;
      gl_Position = projectionMatrix * mvPosition;

      #include <fog_vertex>
    }
  `,r=`
    #include <fog_pars_fragment>
    uniform float uTime;
    uniform vec3 uSky;
    uniform vec3 uWater;
    uniform vec3 uDeep;
    uniform vec3 uSunColor;
    uniform vec3 uSunDir;
    uniform float uOpacity;
    uniform float uShoreFoam;
    uniform float uRain;
    uniform float uFreeze;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWave;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 normal = normalize(vNormalW);
      float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 2.4);

      float sparks = 0.0;
      for (int i = 0; i < 2; i++) {
        vec2 p = vWorldPos.xz * (2.0 + float(i) * 1.7) + vec2(uTime * 0.16, uTime * 0.11);
        vec2 cell = floor(p * 3.0);
        vec2 local = fract(p * 3.0) - 0.5;
        float rnd = hash(cell + float(i) * 17.0 + uSeed);
        float twinkle = smoothstep(0.0, 1.0, sin(uTime * (1.2 + rnd) + rnd * 6.28) * 0.5 + 0.5);
        sparks += smoothstep(0.12, 0.0, length(local)) * twinkle * step(0.72, rnd);
      }

      // Long, dragged brushstrokes of current across the pond.
      float currentA = noise(vWorldPos.xz * vec2(1.2, 2.4) + vec2(uTime * 0.045, uTime * 0.02));
      float currentB = noise(vWorldPos.xz * vec2(4.2, 8.0) - vec2(uTime * 0.07, uTime * 0.03));
      float stroke = smoothstep(0.52, 0.86, currentA * 0.72 + currentB * 0.4);
      float glint = smoothstep(0.9, 1.0, currentB) * 0.2;

      vec3 base = mix(uDeep, uWater, smoothstep(0.0, 0.9, fresnel + vWave * 4.0 + 0.15));
      base = mix(base, uSky, fresnel * 0.9);
      base = mix(base, uWater * 1.28 + vec3(0.03, 0.05, 0.04), stroke * 0.2);
      base += sparks * vec3(0.9, 0.98, 1.0) * 0.35;
      base += glint * uSunColor * 0.1;

      vec3 halfDir = normalize(uSunDir + viewDir);
      float spec = pow(max(dot(normal, halfDir), 0.0), 120.0);
      base += spec * uSunColor * 0.8;

      float foam = 0.0;
      float edge = smoothstep(0.34, 0.5, length(vUv - 0.5));
      foam += edge * 0.25 * uShoreFoam;

      float rainRipples = 0.0;
      for (int i = 0; i < 3; i++) {
        vec2 scaled = vWorldPos.xz * (6.0 + float(i) * 2.2);
        vec2 cell = floor(scaled);
        vec2 f = fract(scaled) - 0.5;
        float rnd = hash(cell + float(i) * 31.0 + uSeed);
        float cycle = fract(uTime * 0.7 + rnd);
        rainRipples += smoothstep(0.05, 0.0, abs(length(f) - cycle * 0.42)) * (1.0 - cycle) * step(0.5, rnd);
      }
      foam += rainRipples * uRain * 0.22;

      // Freeze-over: the current stills, a milky skin of ice closes over the
      // surface, and pale crack lines follow the shallow water.
      float ice = smoothstep(0.08, 0.82, uFreeze);
      float iceField = noise(vWorldPos.xz * 1.35 + 4.0);
      float iceFine = noise(vWorldPos.xz * 6.5 - 2.0);
      float cracks = smoothstep(0.78, 0.9, noise(vWorldPos.xz * 2.2 + 11.0))
                   * smoothstep(0.42, 0.78, noise(vWorldPos.xz * 0.85 - 5.0));
      vec3 iceColor = mix(vec3(0.66, 0.77, 0.83), vec3(0.9, 0.95, 0.98), iceField * 0.6 + iceFine * 0.25);
      // Ice mirrors the sky, so it must dim with the sky at night rather than
      // glowing like a sheet of paper under the moon.
      float nightMask = 1.0 - smoothstep(0.04, 0.3, (uSky.r + uSky.g + uSky.b) * 0.3333);
      base = mix(base, iceColor * (1.0 - nightMask * 0.45), ice * 0.94);
      base += vec3(0.08, 0.1, 0.11) * cracks * ice;
      base += vec3(0.06, 0.08, 0.09) * iceFine * ice * 0.4;
      foam *= 1.0 - ice;
      spec *= 1.0 - ice * 0.8;

      float alpha = (0.62 + fresnel * 0.34) * uOpacity;
      alpha = clamp(alpha + foam * 0.18, 0.0, 1.0);
      alpha = mix(alpha, 0.97, ice);
      gl_FragColor = vec4(base + foam * vec3(0.85, 0.95, 0.95), alpha);

      #include <fog_fragment>
    }
  `;return new Mn({uniforms:i,vertexShader:s,fragmentShader:r,transparent:!0,depthWrite:!1,side:he,fog:!0})}let Gr=null;function J2(){return Gr||(Gr=new rd(new Uint8Array([0,0,0,0]),1,1,Jn),Gr.needsUpdate=!0),Gr}function Q2({color:o=new O("#d9f4f4"),deep:t=new O("#7ac8cf"),top:e=new O("#8fd6d8"),foamMap:n=null}={}){return new Mn({uniforms:{uTime:{value:0},uColor:{value:o.clone()},uDeep:{value:t.clone()},uTop:{value:e.clone()},uOpacity:{value:1},uSpeed:{value:1},uSeed:{value:Math.random()*10},uNight:{value:0},uFoamMap:{value:n||J2()}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uDeep;
      uniform vec3 uTop;
      uniform float uOpacity;
      uniform float uSpeed;
      uniform float uSeed;
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      uniform sampler2D uFoamMap;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }

      void main() {
        float t = uTime * uSpeed;
        // Two scrolling samples of the hand-painted foam sheet. The warp makes
        // them slide and bunch like real whitewater, and the different speeds
        // keep the pattern from looking like a single moving wallpaper.
        float warp = noise(vec2(vUv.x * 3.0 + uSeed * 0.2, vUv.y * 2.2 - t * 0.8));
        vec2 uvA = vec2(vUv.x * 1.05 + warp * 0.035, vUv.y * 2.6 - t * 1.35 + uSeed * 0.07);
        vec2 uvB = vec2(vUv.x * 1.65 - warp * 0.05 + 0.37, vUv.y * 3.4 - t * 1.95 + 0.61);
        float fA = texture2D(uFoamMap, uvA).a;
        float fB = texture2D(uFoamMap, uvB).a;
        float grain = noise(vec2(vUv.x * 34.0, vUv.y * 46.0 - t * 5.5));
        float foam = clamp(fA * 0.85 + fB * 0.6, 0.0, 1.0) * (0.8 + grain * 0.32);

        float body = noise(vec2(vUv.x * 5.0 + warp * 0.8, vUv.y * 7.0 - t * 2.1));
        // Wave the silhouette: the sheet's edges slosh in and out instead of
        // running down two straight rails.
        float edgeWobble = (noise(vec2(vUv.y * 7.5 - t * 1.6, vUv.x * 2.0 + 3.0)) - 0.5) * 0.08;
        float ux = vUv.x + edgeWobble;
        float edge = smoothstep(0.0, 0.05, ux) * smoothstep(1.0, 0.95, ux);
        float centre = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float head = 1.0 - smoothstep(0.015, 0.16, vUv.y);
        // The surface ends in tattered threads instead of a cut hem.
        float bottomNoise = (fB - 0.5) * 0.14 + (body - 0.5) * 0.1;
        float fade = smoothstep(1.0, 0.6, vUv.y + bottomNoise);

        vec3 col = mix(uDeep, uColor, 0.5 + body * 0.4);
        // Near the crest the sheet keeps the river's own colour; the pale top
        // tone belongs to the aerated body a little further down.
        col = mix(col, uTop, head * 0.1 + centre * 0.06);
        // Deep shadow channels between the foam lobes give the sheet depth, but
        // they ease in below the crest so the lip does not start on a rack of
        // hard vertical stripes.
        float bodyIn = smoothstep(0.01, 0.1, vUv.y);
        col = mix(col, uDeep * 0.8, smoothstep(0.5, 0.18, fA) * 0.3 * bodyIn);
        vec3 foamColor = mix(vec3(0.97, 0.998, 0.99), vec3(0.54, 0.69, 0.73), uNight);
        col = mix(col, foamColor, smoothstep(0.1, 0.72, foam) * 0.82 * mix(0.66, 1.0, bodyIn));
        // The first hand-span is the river's brink, not a white collar: a soft
        // aerated tint, broken up by the foam map, carries the eye over the
        // edge with no drawn line.
        float crest = 1.0 - smoothstep(0.0, 0.09, vUv.y);
        col = mix(col, mix(uTop, foamColor, 0.55), crest * (0.14 + foam * 0.22));
        // Rounded shading: the centre catches the light, the edges fall into a
        // cool shadow, which gives the water body.
        col *= 0.8 + centre * 0.26 + head * 0.03;
        col = mix(col, col * vec3(0.36, 0.46, 0.6), uNight);
        float alpha = edge * fade * mix(0.9, 1.0, foam) * uOpacity;
        // The last third tears into individual threads and separate strands.
        float threadsOut = smoothstep(0.58, 0.98, vUv.y);
        alpha *= mix(1.0, 0.3 + 0.7 * smoothstep(0.28, 0.7, fA + fB * 0.4), threadsOut);
        float strands = noise(vec2(vUv.x * 7.5 + warp * 0.5, vUv.y * 1.4 - t * 0.6));
        float strandMask = smoothstep(0.22, 0.55, strands);
        alpha *= mix(1.0, 0.25 + strandMask * 0.85, smoothstep(0.4, 0.82, vUv.y));
        // Right at the foot the sheet is mostly holes: only the thickest foam
        // columns survive, which is what makes the tattered hem read.
        float tear = smoothstep(0.7, 0.9, vUv.y);
        alpha *= mix(1.0, smoothstep(0.2, 0.5, fA + fB * 0.35), tear);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:he})}function tv(){return new Mn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:1}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      varying float vAlpha;
      uniform float uTime;
      uniform float uPixelRatio;
      void main() {
        vec3 p = position;
        float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 + aPhase * 6.283);
        vAlpha = twinkle;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPixelRatio * (124.0 / -mv.z) * twinkle;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float dist = length(d);
        float core = smoothstep(0.5, 0.0, dist);
        float glow = smoothstep(0.5, 0.08, dist);
        float alpha = (core * 0.85 + glow * 0.35) * vAlpha * uOpacity;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(vec3(0.92, 0.95, 1.0), alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:De})}const Kt=new Map;function sn(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,e}function hn(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function on(o,{repeat:t=!1}={}){const e=new us(o);return e.colorSpace=Qe,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Rs),e}function go(o,t,e,n,i,s,r,a=1){o.save(),o.translate(t,e),o.rotate(s),o.beginPath(),o.moveTo(0,n*.5),o.bezierCurveTo(i*.9,n*.1,i*.7,-n*.28,0,-n*.5),o.bezierCurveTo(-i*.55,-n*.2,-i*.85,n*.16,0,n*.5),o.fillStyle=r,o.globalAlpha=a,o.fill(),o.restore()}function ev(){if(Kt.has("leafBrush"))return Kt.get("leafBrush");const o=256,t=sn(o,o),e=t.getContext("2d"),n=hn(7123);e.clearRect(0,0,o,o);const i=13;for(let r=0;r<i;r++){const a=r/i*Math.PI*2+(n()-.5)*.6,l=42+n()*62,c=o*.5,h=o*.5,u=c+Math.cos(a)*l*1.16,d=h+Math.sin(a)*l*1.16;e.strokeStyle="rgba(128, 116, 92, 0.28)",e.lineWidth=1.3+n()*1.2,e.beginPath(),e.moveTo(c+Math.cos(a)*12,h+Math.sin(a)*12),e.quadraticCurveTo(c+Math.cos(a+.25)*l*.68,h+Math.sin(a+.25)*l*.68,u,d),e.stroke();const f=3+Math.floor(n()*3);for(let g=0;g<f;g++){const v=.35+g/f*.65,p=c+Math.cos(a)*l*v+(n()-.5)*24,m=h+Math.sin(a)*l*v+(n()-.5)*24,x=a+(n()-.5)*1.8,y=18+n()*24,w=7+n()*7,E=n()>.35?"rgba(255, 255, 252, 0.9)":"rgba(214, 212, 198, 0.8)";go(e,p,m,y,w,x,E,.78+n()*.2),e.save(),e.translate(p,m),e.rotate(x),e.strokeStyle="rgba(255, 255, 255, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(0,y*.34),e.quadraticCurveTo(1.5,0,0,-y*.34),e.stroke(),e.restore()}}for(let r=0;r<120;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.43,c=o*.5+Math.cos(a)*l,h=o*.5+Math.sin(a)*l,u=n()*Math.PI*2,d=11+n()*26,f=4+n()*8,g=n(),v=g>.62?`rgba(255, 255, 248, ${.6+n()*.35})`:g>.28?`rgba(224, 228, 206, ${.45+n()*.32})`:`rgba(178, 190, 160, ${.35+n()*.3})`;go(e,c,h,d,f,u,v,.55+n()*.4),e.save(),e.translate(c,h),e.rotate(u),e.strokeStyle="rgba(255, 255, 250, 0.5)",e.lineWidth=.8,e.beginPath(),e.moveTo(0,d*.32),e.quadraticCurveTo(1.4,0,0,-d*.3),e.stroke(),e.restore()}for(let r=0;r<64;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.44,c=o*.5+Math.cos(a)*l,h=o*.5+Math.sin(a)*l;e.fillStyle=n()>.4?"rgba(255,255,250,0.66)":"rgba(196,200,180,0.5)",e.beginPath(),e.ellipse(c,h,2+n()*6,1.2+n()*3.2,n()*Math.PI,0,Math.PI*2),e.fill()}const s=on(t);return Kt.set("leafBrush",s),s}function Vr(o="#b8583f",t="#8d3f2f"){const e=`shingle-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=256,s=sn(n,i),r=s.getContext("2d"),a=hn(3021);r.fillStyle=o,r.fillRect(0,0,n,i);const l=26;for(let h=0;h<i/l+1;h++){const u=h*l,d=h%2?22:0;for(let f=-40+d;f<n+40;f+=44){const g=(a()-.5)*4,v=38+a()*9,p=a();r.fillStyle=p>.66?`rgba(255, 214, 176, ${.05+a()*.12})`:`rgba(58, 20, 12, ${.04+a()*.12})`,r.beginPath(),r.moveTo(f+g,u+2),r.lineTo(f+v,u+3+(a()-.5)*3),r.lineTo(f+v-2,u+l-1),r.lineTo(f+1,u+l-2+(a()-.5)*2),r.closePath(),r.fill(),r.strokeStyle="rgba(50, 19, 12, 0.32)",r.lineWidth=1.2,r.beginPath(),r.moveTo(f+2,u+l-1),r.lineTo(f+v,u+l-2),r.stroke()}}for(let h=0;h<900;h++){const u=a()*n,d=a()*i,f=6+a()*26;r.strokeStyle=a()>.5?`rgba(255, 206, 162, ${.04+a()*.12})`:`rgba(55, 22, 14, ${.03+a()*.1})`,r.lineWidth=.7+a()*1.6,r.beginPath(),r.moveTo(u,d),r.quadraticCurveTo(u+f*.4,d+(a()-.5)*3,u+f,d+(a()-.5)*2),r.stroke()}r.strokeStyle="rgba(44, 18, 12, 0.24)";for(let h=0;h<i;h+=l)r.lineWidth=1.6,r.beginPath(),r.moveTo(0,h),r.bezierCurveTo(n*.3,h+1.5,n*.7,h-1.5,n,h+1),r.stroke();const c=on(s,{repeat:!0});return c.repeat.set(2.2,1.4),Kt.set(e,c),c}function uu(o="#bb9553",t="#8a6a3c"){const e=`thatch-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=sn(n,n),s=i.getContext("2d"),r=hn(8741);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<90;l++){const c=r()*n,h=r()*n,u=20+r()*90,d=s.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,r()>.5?"rgba(255, 234, 188, 0.12)":"rgba(83, 57, 27, 0.12)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(c-u,h-u,u*2,u*2)}for(let l=0;l<3400;l++){const c=r()*n,h=r()*n,u=8+r()*42,d=(r()-.5)*.5,f=r();s.strokeStyle=f>.6?`rgba(255, 235, 186, ${.06+r()*.18})`:f>.25?`rgba(128, 94, 47, ${.04+r()*.14})`:`rgba(68, 49, 25, ${.05+r()*.12})`,s.lineWidth=.6+r()*1.7,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c+u*.4,h+d*u*.5,c+u,h+d*u),s.stroke()}for(let l=0;l<12;l++){const c=l/12*n+(r()-.5)*6;s.strokeStyle=`rgba(74, 52, 26, ${.1+r()*.12})`,s.lineWidth=2+r()*3,s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(n*.3,c+5,n*.7,c-4,n,c+2),s.stroke()}const a=on(i,{repeat:!0});return a.repeat.set(2.6,1.8),Kt.set(e,a),a}function Wr(o="#efe4cb"){const t=`plaster-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=sn(e,e),i=n.getContext("2d"),s=hn(6623);i.fillStyle=o,i.fillRect(0,0,e,e);for(let a=0;a<70;a++){const l=s()*e,c=s()*e,h=8+s()*46,u=i.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,s()>.5?"rgba(255, 250, 232, 0.18)":"rgba(178, 158, 122, 0.1)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<900;a++){const l=s()*e,c=s()*e,h=2+s()*14;i.strokeStyle=s()>.5?`rgba(255, 253, 240, ${.05+s()*.14})`:`rgba(149, 124, 85, ${.03+s()*.1})`,i.lineWidth=.6+s()*1.4,i.beginPath(),i.moveTo(l,c),i.quadraticCurveTo(l+h*.5,c+(s()-.5)*3,l+h,c+(s()-.5)*2),i.stroke()}const r=on(n,{repeat:!0});return r.repeat.set(2.4,2.4),Kt.set(t,r),r}function gi(o="#8b8372"){const t=`stone-${o}`;if(Kt.has(t))return Kt.get(t);const e=512,n=sn(e,e),i=n.getContext("2d"),s=hn(1357);i.fillStyle="#6b6559",i.fillRect(0,0,e,e);const r=7,a=e/r;for(let c=0;c<r;c++){const h=c*a;let u=-30+c%2*34;for(;u<e+30;){const d=46+s()*72,f=new O(o).offsetHSL((s()-.5)*.03,(s()-.5)*.05,(s()-.5)*.16);i.fillStyle=`#${f.getHexString()}`,i.beginPath(),i.moveTo(u+3,h+4+(s()-.5)*3),i.lineTo(u+d-4,h+3+(s()-.5)*4),i.lineTo(u+d-2,h+a-4+(s()-.5)*3),i.lineTo(u+2,h+a-5+(s()-.5)*2),i.closePath(),i.fill(),i.strokeStyle=`rgba(224, 216, 195, ${.1+s()*.12})`,i.lineWidth=1.4+s()*3,i.beginPath(),i.moveTo(u+6,h+6),i.lineTo(u+d-8,h+5),i.stroke(),u+=d+3}}for(let c=0;c<1600;c++){const h=s()*e,u=s()*e;i.fillStyle=s()>.5?"rgba(255, 250, 230, 0.08)":"rgba(40, 36, 28, 0.1)",i.fillRect(h,u,1+s()*4,.7+s()*1.4)}const l=on(n,{repeat:!0});return l.repeat.set(1.6,1.6),Kt.set(t,l),l}function nv(o="#8d8674"){const t=`rock-${o}`;if(Kt.has(t))return Kt.get(t);const e=512,n=sn(e,e),i=n.getContext("2d"),s=hn(9241),r=new O(o);i.fillStyle=`#${r.clone().offsetHSL(0,0,-.08).getHexString()}`,i.fillRect(0,0,e,e);const a=(h,u=.03)=>`#${r.clone().offsetHSL((s()-.5)*.02,(s()-.5)*u,h).getHexString()}`;for(let h=0;h<70;h++){const u=s()*e,d=s()*e,f=90+s()*190,g=14+s()*30,v=-.55+(s()-.5)*.5;go(i,u,d,f,g,v,a(-.13-s()*.06,.02),.35)}for(let h=0;h<420;h++){const u=s()*e,d=s()*e,f=34+s()*96,g=8+s()*22,v=-.5+(s()-.5)*1.2;go(i,u,d,f,g,v,a((s()-.45)*.16),.34+s()*.26)}for(let h=0;h<210;h++){const u=s()*e,d=s()*e,f=20+s()*70,g=3+s()*8,v=-.55+(s()-.5)*.9;go(i,u,d,f,g,v,a(.09+s()*.11),.24+s()*.2)}for(let h=0;h<240;h++){const u=s()*e,d=s()*e;i.strokeStyle=`rgba(48, 44, 36, ${.06+s()*.1})`,i.lineWidth=.6+s()*1.4,i.beginPath(),i.moveTo(u,d),i.lineTo(u+(s()-.5)*26,d+(s()-.5)*10),i.stroke()}const l=`#${new O("#93a06c").getHexString()}`;for(let h=0;h<520;h++){const u=s()*e,d=s()*e,f=.8+s()*4.2;i.globalAlpha=.08+s()*.18,i.fillStyle=s()>.63?l:s()>.5?"#ded6c0":"#3a362c",i.beginPath(),i.arc(u,d,f,0,Math.PI*2),i.fill()}i.globalAlpha=1;const c=on(n,{repeat:!0});return c.repeat.set(1.25,1.25),Kt.set(t,c),c}function iv(){if(Kt.has("needleBrush"))return Kt.get("needleBrush");const o=256,t=sn(o,o),e=t.getContext("2d"),n=hn(4801);e.clearRect(0,0,o,o);const i=o*.5,s=o*.87;for(let a=0;a<46;a++){const l=(n()-.5)*2.1,c=78+n()*122,h=i+Math.sin(l)*c*.9,u=s-Math.cos(l)*c;e.strokeStyle=n()>.25?"rgba(255, 255, 250, 0.8)":"rgba(188, 196, 176, 0.75)",e.lineWidth=1.1+n()*2.1,e.beginPath(),e.moveTo(i+(n()-.5)*18,s),e.quadraticCurveTo((i+h)*.5+(n()-.5)*20,(s+u)*.5,h,u),e.stroke()}for(let a=0;a<34;a++){const l=(n()-.5)*2.6,c=26+n()*54;e.strokeStyle="rgba(230, 235, 220, 0.55)",e.lineWidth=1+n()*1.6,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(l)*c,s-Math.cos(l)*c),e.stroke()}e.strokeStyle="rgba(120, 88, 54, 0.6)",e.lineWidth=3.4,e.beginPath(),e.moveTo(i,s+14),e.quadraticCurveTo(i-8,s-18,i+2,s-42),e.stroke();const r=on(t);return Kt.set("needleBrush",r),r}function sv(){if(Kt.has("grassBrush"))return Kt.get("grassBrush");const o=256,t=sn(o,o),e=t.getContext("2d"),n=hn(9917);e.clearRect(0,0,o,o);const i=o*.93;for(let r=0;r<22;r++){const a=o*.5+(n()-.5)*86,l=(n()-.5)*.8,c=78+n()*118,h=2.4+n()*3.6,u=a+Math.sin(l)*c*.9,d=i-Math.cos(l)*c,f=n()>.3?"rgba(255,255,248,0.9)":"rgba(200,206,184,0.82)";e.strokeStyle=f,e.lineWidth=h,e.lineCap="round",e.beginPath(),e.moveTo(a,i),e.bezierCurveTo(a+Math.sin(l)*c*.2,i-c*.4,a+Math.sin(l+.24)*c*.6,i-c*.7,u,d),e.stroke(),e.strokeStyle="rgba(255,255,250,0.5)",e.lineWidth=Math.max(.8,h*.32),e.beginPath(),e.moveTo(a+1.2,i),e.quadraticCurveTo(a+Math.sin(l+.2)*c*.5,i-c*.55,u,d),e.stroke()}for(let r=0;r<12;r++){const a=o*.5+(n()-.5)*150,l=40+n()*100;e.fillStyle=n()>.45?"rgba(255,248,220,0.7)":"rgba(205,199,166,0.7)",e.beginPath(),e.ellipse(a,l,1.4+n()*2.4,2.4+n()*3.6,n()*Math.PI,0,Math.PI*2),e.fill()}const s=on(t);return Kt.set("grassBrush",s),s}function ov(){if(Kt.has("snowBrush"))return Kt.get("snowBrush");const o=512,t=sn(o,o),e=t.getContext("2d"),n=hn(4811);e.fillStyle="#f7fafd",e.fillRect(0,0,o,o);for(let s=0;s<150;s++){const r=n()*o,a=n()*o,l=18+n()*96,c=e.createRadialGradient(r,a,0,r,a,l),h=n();c.addColorStop(0,h>.62?`rgba(255,253,244,${.12+n()*.18})`:`rgba(142,168,189,${.06+n()*.12})`),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-l,a-l,l*2,l*2)}for(let s=0;s<44;s++){const r=n()*o,a=-40+n()*o,l=90+n()*230,c=-.42+(n()-.5)*.35,h=5+n()*18,u=n()>.46;e.save(),e.translate(r,a),e.rotate(c);const d=e.createLinearGradient(-l*.5,0,l*.5,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.35,u?"rgba(255,255,250,0.46)":"rgba(160,181,198,0.24)"),d.addColorStop(.7,u?"rgba(255,255,248,0.3)":"rgba(140,163,184,0.17)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.ellipse(0,0,l*.5,h*.5,0,0,Math.PI*2),e.fill(),e.restore()}for(let s=0;s<1200;s++){const r=n()*o,a=n()*o,l=2+n()*12,c=-.45+(n()-.5)*.8;e.strokeStyle=n()>.5?`rgba(255,255,252,${.12+n()*.24})`:`rgba(146,171,190,${.08+n()*.18})`,e.lineWidth=.6+n()*2.2,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.sin(c)*l,a-Math.cos(c)*l),e.stroke()}for(let s=0;s<70;s++){const r=n()*o,a=n()*o,l=16+n()*54,c=-.5+(n()-.5)*.55;e.strokeStyle=n()>.4?`rgba(255,255,251,${.18+n()*.2})`:`rgba(132,158,180,${.1+n()*.16})`,e.lineWidth=.7+n()*2.6,e.beginPath(),e.moveTo(r,a),e.quadraticCurveTo(r+Math.sin(c)*l*.5+2,a-Math.cos(c)*l*.5,r+Math.sin(c)*l,a-Math.cos(c)*l),e.stroke()}const i=on(t,{repeat:!0});return Kt.set("snowBrush",i),i}function cl(o=33){const t=`bark-${o}`;if(Kt.has(t))return Kt.get(t);const e=512,n=512,i=sn(e,n),s=i.getContext("2d"),r=hn(o);s.fillStyle="#6a4d35",s.fillRect(0,0,e,n);for(let l=0;l<34;l++){const c=r()*e,h=12+r()*58,u=s.createLinearGradient(c,0,c+h,0),d=r()>.5;u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,d?"rgba(38,24,14,0.18)":"rgba(206,170,126,0.14)"),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.fillRect(c,0,h,n)}for(let l=0;l<420;l++){const c=r()*e,h=-30+r()*40,u=n*(.5+r()*.8),d=-10+r()*20,f=r()>.52;s.strokeStyle=f?`rgba(38, 24, 14, ${.08+r()*.22})`:`rgba(196, 158, 112, ${.05+r()*.16})`,s.lineWidth=.7+r()*4.8,s.beginPath(),s.moveTo(c,h),s.bezierCurveTo(c+d,h+u*.3,c-d*.7,h+u*.7,c+d*.3,h+u),s.stroke()}for(let l=0;l<9;l++){const c=30+r()*(e-60),h=30+r()*(n-60),u=12+r()*30,d=24+r()*64;s.strokeStyle=`rgba(30, 18, 10, ${.25+r()*.2})`,s.lineWidth=2+r()*3,s.beginPath(),s.ellipse(c,h,u,d,(r()-.5)*.4,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(188, 148, 102, 0.2)",s.lineWidth=1.4,s.beginPath(),s.ellipse(c+2,h+2,u*.7,d*.7,0,0,Math.PI*2),s.stroke()}for(let l=0;l<210;l++){const c=r()*e,h=r()>.55?r()*n:n-r()*n*.35,u=1+r()*7;s.fillStyle=`rgba(${72+r()*34}, ${108+r()*48}, ${48+r()*30}, ${.05+r()*.2})`,s.beginPath(),s.ellipse(c,h,u,u*(.4+r()*.5),r()*Math.PI,0,Math.PI*2),s.fill()}const a=on(i,{repeat:!0});return a.repeat.set(1.4,1.1),Kt.set(t,a),a}function ua(){if(Kt.has("paintedGround"))return Kt.get("paintedGround");const o=512,t=sn(o,o),e=t.getContext("2d"),n=hn(6109);e.fillStyle="#f4f1e0",e.fillRect(0,0,o,o);for(let s=0;s<120;s++){const r=n()*o,a=n()*o,l=14+n()*90,c=e.createRadialGradient(r,a,0,r,a,l),h=n()>.5;c.addColorStop(0,h?"rgba(92,105,62,0.09)":"rgba(255,252,220,0.12)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-l,a-l,l*2,l*2)}for(let s=0;s<2600;s++){const r=n()*o,a=n()*o,l=3+n()*16,c=-Math.PI*.5+(n()-.5)*1.1,h=n()>.48;e.strokeStyle=h?`rgba(255, 255, 230, ${.06+n()*.16})`:`rgba(55, 78, 38, ${.05+n()*.14})`,e.lineWidth=.7+n()*1.5,e.beginPath(),e.moveTo(r,a),e.quadraticCurveTo(r+Math.cos(c+.4)*l*.4,a+Math.sin(c+.4)*l*.4,r+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}for(let s=0;s<700;s++)e.fillStyle=n()>.6?"rgba(255,250,212,0.35)":"rgba(63,50,34,0.22)",e.fillRect(n()*o,n()*o,1+n()*2,1+n()*3);const i=on(t,{repeat:!0});return i.repeat.set(4.2,4.2),Kt.set("paintedGround",i),i}function vo(o="#c9a77c",t="#8f6d4d"){const e=`wool-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=sn(n,n),s=i.getContext("2d"),r=hn(2287);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<46;l++){const c=l/46*n;s.strokeStyle=l%2?`rgba(255,255,255,${.025+r()*.05})`:`rgba(60,42,26,${.02+r()*.05})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,c),s.lineTo(n,c+(r()-.5)*3),s.stroke()}for(let l=0;l<90;l++){const c=r()*n,h=r()*n,u=8+r()*30;s.strokeStyle=r()>.5?t:"rgba(255,246,224,0.25)",s.globalAlpha=.08+r()*.16,s.lineWidth=.8+r()*2.2,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c+u*.5,h+(r()-.5)*7,c+u,h+(r()-.5)*3),s.stroke()}s.globalAlpha=1;for(let l=0;l<420;l++)s.fillStyle=r()>.4?"rgba(255,248,230,0.3)":"rgba(70,48,30,0.18)",s.fillRect(r()*n,r()*n,.8+r()*2,.8+r()*1.4);const a=on(i,{repeat:!0});return a.repeat.set(2,2),Kt.set(e,a),a}function pc(o="#9c5b4c",t="#6e3a31"){const e=`cloth-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=sn(n,n),s=i.getContext("2d"),r=hn(5519);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<70;l++){const c=r()*n;s.strokeStyle=r()>.5?t:"rgba(255,238,210,0.14)",s.globalAlpha=.05+r()*.12,s.lineWidth=2+r()*6,s.beginPath(),s.moveTo(-10,c),s.wavy=!0,s.bezierCurveTo(n*.3,c+(r()-.5)*6,n*.66,c+(r()-.5)*6,n+10,c),s.stroke()}s.globalAlpha=1;for(let l=0;l<800;l++)s.fillStyle=r()>.5?"rgba(255,240,215,0.12)":"rgba(40,24,18,0.12)",s.fillRect(r()*n,r()*n,1,1+r()*2);const a=on(i,{repeat:!0});return a.repeat.set(1.6,1.6),Kt.set(e,a),a}function xn(o="#7d5638",t="#523522"){const e=`paintedWood-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=256,s=sn(n,i),r=s.getContext("2d"),a=hn(1871);r.fillStyle=o,r.fillRect(0,0,n,i);for(let c=0;c<360;c++){const h=a()*i,u=-30+a()*80,d=n*(.45+a()*.7);r.strokeStyle=a()>.45?`rgba(43, 26, 14, ${.04+a()*.16})`:`rgba(228, 190, 140, ${.03+a()*.12})`,r.lineWidth=.6+a()*3,r.beginPath(),r.moveTo(u,h),r.bezierCurveTo(u+d*.3,h+(a()-.5)*12,u+d*.65,h+(a()-.5)*16,u+d,h+(a()-.5)*8),r.stroke()}for(let c=0;c<5;c++){const h=a()*n,u=a()*i;for(let d=5;d<22;d+=4)r.strokeStyle=`rgba(48, 28, 15, ${.18-d*.004})`,r.lineWidth=1.2,r.beginPath(),r.ellipse(h,u,d*1.8,d*.6,0,0,Math.PI*2),r.stroke()}for(let c=1;c<4;c++){const h=c/4*i+(a()-.5)*4;r.strokeStyle="rgba(35, 20, 10, 0.3)",r.lineWidth=2,r.beginPath(),r.moveTo(0,h),r.lineTo(n,h+(a()-.5)*2),r.stroke()}for(let c=0;c<900;c++)r.fillStyle=a()>.5?"rgba(255,232,190,0.08)":"rgba(40,22,12,0.07)",r.fillRect(a()*n,a()*i,2+a()*8,.8);const l=on(s,{repeat:!0});return l.repeat.set(1.2,1.2),Kt.set(e,l),l}function rv(){if(Kt.has("fall-foam"))return Kt.get("fall-foam");const o=512,t=sn(o,o),e=t.getContext("2d"),n=hn(5317);e.clearRect(0,0,o,o);const i=r=>{for(const a of[-o,0,o])e.save(),e.translate(0,a),r(),e.restore()};for(let r=0;r<80;r++){const a=n()*o,l=n()*o,c=30+n()*92;i(()=>{const h=e.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,`rgba(255,255,255,${.12+n()*.2})`),h.addColorStop(.6,`rgba(255,255,255,${.04+n()*.1})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(a-c,l-c,c*2,c*2)})}for(let r=0;r<330;r++){const a=n()*o,l=n()*o,c=50+n()*190,h=4+n()*22,u=(n()-.5)*.3,d=.06+n()*.26,f=n()>.2?"255, 255, 252":"198, 232, 233";i(()=>go(e,a,l,c,h,u,`rgba(${f},1)`,d))}for(let r=0;r<90;r++){const a=n()*o,l=n()*o,c=1.4+n()*5.2;i(()=>{e.fillStyle=`rgba(255,255,255,${.2+n()*.4})`,e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill()})}const s=on(t,{repeat:!0});return s.wrapS=s.wrapT=Rs,s.generateMipmaps=!1,s.minFilter=Kn,Kt.set("fall-foam",s),s}function av(){if(Kt.has("mist-puff"))return Kt.get("mist-puff");const o=256,t=sn(o,o),e=t.getContext("2d"),n=hn(4271);e.clearRect(0,0,o,o);for(let r=0;r<30;r++){const a=n()*Math.PI*2,l=Math.pow(n(),.6)*o*.24,c=o*.5+Math.cos(a)*l,h=o*.5+Math.sin(a)*l*.86,u=o*(.1+n()*.2),d=.06+n()*.13,f=e.createRadialGradient(c,h,0,c,h,u);f.addColorStop(0,`rgba(255,255,255,${d})`),f.addColorStop(.55,`rgba(250,255,253,${d*.6})`),f.addColorStop(1,"rgba(250,255,253,0)"),e.fillStyle=f,e.fillRect(c-u,h-u,u*2,u*2)}for(let r=0;r<14;r++){const a=o*(.2+n()*.6),l=o*(.2+n()*.6),c=o*(.06+n()*.12);e.strokeStyle=`rgba(255,255,255,${.05+n()*.08})`,e.lineWidth=3+n()*9,e.beginPath(),e.arc(a,l,c,n()*Math.PI,n()*Math.PI+1.6),e.stroke()}const i=e.createRadialGradient(o/2,o/2,o*.18,o/2,o/2,o*.5);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.72,"rgba(255,255,255,0.75)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.globalCompositeOperation="destination-in",e.fillStyle=i,e.fillRect(0,0,o,o),e.globalCompositeOperation="source-over";const s=on(t);return Kt.set("mist-puff",s),s}function du(o="#3b3732",t="#7b5134"){const e=`iron-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=sn(n,n),s=i.getContext("2d"),r=hn(4417);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<180;l++){const c=r()*n,h=r()*n,u=2+r()*22,d=s.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,r()>.3?"rgba(8,8,8,0.22)":"rgba(200,190,170,0.08)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-u,h-u,u*2,u*2)}for(let l=0;l<46;l++){const c=r()*n,h=r()*n;s.fillStyle=`rgba(123, 81, 52, ${.05+r()*.22})`,s.beginPath(),s.ellipse(c,h,2+r()*9,1+r()*4,r()*Math.PI,0,Math.PI*2),s.fill()}for(let l=0;l<120;l++)s.strokeStyle=`rgba(220, 210, 192, ${.025+r()*.07})`,s.lineWidth=.6+r(),s.beginPath(),s.moveTo(r()*n,r()*n),s.lineTo(r()*n,r()*n),s.stroke();const a=on(i,{repeat:!0});return a.repeat.set(2,2),Kt.set(e,a),a}function lv(o="day"){const t=`windowGlass-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=320,i=sn(e,n),s=i.getContext("2d"),r=hn(6621),a=o==="night",l=s.createLinearGradient(0,0,0,n);if(a?(l.addColorStop(0,"#0b1630"),l.addColorStop(.45,"#243b58"),l.addColorStop(.78,"#68757c"),l.addColorStop(1,"#9b8d78")):(l.addColorStop(0,"#79a8cf"),l.addColorStop(.38,"#b6d1da"),l.addColorStop(.66,"#efd0a0"),l.addColorStop(.83,"#dc9d72"),l.addColorStop(1,"#7b7d58")),s.fillStyle=l,s.fillRect(0,0,e,n),a){for(let f=0;f<70;f++){const g=r()*e,v=r()*n*.62;s.fillStyle=`rgba(240,246,255,${.3+r()*.65})`,s.beginPath(),s.arc(g,v,.4+r()*1.2,0,Math.PI*2),s.fill()}const d=s.createRadialGradient(e*.72,n*.23,1,e*.72,n*.23,24);d.addColorStop(0,"rgba(255,250,232,0.95)"),d.addColorStop(.35,"rgba(240,238,218,0.55)"),d.addColorStop(1,"rgba(240,238,218,0)"),s.fillStyle=d,s.beginPath(),s.arc(e*.72,n*.23,24,0,Math.PI*2),s.fill()}else for(let d=0;d<8;d++){const f=r()*e,g=n*(.2+r()*.42),v=24+r()*60,p=6+r()*12,m=s.createRadialGradient(f,g,0,f,g,v);m.addColorStop(0,"rgba(255,250,240,0.28)"),m.addColorStop(1,"rgba(255,250,240,0)"),s.save(),s.translate(f,g),s.scale(1,p/v),s.fillStyle=m,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.fill(),s.restore()}s.fillStyle=a?"rgba(23,32,38,0.6)":"rgba(96,112,80,0.42)",s.beginPath(),s.moveTo(0,n*.77);for(let d=0;d<=e;d+=16)s.lineTo(d,n*.77+Math.sin(d*.035+1.2)*10+Math.sin(d*.09)*4);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill(),s.fillStyle=a?"rgba(17,24,27,0.7)":"rgba(73,88,58,0.55)",s.beginPath(),s.moveTo(0,n*.85);for(let d=0;d<=e;d+=14)s.lineTo(d,n*.85+Math.sin(d*.055+.4)*12);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill();for(let d=0;d<16;d++){const f=r()*e,g=n*(.78+r()*.13),v=3+r()*8;s.fillStyle=a?"rgba(12,18,18,0.8)":"rgba(53,67,43,0.75)",s.beginPath(),s.ellipse(f,g,v,v*.8,0,0,Math.PI*2),s.fill(),s.fillRect(f-.7,g,1.4,v*1.3)}s.save(),s.globalCompositeOperation="screen";const c=s.createLinearGradient(0,0,e,n);c.addColorStop(0,"rgba(255,255,255,0.18)"),c.addColorStop(.22,"rgba(255,255,255,0.05)"),c.addColorStop(.24,"rgba(255,255,255,0)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=c,s.fillRect(0,0,e,n),s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=7,s.beginPath(),s.moveTo(-20,n*.15),s.lineTo(e*.5,-20),s.stroke(),s.restore();const h=s.createLinearGradient(0,n-38,0,n);h.addColorStop(0,"rgba(255, 198, 118, 0)"),h.addColorStop(1,"rgba(255, 198, 118, 0.28)"),s.fillStyle=h,s.fillRect(0,n-38,e,38);const u=on(i);return Kt.set(t,u),u}function cv(){if(Kt.has("lampGlass"))return Kt.get("lampGlass");const o=128,t=sn(o,o),e=t.getContext("2d"),n=e.createRadialGradient(o*.5,o*.62,4,o*.5,o*.5,o*.72);n.addColorStop(0,"#fff5cf"),n.addColorStop(.35,"#ffd989"),n.addColorStop(.7,"#e9a84e"),n.addColorStop(1,"#9b5b2c"),e.fillStyle=n,e.fillRect(0,0,o,o);for(let s=0;s<40;s++)e.fillStyle=`rgba(90,54,28,${.03+Math.random()*.08})`,e.beginPath(),e.arc(Math.random()*o,Math.random()*o,2+Math.random()*14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,252,226,0.7)",e.beginPath(),e.ellipse(o*.5,o*.55,4,10,0,0,Math.PI*2),e.fill();const i=on(t,{repeat:!1});return Kt.set("lampGlass",i),i}function hv(o=0){const t=`koi-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=128,i=sn(e,n),s=i.getContext("2d"),r=hn(3300+o*71),a=[{base:"#f6e9d2",patch:"#e46f35",patch2:"#c94a2d",fin:"#eaa272"},{base:"#f2dcae",patch:"#d1402c",patch2:"#a92722",fin:"#de8a62"},{base:"#efe6d6",patch:"#2f2c2a",patch2:"#5b554d",fin:"#7a7066"},{base:"#f4e6c8",patch:"#e9a23c",patch2:"#d78124",fin:"#f0bf74"}],l=a[o%a.length];s.fillStyle=l.base,s.fillRect(0,0,e,n);for(let u=0;u<22;u++){const d=r()*e,f=r()*n,g=16+r()*48,v=8+r()*22,p=s.createRadialGradient(d,f,0,d,f,g),m=r()>.4?l.patch:l.patch2;p.addColorStop(0,m),p.addColorStop(.62,m),p.addColorStop(.86,`${m}99`),p.addColorStop(1,"rgba(255,255,255,0)"),s.globalAlpha=.72+r()*.28,s.save(),s.translate(d,f),s.scale(1,v/g),s.fillStyle=p,s.beginPath(),s.arc(0,0,g,0,Math.PI*2),s.fill(),s.restore()}for(let u=0;u<16;u++){const d=r()*e,f=n*(.18+r()*.34),g=4+r()*13;s.globalAlpha=.45+r()*.4,s.fillStyle=r()>.5?l.patch2:l.patch,s.beginPath(),s.ellipse(d,f,g*(1.2+r()),g*.55,(r()-.5)*.7,0,Math.PI*2),s.fill()}s.globalAlpha=1;const c=s.createLinearGradient(0,0,0,n);c.addColorStop(0,"rgba(44,38,32,0.28)"),c.addColorStop(.32,"rgba(44,38,32,0.04)"),c.addColorStop(.66,"rgba(255,252,240,0.06)"),c.addColorStop(1,"rgba(255,252,240,0.34)"),s.fillStyle=c,s.fillRect(0,0,e,n);for(let u=8;u<n;u+=9)for(let d=u/9%2?4:10;d<e;d+=14)s.strokeStyle=r()>.5?"rgba(255,248,230,0.17)":"rgba(72,48,32,0.12)",s.lineWidth=.8,s.beginPath(),s.arc(d,u,4.2,-.2,Math.PI+.2),s.stroke();for(let u=0;u<60;u++)s.fillStyle=`rgba(255, 252, 235, ${.05+r()*.13})`,s.beginPath(),s.ellipse(r()*e,r()*n,1+r()*5,.5+r()*1.5,0,0,Math.PI*2),s.fill();const h=on(i,{repeat:!0});return h.repeat.set(1,1),Kt.set(t,h),h}const uv=zs(de.seed+771),fu=zs(de.seed+4077);function pu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,h=ee(((o-s.x)*a+(t-s.z)*l)/c,0,1),u=s.x+a*h,d=s.z+l*h;n=Math.min(n,Math.hypot(o-u,t-d))}return n}class dv{constructor({lowPower:t=!1}={}){this.segments=t?150:200,this.rings=t?78:104,this.group=new nt,this.group.name="terrain",this.build()}build(){const t=this.segments,e=this.rings,n=de.radius,i=[],s=[],r=[];i.push(0,Yt(0,0),0),r.push(.5,.5);for(let f=1;f<=e;f++){const g=f/e*n;for(let v=0;v<t;v++){const p=v/t*Math.PI*2,m=1+.0045*Math.sin(p*7+1.7)+.003*Math.sin(p*13-.8),x=g*m,y=Math.cos(p)*x,w=Math.sin(p)*x;i.push(y,Yt(y,w),w),r.push(y/(n*2)+.5,w/(n*2)+.5)}}const a=[],l=f=>1+(f-1)*t;for(let f=0;f<t;f++){const g=f,v=(f+1)%t;a.push(0,l(1)+v,l(1)+g)}for(let f=1;f<e;f++){const g=l(f),v=l(f+1);for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,y=g+m,w=v+p,E=v+m;a.push(x,y,w),a.push(y,E,w)}}const c=new ce;c.setAttribute("position",new It(i,3)),c.setAttribute("uv",new It(r,2)),c.setIndex(a),c.computeVertexNormals(),this.colorize(c,s),c.setAttribute("color",new It(s,3)),c.computeBoundingSphere();const h=ua(),u=new Et({vertexColors:!0,map:h,roughness:.96,metalness:0,dithering:!0});this.snowUniform=zn(u),this.material=u,this.geometry=c;const d=new U(c,u);d.name="island-ground",d.castShadow=!0,d.receiveShadow=!0,this.mesh=d,this.group.add(d)}colorize(t,e){const n=t.attributes.position,i=t.attributes.normal,s=new O("#6e9a4f"),r=new O("#8ab764"),a=new O("#537b3d"),l=new O("#a3a45f"),c=new O("#948b78"),h=new O("#6d6758"),u=new O("#b3a273"),d=new O("#655743"),f=new O("#6e563d"),g=new O,v=new O;for(let p=0;p<n.count;p++){const m=n.getX(p),x=n.getY(p),y=n.getZ(p),w=i.getY(p),E=wi(uv,m*.55,y*.55,3)*.5+.5,T=fu(m*2.35,y*2.35)*.5+.5,P=wi(fu,m*.19+8,y*.19-4,2)*.5+.5;g.copy(s).lerp(r,ee(E*.9+T*.15,0,1)),g.lerp(a,ee((P-.54)*1.8,0,1)*.55),g.lerp(r,le(1.5,2.6,x)*.32);const R=1-le(2.2,4.3,Math.hypot(m- -2.35,y-1.7));g.lerp(l,R*.28);const S=(1-le(.6,.82,w))*(.45+T*.25);v.copy(h).lerp(c,T),g.lerp(v,S);const M=j2(m,y);g.lerp(u,M*.38);const I=zi(m,y),F=Ni(m,y),N=Math.max(Rt.waterY-x,0)*(I<Rt.radius+.4?1:.35);N>.01&&g.lerp(d,ee(N*2.4,0,.75));const W=rs(F.t)*.5;if(F.dist<W+.52){const K=1-le(W-.05,W+.4,F.dist),k=le(W,W+.32,F.dist);v.copy(d).lerp(u,k*.22),v.lerp(h,le(.58,.86,T)*.14),g.lerp(v,K*.92)}const X=Math.hypot(m,y)/de.radius;g.lerp(f,le(.9,.995,X)*.55);const $=(T-.5)*.06;g.r=ee(g.r+$,0,1),g.g=ee(g.g+$*.8,0,1),g.b=ee(g.b+$*.5,0,1),e.push(g.r,g.g,g.b)}}getHeightAt(t,e){return Yt(t,e)}getNormalAt(t,e){return hu(t,e)}isInside(t,e,n=.45){return Math.hypot(t,e)<=de.radius-n}isPlantable(t,e,n="tree"){if(!this.isInside(t,e,n==="tree"?.5:.38)||hu(t,e).y<(n==="tree"?.76:.68))return!1;const s=n==="tree"?.32:.14;if(zi(t,e)<Rt.radius+s||Ni(t,e).dist<Mi.width+(n==="tree"?.42:.2))return!1;for(const l of Ld){const c=n==="tree"?1.5:1.15;if(Math.hypot(t-l.x,e-l.z)<c)return!1}return!(Math.hypot(t-ho.x,e-ho.z)<.95||Math.hypot(t-es.x,e-es.z)<1.5||Math.hypot(t-Qn.x,e-Qn.z)<.75||Math.min(pu(t,e,os.main),pu(t,e,os.tower))<(n==="tree"?.75:.35))}update(t,e){}dispose(){this.geometry.dispose(),this.material.dispose()}}function qe(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new ce;let c=0;for(let h=0;h<o.length;++h){const u=o[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=o[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=mu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=mu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function mu(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){const h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new we(r,e,n);let l=0;for(let c=0;c<o.length;++c){const h=o[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Dn=new Map;function Ma(o=64){const t=document.createElement("canvas");return t.width=o,t.height=o,t}function xo(){if(Dn.has("softDot"))return Dn.get("softDot");const o=Ma(128),t=o.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.72)"),e.addColorStop(.7,"rgba(255,255,255,0.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new us(o);return n.colorSpace=Qe,Dn.set("softDot",n),n}function Oc(){if(Dn.has("glow"))return Dn.get("glow");const o=Ma(256),t=o.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.15,"rgba(255,255,255,0.5)"),e.addColorStop(.45,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new us(o);return n.colorSpace=Qe,Dn.set("glow",n),n}function fv(){if(Dn.has("sun"))return Dn.get("sun");const o=256,t=Ma(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,255,245,1)"),n.addColorStop(.18,"rgba(255,248,214,1)"),n.addColorStop(.27,"rgba(255,226,158,0.96)"),n.addColorStop(.45,"rgba(255,196,120,0.32)"),n.addColorStop(.75,"rgba(255,186,110,0.08)"),n.addColorStop(1,"rgba(255,186,110,0)"),e.fillStyle=n,e.fillRect(0,0,o,o);const i=new us(t);return i.colorSpace=Qe,Dn.set("sun",i),i}function pv(){if(Dn.has("moon"))return Dn.get("moon");const o=256,t=Ma(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,40,128,128,128);n.addColorStop(0,"rgba(250,250,245,1)"),n.addColorStop(.24,"rgba(244,245,236,1)"),n.addColorStop(.3,"rgba(236,240,232,0.55)"),n.addColorStop(.55,"rgba(220,232,245,0.12)"),n.addColorStop(1,"rgba(220,232,245,0)"),e.fillStyle=n,e.fillRect(0,0,o,o),e.fillStyle="rgba(175,186,192,0.35)";for(const[s,r,a]of[[112,110,10],[145,138,7],[126,155,5],[150,100,4]])e.beginPath(),e.arc(s,r,a,0,Math.PI*2),e.fill();const i=new us(t);return i.colorSpace=Qe,Dn.set("moon",i),i}function mv(){if(Dn.has("streakGlow"))return Dn.get("streakGlow");const o=document.createElement("canvas");o.width=256,o.height=32;const t=o.getContext("2d"),e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,0.6)"),e.addColorStop(.8,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.filter="blur(2px)",t.fillRect(0,13,256,6);const n=new us(o);return n.colorSpace=Qe,Dn.set("streakGlow",n),n}const Ki=[{r:1,d:0,kind:"grass"},{r:1.025,d:.22,kind:"grass"},{r:.985,d:.72,kind:"soil"},{r:.945,d:1.35,kind:"rock"},{r:.89,d:2.15,kind:"rock"},{r:.81,d:3.05,kind:"rock"},{r:.7,d:3.95,kind:"rock"},{r:.56,d:4.85,kind:"rock"},{r:.41,d:5.7,kind:"rock"},{r:.27,d:6.45,kind:"rock"},{r:.14,d:7.1,kind:"rock"},{r:.045,d:7.65,kind:"rock"}];function hl(o,t,e){if(o==="grass")return new O("#6e9350").lerp(new O("#7d9856"),t());if(o==="soil")return new O("#7d6446").lerp(new O("#5f4a34"),t());const n=new O("#9b8b74").lerp(new O("#786a59"),t()).lerp(new O("#544a41"),le(1,6,e)*.3);return t()>.82&&n.lerp(new O("#63764c"),.35),n}class gv{constructor({terrain:t,lowPower:e=!1}={}){this.group=new nt,this.group.name="island",this.terrain=t,this.lowPower=e,this.floatingRocks=[],this.floatingTreeSpots=[],this.floatingGrassSpots=[],this.random=Me(de.seed+55),this.buildMaterials(),this.buildUnderside(),this.buildRimSkirt(),this.buildRimDrapes(),this.buildRoots(),this.buildCrystals(),this.buildFloatingRocks(),this.buildDistantIslands()}buildMaterials(){const t=gi("#7d7464");this.rockTexture=t,this.underMaterial=new Et({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0,emissive:new O("#2d3b44"),emissiveIntensity:.4}),this.rockMaterial=new Et({map:t,bumpMap:t,bumpScale:.035,color:"#b9ad99",roughness:1,metalness:0,flatShading:!0}),this.snowUniform=zn(this.underMaterial),this.rockDropMaterial=new Et({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0});const e=ua();this.mossMaterial=new Et({map:e,bumpMap:e,bumpScale:.018,color:"#d7e3bd",roughness:1,metalness:0}),this.rockSnow=zn(this.rockMaterial),this.rockDropSnow=zn(this.rockDropMaterial),this.mossSnow=zn(this.mossMaterial,0,{mode:"dust",snowColor:"#e4edf4",strength:.92})}buildUnderside(){const t=this.lowPower?80:120,e=[],n=[],i=[],s=[],r=this.random,a=[];for(let f=0;f<Ki.length;f++){const g=Ki[f],v=e.length/3;a.push(v);for(let p=0;p<t;p++){const m=p/t*xe,x=1+(r()-.5)*(f>2?.16:.055),y=de.radius*g.r*x,w=g.d-(r()-.5)*(f>1?.4:.08);let E;f===0?E=Yt(Math.cos(m)*(de.radius-.1),Math.sin(m)*(de.radius-.1))-.035:f===1?E=Yt(Math.cos(m)*(de.radius-.1),Math.sin(m)*(de.radius-.1))-g.d:E=de.topY-w,e.push(Math.cos(m)*y,E,Math.sin(m)*y),i.push(p/t*4,1-Math.min(g.d/8.2,1)*2.6);const T=hl(g.kind,r,g.d);n.push(T.r,T.g,T.b)}}const l=e.length/3;e.push(0,de.topY-8.1,0),i.push(.5,0);const c=new O("#4a4038");n.push(c.r,c.g,c.b);for(let f=0;f<Ki.length-1;f++){const g=a[f],v=a[f+1];for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,y=g+m,w=v+p,E=v+m;s.push(x,y,w),s.push(y,E,w)}}const h=a[a.length-1];for(let f=0;f<t;f++){const g=(f+1)%t;s.push(h+f,h+g,l)}const u=new ce;u.setAttribute("position",new It(e,3)),u.setAttribute("color",new It(n,3)),u.setAttribute("uv",new It(i,2)),u.setIndex(s),u.computeVertexNormals();const d=new U(u,this.underMaterial);d.castShadow=!0,d.receiveShadow=!0,d.name="island-underside",this.underMesh=d,this.group.add(d)}buildRimSkirt(){const t=this.lowPower?96:144,e=Me(de.seed+211),n=[{r:.968,d:-.12,kind:"soil",under:!0},{r:1,d:.03,kind:"grass"},{r:1.016,d:-.05,kind:"grass"},{r:1.006,d:-.26,kind:"soil",grassy:.3},{r:.998,d:-.52,kind:"soil",grassy:.14},{r:.992,d:-.86,kind:"soil"},{r:.986,d:-1.2,kind:"soil"},{r:.979,d:-1.58,kind:"rock"},{r:.972,d:-2,kind:"rock"},{r:.964,d:-2.48,kind:"rock"}],i=[],s=[],r=[],a=[],l=[];for(let u=0;u<n.length;u++){const d=n[u];l.push(i.length/3);for(let f=0;f<t;f++){const g=f/t*xe,v=1+.0045*Math.sin(g*7+1.7)+.003*Math.sin(g*13-.8),p=de.radius*d.r*v,m=Math.cos(g)*p,x=Math.sin(g)*p,y=Yt(Math.cos(g)*(de.radius-.02),Math.sin(g)*(de.radius-.02)),w=d.under?Yt(m,x)+d.d:y+d.d,E=u<2?0:(e()-.5)*(u>3?.16:.05);i.push(m,w+E,x),r.push(f/t*5,1-Math.min(u/3,1));const T=new O("#89a860"),P=new O("#6b8849"),R=new O("#6a553b"),S=new O("#4c3f2f");let M;if(d.kind==="grass"){M=T.clone().lerp(P,e()*.6);const I=ee(-d.d/.3,0,1);M.lerp(R,I*.16+e()*.05)}else d.kind==="soil"?(M=R.clone().lerp(S,e()*.55),d.grassy&&M.lerp(P,d.grassy*(.6+e()*.4)),e()>.72&&M.lerp(new O("#63764c"),.18+e()*.2)):(M=hl("rock",e,d.d<-2.1?2.8:1.6),e()>.86&&M.lerp(new O("#5f7249"),.22));s.push(M.r,M.g,M.b)}}for(let u=0;u<n.length-1;u++){const d=l[u],f=l[u+1];for(let g=0;g<t;g++){const v=(g+1)%t,p=d+g,m=d+v,x=f+g,y=f+v;a.push(p,m,x),a.push(m,y,x)}}const c=new ce;c.setAttribute("position",new It(i,3)),c.setAttribute("color",new It(s,3)),c.setAttribute("uv",new It(r,2)),c.setIndex(a),c.computeVertexNormals();const h=new U(c,this.underMaterial);h.castShadow=!0,h.receiveShadow=!0,h.name="island-rim-skirt",this.rimSkirt=h,this.group.add(h)}buildRimDrapes(){const t=Me(de.seed+733),e=[],n=this.lowPower?28:48,i=["#597741","#68884b","#4c6a37","#748f52"],s=new _(0,1,0);for(let h=0;h<n;h++){const u=t()*xe,d=de.radius*(1.002+t()*.012),f=Math.cos(u)*d,g=Math.sin(u)*d,v=Yt(Math.cos(u)*(de.radius-.02),Math.sin(u)*(de.radius-.02)),p=new pe(1,this.lowPower?6:8,4,0,xe,0,Math.PI*.54);p.scale(.17+t()*.24,.06+t()*.08,.15+t()*.2);const m=new _(Math.cos(u),-.3-t()*.35,Math.sin(u)).normalize();p.applyQuaternion(new Ee().setFromUnitVectors(s,m)),p.translate(f,v-.12-t()*.42,g);const x=new O(i[Math.floor(t()*i.length)]);x.offsetHSL(0,0,(t()-.5)*.06);const y=[];for(let w=0;w<p.attributes.position.count;w++)y.push(x.r,x.g,x.b);p.setAttribute("color",new It(y,3)),e.push(p)}const r=qe(e,!1);e.forEach(h=>h.dispose());const a=ua(),l=new Et({vertexColors:!0,map:a,bumpMap:a,bumpScale:.02,roughness:1,metalness:0});this.drapeSnow=zn(l,0,{mode:"dust",snowColor:"#e2ecf3",strength:.7});const c=new U(r,l);c.name="island-rim-drapes",c.castShadow=!0,c.receiveShadow=!0,this.group.add(c),this.rimDrapes=c}buildRoots(){const t=[],e=Me(de.seed+9),n=new Et({vertexColors:!0,roughness:.95,metalness:0});for(let i=0;i<18;i++){const s=e()*xe,r=de.radius*(.55+e()*.35),a=Math.cos(s)*r,l=Math.sin(s)*r,c=Yt(a,l)-.15,h=1.2+e()*2.8,u=(e()-.5)*1.2,d=[],f=4;for(let x=0;x<=f;x++){const y=x/f;d.push(new _(a+Math.sin(s)*.2*y+u*y*y,c-h*y-.3*Math.sin(y*Math.PI),l+Math.cos(s)*.2*y+u*.4*y*y))}const g=new Ic(d),v=new Eo(g,8,.035+e()*.05,4,!1),p=new O("#4d3726").lerp(new O("#6b5239"),e()),m=[];for(let x=0;x<v.attributes.position.count;x++)m.push(p.r,p.g,p.b);v.setAttribute("color",new It(m,3)),t.push(v)}if(t.length){const i=qe(t,!1);t.forEach(r=>r.dispose());const s=new U(i,n);s.castShadow=!0,s.name="hanging-roots",this.group.add(s)}}buildCrystals(){const t=Me(de.seed+133),e=[],n=new Rn({map:Oc(),color:"#7ee8d7",transparent:!0,blending:De,depthWrite:!1,opacity:.75}),i=l=>{const c=ee(l/de.radius,0,1);for(let h=2;h<Ki.length-1;h++){const u=Ki[h],d=Ki[h+1];if(c<=u.r&&c>=d.r){const f=(u.r-c)/(u.r-d.r);return de.topY-jn(u.d,d.d,f)}}return de.topY-Ki[Ki.length-1].d};for(let l=0;l<7;l++){const c=t()*xe,h=de.radius*(.45+t()*.35),u=Math.cos(c)*h,d=Math.sin(c)*h,f=.12+t()*.2,g=2.4+t()*1.6,v=f*g,p=i(h),m=p+v*.45,x=new Cs(f,0);x.scale(.7,g,.7),x.rotateZ((t()-.5)*.5),x.translate(u,m,d),e.push(x);const y=new vn(n.clone());y.position.set(u,p-.04,d),y.scale.setScalar(.34+t()*.26),y.material.opacity=.36+t()*.22,this.group.add(y)}const s=qe(e,!1);e.forEach(l=>l.dispose());const r=new Et({color:"#8af0dd",emissive:"#2fb8ab",emissiveIntensity:1.4,roughness:.2,metalness:.1,transparent:!0,opacity:.9}),a=new U(s,r);this.group.add(a)}makeRockGeometry(t,e){const n=new So(e,1),i=n.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s),a=i.getY(s),l=i.getZ(s),c=1+Math.sin(r/e*3.4+t)*Math.cos(a/e*2.9+t*1.7)*Math.sin(l/e*3.1+t*.6)*.17;i.setXYZ(s,r*c,a*c*.8,l*c)}return n.computeVertexNormals(),n}makeRockDropGeometry(t,e,n,i=16){const s=Me(n),r=[{r:1,d:0,kind:"rock"},{r:.97,d:.07,kind:"rock"},{r:.88,d:.22,kind:"rock"},{r:.72,d:.43,kind:"rock"},{r:.51,d:.64,kind:"rock"},{r:.28,d:.82,kind:"rock"},{r:.08,d:.95,kind:"rock"}],a=[],l=[],c=[],h=[],u=[];for(let p=0;p<r.length;p++){const m=r[p];u.push(a.length/3);for(let x=0;x<i;x++){const y=x/i*xe,w=p===0?1:1+(s()-.5)*.2,E=t*m.r*w,T=-e*m.d+(p>0?(s()-.5)*e*.06:0);a.push(Math.cos(y)*E,T,Math.sin(y)*E),c.push(x/i*3.5,1-m.d*2.2);const P=hl(m.kind,s,m.d*e);l.push(P.r,P.g,P.b)}}const d=a.length/3;a.push(0,-e,0),c.push(.5,0);const f=new O("#4a4038");l.push(f.r,f.g,f.b);for(let p=0;p<r.length-1;p++){const m=u[p],x=u[p+1];for(let y=0;y<i;y++){const w=(y+1)%i,E=m+y,T=m+w,P=x+y,R=x+w;h.push(E,T,P),h.push(T,R,P)}}const g=u[u.length-1];for(let p=0;p<i;p++){const m=(p+1)%i;h.push(g+p,g+m,d)}const v=new ce;return v.setAttribute("position",new It(a,3)),v.setAttribute("color",new It(l,3)),v.setAttribute("uv",new It(c,2)),v.setIndex(h),v.computeVertexNormals(),v}makeFloatingRock({x:t,y:e,z:n,scale:i=1,seed:s=1,tree:r=!1,crystal:a=!1,relic:l=!1}){const c=new nt;c.position.set(t,e,n);const h=Me(s),u=new U(this.makeRockGeometry(s,i),this.rockMaterial);u.castShadow=!0,u.receiveShadow=!0,c.add(u);const d=new U(this.makeRockDropGeometry(i*.78,i*1.34,s+17),this.rockDropMaterial);d.position.y=-i*.16,d.castShadow=!0,d.receiveShadow=!0,c.add(d);const f=new pe(i*.86,9,5,0,xe,0,Math.PI*.45);f.scale(1.08,.44,1.08);const g=new U(f,this.mossMaterial);if(g.position.y=i*.44,g.castShadow=!0,g.receiveShadow=!0,c.add(g),this.floatingGrassSpots.push({parent:c,radius:i*.89,baseY:i*.44,domeHeight:i*.3784,size:i*1.7}),r&&this.floatingTreeSpots.push({parent:c,x:(h()-.5)*i*.16,y:i*.67,z:(h()-.5)*i*.16,size:i*.52,type:h()>.45?"broadleaf":"blossom",variant:Math.floor(h()*3),rotation:h()*xe}),a){const p=new Et({color:"#9ae9ff",emissive:"#348ca3",emissiveIntensity:1.4,roughness:.15});for(let m=0;m<3;m++){const x=new U(new Cs(i*.12,0),p);x.scale.set(.6,2.1,.6),x.position.set((h()-.5)*i*.45,i*(.5+h()*.2),(h()-.5)*i*.45),x.rotation.z=(h()-.5)*.5,c.add(x)}}const v=new U(new pe(i*1.45,8,6),new Ce({transparent:!0,opacity:0,depthWrite:!1}));return v.userData.floatingRock=c,c.add(v),c.userData={baseY:e,phase:h()*xe,bobSpeed:.35+h()*.3,bobAmount:.12+h()*.18,spin:(h()-.5)*.08,relic:l},c.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),this.group.add(c),this.floatingRocks.push(c),l&&(this.majorRock=c,c.userData.basePosition=new _(t,e,n)),c}buildFloatingRocks(){this.makeFloatingRock({x:ll.x,y:ll.y,z:ll.z,scale:1.25,seed:22,tree:!0,relic:!0}),this.makeFloatingRock({x:-12.3,y:3.4,z:4.6,scale:.7,seed:33,crystal:!0}),this.makeFloatingRock({x:10.7,y:-2.2,z:-7.5,scale:.9,seed:44,tree:!1}),this.makeFloatingRock({x:-10.6,y:-3.8,z:-5.9,scale:.55,seed:55}),this.makeFloatingRock({x:13.4,y:.6,z:-3.1,scale:.45,seed:66,crystal:!0}),this.makeFloatingRock({x:-8.3,y:6.2,z:8.2,scale:.5,seed:77,tree:!0})}makeMossyDistantIsland(t,e){const n=new nt,i=Me(e),s=new U(this.makeRockGeometry(e,t*.68),this.rockMaterial);s.scale.y=.66,s.position.y=-t*.04,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=new U(this.makeRockDropGeometry(t*.53,t*.95,e+31,14),this.rockDropMaterial);r.position.y=-t*.26,r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=new pe(t*.62,10,5,0,xe,0,Math.PI*.44);a.scale(1.1,.4,1.1);const l=new U(a,this.mossMaterial);l.position.y=t*.1,l.castShadow=!0,l.receiveShadow=!0,n.add(l),this.floatingGrassSpots.push({parent:n,radius:t*.65,baseY:t*.1,domeHeight:t*.248,size:t*1.2});const c=3+Math.floor(i()*2);for(let h=0;h<c;h++){const u=i()*xe,d=i()*t*.42;this.floatingTreeSpots.push({parent:n,x:Math.cos(u)*d,y:t*.16,z:Math.sin(u)*d,size:t*(.2+i()*.08),type:i()>.55?"pine":"broadleaf",variant:Math.floor(i()*3),rotation:i()*xe})}return n.userData.phase=i()*xe,n.userData.baseY=0,n}buildDistantIslands(){this.distant=[],[{x:-42,y:3.2,z:-36,s:3.4},{x:46,y:-2,z:-22,s:2.3},{x:38,y:13,z:48,s:1.5}].forEach((e,n)=>{const i=this.makeMossyDistantIsland(e.s,500+n);i.position.set(e.x,e.y,e.z),i.userData.baseY=e.y,this.distant.push(i),this.group.add(i)})}attachTreeSource(t){this.treeSource=t;for(const e of this.floatingTreeSpots){if(e.added)continue;const n=t.createTreeDisplay({type:e.type,scale:e.size,variant:e.variant});n.position.set(e.x,e.y,e.z),n.rotation.y=e.rotation,e.parent.add(n),e.added=n}}getRelicParent(){return this.majorRock}update(t,e,{wind:n=0,snow:i=0}={}){this.snowUniform&&(this.snowUniform.value=i),this.rockSnow&&(this.rockSnow.value=i),this.rockDropSnow&&(this.rockDropSnow.value=i),this.mossSnow&&(this.mossSnow.value=i),this.drapeSnow&&(this.drapeSnow.value=i);for(const s of this.floatingRocks){const{baseY:r,phase:a,bobSpeed:l,bobAmount:c,spin:h}=s.userData;s.position.y=r+Math.sin(e*l+a)*c,s.rotation.y+=h*t,s.rotation.z=Math.sin(e*.3+a)*.015}for(const s of this.distant||[])s.position.y=s.userData.baseY+Math.sin(e*.15+s.userData.phase)*.5,s.rotation.y+=t*.008}}const gu=o=>Math.sin(o*19+1.1)*.014+Math.sin(o*41-.6)*.008;function vv(o,t=22,e=88){const n=[],i=[],s=[];n.push(0,0,0),i.push(.5,.5);for(let l=1;l<=t;l++){const c=l/t*o;for(let h=0;h<e;h++){const u=h/e*xe;n.push(Math.cos(u)*c,Math.sin(u)*c,0),i.push(Math.cos(u)*c/(o*2)+.5,Math.sin(u)*c/(o*2)+.5)}}const r=l=>1+(l-1)*e;for(let l=0;l<e;l++){const c=(l+1)%e;s.push(0,r(1)+l,r(1)+c)}for(let l=1;l<t;l++){const c=r(l),h=r(l+1);for(let u=0;u<e;u++){const d=(u+1)%e;s.push(c+u,h+u,c+d),s.push(c+d,h+u,h+d)}}const a=new ce;return a.setAttribute("position",new It(n,3)),a.setAttribute("uv",new It(i,2)),a.setIndex(s),a.computeVertexNormals(),a}function xv(){return new Mn({uniforms:{uTime:{value:0},uWater:{value:new O("#5fb8b1")},uDeep:{value:new O("#2b7d8b")},uSky:{value:new O("#cfe3e8")},uSun:{value:new O("#fff1c6")},uRain:{value:0},uFreeze:{value:0},uOpacity:{value:.9},uNight:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uWater;
      uniform vec3 uDeep;
      uniform vec3 uSky;
      uniform vec3 uSun;
      uniform float uRain;
      uniform float uFreeze;
      uniform float uOpacity;
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vWorld;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }

      void main() {
        // Long, dragged streaks of current rather than even ribs: the noise is
        // stretched along the flow so the surface reads as brushwork.
        float flow = vUv.y * 9.5 - uTime * 1.9;
        float n = noise(vec2(vUv.x * 4.5, flow));
        float n2 = noise(vec2(vUv.x * 13.0, flow * 2.1 + 3.0));
        float thread = noise(vec2(vUv.x * 26.0, vUv.y * 2.4 - uTime * 0.4));
        float stripe = smoothstep(0.58, 0.9, n * 0.72 + n2 * 0.34);
        float streak = smoothstep(0.66, 0.94, thread) * 0.2;
        float edgeFoam = smoothstep(0.2, 0.02, min(vUv.x, 1.0 - vUv.x));
        float sparkle = smoothstep(0.9, 1.0, sin(vUv.y * 36.0 - uTime * 3.2 + n * 6.28)) * 0.16;
        float lip = smoothstep(0.9, 1.0, vUv.y);
        float spill = smoothstep(0.97, 1.14, vUv.y);
        // The river begins at the pond bank, so only a short feather is needed
        // to tuck the first row under the lake.
        float mouth = smoothstep(0.0, 0.06, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 1.7;
        vec3 hi = mix(vec3(0.84, 0.97, 0.96), vec3(0.45, 0.61, 0.65), uNight);
        vec3 foamCol = mix(vec3(0.9, 0.99, 0.98), vec3(0.5, 0.66, 0.7), uNight);
        vec3 base = mix(uDeep, uWater, 0.5 + n * 0.5);
        base = mix(base, uSky, 0.16 + 0.06 * n);
        vec3 col = base * (0.9 + centre * 0.12);
        col = mix(col, hi, stripe * 0.22 + edgeFoam * 0.18 + sparkle * 0.85 + streak * 0.55);
        // The brink is where the river trips over itself: most of the rounded
        // lip is aerated whitewater, broken into patches, not a smooth chute.
        float spillBreak = smoothstep(0.3, 0.72, n * 0.62 + n2 * 0.5);
        col = mix(col, foamCol, lip * (0.3 + stripe * 0.3) + spill * (0.28 + spillBreak * 0.32) + edgeFoam * 0.06);
        col += uSun * stripe * 0.04 * (1.0 - uNight * 0.8);

        // Ice closes the channel: the current stops, the brushwork flattens
        // into a pale lid with a few frost cracks.
        float ice = smoothstep(0.08, 0.82, uFreeze);
        float iceMottle = noise(vWorld.xz * 4.0) * 0.6 + noise(vWorld.xz * 13.0) * 0.4;
        float crack = smoothstep(0.8, 0.92, noise(vWorld.xz * 2.4 + 6.0));
        vec3 iceCol = mix(vec3(0.68, 0.79, 0.85), vec3(0.92, 0.96, 0.98), iceMottle);
        iceCol *= 1.0 - uNight * 0.42;
        col = mix(col, iceCol, ice * 0.95);
        col += vec3(0.1, 0.12, 0.13) * crack * ice;
        stripe *= 1.0 - ice;
        edgeFoam *= 1.0 - ice;
        lip *= 1.0 - ice;
        spill *= 1.0 - ice;

        float alpha = (0.8 + stripe * 0.12 + edgeFoam * 0.12 + lip * 0.18 + spill * 0.1) * uOpacity;
        // At the lip the river is solid whitewater: nothing behind it should
        // show through and turn the brink into a glass shelf.
        alpha = mix(alpha, 1.0, spill * 0.6);
        alpha *= mouth;
        alpha = mix(alpha, 0.98, ice);
        // Feather the banks to nothing so the water sinks into the soil rather
        // than ending on a cut-out edge.
        float edgeSoft = smoothstep(0.0, 0.09, min(vUv.x, 1.0 - vUv.x));
        alpha *= edgeSoft;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:he})}class yv{constructor({lowPower:t=!1}={}){this.group=new nt,this.group.name="water",this.random=Me(771),this.lowPower=t,this.mats=[],this.foamMats=[],this.foamNight=new O("#a3bec4"),this.buildPond(),this.buildPondBed(),this.buildStream(),this.buildOutlet(),this.buildWaterfall(),this.buildShoreDetails(),this.buildPondBorder(),this.buildKoi(),this.buildMist()}buildPond(){const t=K2();this.pondMaterial=t,this.mats.push(t);const e=vv(Rt.radius,this.lowPower?16:24,this.lowPower?64:88),n=new U(e,t);n.rotation.x=-Math.PI/2,n.position.set(Rt.x,Rt.waterY,Rt.z),n.name="pond",n.renderOrder=2,this.group.add(n),this.pond=n}buildStream(){const t=[],e=[],n=[],i=this.lowPower?5:11,s=He[He.length-1],r=He[He.length-2],a=s.x-r.x,l=s.z-r.z,c=Math.hypot(a,l)||1,h=a/c,u=l/c;for(let p=0;p<He.length;p++){const m=He[p],x=He[Math.max(0,p-1)],y=He[Math.min(He.length-1,p+1)],w=y.x-x.x,E=y.z-x.z,T=Math.hypot(w,E)||1,P=-E/T,R=w/T,S=rs(m.t),M=p===He.length-1;for(let I=0;I<i;I++){const F=I/(i-1),N=(F-.5)*S,W=m.x+P*N,X=m.z+R*N,$=!M&&I===1?.012:0,K=M?gu(F):0;t.push(W,ea(m.t)+.012+$+K,X),e.push(F,m.t)}}const d=He.length;for(let p=0;p<d-1;p++)for(let m=0;m<i-1;m++){const x=p*i+m,y=p*i+m+1,w=(p+1)*i+m,E=(p+1)*i+m+1;n.push(x,w,y),n.push(y,w,E)}const f=new ce;f.setAttribute("position",new It(t,3)),f.setAttribute("uv",new It(e,2)),f.setIndex(n),f.computeVertexNormals();const g=xv();this.streamMaterial=g,this.mats.push(g);const v=new U(f,g);v.renderOrder=3,this.stream=v,this.group.add(v),this.crestTip={x:s.x,z:s.z,y:ea(1)+.012,width:rs(1),dirX:h,dirZ:u}}sampleStream(t){const e=ee(t,0,1),n=e*(He.length-1),i=Math.min(Math.floor(n),He.length-2),s=n-i,r=He[i],a=He[i+1],l=r.x+(a.x-r.x)*s,c=r.z+(a.z-r.z)*s,h=a.x-r.x,u=a.z-r.z,d=Math.hypot(h,u)||1;return{x:l,z:c,nx:-u/d,nz:h/d,y:ea(e),t:e}}buildOutlet(){const t=He[2].x-Rt.x,e=He[2].z-Rt.z,n=Math.atan2(e,t),i=new Et({map:gi("#7c7466"),bumpMap:gi("#7c7466"),bumpScale:.03,color:"#cfc7b4",roughness:1,flatShading:!0}),s=-Math.sin(n),r=Math.cos(n);for(const u of[-1,1]){const d=Rt.radius+.22,f=new U(new So(.19,0),i);f.position.set(Rt.x+Math.cos(n)*d+s*u*.62,Rt.waterY+.02,Rt.z+Math.sin(n)*d+r*u*.62),f.scale.set(1.1,.68,.95),f.rotation.set(this.random(),this.random()*_t,this.random()),f.castShadow=!0,f.receiveShadow=!0,this.group.add(f)}const a=this.lowPower?22:42,l=new Float32Array(a*3);this.outletFlecks=[];for(let u=0;u<a;u++)this.outletFlecks.push({t:.28+this.random()*.2,side:(this.random()-.5)*.9,speed:.02+this.random()*.035,phase:this.random()*_t});const c=new ce;c.setAttribute("position",new we(l,3));const h=new mo({size:.06,map:xo(),transparent:!0,opacity:.6,color:"#f2fffb",depthWrite:!1,blending:De});this.outletFoam=new Bi(c,h),this.outletFoam.renderOrder=5,this.group.add(this.outletFoam),this.updateOutletFlecks(0,0)}updateOutletFlecks(t,e){if(!this.outletFoam)return;const n=this.outletFoam.geometry.attributes.position.array;for(let i=0;i<this.outletFlecks.length;i++){const s=this.outletFlecks[i];s.t+=e*s.speed,s.t>.48&&(s.t-=.2);const r=this.sampleStream(s.t),a=Math.sin(t*2.1+s.phase)*.045;n[i*3]=r.x+r.nx*(s.side+a),n[i*3+1]=r.y+.035+Math.sin(t*3+s.phase)*.006,n[i*3+2]=r.z+r.nz*(s.side+a)}this.outletFoam.geometry.attributes.position.needsUpdate=!0}buildWaterfall(){const i=.95*Math.tan(Xo),s=this.crestTip?this.crestTip.x:Re.x,r=this.crestTip?this.crestTip.z:Re.z,a=this.crestTip?this.crestTip.y:Re.y+.012,l=this.crestTip?this.crestTip.width:rs(1),c=ao/Math.sin(Xo);this.crestSpillY=a-lu,this.fallBottomY=this.crestSpillY-i*1.08-.5*9.8*1.08*1.08,this.fallDrift=ao+.95*1.08;const h=this.lowPower?30:58,u=this.lowPower?4:7,d=u+h,f=this.lowPower?5:11,g=-.581,v=Ke.x,p=(lt,bt=1,Tt=0,Mt=1)=>{if(lt<u){const et=lt/u*Xo,j=c*Math.sin(et),q=c*(1-Math.cos(et));return{x:s+Ke.x*(j+Tt),z:r+Ke.z*(j+Tt),y:a-q,width:l*bt*(1+.02*(lt/u))}}const Ut=(lt-u)/h,$t=Ut*1.08*Mt,z=ao+.95*$t+Tt;return{x:s+Ke.x*z,z:r+Ke.z*z,y:this.crestSpillY-i*$t-.5*9.8*$t*$t,width:l*1.02*bt*(1+.5*Ut)*(1+.03*Math.sin(Ut*12))}},m=({widthScale:lt,outward:bt,timeScale:Tt=1,bowScale:Mt=1})=>{const Ut=[],$t=[],z=[];for(let j=0;j<=d;j++){const q=p(j,lt,bt,Tt),Z=ee((j-u)/h,0,1);for(let yt=0;yt<f;yt++){const rt=yt/(f-1),wt=(rt-.5)*q.width,zt=le(0,.05,Z),Jt=Math.cos((rt-.5)*Math.PI)*.075*Mt*(1-Z*.3)*zt,D=Math.pow((rt-.5)*2,2)*.01*(1-Z*.6)*zt,b=(Math.sin(Z*27+rt*5.1+1.3)*.033+Math.sin(Z*11-rt*3.3)*.057)*zt*(.2+Z*1.5);Ut.push(q.x+g*(wt+b)+Ke.x*Jt,q.y-D+(j===0?gu(rt):0),q.z+v*(wt+b)+Ke.z*Jt),$t.push(rt,j/d)}}for(let j=0;j<d;j++)for(let q=0;q<f-1;q++){const Z=j*f+q,yt=j*f+q+1,rt=(j+1)*f+q,wt=(j+1)*f+q+1;z.push(Z,rt,yt),z.push(yt,rt,wt)}const et=new ce;return et.setAttribute("position",new It(Ut,3)),et.setAttribute("uv",new It($t,2)),et.setIndex(z),et.computeVertexNormals(),et},x=Q2({color:new O("#9fd0cf"),deep:new O("#5f9ba1"),top:new O("#c6e9e5"),foamMap:rv()});x.uniforms.uOpacity.value=1,this.waterfallMaterial=x,this.mats.push(x);const y=new U(m({widthScale:1,outward:0}),x);y.renderOrder=4,this.group.add(y),this.waterfallMeshes=[y];const w=[],E=new O("#575347"),T=new O("#837b68"),P=new O("#b7ae97"),R=new O("#6d6d60"),S=new O("#71894c"),M=new O,I=new _(g,0,v),F=new _(1,0,0),N=(lt,bt,Tt=1)=>{let Mt=lt;if(Mt.index){const q=Mt.toNonIndexed();Mt.dispose(),Mt=q}const Ut=Mt.attributes.position,$t=Mt.attributes.normal;for(let q=0;q<Ut.count;q++){const Z=new _().fromBufferAttribute(Ut,q),yt=new _().fromBufferAttribute($t,q),rt=(Math.sin(Z.x*4.1+bt*1.3)*Math.cos(Z.z*3.7-bt)*.032+Math.sin((Z.x+Z.y+Z.z)*6.3+bt*2.1)*.014)*Tt;Z.addScaledVector(yt,rt),Ut.setXYZ(q,Z.x,Z.y,Z.z)}Mt.computeVertexNormals();const z=[],et=Mt.attributes.position,j=Mt.attributes.normal;for(let q=0;q<et.count;q++){const Z=et.getX(q),yt=et.getY(q),rt=et.getZ(q),wt=j.getY(q),zt=Math.sin(Z*8.3+bt)*Math.cos(rt*7.1-bt*.7)*.5+.5;M.copy(E).lerp(P,.28+zt*.58),M.lerp(T,.25);const Jt=le(.26,.74,wt)*(.35+zt*.65);Jt>.18&&M.lerp(S,Math.min(.72,Jt)),yt<.5&&M.lerp(R,.5*le(.5,.32,yt)),z.push(M.r,M.g,M.b)}Mt.setAttribute("color",new It(z,3)),w.push(Mt)},W=ao/Math.sin(Xo),X=W*.62,$=Re.y+.012-lu,K=new Pt(X,W*.7,1.16,16,3);K.rotateZ(Math.PI/2),K.applyQuaternion(new Ee().setFromUnitVectors(F,I)),K.translate(Re.x-Ke.x*.12,$-X-.035,Re.z-Ke.z*.12),N(K,2.7,.28);const k=qe(w,!1);w.forEach(lt=>lt.dispose());const ut=gi("#7d7564"),ct=new Et({map:ut,bumpMap:ut,bumpScale:.035,vertexColors:!0,roughness:.95,metalness:0,flatShading:!0});this.sillSnow=zn(ct,0,{strength:.7,mode:"dust"});const ht=new U(k,ct);ht.name="waterfall-sill",ht.castShadow=!0,ht.receiveShadow=!0,this.group.add(ht),this.waterfallSill=ht;const Ht=[],Lt=this.crestTip?this.crestTip.width:Mi.width;for(let lt=0;lt<56;lt++){const bt=-.22+this.random()*(ao+.22),Tt=bt>0?W-Math.sqrt(Math.max(0,W*W-bt*bt)):0,Mt=(this.random()-.5)*Lt*.88;Ht.push(Re.x+Ke.x*bt+g*Mt,Re.y+.012-Tt+.012+this.random()*.018,Re.z+Ke.z*bt+v*Mt)}const Wt=new ce;Wt.setAttribute("position",new It(Ht,3));const jt=new mo({size:.06,map:xo(),transparent:!0,opacity:.62,color:"#f2ffff",depthWrite:!1,blending:De}),it=new Bi(Wt,jt);it.renderOrder=6,this.group.add(it),this.crestFoam=it}buildShoreDetails(){const t=new Et({color:"#5e8a4e",roughness:.9,side:he}),e=new Et({color:"#f1c3cf",roughness:.8,emissive:"#4f1c2b",emissiveIntensity:.15});this.lilyMeshes=[];for(let r=0;r<10;r++){const a=this.random()*_t,l=.65+this.random()*1.15,c=new U(new fn(.14+this.random()*.14,10,.4,Math.PI*1.8),t);if(c.rotation.x=-Math.PI/2,c.rotation.z=this.random()*_t,c.position.set(Rt.x+Math.cos(a)*l,Rt.waterY+.032,Rt.z+Math.sin(a)*l),this.group.add(c),this.lilyMeshes.push(c),r<4){const h=new nt;for(let u=0;u<5;u++){const d=new U(new We(.035,.12,4),e);d.position.set(Math.cos(u/5*_t)*.04,.05,Math.sin(u/5*_t)*.04),d.rotation.z=Math.cos(u/5*_t)*.6,d.rotation.x=Math.sin(u/5*_t)*.6,h.add(d)}h.position.copy(c.position),this.group.add(h),this.lilyMeshes.push(h)}}const n=[],i=[],s=new O("#617a3f");for(let r=0;r<38;r++){const a=this.random()*_t,l=Rt.radius+.05+this.random()*.7,c=Rt.x+Math.cos(a)*l,h=Rt.z+Math.sin(a)*l,u=Ni(c,h);if(u.dist<rs(u.t)*.5+.34)continue;const d=Math.max(Yt(c,h),Rt.waterY-.1),f=.4+this.random()*.8,g=new Pt(.01,.017,f,4);g.translate(c,d+f/2,h);const v=[],p=s.clone().offsetHSL(0,0,(this.random()-.5)*.08);for(let m=0;m<g.attributes.position.count;m++)v.push(p.r,p.g,p.b);if(g.setAttribute("color",new It(v,3)),n.push(g),this.random()>.45){const m=new Pt(.028,.032,.12,5);m.translate(c+(this.random()-.5)*.05,d+f+.04,h+(this.random()-.5)*.05),i.push(m)}}if(n.length){const r=qe(n,!1);n.forEach(l=>l.dispose());const a=new U(r,new Et({vertexColors:!0,roughness:.9}));a.castShadow=!0,this.group.add(a),this.reedMesh=a,this.reedBaseColors=r.attributes.color.array.slice()}if(i.length){const r=qe(i,!1);i.forEach(l=>l.dispose());const a=new U(r,new Et({color:"#6c4b2f",roughness:.9}));a.castShadow=!0,this.group.add(a)}}buildPondBed(){const t=zs(7711),e=zs(9931),n=this.lowPower?10:18,i=this.lowPower?48:96,s=Rt.radius,r=[],a=[],l=[],c=new O("#5b4a34"),h=new O("#927a56"),u=new O("#78964a"),d=new O("#8d9b57"),f=new O("#3e3527"),g=new O,v=(k,ut)=>{const ct=Yt(k,ut)+.006;r.push(k,ct,ut);const ht=k-Rt.x,Ht=ut-Rt.z,Lt=Math.hypot(ht,Ht),Wt=wi(t,ht*1.5+1.7,Ht*1.5-2.2,3)*.5+.5,jt=e(ht*6.2,Ht*6.2)*.5+.5,it=wi(e,ht*.8+5,Ht*.8+3,2)*.5+.5;g.copy(c).lerp(h,le(.35,.85,jt)*.55),g.lerp(f,(1-Wt)*.5);const lt=wi(t,ht*2.1-3,Ht*2.1+7,2)*.5+.5,bt=le(.46,.64,lt*.75+it*.25)*(.3+.7*le(.9,1.95,Lt));g.lerp(u,bt*.95),g.lerp(h,le(1.76,2.05,Lt)*le(.25,.7,jt)*.5),g.lerp(d,le(1.6,2.05,Lt)*le(.45,.86,jt)*.28);const Tt=ee(Rt.waterY-ct,0,.6);g.multiplyScalar(.9+Tt*.12),g.r=ee(g.r+(jt-.5)*.08,0,1),g.g=ee(g.g+(jt-.5)*.07,0,1),g.b=ee(g.b+(jt-.5)*.04,0,1),a.push(g.r,g.g,g.b),l.push(ht/(s*2)+.5,Ht/(s*2)+.5)};v(Rt.x,Rt.z);for(let k=1;k<=n;k++){const ut=k/n*s;for(let ct=0;ct<i;ct++){const ht=ct/i*_t;v(Rt.x+Math.cos(ht)*ut,Rt.z+Math.sin(ht)*ut)}}const p=[],m=k=>1+(k-1)*i;for(let k=0;k<i;k++){const ut=(k+1)%i;p.push(0,m(1)+k,m(1)+ut)}for(let k=1;k<n;k++){const ut=m(k),ct=m(k+1);for(let ht=0;ht<i;ht++){const Ht=(ht+1)%i;p.push(ut+ht,ct+ht,ut+Ht),p.push(ut+Ht,ct+ht,ct+Ht)}}const x=new ce;x.setAttribute("position",new It(r,3)),x.setAttribute("color",new It(a,3)),x.setAttribute("uv",new It(l,2)),x.setIndex(p),x.computeVertexNormals();const y=ua().clone();y.repeat.set(4.4,4.4),y.needsUpdate=!0;const w=new Et({vertexColors:!0,map:y,bumpMap:y,bumpScale:.03,roughness:.98,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),E=new U(x,w);E.name="pond-bed",E.receiveShadow=!0,this.group.add(E),this.pondBed=E;const T=new Et({map:gi("#6f6858"),bumpMap:gi("#6f6858"),bumpScale:.02,color:"#9b937f",roughness:1,flatShading:!0}),P=this.lowPower?16:28,R=new ts(new So(1,0),T,P),S=new Pe,M=new Ee,I=new _,F=new _;for(let k=0;k<P;k++){const ut=this.random()*_t,ct=.35+this.random()*1.35,ht=.032+this.random()*.045,Ht=Rt.x+Math.cos(ut)*ct,Lt=Rt.z+Math.sin(ut)*ct;I.set(Ht,Yt(Ht,Lt)+ht*.5,Lt),M.setFromEuler(new Pn(this.random()*.5,this.random()*_t,this.random()*.5)),F.set(ht*(.9+this.random()*.4),ht*.62,ht),S.compose(I,M,F),R.setMatrixAt(k,S)}R.receiveShadow=!0,this.group.add(R),this.pondPebbles=R;const N=["#789a4d","#86a45a","#6a8b45","#91a45e"],W=new Et({color:"#ffffff",roughness:1,flatShading:!0}),X=this.lowPower?16:30,$=new ts(new yi(1,1),W,X),K=new O;for(let k=0;k<X;k++){const ut=this.random()*_t,ct=.55+this.random()*1.35,ht=.09+this.random()*.16,Ht=Rt.x+Math.cos(ut)*ct,Lt=Rt.z+Math.sin(ut)*ct;I.set(Ht,Yt(Ht,Lt)+ht*.1,Lt),M.setFromEuler(new Pn(0,this.random()*_t,0)),F.set(ht,ht*.24,ht*(.7+this.random()*.45)),S.compose(I,M,F),$.setMatrixAt(k,S),K.set(N[Math.floor(this.random()*N.length)]),$.setColorAt(k,K)}$.receiveShadow=!0,this.group.add($),this.pondMoss=$}buildPondBorder(){const t=Me(6187),e=Math.atan2(-.2,-2.09),n=Math.atan2(He[4].z-Rt.z,He[4].x-Rt.x),i=Math.atan2(2.56-Rt.z,6.47-Rt.x),s=(y,w)=>{const E=Math.abs(y-w)%_t;return Math.min(E,_t-E)},r=[],a=new O("#6a6557"),l=new O("#d9d1bd"),c=new O("#8f8878"),h=new O("#7f9465"),u=new O,d=(y,w,E,T)=>{const P=Rt.x+Math.cos(y)*w,R=Rt.z+Math.sin(y)*w,M=Math.max(Yt(P,R),Rt.waterY-.17)+E*.3,I=new yi(1,2),F=I.attributes.position,N=new _;for(let K=0;K<F.count;K++){N.fromBufferAttribute(F,K);const k=Math.sin(N.x*3.9+T*1.7)*Math.cos(N.z*3.1-T*.9)*.13+Math.sin((N.x+N.y+N.z)*5.3+T)*.06;N.multiplyScalar(1+k),F.setXYZ(K,N.x,N.y,N.z)}I.scale(E*(1.06+t()*.28),E*(.58+t()*.2),E*(.88+t()*.28)),I.rotateY(t()*_t),I.rotateZ((t()-.5)*.16),I.rotateX((t()-.5)*.12),I.translate(P,M,R),I.computeVertexNormals();const W=I.attributes.normal,X=I.attributes.position,$=[];for(let K=0;K<X.count;K++){const k=X.getX(K),ut=X.getY(K),ct=X.getZ(K),ht=W.getY(K),Ht=Math.sin(k*7.1+T*2.3)*Math.cos(ct*6.7-T*1.1)*.5+.5;u.copy(c).lerp(l,.5+Ht*.34);const Lt=le(.24,.82,ht)*(.3+Ht*.7);Lt>.16&&u.lerp(h,Math.min(.58,Lt)),ut<Rt.waterY+.035&&u.lerp(a,.3),$.push(u.r,u.g,u.b)}I.setAttribute("color",new It($,3)),r.push(I)},f=this.lowPower?18:30;for(let y=0;y<f;y++){const w=y/f*_t+(t()-.5)*.07;if(s(w,e)<.46||s(w,n)<.4||s(w,i)<.2)continue;const E=Rt.radius+.04+t()*.36,T=.125+t()*.18+(t()>.84?.09:0);d(w,E,T,t()*40)}const g=[.86,1.6,2.38,4.02,5.12];for(const y of g)s(y,e)<.5||s(y,n)<.45||d(y+(t()-.5)*.12,Rt.radius+.16+t()*.24,.3+t()*.16,t()*40);const v=qe(r,!1);r.forEach(y=>y.dispose());const p=nv("#c8c0ab");p.repeat.set(1.25,1.25);const m=new Et({map:p,bumpMap:p,bumpScale:.1,vertexColors:!0,color:"#ffffff",roughness:.94,metalness:0,flatShading:!1});this.shoreSnow=zn(m,0,{strength:.86});const x=new U(v,m);x.name="pond-border",x.castShadow=!0,x.receiveShadow=!0,this.group.add(x),this.pondBorder=x}buildKoi(){this.koi=[];const t=this.lowPower?3:5,e=["#eaa272","#de8a62","#8b8178","#f0bf74","#eaa272"];for(let n=0;n<t;n++){const i=new nt,s=new Et({map:hv(n%4),roughness:.34,metalness:.12,emissive:new O("#3a1d10"),emissiveIntensity:.04}),r=new Et({color:e[n%e.length],roughness:.62,metalness:.02,transparent:!0,opacity:.92,side:he}),a=new Et({color:"#161311",roughness:.35}),l=[[0,.205],[.028,.19],[.05,.16],[.064,.115],[.072,.06],[.074,.005],[.069,-.05],[.055,-.105],[.038,-.15],[.019,-.182],[0,-.2]],c=new zc(l.map(([P,R])=>new ft(P,R)),14,0,_t);c.rotateZ(-Math.PI/2),c.scale(1,.72,.9);const h=new U(c,s);h.castShadow=!1,i.add(h);for(const P of[-1,1]){const R=new U(new pe(.0095,7,6),new Et({color:"#c9a04e",roughness:.35,metalness:.25}));R.scale.set(.75,1,.55),R.position.set(.137,.019,P*.047),i.add(R);const S=new U(new pe(.0062,6,5),a);S.position.set(.141,.019,P*.053),i.add(S);const M=new U(new pe(.0018,4,3),new Ce({color:"#fff6dd",toneMapped:!1}));M.position.set(.146,.023,P*.056),i.add(M)}const u=new U(new tn(.009,.0022,4,8,Math.PI),a);u.position.set(.199,-.002,0),u.rotation.y=Math.PI/2,u.rotation.z=-Math.PI/2,i.add(u);const d=new Cn;d.moveTo(.055,.038),d.quadraticCurveTo(0,.1,-.075,.082),d.quadraticCurveTo(-.115,.055,-.12,.03),d.lineTo(-.05,.025),d.closePath();const f=new U(new Ss(d,8),r);f.position.z=0,i.add(f);const g=[];for(const P of[-1,1]){const R=new nt;R.position.set(.068,-.035,P*.048);const S=new Cn;S.moveTo(0,0),S.bezierCurveTo(.03,.02,.072,.03,.098,.004),S.bezierCurveTo(.072,-.015,.03,-.02,0,0);const M=new Ss(S,7);M.rotateX(-Math.PI/2);const I=new U(M,r);I.rotation.z=P*.25,R.add(I),R.rotation.z=P*-.2,i.add(R),g.push({pivot:R,side:P})}for(const P of[-1,1]){const R=new Cn;R.moveTo(0,0),R.quadraticCurveTo(-.05,-.04,-.085,-.015),R.quadraticCurveTo(-.05,-.005,0,0);const S=new Ss(R,5);S.rotateX(-Math.PI/2);const M=new U(S,r);M.position.set(-.085,-.045,P*.035),M.rotation.x=P*.55,i.add(M)}const v=new nt;v.position.x=-.185;const p=new Cn;p.moveTo(0,0),p.bezierCurveTo(-.04,.045,-.11,.11,-.2,.095),p.quadraticCurveTo(-.16,.02,-.205,0),p.quadraticCurveTo(-.16,-.02,-.2,-.095),p.bezierCurveTo(-.11,-.11,-.04,-.045,0,0);const m=new U(new Ss(p,10),r);m.scale.set(.82,.88,.88),v.add(m),i.add(v);for(let P=0;P<5;P++){const R=new U(new fn(.012,5),new Ce({color:"#fff4dc",transparent:!0,opacity:.18}));R.position.set(.07-P*.028,.043,0),R.rotation.x=-Math.PI/2,i.add(R)}const x=this.random()*_t,y=.5+this.random()*.8,w=Rt.waterY-.13-this.random()*.04;i.position.set(Rt.x+Math.cos(x)*y,w,Rt.z+Math.sin(x)*y),i.rotation.y=-x+Math.PI/2,i.userData={offset:x,radius:y,speed:.12+this.random()*.14,phase:this.random()*10,y:w,body:h,tailPivot:v,pectorals:g,ripple:this.random()},this.group.add(i),this.koi.push(i);const E=new Ce({color:"#e7fbf4",transparent:!0,opacity:0,depthWrite:!1,side:he,blending:De}),T=new U(new Hi(.1,.125,22),E);T.rotation.x=-Math.PI/2,T.position.set(i.position.x,Rt.waterY+.012,i.position.z),T.renderOrder=4,T.userData={fish:i,mat:E},this.group.add(T),i.userData.rippleMesh=T}}buildMist(){this.mist=[];const t=av(),e=this.fallBottomY??-7.8,n=Re.x+Ke.x*((this.fallDrift??1.2)-.08),i=Re.z+Ke.z*((this.fallDrift??1.2)-.08);for(let l=0;l<16;l++){const c=l<8,h=new Rn({map:t,color:c?"#eef7f3":"#dceceb",transparent:!0,opacity:c?.3+this.random()*.16:.14+this.random()*.12,depthWrite:!1,rotation:this.random()*_t}),u=new vn(h),d=c?1.6:1.1;u.position.set(n+(this.random()-.5)*d*2,c?e-.2+this.random()*1.6:e+1.3+this.random()*3.3,i+(this.random()-.5)*d*2);const f=c?2.8+this.random()*2.2:1.7+this.random()*1.6;u.scale.set(f,f*(.82+this.random()*.3),1),u.userData={baseOpacity:h.opacity,phase:this.random()*_t,speed:.2+this.random()*.3,bottom:e,span:c?2.2:4.6,lift:c?.04:.07,dayColor:new O(c?"#eef7f3":"#dceceb"),nightColor:new O(c?"#8ba5b4":"#7d96a5")},this.group.add(u),this.mist.push(u)}const s=[];for(let l=0;l<44;l++)s.push(n+(this.random()-.5)*2.2,e+.1+this.random()*3.6,i+(this.random()-.5)*2);const r=new ce;r.setAttribute("position",new It(s,3));const a=new mo({size:.07,map:xo(),transparent:!0,opacity:.3,color:"#dff8f5",depthWrite:!1,blending:De});this.spray=new Bi(r,a),this.spray.userData={basePositions:s.slice(),baseX:n,baseZ:i,bottom:e},this.group.add(this.spray)}sync({skyColor:t,sunColor:e,sunDir:n,rain:i=0,night:s=0,time:r=0,freeze:a=0,snow:l=0}){this.nightLevel=s;const c=ee((a-.12)/.6,0,1),h=1-le(.18,.62,a);if(this.freezeLevel=c,this.pondMaterial){const d=this.pondMaterial.uniforms;d.uTime.value=r,d.uSky.value.copy(t),d.uSunColor.value.copy(e),d.uSunDir.value.copy(n).normalize(),d.uRain.value=i*h,d.uFreeze.value=c,d.uWater.value.setHSL(.49,.4-s*.12-c*.2,.48-s*.18+c*.14),d.uDeep.value.setHSL(.54,.5-s*.18-c*.22,.26-s*.1+c*.2),d.uOpacity.value=.52+c*.46}if(this.streamMaterial){const d=this.streamMaterial.uniforms,f=1-le(.26,.46,a);d.uTime.value=r,d.uRain.value=i*h,d.uFreeze.value=c,d.uOpacity.value=(.95+c*.04)*f,this.stream&&(this.stream.visible=f>.02),d.uSky.value.copy(t),d.uWater.value.setHSL(.49,.4-s*.12-c*.2,.48-s*.18+c*.14),d.uDeep.value.setHSL(.54,.5-s*.18-c*.22,.26-s*.1+c*.2),d.uSun.value.copy(e),d.uNight.value=s}if(this.outletCurrentMaterial&&(this.outletCurrentMaterial.uniforms.uTime.value=r,this.outletCurrentMaterial.uniforms.uNight.value=s,this.outletCurrent.visible=h>.02),this.waterfallMeshes){const d=a<.42;for(const f of this.waterfallMeshes)f.visible=d;this.crestFoam&&(this.crestFoam.visible=d)}if(this.mist)for(const d of this.mist)d.visible=a<.42;this.spray&&(this.spray.visible=a<.42),this.outletArc&&(this.outletArc.visible=h>.02),this.outletFoam&&(this.outletFoam.visible=h>.02);const u=le(.12,.78,a);if(this.shoreSnow&&(this.shoreSnow.value=ee(l,0,1)),this.lilyMeshes)for(const d of this.lilyMeshes)d.visible=h>.3;if(this.pondMoss&&(this.pondMoss.visible=h>.28),this.pondPebbles&&(this.pondPebbles.visible=h>.18),this.reedMesh&&this.reedBaseColors){const d=this.reedMesh.geometry.attributes.color,f=d.array;for(let g=0;g<f.length;g+=3)f[g]=this.reedBaseColors[g]+(.56-this.reedBaseColors[g])*u,f[g+1]=this.reedBaseColors[g+1]+(.47-this.reedBaseColors[g+1])*u,f[g+2]=this.reedBaseColors[g+2]+(.29-this.reedBaseColors[g+2])*u;d.needsUpdate=!0}this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=r,this.waterfallMaterial.uniforms.uNight.value=s),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uNight.value=s),this.waterfallSideMaterial&&(this.waterfallSideMaterial.uniforms.uNight.value=s),this.sillSnow&&(this.sillSnow.value=ee(l,0,1));for(const d of this.foamMats)d.mat.color.copy(d.base).lerp(this.foamNight,s*.85),d.mat.opacity=(d.baseOpacity??.4)*h;this.mist.forEach(d=>{const f=d.userData;d.material.opacity=f.baseOpacity*(.75+Math.sin(r*f.speed+f.phase)*.25)*(1-s*.58),f.dayColor&&d.material.color.copy(f.dayColor).lerp(f.nightColor,s)}),this.spray&&(this.spray.material.opacity=.3*(1-s*.62),this.spray.material.color.setRGB(.87-s*.36,.97-s*.35,.96-s*.28))}update(t,e){this.pondMaterial&&(this.pondMaterial.uniforms.uTime.value=e),this.streamMaterial&&(this.streamMaterial.uniforms.uTime.value=e),this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=e),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uTime.value=e),this.waterfallSideMaterial&&(this.waterfallSideMaterial.uniforms.uTime.value=e),this.updateOutletFlecks(e,t),this.outletArc&&(this.outletArc.material.opacity=.4+Math.sin(e*1.8)*.08,this.outletArc.scale.setScalar(1+Math.sin(e*1.3)*.012));const n=(this.freezeLevel||0)>.4;for(const i of this.koi){const s=i.userData;if(i.visible=!n,s.rippleMesh&&(s.rippleMesh.visible=!n),n)continue;const r=s.offset+e*s.speed;i.position.x=Rt.x+Math.cos(r)*s.radius,i.position.z=Rt.z+Math.sin(r)*s.radius,i.position.y=Rt.waterY-.17+Math.sin(e*1.7+s.phase)*.025,i.rotation.y=-r-Math.PI/2+Math.sin(e*2+s.phase)*.15;const a=e*(2.1+s.speed*6)+s.phase;if(s.tailPivot&&(s.tailPivot.rotation.y=Math.sin(a)*.42+Math.sin(a*2.1)*.06,s.tailPivot.rotation.z=Math.sin(a+.7)*.1),s.body&&(s.body.rotation.y=Math.sin(a-.5)*.055,s.body.rotation.z=Math.sin(e*.9+s.phase)*.035),s.pectorals)for(const l of s.pectorals)l.pivot.rotation.x=Math.sin(a*.9+l.side*1.6)*.22,l.pivot.rotation.z=l.side*-.2+Math.sin(a*.7)*.07;if(s.rippleMesh){const l=s.rippleMesh,c=(e*.55+s.ripple)%1;l.position.x=i.position.x,l.position.z=i.position.z,l.position.y=Rt.waterY+.012,l.scale.setScalar(.55+c*1.35),l.material.opacity=(1-c)*.34*(1-(this.nightLevel||0)*.5)}}if(this.mist){const i=this.fallBottomY??-7.8;for(const s of this.mist){const r=s.userData;s.position.x+=Math.sin(e*.3+r.phase)*t*.04,s.position.y+=t*(r.lift??.05),s.position.y>i+(r.span??3.1)&&(s.position.y=i-.12)}}if(this.spray){const i=this.spray.geometry.attributes.position.array,s=this.spray.userData.basePositions,r=this.spray.userData.bottom??-7.8;for(let a=0;a<i.length;a+=3)i[a+1]+=t*(.12+a%7*.018),i[a+1]>r+3.8&&(i[a+1]=r+.2),i[a]=s[a]+Math.sin(e*.5+a)*.08;this.spray.geometry.attributes.position.needsUpdate=!0}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const vu=[["#f9f1dc","#f5d28a","#f7b5c8"],["#f3a6bc","#f7dbe2","#ffc9d6"],["#f6d05c","#f0b23f","#fae39b"],["#b9a5e8","#d3c7f2","#fff0f4"]],fi=new _(0,1,0),ul=new _(0,0,1),xu=["#4a7834","#58883d","#679747","#75a452","#3e692c","#7eab59"],dl=["#39613d","#446e46","#4f7c50","#315636","#5c8a5b"],wv=["#e9a6ba","#f1bccb","#f6d3de","#dd93aa","#fbe6ec"],yu=["#446f33","#517e3b","#5f8d45","#3d642d"];function Ri(o,t){const e=t instanceof O?t:new O(t),n=new Float32Array(o.attributes.position.count*3);for(let i=0;i<o.attributes.position.count;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;return o.setAttribute("color",new we(n,3)),o}function Mv(o,t,e,n,i=5){const s=new _().subVectors(t,o),r=s.length(),a=new Pt(n,e,r,i,1);a.translate(0,r/2,0);const l=new Ee().setFromUnitVectors(fi,s.clone().normalize());return a.applyQuaternion(l),a.translate(o.x,o.y,o.z),a}function di(o,t,e=6){const n=[];for(let i=0;i<o.length-1;i++)n.push(Mv(o[i],o[i+1],t[i],t[i+1],e));return qe(n,!1)}function ro(){const s=[];for(let a=0;a<3;a++){const l=a/3*Math.PI,c=[],h=[],u=[],d=Math.cos(l),f=Math.sin(l);for(let p=0;p<=4;p++){const m=p/4,x=Math.sin(m*Math.PI*.9)*.045;for(let y=0;y<=2;y++){const w=y/2,E=(w-.5)*.56,T=m*.52;c.push(E*d+x*f,T,-E*f+x*d),h.push(w,m)}}for(let p=0;p<4;p++)for(let m=0;m<2;m++){const x=p*3+m,y=x+1,w=x+2+1,E=w+1;u.push(x,w,y,y,w,E)}const g=new ce;g.setAttribute("position",new It(c,3)),g.setAttribute("uv",new It(h,2)),g.setIndex(u),g.computeVertexNormals();const v=g.attributes.normal;for(let p=0;p<v.count;p++)v.setXYZ(p,0,1,0);v.needsUpdate=!0,s.push(g)}const r=qe(s,!1);return s.forEach(a=>a.dispose()),r}class _v{constructor({terrain:t,lowPower:e=!1,interactions:n}={}){this.terrain=t,this.lowPower=e,this.root=new nt,this.root.name="vegetation",this.planted=[],this.treeAgents=[],this.treeColliders=[],this.plantCounts={tree:0,flower:0,grass:0},this.caps={tree:e?28:48,flower:e?42:80,grass:e?90:180},this.grassClumps=[],this.addedGrassMesh=null,this.removableTrees=[],this.removedTrees=[],this.time=0,this.interactions=n,this.timeUniform={value:0},this.flowerTimeUniform={value:0},this.random=Me(de.seed+853),this.buildMaterials(),this.buildVariants(),this.placeInitialTrees(),this.buildOldOak(),this.buildBushes(),this.buildMushrooms(),this.buildFallenLog(),this.buildGrass(),this.buildBankGrass(),this.buildRimGrass(),this.buildAddedGrass(),this.buildWildflowers(),this.buildGhosts()}buildMaterials(){this.leafTexture=ev(),this.leafMaterial=new Et({map:this.leafTexture,vertexColors:!0,alphaTest:.3,side:he,roughness:.94,metalness:0}),this.leafSnow=zn(this.leafMaterial,0,{mode:"leaf",deadColor:"#7b6a4e",greyColor:"#9b988c",strength:.8}),this.leafDepthMaterial=new uc({depthPacking:oc,map:this.leafTexture,alphaTest:.3}),this.needleTexture=iv(),this.needleMaterial=new Et({map:this.needleTexture,vertexColors:!0,alphaTest:.3,side:he,roughness:.96,metalness:0,emissive:new O("#1b2f1c"),emissiveIntensity:.22}),this.needleSnow=zn(this.needleMaterial,0,{mode:"pine",greyColor:"#7c857e",strength:.92}),this.needleDepthMaterial=new uc({depthPacking:oc,map:this.needleTexture,alphaTest:.3}),this.barkMaterial=new Et({map:cl(),bumpMap:cl(),bumpScale:.035,color:"#c9b08f",roughness:.98,metalness:0}),this.coreMaterial=new Et({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0}),this.grassTexture=sv(),this.grassMaterial=new Et({map:this.grassTexture,alphaTest:.32,side:he,roughness:1,metalness:0,transparent:!1}),this.grassSnow=zn(this.grassMaterial),this.grassMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.timeUniform,t.uniforms.uSnow=this.grassSnow,t.vertexShader=`uniform float uTime;
        uniform float uSnow;
        varying float vGrassH;
        varying float vGrassVar;
${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float bend = max(transformed.y, 0.0);
          float swayAmount = mix(1.0, 0.22, uSnow);
          float sway = (sin(uTime * 1.45 + iPos.x * 0.85 + iPos.z * 0.7) * 0.11
                     + sin(uTime * 2.65 + iPos.z * 1.1) * 0.035) * swayAmount;
          transformed.x += sway * bend * 0.6;
          transformed.z += cos(uTime * 1.15 + iPos.x * 0.6) * 0.045 * bend * swayAmount;
          // Heavy snow weighs the tips down and out, so the clump collapses
          // into a choked tuft instead of standing up like summer grass.
          float tip = smoothstep(0.1, 0.5, transformed.y);
          transformed.y -= uSnow * tip * 0.23;
          transformed.x += uSnow * tip * 0.09 * sin(iPos.x * 3.1 + iPos.z * 1.7);
          transformed.z += uSnow * tip * 0.09 * cos(iPos.z * 2.7 + iPos.x * 1.9);
          vGrassH = clamp(transformed.y / 0.52, 0.0, 1.0);
          vGrassVar = fract(sin(dot(iPos.xz, vec2(12.9898, 78.233))) * 43758.5453);
        #else
          vGrassH = clamp(transformed.y / 0.52, 0.0, 1.0);
          vGrassVar = 0.5;
        #endif`),t.fragmentShader=`uniform float uSnow;
        varying float vGrassH;
        varying float vGrassVar;
${t.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
        {
          // Summer green bleeds into the ochre of dead winter ferns.
          vec3 deadFern = vec3(0.42, 0.35, 0.21);
          float deadMix = smoothstep(0.02, 0.62, uSnow);
          diffuseColor.rgb = mix(diffuseColor.rgb, deadFern, deadMix * 0.97);
          // Snow settles in the base of the clump and caps the tips of the
          // brushstrokes, so the meadow reads as buried rather than just dry.
          float baseSnow = (1.0 - smoothstep(0.0, 0.3, vGrassH)) * uSnow * 0.5;
          float cap = smoothstep(0.38, 0.92, vGrassH)
                    * smoothstep(0.2, 0.86, uSnow)
                    * (0.6 + 0.4 * vGrassVar);
          vec3 snowWhite = vec3(0.90, 0.93, 0.97);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowWhite, baseSnow);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowWhite, cap * 0.95);
        }`)},this.grassMaterial.customProgramCacheKey=()=>"tinygrassbrush-snow",this.flowerMaterial=new Et({vertexColors:!0,roughness:.9,metalness:0,side:he,transparent:!0,opacity:1}),this.flowerMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.flowerTimeUniform,t.vertexShader=`uniform float uTime;
${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
        float swayF = smoothstep(0.0, 0.35, transformed.y);
        transformed.x += sin(uTime * 1.9 + transformed.y * 5.0 + position.x * 10.0) * 0.02 * swayF;
        transformed.z += cos(uTime * 1.5 + position.z * 8.0) * 0.014 * swayF;`)},this.flowerMaterial.customProgramCacheKey=()=>"tinyflowers"}makeLeafCard(t,e,n,i,s){const r=new Hn(n*i,n,1,1),a=new Ee().setFromUnitVectors(ul,e),l=new Ee().setFromEuler(new Pn(Math.random()*_t,Math.random()*_t,Math.random()*_t));return a.slerp(l,.28+Math.random()*.18),r.applyQuaternion(a),r.translate(t.x,t.y,t.z),Ri(r,s)}makeCanopy({seed:t,center:e,radius:n,count:i,minSize:s,maxSize:r,palette:a,aspect:l=1,shell:c=.38,depthTint:h=.38}){const u=Me(t),d=[],f=new _,g=new _,v=new O;for(let p=0;p<i;p++){const m=u()*2-1,x=u()*xe,y=Math.sqrt(Math.max(0,1-m*m)),w=Math.pow(u(),c);f.set(e.x+Math.cos(x)*y*n.x*w,e.y+m*n.y*w,e.z+Math.sin(x)*y*n.z*w),g.set(f.x-e.x,(f.y-e.y)*.8,f.z-e.z),g.lengthSq()<1e-4&&g.set(0,1,0),g.normalize(),g.x+=(u()-.5)*.8,g.y+=(u()-.5)*.7,g.z+=(u()-.5)*.8,g.normalize(),v.set(a[Math.floor(u()*a.length)]),v.offsetHSL((u()-.5)*.025,(u()-.5)*.12,(u()-.5)*.09);const E=1-w,T=(f.y-e.y)/(n.y||1),P=.72+w*h+T*.06+(u()-.5)*.12-E*.1;v.multiplyScalar(ee(P,.45,1.3));const R=s+u()*(r-s);d.push(this.makeLeafCard(f,g,R,l,v))}return qe(d,!1)}makeBroadleaf(t){const e=Me(t),n=[];n.push(di([new _(0,0,0),new _(.03,.5,.02),new _(.11,1.02,.04),new _(.06,1.45,.02),new _(.15,1.9,0)],[.17,.14,.11,.085,.055],6));const i=[[[.08,1.2,.02],[.42,1.55,.12],[.7,2.05,.24],[.64,2.42,.18]],[[.05,1.35,0],[-.38,1.6,-.16],[-.62,2,-.2],[-.5,2.38,-.1]],[[.09,1.6,.03],[.12,1.92,.26],[.05,2.24,.44],[.12,2.48,.36]],[[.04,1.05,-.02],[-.18,1.32,-.34],[-.12,1.72,-.44]]];for(const a of i)n.push(di(a.map(l=>new _(l[0],l[1],l[2])),[.06,.043,.028,.014].slice(0,a.length),5));for(let a=0;a<4;a++){const l=a/4*xe+e()*.5;n.push(di([new _(Math.cos(l)*.08,.22,Math.sin(l)*.08),new _(Math.cos(l)*.34,.07,Math.sin(l)*.34),new _(Math.cos(l)*.52,.015,Math.sin(l)*.52)],[.075,.045,.012],5))}const s=qe(n,!1),r=this.makeCanopy({seed:t*13+3,center:new _(0,2.18,0),radius:new _(.94,.66,.94),count:this.lowPower?420:680,minSize:.2,maxSize:.4,palette:xu,aspect:1.15,depthTint:.4});return{trunk:s,leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:3.05,radius:.26}}makePine(t){const e=Me(t),n=[];n.push(di([new _(0,0,0),new _(.02,.65,.02),new _(-.02,1.3,0),new _(.04,1.95,-.02),new _(.02,2.5,0)],[.13,.105,.082,.055,.03],5));for(let u=0;u<5;u++){const d=u/5*xe+e(),f=.85+u*.32;n.push(di([new _(0,f,0),new _(Math.cos(d)*.2,f+.06,Math.sin(d)*.2),new _(Math.cos(d)*.37,f+.03,Math.sin(d)*.37)],[.045,.028,.01],4))}const i=[],s=5;for(let u=0;u<s;u++){const d=u/(s-1),f=1.02+u*.36,g=(.62-d*.4)*(.92+e()*.14),v=new We(g*.72,.5,7,1);v.translate((e()-.5)*.04,f,(e()-.5)*.04);const p=new O(dl[3]).multiplyScalar(.9+d*.12);Ri(v,p),i.push(v)}const r=[],a=new _,l=new _,c=new O,h=this.lowPower?300:480;for(let u=0;u<h;u++){const d=Math.floor(e()*s),f=d/(s-1),g=1.02+d*.36+(e()-.5)*.2,v=(.2+e()*.45)*(1-f*.45),p=e()*xe;a.set(Math.cos(p)*v,g+(e()-.5)*.12,Math.sin(p)*v),l.set(Math.cos(p),-.12-e()*.4,Math.sin(p)).normalize();const m=.28+e()*.26,x=new Hn(m,m*(.9+e()*.3),1,1),y=new Ee().setFromUnitVectors(fi,l),w=new Ee().setFromAxisAngle(l,e()*xe);y.premultiply(w),x.applyQuaternion(y),x.translate(a.x+l.x*m*.36,a.y+l.y*m*.36,a.z+l.z*m*.36),c.set(dl[Math.floor(e()*dl.length)]),c.offsetHSL(0,(e()-.5)*.08,(e()-.5)*.08),c.multiplyScalar(.82+e()*.38+f*.14),r.push(Ri(x,c))}return{trunk:qe(n,!1),leaves:qe(r,!1),core:qe(i,!1),leafMaterial:this.needleMaterial,depthMaterial:this.needleDepthMaterial,height:3.2,radius:.23}}makeBlossom(t){const e=[];e.push(di([new _(0,0,0),new _(-.03,.45,.02),new _(.04,.95,.03),new _(.01,1.4,0)],[.13,.1,.075,.045],6));const n=[[[.02,.9,.02],[.32,1.2,.15],[.52,1.55,.2]],[[.01,1,0],[-.28,1.26,-.14],[-.46,1.62,-.16]],[[.03,1.2,.02],[.08,1.5,.1],[.14,1.8,.06]]];for(const a of n)e.push(di(a.map(l=>new _(l[0],l[1],l[2])),[.045,.03,.012],5));const i=this.makeCanopy({seed:t*17+5,center:new _(0,1.68,0),radius:new _(.82,.56,.82),count:this.lowPower?340:540,minSize:.18,maxSize:.34,palette:wv,aspect:1.1,depthTint:.35}),s=this.makeCanopy({seed:t*31+7,center:new _(0,1.78,0),radius:new _(.78,.5,.78),count:this.lowPower?60:110,minSize:.12,maxSize:.2,palette:["#fff5f8","#ffe6ef","#fbd0de"],depthTint:.2}),r=qe([i,s],!1);return i.dispose(),s.dispose(),{trunk:qe(e,!1),leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:2.7,radius:.23}}buildVariants(){this.variants={broadleaf:[this.makeBroadleaf(11),this.makeBroadleaf(23),this.makeBroadleaf(37)],pine:[this.makePine(51),this.makePine(68)],blossom:[this.makeBlossom(81),this.makeBlossom(97)]}}createTreeDisplay({type:t="broadleaf",scale:e=1,variant:n=0}={}){const i=this.variants[t]||this.variants.broadleaf,s=i[n%i.length],r=new nt,a=new U(s.trunk,this.barkMaterial),l=new U(s.leaves,s.leafMaterial);if(a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=s.depthMaterial,r.add(a),s.core){const c=new U(s.core,this.coreMaterial);c.castShadow=!0,c.receiveShadow=!0,r.add(c)}return r.add(l),r.scale.setScalar(e),r}addTree(t,e,{type:n="broadleaf",scale:i=1,variant:s=0,planted:r=!1}={}){const a=this.createTreeDisplay({type:n,scale:i,variant:s});a.position.set(t,Yt(t,e)-.02,e),a.rotation.y=this.random()*xe,a.userData.baseScale=i,this.root.add(a);const l={group:a,phase:this.random()*_t,strength:.75+this.random()*.5,baseScale:i,planted:r,x:t,z:e,type:n,variant:s};return a.userData.treeAgent=l,this.treeAgents.push(l),this.treeColliders.push({x:t,z:e,radius:.34*i,planted:r,agent:l}),a}isFarFromTrees(t,e,n=.75){return this.treeColliders.every(i=>Math.hypot(t-i.x,e-i.z)>n+i.radius)}placeInitialTrees(){const t=[{x:-4.6,z:-3.6,radius:2.2,count:7,types:["pine","pine","broadleaf"]},{x:-6.4,z:-1.2,radius:1.8,count:4,types:["broadleaf","broadleaf","blossom"]},{x:4.6,z:-3.7,radius:1.8,count:4,types:["pine","broadleaf"]},{x:-5.6,z:3.4,radius:1.4,count:3,types:["blossom","broadleaf"]},{x:.5,z:-1.6,radius:1.4,count:2,types:["broadleaf"]}];for(const e of t){let n=0,i=0;for(;n<e.count&&i<100;){i++;const s=this.random()*xe,r=Math.sqrt(this.random())*e.radius,a=e.x+Math.cos(s)*r,l=e.z+Math.sin(s)*r;if(!this.terrain.isPlantable(a,l,"tree")||!this.isFarFromTrees(a,l,.7)||Math.hypot(a-Qn.x,l-Qn.z)<2)continue;const c=e.types[Math.floor(this.random()*e.types.length)],h=.82+this.random()*.46;this.addTree(a,l,{type:c,scale:h,variant:Math.floor(this.random()*this.variants[c].length)}),n++}}for(let e=0;e<10;e++){const n=e/10*xe+this.random()*.3,i=7.4+this.random()*1.3,s=Math.cos(n)*i,r=Math.sin(n)*i;if(zi(s,r)<Rt.radius+1.6||Ni(s,r).dist<1.8||!this.terrain.isPlantable(s,r,"tree")||!this.isFarFromTrees(s,r,.8))continue;const a=this.random()>.45?"pine":"broadleaf";this.addTree(s,r,{type:a,scale:.7+this.random()*.4,variant:Math.floor(this.random()*this.variants[a].length)})}}buildOldOak(){const t=[];t.push(di([new _(0,0,0),new _(.02,.55,0),new _(.1,1.15,.03),new _(.04,1.7,0),new _(.16,2.2,-.02)],[.42,.36,.29,.23,.15],7));const e=[];for(let p=0;p<6;p++){const m=p/6*xe+.3;e.push(di([new _(Math.cos(m)*.12,.5,Math.sin(m)*.12),new _(Math.cos(m)*.52,.12,Math.sin(m)*.52),new _(Math.cos(m)*.86,.02,Math.sin(m)*.86)],[.14,.08,.02],5))}t.push(...e);const n=[[[.14,1.75,0],[.72,2.12,.26],[1.24,2.54,.4],[1.32,2.82,.36]],[[.12,1.68,0],[-.62,2,-.24],[-1.08,2.42,-.34],[-1.18,2.7,-.26]],[[.1,1.95,0],[.3,2.28,-.5],[.52,2.62,-.88],[.46,2.9,-.92]],[[.1,1.9,0],[-.28,2.28,.56],[-.42,2.6,.98]]];for(const p of n)t.push(di(p.map(m=>new _(m[0],m[1],m[2])),[.14,.095,.055,.025].slice(0,p.length),6));const i=qe(t,!1),s=this.makeCanopy({seed:611,center:new _(0,3.35,0),radius:new _(1.65,1.12,1.6),count:this.lowPower?900:1500,minSize:.22,maxSize:.44,palette:[...xu,"#86b260","#416b2e"],aspect:1.2,shell:.34,depthTint:.42}),r=new nt,a=new U(i,this.barkMaterial),l=new U(s,this.leafMaterial);a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=this.leafDepthMaterial,r.add(a,l);const c=Qn.x,h=Qn.z,u=Yt(c,h);r.position.set(c,u-.04,h),r.rotation.y=.6,this.root.add(r),this.treeColliders.push({x:c,z:h,radius:.8,planted:!1});const d=new nt;d.position.set(1.2,2.54,.38),r.add(d);const f=new Et({color:"#b39a6a",roughness:1}),g=new Et({map:pc("#8a5c3b","#6b442c"),color:"#d8c3a6",roughness:.95});for(const p of[-.3,.3]){const m=new U(new Pt(.018,.018,1.5,4),f);m.position.set(p,-.75,0),d.add(m)}const v=new U(new _e(.75,.08,.25),g);v.position.set(0,-1.5,0),v.castShadow=!0,d.add(v),this.swing=d,this.treeAgents.push({group:r,phase:1.2,strength:.5,baseScale:1,planted:!1})}makeBush(t,e=1){const n=Me(t),i=[],s=Math.round((this.lowPower?70:115)*e),r=new O,a=new _,l=new _;for(let c=0;c<s;c++){const h=n()*xe,u=Math.pow(n(),.4),d=n()*2-1,f=Math.sqrt(Math.max(0,1-d*d)),g=.3+u*.12;a.set(Math.cos(h)*f*g,.24+d*.24*u,Math.sin(h)*f*g),l.set(Math.cos(h)*f,d*.7+.3,Math.sin(h)*f).normalize(),r.set(yu[Math.floor(n()*yu.length)]),r.offsetHSL(0,(n()-.5)*.1,(n()-.5)*.1),r.multiplyScalar(.7+n()*.4);const v=.14+n()*.14,p=new Hn(v,v,1,1),m=new Ee().setFromUnitVectors(ul,l);m.slerp(new Ee().setFromEuler(new Pn(n()*_t,n()*_t,n()*_t)),.4),p.applyQuaternion(m),p.translate(a.x,a.y,a.z),i.push(Ri(p,r))}if(n()>.55)for(let c=0;c<5;c++){const h=new pe(.032,5,4);h.translate((n()-.5)*.5,.28+n()*.2,(n()-.5)*.5),Ri(h,"#c24c46"),i.push(h)}return qe(i,!1)}buildBushes(){const t=this.makeBush(442),e=this.makeBush(119),n=[[-5.4,1.1],[-5.9,2.7],[.2,4.6],[-.2,-2.2],[2.6,-1.4],[5.2,.5],[6.6,-1.7],[-6.8,-3.6],[1.6,5.6],[-3,-3],[6.9,3],[-7.2,0]];for(let r=0;r<n.length;r++){const[a,l]=n[r];if(!this.terrain.isPlantable(a,l,"flower"))continue;const c=new U(r%2?t:e,this.leafMaterial);c.position.set(a,Yt(a,l),l),c.rotation.y=this.random()*_t,c.scale.setScalar(.85+this.random()*.5),c.castShadow=!0,c.receiveShadow=!0,c.customDepthMaterial=this.leafDepthMaterial,this.root.add(c)}const i=6.47,s=2.56;if(this.terrain.isPlantable(i,s,"flower")){const r=new U(this.makeBush(913,1.5),this.leafMaterial);r.position.set(i,Yt(i,s),s),r.rotation.y=2.35,r.scale.setScalar(1.3),r.castShadow=!0,r.receiveShadow=!0,r.customDepthMaterial=this.leafDepthMaterial,this.root.add(r)}}buildMushrooms(){const t=new Et({color:"#c75a4b",roughness:.85}),e=new Et({color:"#e8dcc2",roughness:.9}),n=new Et({color:"#f5e8cf",roughness:.9}),i=[[$n.x+.7,$n.z+.5],[$n.x+1.1,$n.z+.1],[$n.x+.2,$n.z+1],[-5,-2.4],[2,-2.2],[5.8,1],[-6.5,-2]];for(const[s,r]of i){if(!this.terrain.isPlantable(s,r,"flower"))continue;const a=new nt,l=.14+this.random()*.14,c=new U(new Pt(.025,.04,l,6),e);c.position.y=l/2;const h=new U(new pe(.1+this.random()*.07,8,4,0,_t,0,Math.PI/2),t);h.position.y=l,h.scale.y=.55,a.add(c,h);for(let d=0;d<3;d++){const f=new U(new pe(.014,4,3),n),g=this.random()*_t;f.position.set(Math.cos(g)*.06,l+.02,Math.sin(g)*.06),a.add(f)}a.position.set(s,Yt(s,r),r),a.rotation.y=this.random()*_t;const u=.8+this.random()*.6;a.scale.setScalar(u),this.root.add(a)}}buildFallenLog(){const t=new Et({map:cl(33),color:"#d8c4a8",roughness:1}),e=new U(new Pt(.16,.2,1.5,7),t),n=$n.x+1.9,i=$n.z-1.1,s=Yt(n,i);e.position.set(n,s+.16,i),e.rotation.z=Math.PI/2,e.rotation.y=.4,e.castShadow=!0,e.receiveShadow=!0,this.root.add(e);const r=Me(788),a=[],l=new O;for(let h=0;h<34;h++){const u=r(),d=n-.7+u*1.4,f=i+(r()-.5)*.16,g=s+.28+r()*.04,v=.08+r()*.1,p=new Hn(v,v),m=new _((r()-.5)*.5,1,(r()-.5)*.5).normalize(),x=new Ee().setFromUnitVectors(ul,m);x.slerp(new Ee().setFromEuler(new Pn(r()*_t,r()*_t,r()*_t)),.35),p.applyQuaternion(x),p.translate(d,g,f),l.set(r()>.5?"#6f8f45":"#53753a").multiplyScalar(.8+r()*.35),a.push(Ri(p,l))}const c=new U(qe(a,!1),this.leafMaterial);c.castShadow=!0,c.receiveShadow=!0,this.root.add(c)}buildGrass(){const t=Me(de.seed+3001),e=ro(),n=this.lowPower?2200:4600,i=new ts(e,this.grassMaterial,n),s=new Ge,r=new O,a=new _,l=new Ee,c=new Ee;let h=0,u=0;for(;h<n&&u<n*7;){u++;const d=t()*xe,f=Math.sqrt(t())*(de.radius-.2),g=Math.cos(d)*f,v=Math.sin(d)*f;if(zi(g,v)<Rt.radius+.02)continue;const p=Ni(g,v);if(p.dist<rs(p.t)*.5+.04)continue;let m=!1;for(const P of[os.main,os.tower])for(let R=0;R<P.length-1&&!m;R++){const S=P[R],M=P[R+1],I=M.x-S.x,F=M.z-S.z,N=I*I+F*F||1,W=ee(((g-S.x)*I+(v-S.z)*F)/N,0,1);Math.hypot(g-(S.x+I*W),v-(S.z+F*W))<.3&&(m=!0)}if(m)continue;const x=this.terrain.getNormalAt(g,v);if(x.y<.62)continue;a.set(x.x,x.y,x.z).normalize(),l.setFromUnitVectors(fi,a),c.setFromAxisAngle(fi,t()*xe),s.quaternion.copy(l).multiply(c),s.position.set(g,Yt(g,v)-.015,v);const w=Math.min(zi(g,v)-Rt.radius,Ni(g,v).dist)<1.1?.62:1,E=(.82+t()*.55)*w;s.scale.set(E,E*(.72+t()*.38),E),s.updateMatrix(),i.setMatrixAt(h,s.matrix);const T=Math.sin(g*.52+v*.31)*.5+.5;r.setHSL(.235+t()*.055,.38+t()*.22,.34+t()*.17+T*.04),i.setColorAt(h,r),h++}i.count=h,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.grassMesh=i}buildBankGrass(){const t=Me(de.seed+5311),e=ro(),n=this.lowPower?380:820,i=new ts(e,this.grassMaterial,n),s=new Ge,r=new O,a=new _,l=new Ee,c=new Ee;let h=0,u=0;for(;h<n&&u<n*8;){u++;const d=.015+t()*.955,f=d*(He.length-1),g=Math.min(Math.floor(f),He.length-2),v=f-g,p=He[g],m=He[g+1],x=m.x-p.x,y=m.z-p.z,w=Math.hypot(x,y)||1,E=p.x+x*v,T=p.z+y*v,P=t()<.5?-1:1,S=rs(d)*.5+.02+Math.pow(t(),.65)*.38,M=E+-y/w*P*S,I=T+x/w*P*S;if(zi(M,I)<Rt.radius+.04||Math.hypot(M-Re.x,I-Re.z)<.52)continue;const F=this.terrain.getNormalAt(M,I);if(F.y<.55)continue;a.set(F.x,F.y,F.z).normalize(),l.setFromUnitVectors(fi,a),c.setFromAxisAngle(fi,t()*xe),s.quaternion.copy(l).multiply(c),s.position.set(M,Yt(M,I)-.02,I);const N=.82+t()*.55;s.scale.set(N,N*(.85+t()*.45),N),s.updateMatrix(),i.setMatrixAt(h,s.matrix),r.setHSL(.245+t()*.05,.42+t()*.18,.3+t()*.14),i.setColorAt(h,r),h++}i.count=h,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.bankGrassMesh=i}buildRimGrass(){const t=Me(de.seed+4471),e=ro(),n=this.lowPower?120:230,i=new ts(e,this.grassMaterial,n),s=new Ge,r=new O,a=new _,l=new Ee,c=new Ee;let h=0;for(let u=0;u<n;u++){const d=u/n*xe+(t()-.5)*.05,f=de.radius*(.966+t()*.024),g=Math.cos(d)*f,v=Math.sin(d)*f;if(Math.hypot(g-Re.x,v-Re.z)<1.7)continue;const p=this.terrain.getNormalAt(Math.cos(d)*(de.radius-.12),Math.sin(d)*(de.radius-.12));a.set(p.x,Math.max(.3,p.y),p.z).normalize(),l.setFromUnitVectors(fi,a),c.setFromAxisAngle(fi,t()*xe),s.quaternion.copy(l).multiply(c),s.position.set(g,Yt(g,v)-.03,v);const m=.6+t()*.42;s.scale.set(m,m*(.72+t()*.4),m),s.updateMatrix(),i.setMatrixAt(h++,s.matrix),r.setHSL(.235+t()*.05,.34+t()*.2,.27+t()*.12),i.setColorAt(h-1,r)}i.count=h,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.rimGrassMesh=i}plantFloatingGrass(t=[]){const e=ro(),n=Me(de.seed+5521);for(const i of t){const s=this.lowPower?9:16,r=new ts(e,this.grassMaterial,s),a=new Ge,l=new O;for(let c=0;c<s;c++){const h=n()*xe,u=Math.sqrt(n())*i.radius*.9,d=Math.sqrt(Math.max(0,1-(u/i.radius)**2)),f=i.size*(.23+n()*.16);a.position.set(Math.cos(h)*u,i.baseY+i.domeHeight*d-Math.max(.012,f*.12),Math.sin(h)*u),a.rotation.set(0,n()*xe,0),a.scale.set(f,f*(.8+n()*.35),f),a.updateMatrix(),r.setMatrixAt(c,a.matrix),l.setHSL(.235+n()*.055,.36+n()*.2,.28+n()*.12),r.setColorAt(c,l)}r.receiveShadow=!0,r.castShadow=!1,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),i.parent.add(r)}}buildAddedGrass(){const t=ro(),e=this.caps.grass,n=new ts(t,this.grassMaterial,e);n.count=0,n.receiveShadow=!0,n.castShadow=!1,n.frustumCulled=!1,n.instanceMatrix.setUsage(I0),this.root.add(n),this.addedGrassMesh=n}addGrassAt(t,e){const n=this.addedGrassMesh;if(!n)return!1;const i=this.grassClumps.length;if(i>=this.caps.grass)return!1;const s=this.terrain.getNormalAt(t,e),r=new _(s.x,s.y,s.z).normalize(),a=new Ee().setFromUnitVectors(fi,r),l=new Ee().setFromAxisAngle(fi,this.random()*xe),c=new Ge;c.quaternion.copy(a).multiply(l),c.position.set(t,Yt(t,e)-.015,e);const h=1.05+this.random()*.75;c.scale.set(h,h*(.8+this.random()*.5),h),c.updateMatrix(),n.setMatrixAt(i,c.matrix);const u=new O,d=Math.sin(t*.52+e*.31)*.5+.5;return u.setHSL(.235+this.random()*.055,.4+this.random()*.2,.35+this.random()*.16+d*.04),n.setColorAt(i,u),n.count=i+1,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere(),this.grassClumps.push({x:t,z:e}),this.plantCounts.grass=this.grassClumps.length,!0}removeGrassIndex(t){const e=this.addedGrassMesh;if(!e||t<0||t>=this.grassClumps.length)return!1;const n=this.grassClumps.length-1,i=new Pe,s=new O;return t!==n&&(e.getMatrixAt(n,i),e.setMatrixAt(t,i),e.instanceColor&&(e.getColorAt(n,s),e.setColorAt(t,s)),this.grassClumps[t]=this.grassClumps[n]),this.grassClumps.pop(),e.count=this.grassClumps.length,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere(),this.plantCounts.grass=this.grassClumps.length,!0}clearAddedGrass(){this.addedGrassMesh&&(this.addedGrassMesh.count=0,this.addedGrassMesh.computeBoundingSphere()),this.grassClumps.length=0,this.plantCounts.grass=0}isClearForHouse(t,e){for(const n of this.treeColliders)if(Math.hypot(t-n.x,e-n.z)<n.radius+.95)return!1;return!0}findRemovable(t,e,n=.55){let i=null,s=1/0;for(const r of this.treeAgents){const a=n+(r.baseScale||1)*.16,l=Math.hypot(t-r.x,e-r.z);l<a&&l<s&&(s=l,i={kind:"tree",agent:r,x:r.x,z:r.z})}for(let r=0;r<this.grassClumps.length;r++){const a=this.grassClumps[r],l=Math.hypot(t-a.x,e-a.z);l<n*.8&&l<s&&(s=l,i={kind:"grass",index:r,clump:a,x:a.x,z:a.z})}for(const r of this.planted){if(r.kind!=="flower")continue;const a=Math.hypot(t-r.x,e-r.z);a<n*.8&&a<s&&(s=a,i={kind:"flower",item:r,x:r.x,z:r.z})}return i}removeTarget(t){if(!t)return null;if(t.kind==="tree"){const e=t.agent,n=this.treeAgents.indexOf(e);if(n<0)return null;this.treeAgents.splice(n,1),this.root.remove(e.group),e.planted||this.removedTrees.push(e);const i=this.treeColliders.findIndex(r=>r.agent===e);i>=0&&this.treeColliders.splice(i,1);const s=this.planted.findIndex(r=>r.kind==="tree"&&r.group===e.group);return s>=0&&this.planted.splice(s,1),e.planted&&(this.plantCounts.tree=Math.max(0,this.plantCounts.tree-1)),{kind:"tree",x:t.x,z:t.z}}if(t.kind==="grass")return this.removeGrassIndex(t.index)?{kind:"grass",x:t.x,z:t.z}:null;if(t.kind==="flower"){const e=this.planted.indexOf(t.item);return e<0?null:(this.planted.splice(e,1),this.root.remove(t.item.group),t.item.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.plantCounts.flower=Math.max(0,this.plantCounts.flower-1),{kind:"flower",x:t.x,z:t.z})}return null}makeFlowerClump(t){const e=Me(t),n=[];for(let i=0;i<3;i++){const s=e()*_t,r=.05+e()*.1,a=Math.cos(s)*r,l=Math.sin(s)*r,c=.16+e()*.18,h=new Pt(.006,.011,c,4);h.translate(a,c/2,l),Ri(h,"#6c9148"),n.push(h);const u=vu[Math.floor(e()*vu.length)],d=new O(u[Math.floor(e()*u.length)]),f=5;for(let v=0;v<f;v++){const p=v/f*_t,m=new pe(.028+e()*.012,5,4);m.scale(1,.35,.65),m.rotateY(p),m.translate(a+Math.cos(p)*.04,c+.01,l+Math.sin(p)*.04),Ri(m,d),n.push(m)}const g=new pe(.018,5,4);g.translate(a,c+.012,l),Ri(g,"#efc74e"),n.push(g)}return qe(n,!1)}buildWildflowers(){const t=Me(de.seed+611),e=[this.makeFlowerClump(101),this.makeFlowerClump(211),this.makeFlowerClump(307),this.makeFlowerClump(419)],n=Math.floor((this.lowPower?150:280)/e.length),i=new Ge,s=new O;this.flowerMeshes=[];for(let r=0;r<e.length;r++){const a=new ts(e[r],this.flowerMaterial,n);let l=0,c=0;for(;l<n&&c<n*8;){c++;const h=t()*xe,u=Math.sqrt(t())*(de.radius-.5),d=Math.cos(h)*u,f=Math.sin(h)*u;zi(d,f)<Rt.radius+.15||Ni(d,f).dist<Mi.shore+.32||Math.hypot(d-Re.x,f-Re.z)<1.8||this.terrain.getNormalAt(d,f).y<.7||t()>.55&&Math.hypot(d- -2.3,f-1.7)>4.2&&Math.hypot(d- -4.2,f-3.6)>3.2||(i.position.set(d,Yt(d,f)-.01,f),i.rotation.y=t()*_t,i.scale.setScalar(.8+t()*.8),i.updateMatrix(),a.setMatrixAt(l,i.matrix),s.setHSL(.16+t()*.1,.2+t()*.2,.85+t()*.1),a.setColorAt(l,s),l++)}a.count=l,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.receiveShadow=!0,a.castShadow=!1,a.computeBoundingSphere(),this.root.add(a),this.flowerMeshes.push(a)}}buildGhosts(){this.ghosts={};const t=this.variants.broadleaf[0],e=new Ce({map:this.leafTexture,color:"#9ce59a",transparent:!0,opacity:.38,alphaTest:.22,depthWrite:!1,side:he}),n=new Ce({color:"#eef5c8",transparent:!0,opacity:.26,depthWrite:!1}),i=new nt;i.add(new U(t.leaves,e)),i.add(new U(t.trunk,n));const s=this.makeGhostRing();i.add(s),i.visible=!1,this.root.add(i),this.ghosts.tree={group:i,ring:s,leafMat:e,barkMat:n};const r=this.makeFlowerClump(777),a=new nt,l=new Ce({color:"#ffe9a5",transparent:!0,opacity:.55,depthWrite:!1,side:he});a.add(new U(r,l));const c=this.makeGhostRing(.22,.28);a.add(c),a.scale.setScalar(2.1),a.visible=!1,this.root.add(a),this.ghosts.flower={group:a,ring:c,leafMat:l,barkMat:l};const h=ro(),u=new Ce({map:this.grassTexture,color:"#a9e69a",transparent:!0,opacity:.5,alphaTest:.2,depthWrite:!1,side:he}),d=new nt;d.add(new U(h,u));const f=this.makeGhostRing(.24,.33);d.add(f),d.scale.setScalar(1.7),d.visible=!1,this.root.add(d),this.ghosts.grass={group:d,ring:f,leafMat:u,barkMat:u}}makeGhostRing(t=.38,e=.48){const n=new U(new Hi(t,e,40),new Ce({color:"#a8e6a0",transparent:!0,opacity:.85,side:he,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.03,n}showGhost(t,e,n,i){const s=this.ghosts[t];if(!s)return;this.hideGhosts(),s.group.visible=!0,s.group.position.set(e,Yt(e,n)+.01,n),s.group.rotation.y=this.time*.5;const r=i?"#9ce59a":"#e79a8a";s.ring.material.color.set(r),s.leafMat.color.set(r),s.leafMat.opacity=i?.38:.24,this.ghostValid=i}hideGhosts(){Object.values(this.ghosts).forEach(t=>{t.group.visible=!1})}canPlant(t,e,n){if(!this.terrain.isPlantable(e,n,t))return!1;if(t==="tree"){if(!this.isFarFromTrees(e,n,.8))return!1}else if(t==="grass"){for(const i of this.grassClumps)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.08)return!1}else{for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.28)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.3)return!1}return!0}plant(t,e,n){if(t==="grass")return this.plantCounts.grass>=this.caps.grass?{ok:!1,reason:"cap"}:this.canPlant("grass",e,n)?this.addGrassAt(e,n)?{ok:!0,grass:!0,item:{kind:"grass",x:e,z:n}}:{ok:!1,reason:"cap"}:{ok:!1,reason:"invalid"};if(this.plantCounts[t]>=this.caps[t])return{ok:!1,reason:"cap"};if(!this.canPlant(t,e,n))return{ok:!1,reason:"invalid"};const i=new nt,s=Yt(e,n)-.02;i.position.set(e,s,n),i.rotation.y=this.random()*_t;let r;if(t==="tree"){const l=["broadleaf","broadleaf","pine","blossom"],c=l[Math.floor(this.random()*l.length)],h=this.variants[c][Math.floor(this.random()*this.variants[c].length)],u=new U(h.trunk,this.barkMaterial),d=new U(h.leaves,h.leafMaterial);if(u.castShadow=!0,d.castShadow=!0,d.receiveShadow=!0,d.customDepthMaterial=h.depthMaterial,i.add(u),h.core){const f=new U(h.core,this.coreMaterial);f.castShadow=!0,i.add(f)}i.add(d),r=.85+this.random()*.4,this.treeColliders.push({x:e,z:n,radius:.3,planted:!0}),this.treeAgents.push({group:i,phase:this.random()*_t,strength:.8,baseScale:r,planted:!0,x:e,z:n,type:c,variant:0}),this.plantCounts.tree++}else{const l=[101,211,307,419],c=this.makeFlowerClump(l[Math.floor(this.random()*l.length)]),h=new U(c,this.flowerMaterial);h.castShadow=!0,i.add(h),r=1.25+this.random()*.9,this.plantCounts.flower++,this.flowerGeoDisposables=this.flowerGeoDisposables||[],this.flowerGeoDisposables.push(c)}i.scale.setScalar(.01),this.root.add(i);const a={kind:t,group:i,x:e,z:n,targetScale:r,t:0,duration:t==="tree"?1.35:.9,delay:0};return this.planted.push(a),{ok:!0,item:a}}clearPlanted(){for(const t of this.planted)this.root.remove(t.group),t.kind==="flower"&&t.group.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()});this.planted.length=0,this.plantCounts.tree=0,this.plantCounts.flower=0,this.treeAgents=this.treeAgents.filter(t=>!t.planted),this.treeColliders=this.treeColliders.filter(t=>!t.planted),this.restoreRemovedTrees(),this.clearAddedGrass(),this.hideGhosts()}restoreRemovedTrees(){if(this.removedTrees.length){for(const t of this.removedTrees)t.group.parent!==this.root&&this.root.add(t.group),this.treeAgents.includes(t)||this.treeAgents.push(t),this.treeColliders.some(e=>e.agent===t)||this.treeColliders.push({x:t.x,z:t.z,radius:.34*(t.baseScale||1),planted:!1,agent:t});this.removedTrees.length=0}}update(t,e,{wind:n=1,snow:i=0}={}){this.time=e,this.timeUniform.value=e,this.flowerTimeUniform.value=e,this.leafSnow.value=i,this.needleSnow.value=i,this.grassSnow.value=i;const s=Math.min(1,Math.max(0,(i-.28)/.34));this.flowerMaterial.opacity=1-s,this.flowerMaterial.depthWrite=s<.55;const r=.008+n*.008;for(const a of this.treeAgents){const l=Math.sin(e*.9+a.phase)*r*a.strength;a.group.rotation.z=l,a.group.rotation.x=Math.cos(e*.7+a.phase)*l*.55}if(this.swing&&(this.swing.rotation.x=Math.sin(e*1.35)*.055*(.35+n*.4),this.swing.rotation.z=Math.cos(e*.9)*.025),this.ghostValid!==void 0){for(const a of Object.values(this.ghosts))if(a.group.visible){const l=1+Math.sin(e*3.2)*.06;a.ring.scale.setScalar(l),a.ring.rotation.z=e*.6}}for(const a of this.planted){if(a.t>=1)continue;a.t=Math.min(1,a.t+t/a.duration);const l=Y2(a.t),c=Math.max(.01,a.targetScale*l);a.group.scale.setScalar(c),a.group.position.y=Yt(a.x,a.z)-.02+(1-wa(Math.min(1,a.t*2)))*.08,a.t>=1&&a.group.scale.setScalar(a.targetScale)}}removePlantedAt(t,e,n){const i=this.planted.find(s=>s.kind===t&&Math.abs(s.x-e)<.01);return i?(this.root.remove(i.group),this.planted.splice(this.planted.indexOf(i),1),this.plantCounts[t]--,!0):!1}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const bv=new Set(["position","normal","uv"]);function Sv(o){if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.visible||o.userData.dynamic||o.userData.houseId||o.matrixAutoUpdate===!1)return!1;const t=o.material;if(!t||Array.isArray(t)||t.transparent||t.vertexColors)return!1;const e=o.geometry;return!(!e||!e.attributes.position||e.morphAttributes&&Object.keys(e.morphAttributes).length)}function Tv(o){const t=o.clone();for(const e of Object.keys(t.attributes))bv.has(e)||t.deleteAttribute(e);if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new It(new Float32Array(e*2),2))}return t.morphAttributes={},t.clearGroups(),t}function Ud(o,t,e,n){for(const i of o.children){if(i.isGroup){if(!i.visible||i.userData.noBatch)continue;if(i.userData.dynamic){da(i);continue}Ud(i,t,e,n);continue}if(!Sv(i))continue;const s=i.geometry.index?1:0,r=[i.material.uuid,i.castShadow?1:0,i.receiveShadow?1:0,i.renderOrder||0,s,i.frustumCulled?1:0].join("|");let a=n.get(r);a||(a={material:i.material,castShadow:i.castShadow,receiveShadow:i.receiveShadow,renderOrder:i.renderOrder,frustumCulled:i.frustumCulled,meshes:[],geos:[]},n.set(r,a));const l=Tv(i.geometry);l.applyMatrix4(e.clone().multiply(i.matrixWorld)),a.meshes.push(i),a.geos.push(l)}}function da(o){if(!o||o.userData.noBatch)return;o.updateMatrixWorld(!0);const t=new Map,e=o.matrixWorld.clone().invert();Ud(o,o,e,t);for(const n of t.values()){if(n.meshes.length<2){n.geos.forEach(r=>r.dispose());continue}const i=qe(n.geos,!1);if(n.geos.forEach(r=>r.dispose()),!i)continue;const s=new U(i,n.material);s.castShadow=n.castShadow,s.receiveShadow=n.receiveShadow,s.renderOrder=n.renderOrder,s.frustumCulled=n.frustumCulled,o.add(s);for(const r of n.meshes)r.parent&&r.parent.remove(r)}}const wu="#8b8372",Mu="#efe4cb";function _u(o){const t=new pe(1,14,9),e=t.attributes.position,n=new _;for(let i=0;i<e.count;i++){n.fromBufferAttribute(e,i);const s=Math.sin(n.x*4.3+o*1.7)*Math.cos(n.z*5.1-o*.9)*.55+Math.sin(n.y*6.4+o*3.1)*.3+Math.sin((n.x+n.z)*8.7+o)*.15,r=1+s*.17;if(n.x*=r,n.z*=r,n.y*=1+s*.1,n.y<-.18){const a=Math.min(1,(-.18-n.y)/.82);n.y=-.18-a*.06,n.x*=1+a*.08,n.z*=1+a*.08}e.setXYZ(i,n.x,n.y,n.z)}return e.needsUpdate=!0,t.computeVertexNormals(),t}const fl=new _(0,1,0),bu=new _(0,0,1);function Su(o,t,e){if(o.kind==="gable"){const c=Math.max(.05,o.halfWidth),h=ee(t,-c,c),u=o.height/c,d=o.baseY+o.height*(1-Math.abs(h)/c),f=1/Math.hypot(u,1),g=h<-1e-5?-1:1;return{x:h,y:d,z:e,nx:g*u*f,ny:f,nz:0}}const n=Math.max(.05,o.radius),i=Math.min(Math.hypot(t,e),n),s=Math.atan2(e,t),r=o.height/n,a=1/Math.hypot(r,1),l=o.baseY+o.height*(1-i/n);return{x:Math.cos(s)*i,y:l,z:Math.sin(s)*i,nx:Math.cos(s)*r*a,ny:a,nz:Math.sin(s)*r*a}}function Ev(o,t,e){const n=-o/2,i=-t/2,s=new Cn;return s.moveTo(n+e,i),s.lineTo(n+o-e,i),s.quadraticCurveTo(n+o,i,n+o,i+e),s.lineTo(n+o,i+t-e),s.quadraticCurveTo(n+o,i+t,n+o-e,i+t),s.lineTo(n+e,i+t),s.quadraticCurveTo(n,i+t,n,i+t-e),s.lineTo(n,i+e),s.quadraticCurveTo(n,i,n+e,i),s}function Tu(o,t,e,n){const i=Ev(o,t,.045),s=new Is;return s.moveTo(-e/2,-n/2),s.lineTo(-e/2,n/2),s.lineTo(e/2,n/2),s.lineTo(e/2,-n/2),s.closePath(),i.holes.push(s),new hi(i,{depth:.05,bevelEnabled:!0,bevelThickness:.008,bevelSize:.01,bevelSegments:2,curveSegments:6})}function Xr(o,t,e,n,i,s=5){const r=new _().subVectors(e,t),a=r.length(),l=new U(new Pt(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new _(0,1,0),r.normalize()),o.add(l),l}const pl=["cottage","round","tower"],Av={cottage:["Bramble Cottage","Clover Nook","Acorn Rest","Mossy Hollow","Pip’s Cottage"],round:["The Dumpling House","Hearth Circle","Roundabout","Button House","Soup Lodge"],tower:["Lark Tower","Fern Spire","The Tall Cupboard","Watchful Tower","Mosslight Tower"]},Cv={cottage:["a crooked little home","smoke curling from the chimney","warm windows and a low door"],round:["soup always on the stove","a house with no corners","round walls, round welcome"],tower:["a room with a long view","stairs that creak kindly","high windows full of sky"]};function Eu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,h=ee(((o-s.x)*a+(t-s.z)*l)/c,0,1),u=s.x+a*h,d=s.z+l*h;n=Math.min(n,Math.hypot(o-u,t-d))}return n}function Be(o,t=!0,e=!0){return o.castShadow=t,o.receiveShadow=e,o}class Pv{constructor({lowPower:t=!1}={}){this.group=new nt,this.group.name="village",this.lowPower=t,this.houses=[],this.housesById={},this.interactiveMeshes=[],this.lanternSprites=[],this.roofSnowUniforms=[],this.snowCaps=[],this.random=Me(4102),this.smokePuffs=[],this.hoveredHouse=null,this.addedHouseCount=0,this.houseSerial=0,this.houseCap=t?4:7,this.houseTypeCursor=0,this.buildMaterials(),this.buildPaths(),this.buildHouses(),this.buildHouseGhosts(),this.buildDock(),this.buildWell(),this.buildWindmill(),this.buildPathLanterns(),this.buildFencesAndGarden(),this.buildProps(),this.buildNightLights();const e=new Set(this.houses.map(n=>n.group));for(const n of this.group.children)n.isGroup&&!e.has(n)&&da(n)}buildMaterials(){this.plasterMat=new Et({map:Wr(Mu),bumpMap:Wr(Mu),bumpScale:.012,color:"#ffffff",roughness:.95}),this.plasterWarmMat=new Et({map:Wr("#e8d6b4"),bumpMap:Wr("#e8d6b4"),bumpScale:.012,color:"#ffffff",roughness:.95}),this.woodMat=new Et({map:xn("#7d5638","#523522"),bumpMap:xn("#7d5638","#523522"),bumpScale:.018,color:"#f0e0c8",roughness:.9}),this.darkWoodMat=new Et({map:xn("#4b3320","#2b1a0e"),bumpMap:xn("#4b3320","#2b1a0e"),bumpScale:.018,color:"#e2d3bd",roughness:.92}),this.stoneMat=new Et({map:gi(wu),bumpMap:gi(wu),bumpScale:.028,color:"#ffffff",roughness:1,flatShading:!0}),this.stoneDarkMat=new Et({map:gi("#6e675a"),bumpMap:gi("#6e675a"),bumpScale:.028,color:"#d8d2c4",roughness:1,flatShading:!0}),this.ironMat=new Et({map:du(),bumpMap:du(),bumpScale:.012,color:"#cfc6b8",roughness:.62,metalness:.42}),this.brassMat=new Et({color:"#b48c45",roughness:.4,metalness:.55}),this.thatchMat=new Et({map:uu(),bumpMap:uu(),bumpScale:.035,color:"#ffffff",roughness:1}),this.greenMat=new Et({color:"#617f45",roughness:1}),this.waterDarkMat=new Et({color:"#244b51",roughness:.25,metalness:.1,transparent:!0,opacity:.9}),this.windowMat=new Et({color:"#f5cd8d",emissive:new O("#ffb45a"),emissiveIntensity:.15,roughness:.35,metalness:.05});const t=lv("day");this.windowGlassMat=new Et({map:t,emissiveMap:t,emissive:new O("#fff3dc"),emissiveIntensity:.5,color:"#ffffff",roughness:.3,metalness:.05,side:he}),this.windowRevealMat=new Et({color:"#3a3024",roughness:1,metalness:0}),this.lampMat=new Et({color:"#ffe2a0",emissive:new O("#ffb44e"),emissiveIntensity:.1,roughness:.35});const e=cv();this.lampGlassMat=new Et({map:e,emissiveMap:e,emissive:new O("#ffb45a"),emissiveIntensity:.2,color:"#f6ead2",roughness:.18,metalness:.12,transparent:!0,opacity:.82,side:he,depthWrite:!1});const n=Oc();this.windowGlowMat=new Rn({map:n,color:"#ffc271",transparent:!0,opacity:0,depthWrite:!1,blending:De}),this.lanternGlowMat=new Rn({map:n,color:"#ffb25a",transparent:!0,opacity:0,depthWrite:!1,blending:De}),this.roofCottage=new Et({map:Vr(),bumpMap:Vr(),bumpScale:.022,color:"#ffffff",roughness:.92}),this.roofTower=new Et({map:Vr("#416f6a","#2b4a47"),bumpMap:Vr("#416f6a","#2b4a47"),bumpScale:.022,color:"#ffffff",roughness:.85}),this.roofRound=this.thatchMat,this.roofSnowUniforms.push(zn(this.roofCottage),zn(this.roofTower),zn(this.roofRound));const i=ov();i.repeat.set(1.8,1.8),this.snowMat=new Et({map:i,bumpMap:i,bumpScale:.18,color:"#f7fbfe",roughness:.94,metalness:0,emissive:new O("#93aec2"),emissiveIntensity:.04}),this.snowLumpGeos=[_u(3),_u(11)]}addRoofSnow(t,e,n){const i=new nt,s=[],r=this.snowLumpGeos.length,a=(c,h,u,d,f,{spin:g=0,tilt:v=0,droop:p=null}={})=>{const m=Su(e,c,h),x=new _(m.nx,m.ny,m.nz),y=new U(this.snowLumpGeos[s.length%r],this.snowMat),w=new Ee().setFromUnitVectors(fl,x);g&&w.multiply(new Ee().setFromAxisAngle(fl,g)),y.quaternion.copy(w),v&&y.quaternion.premultiply(new Ee().setFromAxisAngle(bu,v));const E=new _(u,d,f);y.scale.copy(E);const T=new _(m.x,m.y,m.z),P=d*.17,R=p?new _(p[0],p[1],p[2]):null;y.position.copy(T).addScaledVector(x,P),R&&y.position.add(R),y.castShadow=!1,y.receiveShadow=!0,i.add(y),s.push({mesh:y,baseScale:E,anchor:T,normal:x,lift:P,droop:R,phase:s.length*1.7})},l=(c,h,u,d,f,g,v,p)=>{const m=Su(e,c,h),x=new _(m.nx,m.ny,m.nz),y=new U(this.snowLumpGeos[s.length%r],this.snowMat),w=new Ee().setFromUnitVectors(fl,x);w.premultiply(new Ee().setFromAxisAngle(bu,g)),y.quaternion.copy(w);const E=new _(u,d,f);y.scale.copy(E);const T=new _(m.x,m.y,m.z),P=d*.1,R=new _(v*u*.24,-d*.46,p*f*.3);y.position.copy(T).addScaledVector(x,P).add(R),y.castShadow=!1,y.receiveShadow=!0,i.add(y),s.push({mesh:y,baseScale:E,anchor:T,normal:x,lift:P,droop:R,phase:s.length*1.7})};return n.forEach((c,h)=>{const u=h*.73+.2,d=e.kind==="gable";if(d&&Math.abs(c.x)<c.sx*.74){const f=Math.max(.07,c.sx*.4);a(c.x-f,c.z-.018,c.sx*.64,c.sy,c.sz,{spin:u}),a(c.x+f,c.z+.022,c.sx*.66,c.sy*.98,c.sz,{spin:u+1.2});return}if(!d&&Math.hypot(c.x,c.z)<Math.max(c.sx,c.sz)*.8){for(let g=0;g<4;g++){const v=u+g/4*_t,p=Math.max(.05,Math.min(c.sx,c.sz)*.46);a(Math.cos(v)*p,Math.sin(v)*p,c.sx*.66,c.sy,c.sz*.66,{spin:v+.6})}return}if(a(c.x,c.z,c.sx,c.sy,c.sz,{spin:u}),d){const f=e.halfWidth,g=c.x<0?-1:1,v=f-Math.abs(c.x);if(Math.abs(c.x)>f*.45&&v<c.sx*1.45){const p=g*Math.min(f*.93,Math.abs(c.x)+c.sx*.58);Math.abs(p)>Math.abs(c.x)+.03&&a(p,c.z+c.sz*.16,c.sx*.55,c.sy*.9,c.sz*.62,{spin:u+.8});const m=c.sx*.5,x=c.sy*.92,y=c.sz*.62;l(g*f*.995,c.z+c.sz*.04,m,x,y,-g*.55,g,0)}}else{const f=e.radius,g=Math.atan2(c.z,c.x),v=Math.hypot(c.x,c.z),p=f-v;if(v>f*.42&&p<Math.max(c.sx,c.sz)*1.5){const m=Math.min(f*.93,v+Math.max(c.sx,c.sz)*.55);m>v+.03&&a(Math.cos(g)*m,Math.sin(g)*m,c.sx*.55,c.sy*.9,c.sz*.55,{spin:u+.9}),l(Math.cos(g)*f*.995,Math.sin(g)*f*.995,c.sx*.5,c.sy*.9,c.sz*.5,0,Math.cos(g),Math.sin(g))}}}),i.userData.parts=s,i.userData.noBatch=!0,i.visible=!1,t.add(i),this.snowCaps.push(i),i}addBox(t,e,n,i,s,r,a,l,c=0,h=0){const u=new U(new _e(e,n,i),s);return u.position.set(r,a,l),u.rotation.y=c,u.rotation.z=h,Be(u),t.add(u),u}addWindow(t,e,n,i,s,r=.24,a=.26,l=1){const c=new nt;c.position.set(e,n,i),c.rotation.y=s;const h=new U(new _e(r+.08,a+.08,.055),this.windowRevealMat);h.position.z=-.055,c.add(h);const u=new U(Tu(r+.15,a+.15,r+.015,a+.015),this.stoneMat);u.position.z=-.028,Be(u,!1,!0),c.add(u);const d=new U(Tu(r+.045,a+.045,r-.008,a-.008),this.darkWoodMat);d.position.z=.012,c.add(d);const f=new U(new Hn(r,a),this.windowGlassMat);f.position.z=.006,c.add(f);const g=new U(new _e(.02,a,.022),this.darkWoodMat);g.position.z=.035,c.add(g);const v=new U(new _e(r,.02,.022),this.darkWoodMat);v.position.z=.035,c.add(v);const p=new U(new _e(r+.24,.035,.11),this.stoneDarkMat);p.position.set(0,-(a+.15)/2-.03,.045),p.rotation.x=.16,Be(p,!0,!0),c.add(p);const m=new U(new _e(r+.2,.038,.085),this.stoneDarkMat);if(m.position.set(0,(a+.15)/2+.024,.03),c.add(m),r>=.22&&n<.95){const y=new U(new _e(r+.07,.06,.075),this.woodMat);y.position.set(0,-(a+.15)/2-.08,.075),Be(y,!0,!0),c.add(y);const w=new Et({color:"#557a43",roughness:1,flatShading:!0}),E=new Et({color:"#d8876f",roughness:.9,flatShading:!0});for(let T=0;T<9;T++){const P=(T+.5)/9,R=new U(new yi(.007+T%3*.0018,0),w);if(R.scale.set(1.3,.65,.8),R.position.set((P-.5)*(r+.02),-(a+.15)/2-.047+T%2*.005,.078),R.rotation.z=(T%2?1:-1)*.5,c.add(R),T%3===0){const S=new U(new Pt(.0016,.002,.03,3),w);S.position.set((P-.5)*(r+.02)+.006,-(a+.15)/2-.034,.086),c.add(S);const M=new U(new yi(.0045,0),E);M.position.set((P-.5)*(r+.02)+.006,-(a+.15)/2-.018,.09),c.add(M)}}}const x=new vn(this.windowGlowMat);return x.position.set(0,0,.14),x.scale.setScalar(r*3.2*l),c.add(x),t.add(c),c}addRoundWindow(t,e,n,i,s=.15){const r=new nt;r.position.set(Math.sin(e)*n,i,Math.cos(e)*n),r.rotation.y=e;const a=new U(new Pt(s+.012,s+.012,.075,22,1,!0),this.windowRevealMat);a.rotation.x=Math.PI/2,a.position.z=-.02,r.add(a);const l=new U(new fn(s,24),this.windowGlassMat);l.position.z=.004,r.add(l);const c=new U(new tn(s+.032,.038,7,26),this.stoneMat);c.position.z=.012,Be(c,!0,!0),r.add(c);const h=new U(new tn(s+.004,.012,5,24),this.darkWoodMat);h.position.z=.04,r.add(h);const u=new U(new _e(s*2,.016,.022),this.darkWoodMat);u.position.z=.032,r.add(u);const d=new U(new _e(.016,s*2,.022),this.darkWoodMat);d.position.z=.032,r.add(d);const f=new U(new Pt(s*.92,s*1.02,.038,16,1,!1,Math.PI*.08,Math.PI*.84),this.stoneDarkMat);f.position.set(0,-s-.035,.05),f.rotation.x=.12,Be(f,!0,!0),r.add(f);const g=new vn(this.windowGlowMat);return g.position.z=.15,g.scale.setScalar(s*6),r.add(g),t.add(r),r}addArchedDoor(t,e,n,i,s,r=.38,a=.62){const l=(y,w)=>{const E=y/2,T=new Cn;return T.moveTo(-E,0),T.lineTo(E,0),T.lineTo(E,w-E),T.absarc(0,w-E,E,0,Math.PI,!1),T.lineTo(-E,0),T},c=new nt;c.position.set(e,n,i),c.rotation.y=s;const h=new hi(l(r+.09,a+.07),{depth:.055,bevelEnabled:!1,curveSegments:8}),u=new U(h,this.darkWoodMat);u.position.set(0,-.02,-.02),Be(u,!1,!0),c.add(u);const d=new hi(l(r,a),{depth:.06,bevelEnabled:!1,curveSegments:8}),f=new U(d,this.woodMat);f.position.z=.035,c.add(f);const g=new U(new _e(r*.7,.012,.012),this.darkWoodMat);g.position.set(0,a*.46,.102),c.add(g);const v=new U(new pe(.021,8,6),this.brassMat);v.position.set(r*.28,a*.42,.11),c.add(v);const p=new U(new Hn(r*.8,.02),new Ce({color:"#ffca7b",transparent:!0,opacity:.6}));p.position.set(0,.012,.11),c.add(p),t.add(c);const m=new U(new Pt(r*.75,r*.85,.07,8),this.stoneMat);m.scale.z=.7,m.position.set(0,-.04,.13),m.rotation.y=s,m.position.applyAxisAngle(new _(0,1,0),0);const x=new _(0,0,.14).applyAxisAngle(new _(0,1,0),s);return m.position.set(e+x.x,n-.03,i+x.z),Be(m,!1,!0),t.add(m),c}makeLanternFrame(t=1,e="square"){const n=new nt,i=e==="hex"?6:4,s=.062,r=.135,a=new U(new Pt(s*.96,s*1.02,r,i,1,!0),this.lampGlassMat);n.add(a);const l=new U(new pe(.022,6,5),this.lampMat);l.scale.set(.8,1.5,.8),l.position.y=-.012,n.add(l);const c=e==="hex"?0:Math.PI/4;for(let m=0;m<i;m++){const x=c+m/i*xe,y=new U(new Pt(.0055,.0065,r+.012,4),this.ironMat);y.position.set(Math.sin(x)*s,0,Math.cos(x)*s),n.add(y)}const h=new U(new Pt(s+.009,s+.009,.014,i),this.ironMat);h.position.y=r/2,n.add(h);const u=new U(new Pt(s+.012,s+.012,.018,i),this.ironMat);if(u.position.y=-r/2,n.add(u),e!=="hex")for(let m=0;m<i;m++){const x=c+m/i*xe,y=c+(m+1)/i*xe,w=Math.sin(x)*s,E=Math.cos(x)*s,T=Math.sin(y)*s,P=Math.cos(y)*s;Xr(n,new _(w,-r/2+.012,E),new _(T,r/2-.012,P),.0026,this.ironMat,3),Xr(n,new _(w,r/2-.012,E),new _(T,-r/2+.012,P),.0026,this.ironMat,3)}const d=new U(new We(s*1.45,.085,i),this.ironMat);d.position.y=r/2+.043,d.rotation.y=e==="hex"?0:Math.PI/4,n.add(d);const f=new U(new Pt(.005,.007,.035,4),this.ironMat);f.position.y=r/2+.1,n.add(f);const g=new U(new pe(.013,6,4),this.brassMat);g.position.y=r/2+.12,n.add(g);const v=new U(new We(.02,.05,5),this.ironMat);v.position.y=-r/2-.035,v.rotation.x=Math.PI,n.add(v);const p=new vn(this.lanternGlowMat);return p.position.y=-.005,p.scale.setScalar(.62),n.add(p),n.scale.setScalar(t),n}addWallLantern(t,e,n,i,s=0){const r=new nt;r.position.set(e,n,i),r.rotation.y=s;const a=new U(new Pt(.038,.042,.018,8),this.ironMat);a.rotation.x=Math.PI/2,a.position.z=.005,r.add(a);const l=new U(new pe(.018,7,5),this.brassMat);l.position.z=.016,r.add(l);const c=new Uc(new _(0,.055,.01),new _(0,.235,.05),new _(0,.19,.255)),h=new U(new Eo(c,14,.0085,5,!1),this.ironMat);r.add(h),Xr(r,new _(0,.005,.012),new _(0,.125,.13),.0055,this.ironMat,4);const u=new U(new tn(.026,.0045,4,12,Math.PI*1.45),this.ironMat);u.position.set(0,.17,.175),u.rotation.set(Math.PI/2,.3,.6),r.add(u);for(const[f,g]of[[.182,.255],[.163,.255]]){const v=new U(new tn(.011,.003,4,8),this.ironMat);v.position.set(0,f,g),v.rotation.x=Math.PI/2,r.add(v)}const d=this.makeLanternFrame(.82,"square");return d.position.set(0,.088,.255),r.add(d),t.add(r),r}makeLampPost(t=1,e="square"){const n=new nt,i=new U(new Pt(.082,.1,.07,8),this.stoneDarkMat);i.position.y=.035,Be(i,!0,!0),n.add(i);const s=new U(new Pt(.055,.075,.06,8),this.stoneMat);s.position.y=.095,Be(s,!0,!0),n.add(s);const r=Math.max(.4,t-.28),a=new U(new Pt(.025,.04,r,7),this.woodMat);a.position.y=.11+r/2,Be(a),n.add(a);for(const v of[.14,.11+r*.55,.08+r]){const p=new U(new tn(.031,.0075,4,12),this.ironMat);p.rotation.x=Math.PI/2,p.position.y=v,n.add(p)}const l=.11+r,c=new dd(new _(0,l-.04,0),new _(.02,l+.09,0),new _(.2,l+.1,0),new _(.235,l-.005,0)),h=new U(new Eo(c,16,.0085,5,!1),this.ironMat);n.add(h),Xr(n,new _(0,l-.1,0),new _(.13,l+.055,0),.005,this.ironMat,4);const u=new U(new tn(.034,.005,4,14,Math.PI*1.6),this.ironMat);u.position.set(.09,l+.005,0),u.rotation.set(0,Math.PI/2,-.4),n.add(u);const d=this.makeLanternFrame(.95,e);d.position.set(.235,l-.105,0),n.add(d);const f=new U(new tn(.011,.0032,4,8),this.ironMat);f.position.set(.235,l-.012,0),n.add(f);const g=new U(new pe(.018,6,5),this.brassMat);return g.position.y=l+.065,n.add(g),n}addChimney(t,e,n,i,s=.5){const r=this.addBox(t,.16,s,.16,this.stoneMat,e,n,i),a=this.addBox(t,.2,.05,.2,this.stoneDarkMat,e,n+s/2+.02,i);return{chimney:r,rim:a,top:new _(e,n+s/2+.05,i)}}addSmoke(t,e){const n=new nt;n.position.copy(e),t.add(n);const i=xo();for(let s=0;s<5;s++){const r=new Rn({map:i,color:"#dedad0",transparent:!0,opacity:0,depthWrite:!1}),a=new vn(r),l=s/5;a.userData={t:l,speed:.13+this.random()*.04,phase:this.random()*_t},a.scale.setScalar(.14),n.add(a),this.smokePuffs.push(a)}}buildCottage(t){const e=new nt,n=1.55,i=1.25,s=1.02;e.position.set(t.x,Yt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation,this.addBox(e,n+.34,.18,i+.3,this.stoneMat,0,.09,0),this.addBox(e,n,s,i,this.plasterMat,0,.18+s/2,0);const r=this.darkWoodMat;for(const T of[-1,1])this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,i/2+.01),this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,-i/2-.01),this.addBox(e,.06,s,.07,r,n/2+.01,.18+s/2,T*(i/2-.02));this.addBox(e,n+.02,.055,.06,r,0,.22,i/2+.012),this.addBox(e,n+.02,.055,.06,r,0,.18+s-.03,i/2+.012),this.addBox(e,n+.02,.045,i+.02,r,0,.18+s-.02,0),this.addBox(e,.05,.62,.05,r,.46,.58,i/2+.03,0,.35),this.addBox(e,.05,.62,.05,r,-.06,.58,i/2+.03,0,-.35);const a=n+.36,l=i+.38,c=.63,h=new Cn;h.moveTo(-a/2,0),h.lineTo(a/2,0),h.lineTo(0,c),h.lineTo(-a/2,0);const u=new hi(h,{depth:l,bevelEnabled:!1});u.translate(0,0,-l/2);const d=new U(u,this.roofCottage);d.position.y=.18+s,Be(d),e.add(d),this.addBox(e,.08,.045,l+.02,this.darkWoodMat,0,.18+s+c,0);const f=new U(new Pt(.035,.035,l+.06,6),this.stoneDarkMat);f.rotation.x=Math.PI/2,f.position.set(0,.18+s+c+.02,0),e.add(f),this.addRoofSnow(e,{kind:"gable",baseY:.18+s,height:c,halfWidth:a/2,depth:l},[{x:0,z:-.55,sx:.33,sy:.085,sz:.22},{x:0,z:.02,sx:.4,sy:.095,sz:.27},{x:0,z:.58,sx:.3,sy:.075,sz:.2},{x:-.31,z:.18,sx:.24,sy:.06,sz:.2},{x:.31,z:-.34,sx:.24,sy:.06,sz:.2},{x:-.68,z:.5,sx:.23,sy:.072,sz:.18},{x:.68,z:-.2,sx:.23,sy:.072,sz:.18},{x:-.66,z:-.52,sx:.2,sy:.062,sz:.16},{x:.67,z:.58,sx:.2,sy:.062,sz:.16}]);const g=new U(new tn(.11,.025,5,18),this.darkWoodMat);g.position.set(0,.18+s+.28,l/2+.01),e.add(g);const v=new U(new Pt(.095,.095,.02,18),this.windowMat);v.rotation.x=Math.PI/2,v.position.set(0,.18+s+.28,l/2),e.add(v);const p=new vn(this.windowGlowMat);p.scale.setScalar(.5),p.position.set(0,.18+s+.28,l/2+.12),e.add(p),this.addArchedDoor(e,.22,.18,i/2+.03,0,.37,.61),this.addWindow(e,-.48,.68,i/2+.03,0,.26,.28),this.addWindow(e,n/2+.02,.68,-.12,Math.PI/2,.24,.26);const m=this.addBox(e,.72,.05,.42,this.darkWoodMat,.22,.88,i/2+.22);m.rotation.x=-.36;const x=new U(new Pt(.018,.018,.36,4),this.darkWoodMat);x.position.set(-.1,.7,i/2+.18),x.rotation.x=.5,e.add(x);const y=x.clone();y.position.x=.54,e.add(y),this.addWallLantern(e,-.16,.67,i/2+.04,0);const w=this.addChimney(e,.38,.18+s+.42,-.25,.5);this.addSmoke(e,w.top);const E=new U(new Pt(.13,.15,.24,9),this.woodMat);E.position.set(n/2+.26,.14,.4),E.castShadow=!0,e.add(E);for(let T=0;T<3;T++){const P=new U(new Pt(.035,.035,.35,5),this.woodMat);P.rotation.z=Math.PI/2,P.position.set(-n/2-.18,.04+T*.065,.3+T%2*.06),P.castShadow=!0,e.add(P)}return e.traverse(T=>{T.isMesh&&Be(T,!0,!0)}),{group:e,smokeOrigins:1}}buildRoundHouse(t){const e=new nt;e.position.set(t.x,Yt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new U(new Pt(.84,.9,.46,12),this.stoneMat);n.position.y=.23,Be(n),e.add(n);const i=new U(new tn(.84,.035,6,18),this.stoneDarkMat);i.rotation.x=Math.PI/2,i.position.y=.45,e.add(i);const s=new U(new Pt(.73,.77,.72,12),this.plasterWarmMat);s.position.y=.83,Be(s),e.add(s);const r=new U(new tn(.75,.025,5,20),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.1,e.add(r);const a=new U(new We(1.08,.98,12,1),this.roofRound);a.position.y=1.19+.49,Be(a),e.add(a);const l=new U(new tn(1.02,.045,6,22),this.darkWoodMat);l.rotation.x=Math.PI/2,l.position.y=1.2,e.add(l);const c=new U(new pe(.075,8,6),this.brassMat);c.position.y=1.7,e.add(c),this.addRoofSnow(e,{kind:"cone",baseY:1.19,height:.98,radius:1.08},[{x:0,z:0,sx:.28,sy:.18,sz:.28},{x:.52,z:.18,sx:.22,sy:.14,sz:.2},{x:-.45,z:-.1,sx:.24,sy:.15,sz:.22},{x:.08,z:-.55,sx:.2,sy:.13,sz:.18},{x:-.68,z:.42,sx:.18,sy:.07,sz:.16},{x:.35,z:.75,sx:.17,sy:.066,sz:.15},{x:-.28,z:-.8,sx:.17,sy:.066,sz:.15},{x:.78,z:-.25,sx:.16,sy:.062,sz:.14}]);const h=.15,u=this.addArchedDoor(e,Math.sin(h)*.77,.46,Math.cos(h)*.77,h,.4,.62);u.position.y=.46,this.addRoundWindow(e,h-1.55,.74,.95,.135),this.addRoundWindow(e,h+1.55,.74,.98,.135),this.addRoundWindow(e,h+3,.74,.82,.11),this.addWallLantern(e,-.43,.7,.63,.35);const d=this.addBox(e,.72,.05,.42,this.darkWoodMat,.1,1.17,.81);d.rotation.x=-.22;const f=this.addChimney(e,-.48,2,-.36,.4);this.addSmoke(e,f.top);const g=new U(new Pt(.14,.17,.18,8),this.woodMat);return g.position.set(.82,.09,.45),g.castShadow=!0,e.add(g),e.traverse(v=>{v.isMesh&&Be(v,!0,!0)}),{group:e,smokeOrigins:1}}buildTower(t){const e=new nt;e.position.set(t.x,Yt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new U(new Pt(.68,.74,.22,12),this.stoneMat);n.position.y=.11,Be(n),e.add(n);const i=new U(new Pt(.54,.64,1.72,12),this.stoneMat);i.position.y=1.05,Be(i),e.add(i);for(let x=0;x<4;x++){const y=new U(new tn(.6-x*.015,.018,4,18),this.stoneDarkMat);y.rotation.x=Math.PI/2,y.position.y=.35+x*.38,y.scale.z=.9,e.add(y)}const s=new U(new Pt(.81,.81,.07,12),this.woodMat);s.position.y=1.52,Be(s),e.add(s);for(let x=0;x<11;x++){const y=x/11*xe,w=new U(new Pt(.018,.022,.31,4),this.darkWoodMat);w.position.set(Math.sin(y)*.77,1.72,Math.cos(y)*.77),e.add(w)}const r=new U(new tn(.77,.018,4,28),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.87,e.add(r);const a=new U(new Pt(.53,.54,.36,12),this.plasterWarmMat);a.position.y=1.92,e.add(a);const l=new U(new We(.78,.8,12,1),this.roofTower);l.position.y=2.1+.4,Be(l),e.add(l);const c=new U(new tn(.72,.033,5,20),this.ironMat);c.rotation.x=Math.PI/2,c.position.y=2.12,e.add(c),this.addRoofSnow(e,{kind:"cone",baseY:2.1,height:.8,radius:.78},[{x:0,z:0,sx:.22,sy:.15,sz:.22},{x:.34,z:.16,sx:.17,sy:.11,sz:.16},{x:-.35,z:-.14,sx:.16,sy:.1,sz:.15},{x:.05,z:-.5,sx:.14,sy:.08,sz:.13},{x:-.58,z:.22,sx:.13,sy:.055,sz:.12},{x:.22,z:.6,sx:.12,sy:.052,sz:.11},{x:.45,z:-.48,sx:.12,sy:.05,sz:.11},{x:-.3,z:-.55,sx:.11,sy:.05,sz:.1}]);const h=new U(new Pt(.012,.012,.55,4),this.ironMat);h.position.y=2.92,e.add(h);const u=new nt;u.position.y=3.14,u.userData.dynamic=!0;const d=new U(new _e(.32,.02,.02),this.ironMat);u.add(d);const f=new U(new We(.05,.12,4),this.ironMat);f.rotation.z=-Math.PI/2,f.position.x=.2,u.add(f);const g=new U(new _e(.08,.09,.01),this.ironMat);g.position.x=-.16,u.add(g),e.add(u),this.vane=u,this.addArchedDoor(e,0,.2,.64,0,.34,.55),this.addWindow(e,0,1,.61,0,.24,.28),this.addWindow(e,.58,1.3,0,Math.PI/2,.18,.22),this.addWindow(e,0,1.92,.55,0,.2,.2);const v=new Et({color:"#4c7341",roughness:.95,flatShading:!0});for(let x=0;x<12;x++){const y=this.random()*_t,w=.34+this.random()*1,E=new U(new yi(.05+this.random()*.035,0),v);E.scale.y=.6,E.position.set(Math.sin(y)*.64,w,Math.cos(y)*.64),E.rotation.set(this.random(),this.random(),this.random()),e.add(E)}const p=new nt;p.position.set(.35,1.6,.46),p.rotation.y=-.8;const m=new U(new Pt(.035,.05,.38,8),this.brassMat);m.rotation.x=Math.PI/2.4,m.position.y=.2,p.add(m);for(let x=0;x<3;x++){const y=new U(new Pt(.008,.008,.24,4),this.darkWoodMat);y.position.set(Math.cos(x/3*_t)*.08,.1,Math.sin(x/3*_t)*.08),y.rotation.z=Math.cos(x/3*_t)*.35,y.rotation.x=Math.sin(x/3*_t)*.35,p.add(y)}return e.add(p),this.addWallLantern(e,-.33,.66,.45,.55),e.traverse(x=>{x.isMesh&&Be(x,!0,!0)}),{group:e,smokeOrigins:0}}createHouse(t){let e;t.type==="cottage"?e=this.buildCottage(t):t.type==="round"?e=this.buildRoundHouse(t):e=this.buildTower(t);const n=e.group;this.group.add(n),da(n);const i=new Ce({color:"#ffd99a",transparent:!0,opacity:0,depthWrite:!1,blending:De,side:he}),s=new U(new Hi(.78,1.04,44),i);s.rotation.x=-Math.PI/2,s.position.set(t.x,Yt(t.x,t.z)+.055,t.z),s.userData.ignoreRay=!0,this.group.add(s);const r=new U(new _e(2.35,3.5,2.35),new Ce({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.position.y=1.68,r.userData.houseId=t.id,n.add(r),this.interactiveMeshes.push(r),n.traverse(l=>{l.isSprite&&(l.raycast=()=>{})});const a={...t,group:n,halo:s,haloMaterial:i,hitMesh:r,hover:0};return this.houses.push(a),this.housesById[t.id]=a,a}buildHouses(){for(const t of Ld)this.createHouse({...t,interiorId:t.id,added:!1})}buildHouseGhosts(){this.houseGhostMat=new Ce({color:"#9ce59a",transparent:!0,opacity:.3,depthWrite:!1,side:he}),this.houseGhostRingMat=new Ce({color:"#9ce59a",transparent:!0,opacity:.7,depthWrite:!1,side:he}),this.houseGhosts={};const t={cottage:[{geo:new _e(1.75,1.05,1.45),y:.56},{geo:new We(1.32,.74,4),y:1.45,ry:Math.PI/4}],round:[{geo:new Pt(.86,.92,1,12),y:.52},{geo:new We(1.1,.95,12),y:1.5}],tower:[{geo:new Pt(.58,.68,1.7,10),y:.87},{geo:new We(.82,.72,10),y:2.08}]};for(const e of pl){const n=new nt;for(const s of t[e]){const r=new U(s.geo,this.houseGhostMat);r.position.y=s.y,s.ry&&(r.rotation.y=s.ry),n.add(r)}const i=new U(new Hi(1.12,1.3,44),this.houseGhostRingMat);i.rotation.x=-Math.PI/2,i.position.y=.035,n.add(i),n.visible=!1,this.group.add(n),this.houseGhosts[e]=n}}getNextHouseType(){return pl[this.houseTypeCursor%pl.length]}canPlaceHouse(t,e){if(Math.hypot(t,e)>de.radius-1.05)return!1;let n=Yt(t,e),i=n;for(let s=0;s<8;s++){const r=s/8*xe,a=Yt(t+Math.cos(r)*.85,e+Math.sin(r)*.85);a<n&&(n=a),a>i&&(i=a)}if(i-n>.36||Math.hypot(t-Rt.x,e-Rt.z)<Rt.radius+1||Ni(t,e).dist<1.5)return!1;for(const s of this.houses)if(Math.hypot(t-s.x,e-s.z)<2.15)return!1;return!(Math.hypot(t-ho.x,e-ho.z)<1.7||Math.hypot(t-es.x,e-es.z)<2.5||Math.hypot(t-Qn.x,e-Qn.z)<1.5||Math.hypot(t-Re.x,e-Re.z)<2.3||this.dock&&Math.hypot(t-this.dock.position.x,e-this.dock.position.z)<2.1||Eu(t,e,os.main)<.7||Eu(t,e,os.tower)<.7)}showHouseGhost(t,e,n,i){this.hideHouseGhost();const s=this.houseGhosts[t]||this.houseGhosts.cottage;if(!s)return;s.visible=!0,s.position.set(e,Yt(e,n)+.005,n);const r=i?"#a8e6a0":"#e79a8a";this.houseGhostMat.color.set(r),this.houseGhostMat.opacity=i?.3:.2,this.houseGhostRingMat.color.set(r)}hideHouseGhost(){if(this.houseGhosts)for(const t of Object.values(this.houseGhosts))t.visible=!1}addHouse(t,e){if(this.addedHouseCount>=this.houseCap)return{ok:!1,reason:"cap"};if(!this.canPlaceHouse(t,e))return{ok:!1,reason:"invalid"};const n=this.getNextHouseType();this.houseTypeCursor++;const i=++this.houseSerial,s=Av[n],r=(i-1)%s.length,a=i>s.length?` ${Math.floor((i-1)/s.length)+1}`:"",l=Cv[n],c={id:`added-${n}-${i}`,name:s[r]+a,subtitle:l[(i-1)%l.length],x:t,z:e,rotation:0,type:n,added:!0,interiorId:n==="cottage"?"hazel":n==="round"?"round":"tower"},h=this.createHouse(c);return this.addedHouseCount++,{ok:!0,house:h}}removeHouse(t){const e=this.housesById[t];if(!e)return null;this.group.remove(e.group),this.group.remove(e.halo),e.halo.geometry.dispose(),e.haloMaterial.dispose(),e.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const n=this.interactiveMeshes.indexOf(e.hitMesh);n>=0&&this.interactiveMeshes.splice(n,1);const i=this.houses.indexOf(e);return i>=0&&this.houses.splice(i,1),delete this.housesById[t],this.hoveredHouse===t&&(this.hoveredHouse=null),e.added&&(this.addedHouseCount=Math.max(0,this.addedHouseCount-1)),this.smokePuffs=this.smokePuffs.filter(s=>{let r=s;for(;r;){if(r===e.group)return!1;r=r.parent}return!0}),e}resetHouses(){for(const t of[...this.houses])this.removeHouse(t.id);this.addedHouseCount=0,this.houseSerial=0,this.houseTypeCursor=0,this.buildHouses()}buildPaths(){const t=[],e=n=>{for(let i=0;i<n.length-1;i++){const s=n[i],r=n[i+1],a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l),h=Math.max(2,Math.round(c/.34));for(let u=0;u<h;u++){const d=u/h,f=s.x+a*d+(this.random()-.5)*.16,g=s.z+l*d+(this.random()-.5)*.16,v=Yt(f,g)+.018,p=new So(.14+this.random()*.08,0);p.scale(1.15,.22,.85+this.random()*.3),p.rotateY(this.random()*_t),p.translate(f,v,g);const m=new O("#a39a88").offsetHSL(0,0,(this.random()-.5)*.12),x=[];for(let y=0;y<p.attributes.position.count;y++)x.push(m.r,m.g,m.b);p.setAttribute("color",new It(x,3)),t.push(p)}}};if(e(os.main),e(os.tower),t.length){const n=qe(t,!1);t.forEach(r=>r.dispose());const i=new Et({vertexColors:!0,roughness:1,flatShading:!0}),s=new U(n,i);s.receiveShadow=!0,s.castShadow=!0,s.name="stepping-stones",this.group.add(s)}}buildDock(){const t=new _(Rt.x-li.x,0,Rt.z-li.z).normalize(),e=new nt,n=Math.atan2(t.x,t.z),i=Rt.x-t.x*2.1,s=Rt.z-t.z*2.1;e.position.set(i,Rt.waterY+.22,s),e.rotation.y=n,this.group.add(e);for(let u=0;u<9;u++){const d=this.addBox(e,.95,.045,.18,u%2?this.woodMat:this.darkWoodMat,0,.02,-.8+u*.2);d.castShadow=!0}this.addBox(e,1.02,.05,.08,this.darkWoodMat,0,.05,-.86);for(const u of[-.8,.82])for(const d of[-.42,.42]){const f=new U(new Pt(.045,.05,.8,6),this.darkWoodMat);f.position.set(d,-.4,u),f.castShadow=!0,e.add(f)}const r=this.makeLampPost(.82,"square");r.position.set(.38,.02,.82),r.rotation.y=-.35,e.add(r);const a=new nt;a.userData.dynamic=!0,a.position.set(1.15,-.2,.3),a.rotation.y=.2;const l=new U(new va(.17,.42,4,8),this.woodMat);l.rotation.z=Math.PI/2,l.scale.set(1,.62,.55),l.castShadow=!0,a.add(l);const c=new U(new fn(.22,12),this.waterDarkMat);c.rotation.x=-Math.PI/2,c.scale.y=.5,c.position.y=.08,a.add(c);for(const u of[-.15,.15]){const d=new U(new _e(.07,.02,.24),this.darkWoodMat);d.position.set(u,.11,0),a.add(d)}const h=new U(new Pt(.012,.012,.6,4),this.darkWoodMat);h.position.set(.12,.13,.1),h.rotation.z=.3,h.rotation.x=.2,a.add(h),e.add(a),this.boat=a,this.dock=e}buildWell(){const t=new nt,e=ho.x,n=ho.z;t.position.set(e,Yt(e,n)-.02,n),this.group.add(t);for(let u=0;u<12;u++){const d=u/12*_t,f=new U(new _e(.27,.34,.18),u%2?this.stoneMat:this.stoneDarkMat);f.position.set(Math.cos(d)*.46,.2,Math.sin(d)*.46),f.rotation.y=-d,f.rotation.z=(this.random()-.5)*.08,f.castShadow=!0,f.receiveShadow=!0,t.add(f)}const i=new U(new fn(.38,16),this.waterDarkMat);i.rotation.x=-Math.PI/2,i.position.y=.26,t.add(i);const s=new U(new tn(.46,.06,6,18),this.stoneMat);s.rotation.x=Math.PI/2,s.position.y=.38,t.add(s);for(const u of[-1,1]){const d=new U(new Pt(.045,.055,1,6),this.darkWoodMat);d.position.set(u*.5,.75,0),d.castShadow=!0,t.add(d)}const r=new U(new Pt(.035,.035,1.1,6),this.woodMat);r.rotation.z=Math.PI/2,r.position.y=1.16,t.add(r);const a=new U(new _e(.75,.045,.9),this.roofCottage);a.position.set(-.2,1.38,0),a.rotation.z=.5,t.add(a);const l=new U(new _e(.75,.045,.9),this.roofCottage);l.position.set(.2,1.38,0),l.rotation.z=-.5,t.add(l);const c=new U(new Pt(.008,.008,.62,4),this.darkWoodMat);c.position.set(0,.85,0),t.add(c);const h=new U(new Pt(.08,.065,.13,8),this.woodMat);h.position.set(0,.52,0),t.add(h),this.addWallLantern(t,.62,.62,.2,.3);for(let u=0;u<3;u++){const d=new U(new pe(.035,5,4),this.greenMat);d.position.set(.4+u*.06,.02,.42-u*.08),t.add(d)}}buildWindmill(){const t=new nt,e=Yt(es.x,es.z);t.position.set(es.x,e-.02,es.z),t.rotation.y=.6,this.group.add(t);const n=new U(new Pt(.42,.56,1.3,10),this.stoneMat);n.position.y=.65,Be(n),t.add(n);const i=new U(new Pt(.34,.42,.8,10),this.plasterWarmMat);i.position.y=1.65,Be(i),t.add(i);const s=new U(new We(.48,.55,10),this.roofTower);s.position.y=2.3,Be(s),t.add(s),this.addArchedDoor(t,0,.1,.55,0,.28,.52),this.addWindow(t,0,1.7,.34,0,.2,.2),this.addWallLantern(t,-.33,.75,.35,.4);const r=new nt;r.position.set(0,2.05,.48),r.userData.dynamic=!0,t.add(r);const a=new U(new Pt(.07,.07,.2,6),this.ironMat);a.rotation.x=Math.PI/2,r.add(a);for(let l=0;l<4;l++){const c=new nt;c.rotation.z=l/4*_t;const h=new U(new _e(.045,1.05,.035),this.darkWoodMat);h.position.y=.55,c.add(h);const u=new U(new _e(.3,.82,.012),this.plasterMat);u.position.set(.18,.58,.01),Be(u,!0,!1),c.add(u),r.add(c)}this.windmillBlades=r,this.windmillWindAdd=0}makeLantern(t,e,n=1){const i=this.makeLampPost(n,this.random()>.5?"hex":"square");return i.position.set(t,Yt(t,e),e),i.rotation.y=(this.random()-.5)*.7,this.group.add(i),i}buildPathLanterns(){const t=[[.05,2.95],[-2.5,4.55],[1.7,3.7],[1.15,4.45]];for(const[e,n]of t)this.makeLantern(e,n,.95+this.random()*.2)}buildFencesAndGarden(){const t=(n,i,s,r)=>{const a=s-n,l=r-i,c=Math.hypot(a,l),h=Math.max(2,Math.round(c/.38));for(let u=0;u<=h;u++){const d=u/h,f=n+a*d,g=i+l*d,v=new U(new _e(.04,.34,.04),this.woodMat);if(v.position.set(f,Yt(f,g)+.17,g),v.rotation.y=Math.atan2(a,l),v.castShadow=!0,this.group.add(v),u<h){const p=new U(new _e(.035,.035,c/h),this.woodMat);p.position.set(f+a/h/2,Yt(f,g)+.22,g+l/h/2),p.rotation.y=Math.atan2(a,l),p.rotation.x=Math.atan2(Yt(s,r)-Yt(n,i),c),p.castShadow=!0,this.group.add(p)}}};t(0,4.45,1,4.45),t(1,4.45,1,5.18),t(0,4.45,0,5.18),t(0,5.18,1,5.18);const e=3;for(let n=0;n<e;n++)for(let i=0;i<4;i++){const s=.22+i*.18,r=4.62+n*.16,a=new U(new yi(.055,0),this.greenMat);a.position.set(s,Yt(s,r)+.05,r),a.scale.set(1,.8,1),this.group.add(a)}for(let n=0;n<3;n++){const i=new nt,s=1.15,r=4.6+n*.22;i.position.set(s,Yt(s,r),r);const a=new U(new Pt(.012,.016,.55,4),this.greenMat);a.position.y=.275,i.add(a);const l=new U(new pe(.075,7,5),new Et({color:"#e8b845",roughness:.9}));l.scale.z=.35,l.position.y=.58,i.add(l),this.group.add(i)}}buildProps(){const t=new nt,e=-4.3,n=4.2;t.position.set(e,Yt(e,n),n),t.rotation.y=.35,this.addBox(t,.75,.05,.25,this.woodMat,0,.25,0),this.addBox(t,.75,.22,.035,this.woodMat,0,.42,-.11);for(const m of[-.3,.3])this.addBox(t,.04,.25,.2,this.darkWoodMat,m,.12,0);this.group.add(t);const i=new U(new Pt(.16,.19,.32,10),this.woodMat);i.position.set(-.55,Yt(-.55,4.55)+.16,4.55),i.castShadow=!0,this.group.add(i),this.addBox(this.group,.24,.22,.24,this.woodMat,.05,Yt(.05,4.75)+.11,4.75,.4);const s=new nt,r=2.05,a=1.45;s.position.set(r,Yt(r,a),a),s.rotation.y=-.55;const l=new U(new Pt(.028,.038,.65,5),this.darkWoodMat);l.position.y=.32,s.add(l);const c=new U(new _e(.36,.16,.03),this.woodMat);c.position.set(.12,.57,0),s.add(c);const h=new U(new We(.055,.11,3),this.darkWoodMat);h.rotation.z=-Math.PI/2,h.position.set(.32,.57,.021),s.add(h),this.group.add(s);const u=new nt,d=3.85,f=-1.25;u.position.set(d,Yt(d,f),f);const g=new U(new Pt(.025,.04,.9,5),this.darkWoodMat);g.position.y=.45,u.add(g),this.addBox(u,.22,.2,.2,this.woodMat,0,.98,0);const v=new U(new fn(.04,10),this.darkWoodMat);v.position.set(0,1,.101),u.add(v);const p=new U(new We(.19,.14,4),this.roofCottage);p.position.y=1.16,p.rotation.y=Math.PI/4,u.add(p),this.group.add(u);for(let m=0;m<5;m++){const x=new U(new Pt(.045,.045,.38,5),this.woodMat);x.rotation.z=Math.PI/2,x.position.set(-1.55,Yt(-1.55,1.4)+.06+m%2*.08,1.35+Math.floor(m/2)*.1),x.castShadow=!0,this.group.add(x)}}buildNightLights(){this.villageLight=new Vn("#ffb96a",0,9,2),this.villageLight.position.set(li.x,2.2,li.z+1.8),this.group.add(this.villageLight),this.dockLight=new Vn("#ffc37a",0,4.2,2),this.dockLight.position.set(this.dock.position.x,this.dock.position.y+1.1,this.dock.position.z),this.group.add(this.dockLight)}setHoveredHouse(t){this.hoveredHouse!==t&&(this.hoveredHouse=t)}update(t,e,{wind:n=1,night:i=0,snow:s=0}={}){for(const a of this.houses){const l=this.hoveredHouse===a.id?1:0;a.hover+=(l-a.hover)*Math.min(1,t*9),a.haloMaterial.opacity=a.hover*(.28+Math.sin(e*3)*.06),a.halo.scale.setScalar(1+a.hover*.04+Math.sin(e*2+a.hover)*.005)}this.windowMat.emissiveIntensity=.12+i*2.4,this.windowGlassMat.emissiveIntensity=.42+i*1.5,this.windowGlassMat.emissive.setRGB(1-i*.02,.94-i*.16,.84-i*.33),this.windowGlassMat.color.setRGB(1-i*.34,1-i*.3,1-i*.2),this.lampMat.emissiveIntensity=.1+i*2.6,this.lampGlassMat.emissiveIntensity=.18+i*2.1,this.windowGlowMat.opacity=i*.44,this.lanternGlowMat.opacity=i*.5,this.villageLight.intensity=i*4.2,this.dockLight.intensity=i*1.8;for(const a of this.roofSnowUniforms)a.value=s;const r=ee((s-.02)/.55,0,1);for(const a of this.snowCaps)if(a.visible=r>.02,!!a.visible)for(const l of a.userData.parts||[]){const c=.32+r*.68;l.mesh.scale.set(l.baseScale.x*c,l.baseScale.y*c,l.baseScale.z*c),l.mesh.position.copy(l.anchor).addScaledVector(l.normal,l.lift*c),l.droop&&l.mesh.position.addScaledVector(l.droop,c)}for(const a of this.smokePuffs){const l=a.userData;l.t+=t*l.speed,l.t>1&&(l.t-=1);const c=l.t;a.position.set(Math.sin(e*.6+l.phase)*.1+c*c*n*.22,c*1.05,Math.cos(e*.5+l.phase)*.06),a.scale.setScalar(.12+c*.42);const h=Math.sin(Math.PI*ee(c*1.4,0,1));a.material.opacity=h*.3,a.material.rotation=c*.5+l.phase}this.windmillBlades&&(this.windmillBlades.rotation.z+=t*(.5+n*.75)),this.vane&&(this.vane.rotation.y=Math.sin(e*.15)*.8+.4),this.boat&&(this.boat.position.y=-.2+Math.sin(e*.9)*.018,this.boat.rotation.z=Math.sin(e*.8+1)*.025,this.boat.rotation.x=Math.cos(e*.7)*.014)}getHouse(t){return this.housesById[t]}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}function Au(o,t){const e=new Float32Array(o.attributes.position.count*3);for(let n=0;n<o.attributes.position.count;n++)e[n*3]=t.r,e[n*3+1]=t.g,e[n*3+2]=t.b;return o.setAttribute("color",new we(e,3)),o}class Rv{constructor({lowPower:t=!1}={}){this.group=new nt,this.group.name="clouds",this.lowPower=t,this.clouds=[],this.raycastMeshes=[],this.random=Me(8771),this.material=new Et({vertexColors:!0,roughness:.96,metalness:0,flatShading:!1,emissive:new O("#e7eef1"),emissiveIntensity:.38}),this.buildClouds()}makeCloudGeometry(t,e){const n=Me(e),i=[],s=this.lowPower?5:7+Math.floor(n()*3),r=new O("#ffffff"),a=new O("#e2e9ed");for(let c=0;c<s;c++){const h=n()*_t,u=c===0?0:Math.sqrt(n())*1.65,d=(.75+n()*.7)*(c===0?1.2:1),f=Math.cos(h)*u,g=Math.sin(h)*u*.65,v=(c===0?.15:n()*.55)+.2,p=new yi(d,1);p.scale(1.15,.74,.95),p.translate(f,v,g);const m=ee((v+d*.5)/1.4,0,1),x=a.clone().lerp(r,le(0,.95,m));x.offsetHSL(0,0,(n()-.5)*.02),Au(p,x),i.push(p)}for(let c=0;c<(this.lowPower?1:2);c++){const h=.5+n()*.35,u=new yi(h,1);u.scale(1.1,.7,.9),u.translate((n()-.5)*2.1,.75+n()*.25,(n()-.5)*.8),Au(u,new O("#fbfdff")),i.push(u)}const l=qe(i,!1);return i.forEach(c=>c.dispose()),l.scale(t,t,t),l}createCloud(t,e,n,i,s,r,a){const l=new nt,c=this.makeCloudGeometry(i,s),h=new U(c,this.material);return h.castShadow=!0,h.receiveShadow=!1,l.add(h),l.position.set(t,e,n),l.userData={baseY:e,initialX:t,initialZ:n,phase:this.random()*_t,driftX:r,driftZ:a,dragging:!1,seed:s,nudge:0},h.userData.cloud=l,this.raycastMeshes.push(h),this.group.add(l),this.clouds.push(l),l}buildClouds(){[{x:2,y:8.8,z:-31,s:1.25,dx:.15,dz:-.06},{x:-17,y:7.6,z:-30,s:1.1,dx:.09,dz:.12},{x:17,y:8.2,z:-30,s:1,dx:-.08,dz:.14},{x:-30,y:4.6,z:-6,s:.9,dx:-.12,dz:-.07},{x:32,y:6.2,z:-8,s:.9,dx:.11,dz:.06},{x:9,y:14.5,z:18,s:.75,dx:.055,dz:-.1},{x:-10,y:15.8,z:22,s:.7,dx:-.07,dz:.09},{x:25,y:12.2,z:-25,s:.8,dx:.12,dz:.035}].forEach((e,n)=>{this.createCloud(e.x,e.y,e.z,e.s,300+n*73,e.dx,e.dz)})}setDragging(t,e){t.userData.dragging=e}nudge(t){t.userData.nudge=1}reset(){for(const t of this.clouds)t.position.set(t.userData.initialX,t.userData.baseY,t.userData.initialZ),t.userData.dragging=!1,t.userData.nudge=0}update(t,e,n){const i=n?n.wind:.4,s=n?n.cloud:.05,r=n?n.night:0,a=n?n.time:15,l=le(15.8,17.6,a)*(1-le(18.7,20.2,a)),c=new O("#ffffff").lerp(new O("#c3cbd1"),ee(s*.7,0,.7)).lerp(new O("#ffd7b0"),l*.26).lerp(new O("#7086a6"),r*.62).multiplyScalar(1-r*.7);this.material.color.copy(c),this.material.emissive.set("#dfe9ec").lerp(new O("#44506a"),r),this.material.emissiveIntensity=.3*(1-r*.9)+(n?n.flash*.5:0);for(const h of this.clouds){const u=h.userData;u.dragging||(h.position.x+=u.driftX*t*(.55+i*1.1),h.position.z+=u.driftZ*t*(.55+i*1.1),Math.hypot(h.position.x,h.position.z)>27&&(u.driftX*=-1,u.driftZ*=-1),u.nudge=Math.max(0,u.nudge-t*2.2));const d=Math.sin(e*.22+u.phase)*.22+Math.sin(e*.53+u.phase*1.7)*.08;h.position.y=u.baseY+d+u.nudge*.18}}}const ys=[{id:"acorn",name:"Golden Acorn",clue:"The old oak keeps a secret in its roots.",found:"The Golden Acorn hums with autumn warmth.",color:"#f1c45c",icon:"acorn"},{id:"star",name:"Star Shard",clue:"A splinter of sky rests on a wandering stone.",found:"The Star Shard is cold, and faintly singing.",color:"#9edcff",icon:"star"},{id:"moonstone",name:"Moonstone",clue:"Look where the water leaps and never lands.",found:"The Moonstone glows like a swallowed moon.",color:"#a9c9ff",icon:"moon"},{id:"bell",name:"Brass Bell",clue:"A little bell is tied near the old pier.",found:"The Brass Bell rings, though nothing touched it.",color:"#e6b764",icon:"bell"},{id:"mushroom",name:"Dream Mushroom",clue:"It glows where the grove grows quiet.",found:"The Dream Mushroom smells of rain and honey.",color:"#c69cf0",icon:"mushroom"}];function Dv(o,t=1){const e=new Rn({map:Oc(),color:o,transparent:!0,opacity:.55,depthWrite:!1,blending:De}),n=new vn(e);return n.scale.setScalar(t),n}class Lv{constructor({scene:t,island:e,onCollect:n,onAllFound:i}={}){this.group=new nt,this.group.name="collectibles",t.add(this.group),this.scene=t,this.island=e,this.items=[],this.byId={},this.raycastMeshes=[],this.hovered=null,this.foundCount=0,this.onCollect=n,this.onAllFound=i,this.random=Me(717171),this.build()}getData(){return ys}addItem(t,e,n,i){e.position.copy(n),i.add(e);const s=Dv(t.color,1.15);e.add(s);const r=new U(new pe(.5,8,6),new Ce({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.userData.collectibleId=t.id,e.add(r),this.raycastMeshes.push(r);const a={...t,group:e,halo:s,hit:r,basePos:n.clone(),baseParent:i,found:!1,collecting:-1,hover:0,spin:this.random()*_t,bobPhase:this.random()*_t,worldPosition:new _};this.items.push(a),this.byId[t.id]=a}build(){this.buildAcorn(),this.buildStar(),this.buildMoonstone(),this.buildBell(),this.buildMushroom()}buildAcorn(){const t=new nt,e=new Et({color:"#e9b955",emissive:new O("#b47922"),emissiveIntensity:.55,roughness:.3,metalness:.45}),n=new Et({color:"#b27a3b",roughness:.55,metalness:.2}),i=new U(new pe(.15,12,10),e);i.scale.set(1,1.18,1),i.position.y=.17,t.add(i);const s=new U(new pe(.165,12,6,0,_t,0,Math.PI*.55),n);s.position.y=.24,t.add(s);const r=new U(new Pt(.02,.025,.11,5),n);r.position.y=.37,t.add(r),t.traverse(h=>{h.isMesh&&(h.castShadow=!0)});const a=Qn.x+1.25,l=Qn.z+.75,c=new _(a,Yt(a,l)+.12,l);this.addItem(ys[0],t,c,this.group)}buildStar(){const t=new nt,e=new Et({color:"#c7efff",emissive:new O("#67bde0"),emissiveIntensity:1.35,roughness:.15,metalness:.2,flatShading:!0}),n=new U(new Cs(.18,0),e);n.scale.set(.72,1.5,.72),t.add(n);const i=new U(new Cs(.1,0),new Ce({color:"#e9fbff",transparent:!0,opacity:.9}));i.scale.set(.6,1.3,.6),t.add(i);const s=this.island.getRelicParent(),r=new _(.78,1.28,.52);this.addItem(ys[1],t,r,s)}buildMoonstone(){const t=new nt,e=new Et({color:"#b7d5ff",emissive:new O("#5c88de"),emissiveIntensity:.9,roughness:.12,metalness:.15,transparent:!0,opacity:.92}),n=new U(new Cs(.17,1),e);n.scale.set(1,1.25,1),t.add(n);const i=-.581,s=Ke.x,r=Re.x-Ke.x*1.25+i*1.1,a=Re.z-Ke.z*1.25+s*1.1,l=new _(r,Yt(r,a)+.36,a);this.addItem(ys[2],t,l,this.group)}buildBell(){const t=new nt,e=new Et({color:"#dca85a",emissive:new O("#8a571f"),emissiveIntensity:.5,roughness:.28,metalness:.75}),n=new U(new Pt(.075,.14,.2,12,1,!0),e);n.position.y=.18,t.add(n);const i=new U(new pe(.075,10,6,0,_t,0,Math.PI/2),e);i.position.y=.28,t.add(i);const s=new U(new pe(.032,6,5),e);s.position.y=.09,t.add(s);const r=new U(new tn(.035,.012,5,12),e);r.position.y=.36,t.add(r),t.traverse(d=>{d.isMesh&&(d.castShadow=!0)});const a=new ft(li.x-Rt.x,li.z-Rt.z).normalize(),l=new ft(-a.y,a.x),c=Rt.x+a.x*2.02+l.x*.85,h=Rt.z+a.y*2.02+l.y*.85,u=new _(c,Rt.waterY+.28,h);this.addItem(ys[3],t,u,this.group)}buildMushroom(){const t=new nt,e=new Et({color:"#efe4f7",roughness:.85}),n=new Et({color:"#b78ae8",emissive:new O("#6e3fa9"),emissiveIntensity:.85,roughness:.6}),i=new U(new Pt(.055,.08,.25,7),e);i.position.y=.12,t.add(i);const s=new U(new pe(.22,12,7,0,_t,0,Math.PI/2),n);s.position.y=.25,s.scale.y=.65,t.add(s);const r=new Ce({color:"#efe2ff"});for(let h=0;h<4;h++){const u=h/4*_t+.3,d=new U(new pe(.03,5,4),r);d.position.set(Math.cos(u)*.12,.28,Math.sin(u)*.12),t.add(d)}t.traverse(h=>{h.isMesh&&(h.castShadow=!0)});const a=$n.x-.4,l=$n.z-.85,c=new _(a,Yt(a,l)+.15,l);this.addItem(ys[4],t,c,this.group)}setHovered(t){this.hovered=t}collect(t){const e=this.byId[t];return!e||e.found||e.collecting>=0?null:(e.collecting=0,e.found=!0,e.collectingPos=new _,e.group.getWorldPosition(e.collectingPos),this.foundCount++,this.onCollect&&this.onCollect(e,e.collectingPos.clone()),this.foundCount===ys.length&&this.onAllFound&&this.onAllFound(),e)}reset(){this.foundCount=0;for(const t of this.items){t.found=!1,t.collecting=-1,t.group.visible=!0,t.group.scale.setScalar(1),t.group.position.copy(t.basePos);const e=t.baseParent||this.group;t.group.parent!==e&&e.add(t.group),t.halo.material.opacity=.55}}update(t,e,n){const i=n?n.night:0;for(const s of this.items){if(s.collecting>=0){s.collecting+=t/.55;const h=ee(s.collecting,0,1),u=1-wa(h);s.group.scale.setScalar(Math.max(.001,u)),s.group.rotation.y+=t*10,s.halo.material.opacity=(1-h)*.95,h>=1&&(s.collecting=-1,s.group.visible=!1);continue}if(s.found)continue;const r=this.hovered===s.id?1:0;s.hover+=(r-s.hover)*Math.min(1,t*8),s.spin+=t*.55,s.baseParent===this.island.getRelicParent()?s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.1+s.bobPhase)*.06,s.basePos.z):s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.2+s.bobPhase)*.07,s.basePos.z),s.group.rotation.y=s.spin,s.group.rotation.z=Math.sin(e*.8+s.bobPhase)*.08;const a=.88+Math.sin(e*2.3+s.bobPhase)*.12,l=(1+s.hover*.2)*a;s.group.scale.setScalar(l),s.halo.material.opacity=(.4+i*.28+s.hover*.25)*a;const c=(1.1+s.hover*.35)*a;s.halo.scale.setScalar(c)}}}const Cu=new Et({color:"#565248",roughness:.86,metalness:.04}),Pu=new Et({color:"#b7a98d",roughness:.9,metalness:0}),Go=new Et({color:"#47453f",roughness:.92,metalness:.03,side:he}),Ru=new Et({color:"#8d836f",roughness:.94,metalness:0,side:he}),Iv=new Et({color:"#c2a566",roughness:.55,metalness:.05}),Uv=new Et({color:"#14110e",roughness:.3,metalness:.1});function Du(o,t){const n=[],i=[];for(let r=0;r<=4;r++){const a=r/4,l=t*Math.sin(Math.PI*(.12+a*.88))*(1-a*.35),c=a*o,h=Math.sin(a*Math.PI)*t*.22;if(n.push(c,h,l,c,h,-l),r<4){const u=r*2;i.push(u,u+1,u+2,u+1,u+3,u+2)}}const s=new ce;return s.setAttribute("position",new It(n,3)),s.setIndex(i),s.computeVertexNormals(),s}function Lu(o){const t=o,e=[],n=[],i=5;for(let r=0;r<=i;r++){const a=r/i,l=a*.19,c=.055-a*.035,h=-.07+a*.02,u=Math.sin(a*Math.PI)*.012;if(e.push(t*l,u,c,t*l,u,h),r<i){const d=r*2;n.push(d,d+2,d+1,d+1,d+2,d+3)}}const s=new ce;return s.setAttribute("position",new It(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function Iu(o){const t=o,e=new Float32Array([0,0,.025,t*.2,.008,-.005,t*.3,.014,-.06,0,0,-.045]),n=new ce;return n.setAttribute("position",new we(e,3)),n.setIndex([0,1,3,1,2,3]),n.computeVertexNormals(),n}function zv(){const o=[],t=[],e=[[-.055,-.01],[0,-.002],[.055,-.01]];for(const[i,s]of e){const r=o.length/3;o.push(-i*.25,.006,-.12,i*.4,.004,-.305,s*2.5,.002,-.2),t.push(r,r+1,r+2)}const n=new ce;return n.setAttribute("position",new It(o,3)),n.setIndex(t),n.computeVertexNormals(),n}class Fv{constructor(t,{radius:e,height:n,speed:i,centerX:s=0,centerZ:r=0,direction:a=1,scale:l=1}){const c=Me(t);this.group=new nt,this.radius=e+(c()-.5)*2.4,this.height=n+(c()-.5)*1.3,this.speed=i,this.centerX=s,this.centerZ=r,this.direction=a,this.phase=c()*_t,this.bobPhase=c()*_t,this.flapPhase=c()*_t,this.glideBias=.45+c()*.4,this.scale=l*(.9+c()*.35),this.group.scale.setScalar(this.scale);const h=new U(new pe(1,9,7),Cu);h.scale.set(.052,.054,.19),h.position.z=.005,h.userData.dynamic=!0,this.group.add(h),this.body=h;const u=new U(new pe(1,8,6),Pu);u.scale.set(.04,.034,.142),u.position.set(0,-.028,.012),this.group.add(u);const d=new U(new pe(.038,8,6),Cu);d.scale.set(1,.94,1.15),d.position.set(0,.016,.155),this.group.add(d);const f=new U(new pe(.023,7,5),Pu);f.scale.set(1,.7,1.1),f.position.set(0,-.008,.168),this.group.add(f);const g=new U(new We(.011,.045,5),Iv);g.rotation.x=Math.PI/2,g.position.set(0,.012,.198),this.group.add(g);for(const p of[-1,1]){const m=new U(new pe(.0065,5,4),Uv);m.position.set(p*.024,.026,.172),this.group.add(m)}const v=new U(zv(),Go);v.position.z=.01,v.userData.dynamic=!0,this.group.add(v),this.tail=v,this.wings=[];for(const p of[-1,1]){const m=new nt;m.userData.dynamic=!0,m.position.set(p*.03,.026,.025);const x=new U(Lu(p),Go);m.add(x);const y=new U(Lu(p),Go);y.scale.set(.55,1,.5),y.position.set(p*.003,-.003,.002),m.add(y);const w=new nt;w.userData.dynamic=!0,w.position.set(p*.19,0,0);const E=new U(Iu(p),Go);w.add(E);const T=new U(Iu(p),Ru);T.scale.set(.98,-.45,.55),w.add(T);for(let R=0;R<5;R++){const S=new U(Du(.075+R*.019,.0125-R*.001),Go);S.position.set(p*(.035+R*.008),.001+R*.001,-.01-R*.008),S.rotation.y=p*(-.26-R*.09),S.rotation.z=p*(.05-R*.015),w.add(S)}const P=new U(Du(.1,.02),Ru);P.position.set(p*.03,-.006,-.01),P.rotation.y=p*-.5,w.add(P),m.add(w),this.group.add(m),this.wings.push({shoulder:m,wrist:w,side:p})}this.group.traverse(p=>{p.isMesh&&(p.frustumCulled=!1)})}update(t){const e=t*this.speed*this.direction+this.phase,n=this.centerX+Math.cos(e)*this.radius,i=this.centerZ+Math.sin(e)*this.radius,s=this.height+Math.sin(e*2.1+this.bobPhase)*.7;this.group.position.set(n,s,i),this.group.rotation.y=-e*this.direction+(this.direction>0?0:Math.PI);const r=Math.sin(e+.8)*.1;this.group.rotation.z=this.direction*.2+r,this.group.rotation.x=Math.cos(e*2.1+this.bobPhase)*.045;const a=Math.sin(t*.55+this.flapPhase),l=le(this.glideBias,this.glideBias+.35,a),c=Math.sin(t*8.2+this.flapPhase*3)*.62,h=(1-l)*c-.1-l*.16;for(const{shoulder:u,wrist:d,side:f}of this.wings)u.rotation.z=f>0?h:-h,u.rotation.x=f*Math.sin(t*8.2+this.flapPhase*3+.5)*.1*(1-l),d.rotation.z=f*(h*.45-.08),d.rotation.y=f*(.1+Math.sin(t*2.4+this.flapPhase)*.06);this.tail&&(this.tail.rotation.x=Math.sin(e*2.7)*.08,this.tail.rotation.y=Math.sin(e*1.8+.6)*.1),this.body.rotation.z=-this.group.rotation.z*.22}}class Nv{constructor({lowPower:t=!1}={}){this.lowPower=t,this.group=new nt,this.group.name="wildlife",this.random=Me(33221),this.birds=[],this.butterflies=[],this.time=0,this.buildBirds(),this.buildButterflies(),this.buildFireflies(),this.buildPollen()}buildBirds(){this.birdGroup=new nt,this.group.add(this.birdGroup);const t=this.lowPower?[{count:4,radius:14,height:8.5,speed:.1,direction:1}]:[{count:5,radius:14.5,height:8.2,speed:.11,direction:1},{count:4,radius:20.5,height:12,speed:.075,direction:-1}];let e=441;for(const n of t)for(let i=0;i<n.count;i++){const s=new Fv(e++,{...n,scale:i===0?1.15:.9+this.random()*.25});da(s.group),this.birdGroup.add(s.group),this.birds.push({bird:s,lane:i})}}makeButterfly(t,e){const n=Me(e),i=new nt,s=new Et({color:t,roughness:.7,side:he,transparent:!0,opacity:.92,emissive:new O(t),emissiveIntensity:.08}),r=new Ce({color:"#fff7e4",side:he,transparent:!0,opacity:.8}),a=[];for(const c of[-1,1]){const h=new nt,u=new Cn;u.moveTo(0,0),u.bezierCurveTo(.1,.12,.19,.1,.17,-.04),u.bezierCurveTo(.14,-.15,.05,-.15,0,-.07),u.lineTo(0,0);const d=new Ss(u,6);d.rotateX(-Math.PI/2),d.scale(c,1,1);const f=new U(d,s);h.add(f);const g=new U(new fn(.018,6),r);g.rotation.x=-Math.PI/2,g.position.set(c*.1,.002,-.015),h.add(g),i.add(h),a.push({pivot:h,side:c})}const l=new U(new va(.012,.09,3,5),new Et({color:"#3a302c",roughness:.9}));return l.rotation.x=Math.PI/2,i.add(l),i.scale.setScalar(.8+n()*.4),{group:i,wings:a,random:n}}buildButterflies(){this.butterflyGroup=new nt,this.group.add(this.butterflyGroup);const t=["#f0a24a","#f4d06b","#e88fa8","#9bc3ec","#f3e8c8","#b898e6","#f2b36e"],e=[{x:-2,z:4.6,r:1.5,base:.5},{x:.6,z:4.9,r:1.1,base:.5},{x:4.9,z:4.9,r:1.4,base:1.2},{x:-4.6,z:.8,r:1.5,base:1.4},{x:-6.1,z:.3,r:1.3,base:1.1},{x:1.2,z:-1,r:1.6,base:1.5},{x:-.4,z:2.9,r:1.2,base:.4}],n=this.lowPower?4:e.length;for(let i=0;i<n;i++){const s=this.makeButterfly(t[i%t.length],800+i*47),r=e[i%e.length],a=s.random()*_t;s.group.position.set(r.x+Math.cos(a)*r.r*s.random(),Yt(r.x,r.z)+r.base,r.z+Math.sin(a)*r.r*s.random()),this.butterflyGroup.add(s.group),this.butterflies.push({...s,zone:r,angle:a,speed:.55+s.random()*.5,radius:r.r*(.4+s.random()*.7),height:r.base+s.random()*1.1,phase:s.random()*_t,flap:12+s.random()*6})}}buildFireflies(){this.fireflies=[];const t=this.lowPower?70:130,e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t),s=new Float32Array(t),r=["#ffe38a","#ffd06e","#fff2b8","#cdf2b0"],a=new O;for(let h=0;h<t;h++){let u;const d=this.random();d<.34?u={x:$n.x+(this.random()-.5)*3.4,z:$n.z+(this.random()-.5)*3.4}:d<.62?u={x:Rt.x-.4+(this.random()-.5)*3.2,z:Rt.z+(this.random()-.5)*2.8}:d<.82?u={x:Qn.x+(this.random()-.5)*2.8,z:Qn.z+(this.random()-.5)*2.8}:u={x:li.x+(this.random()-.5)*4.2,z:li.z+(this.random()-.5)*3.4};const f=Yt(u.x,u.z)+.35+this.random()*1.9;e[h*3]=u.x,e[h*3+1]=f,e[h*3+2]=u.z,a.set(r[Math.floor(this.random()*r.length)]),n[h*3]=a.r,n[h*3+1]=a.g,n[h*3+2]=a.b,i[h]=.045+this.random()*.055,s[h]=this.random()*_t}const l=new ce;l.setAttribute("position",new we(e,3)),l.setAttribute("aColor",new we(n,3)),l.setAttribute("aSize",new we(i,1)),l.setAttribute("aPhase",new we(s,1)),l.boundingSphere=new bi(new _(0,2,0),14),this.fireflyMaterial=new Mn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          vColor = aColor;
          float blink = pow(0.5 + 0.5 * sin(uTime * 1.45 + aPhase * 5.3), 4.0);
          vGlow = 0.25 + blink * 0.9;
          vec3 pos = position;
          pos.x += sin(uTime * 0.34 + aPhase * 4.0) * 0.7;
          pos.z += cos(uTime * 0.27 + aPhase * 3.1) * 0.6;
          pos.y += sin(uTime * 0.5 + aPhase * 5.0) * 0.26;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (340.0 / max(1.0, -mv.z)) * (0.65 + blink * 0.6);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float core = smoothstep(0.5, 0.02, d);
          float halo = smoothstep(0.5, 0.2, d) * 0.3;
          float a = (core + halo) * vGlow * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor * (1.0 + core * 0.6), a);
        }
      `,transparent:!0,depthWrite:!1,blending:De,toneMapped:!1});const c=new Bi(l,this.fireflyMaterial);c.frustumCulled=!1,c.renderOrder=4,this.fireflyPoints=c,this.group.add(c)}buildPollen(){const t=this.lowPower?60:110,e=new Float32Array(t*3),n=new Float32Array(t);for(let r=0;r<t;r++){const a=this.random()*_t,l=Math.sqrt(this.random())*9.2;e[r*3]=Math.cos(a)*l,e[r*3+2]=Math.sin(a)*l,e[r*3+1]=Yt(e[r*3],e[r*3+2])+.3+this.random()*3.4,n[r]=this.random()*_t}const i=new ce;i.setAttribute("position",new we(e,3)),i.setAttribute("aPhase",new we(n,1)),i.boundingSphere=new bi(new _(0,2,0),14),this.pollenMaterial=new Mn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vFade;
        void main() {
          vec3 pos = position;
          pos.x += sin(uTime * 0.18 + aPhase * 3.4) * 1.1 + uTime * 0.04;
          pos.z += cos(uTime * 0.15 + aPhase * 2.9) * 0.9;
          pos.y += sin(uTime * 0.22 + aPhase * 4.1) * 0.4;
          vFade = 0.5 + 0.5 * sin(uTime * 0.7 + aPhase * 6.0);
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = (0.028 + vFade * 0.03) * uPixelRatio * (320.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float a = smoothstep(0.5, 0.0, d) * vFade * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(1.0, 0.96, 0.82, a);
        }
      `,transparent:!0,depthWrite:!1,blending:De,toneMapped:!1});const s=new Bi(i,this.pollenMaterial);s.frustumCulled=!1,this.pollen=s,this.group.add(s)}setPixelRatio(t){this.fireflyMaterial.uniforms.uPixelRatio.value=t,this.pollenMaterial.uniforms.uPixelRatio.value=t}update(t,e,n={}){const{night:i=0,daylight:s=1,rain:r=0,snow:a=0,wind:l=.4}=n;this.time=e;const c=ee(1-r*.75-a*.5,0,1),h=r<.05&&a<.05;this.birdGroup.visible=s>.18&&h;for(const d of this.birds)d.bird.update(e+d.lane*.12);const u=s>.3&&r<.35&&a<.3;if(this.butterflyGroup.visible=u,u)for(const d of this.butterflies){d.angle+=t*d.speed*(.7+l*.4);const f=d.zone.x+Math.cos(d.angle)*d.radius,g=d.zone.z+Math.sin(d.angle*1.13+.6)*d.radius*.8,v=Yt(f,g)+d.height+Math.sin(e*1.7+d.phase)*.24,p=-Math.sin(d.angle)*d.radius,m=Math.cos(d.angle*1.13+.6)*d.radius*.8*1.13;d.group.position.set(f,v,g),d.group.rotation.y=Math.atan2(p,m);const x=Math.sin(e*d.flap+d.phase)*.95;d.wings[0].pivot.rotation.z=x,d.wings[1].pivot.rotation.z=-x,d.group.rotation.z=Math.sin(e*2.1+d.phase)*.12}this.fireflyMaterial.uniforms.uTime.value=e,this.fireflyMaterial.uniforms.uOpacity.value=i*c,this.fireflyPoints.visible=i>.03,this.pollenMaterial.uniforms.uTime.value=e,this.pollenMaterial.uniforms.uOpacity.value=ee(s-r*.6-a*.7,0,1)*.55,this.pollen.visible=s>.2&&r<.5&&a<.4}}const Ji=[{t:0,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03},{t:4.9,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:6,top:"#3a5179",mid:"#8b7f99",horizon:"#f0ad83",fog:"#a38982",sun:"#ffc28f",hemiSky:"#5d6f92",hemiGround:"#3b3a2c",hemi:.46,exposure:1.05},{t:7.4,top:"#5b95cd",mid:"#a1c8df",horizon:"#eadfc8",fog:"#c8d7d9",sun:"#ffedc8",hemiSky:"#8db7d5",hemiGround:"#414b2e",hemi:.62,exposure:1.04},{t:11.5,top:"#4c90d0",mid:"#9ccde6",horizon:"#deeddd",fog:"#c9dfe2",sun:"#fff8e6",hemiSky:"#9cc8df",hemiGround:"#44502e",hemi:.72,exposure:1.1},{t:15.2,top:"#5f9acd",mid:"#a6cee2",horizon:"#ecdfc4",fog:"#d0d8d0",sun:"#fff1cf",hemiSky:"#a8c9dd",hemiGround:"#4d5b35",hemi:.82,exposure:1.13},{t:17.15,top:"#7098c1",mid:"#a9c1d0",horizon:"#ffd7a2",fog:"#ddc4a8",sun:"#ffce8c",hemiSky:"#b9b8b0",hemiGround:"#6d583a",hemi:.92,exposure:1.14},{t:18.5,top:"#3f4e79",mid:"#a57186",horizon:"#ff9c66",fog:"#a5756d",sun:"#ffaf74",hemiSky:"#84778d",hemiGround:"#594a34",hemi:.64,exposure:1.05},{t:19.9,top:"#1b2644",mid:"#3d4968",horizon:"#8a5d68",fog:"#554657",sun:"#ffb691",hemiSky:"#4a5777",hemiGround:"#2e2c26",hemi:.38,exposure:1.02},{t:21.2,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:24,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03}],Yr={sunny:{cloud:.04,rain:0,snow:0,wind:.35,storm:0},rainy:{cloud:.8,rain:1,snow:0,wind:.85,storm:.04},snowy:{cloud:.62,rain:0,snow:1,wind:.45,storm:0},stormy:{cloud:1,rain:1.55,snow:0,wind:1.7,storm:1}},ml={};function Un(o){return ml[o]||(ml[o]=new O(o)),ml[o]}const Ov=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,kv=`
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform float uSunGlow;
  uniform float uMoonGlow;
  uniform float uFlash;
  varying vec3 vDir;

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    // Widen the horizon blends: a narrow band at h=0 reads as a hard seam
    // across the sky, especially at golden hour and night.
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
    col = mix(col, uTop, smoothstep(0.16, 0.72, h));
    col = mix(uBottom, col, smoothstep(-0.32, 0.0, h));

    float sd = max(dot(dir, normalize(uSunDir)), 0.0);
    float sunCore = pow(sd, 900.0) * 2.2;
    float sunHalo = pow(sd, 18.0) * 0.32;
    float sunSea = pow(sd, 4.0) * 0.08;
    col += uSunColor * (sunCore + sunHalo + sunSea) * uSunGlow;

    float md = max(dot(dir, normalize(uMoonDir)), 0.0);
    float moonHalo = pow(md, 32.0) * 0.12 + pow(md, 6.0) * 0.03;
    col += uMoonColor * moonHalo * uMoonGlow;

    // A gentle warm band hugging the horizon.
    col += uHorizon * pow(1.0 - abs(h), 7.0) * 0.12;
    col = mix(col, vec3(0.72, 0.78, 0.85), clamp(uFlash, 0.0, 1.0) * 0.5);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Bv{constructor({scene:t,renderer:e,lowPower:n=!1}={}){this.scene=t,this.renderer=e,this.lowPower=n,this.time=17.05,this.auto=!0,this.dayLength=1200,this.mode="sunny",this.flashAmount=0,this.flashSeed=0,this.random=Me(2026),this.target={...Yr.sunny},this.current={...Yr.sunny},this.weatherState={mode:"sunny",cloud:.04,rain:0,snow:0,wind:.35,storm:0},this.palette={},this.sunDir=new _,this.moonDir=new _,this.lightDir=new _,this.state={time:this.time,skyColor:new O,midColor:new O,horizonColor:new O,fogColor:new O,sunColor:new O,sunDir:new _(0,1,0),night:0,daylight:1,windowGlow:0,rain:0,snow:0,wind:.35,cloud:.04,storm:0,flash:0,nightGlow:0},this.buildSky(),this.buildLights(),this.buildStars(),this.buildBodies(),this.buildShootingStar(),this.scene.fog=new Co("#cbdad8",.0049),this.applyPalette(!0)}buildSky(){const t=new pe(155,48,28);this.skyMaterial=new Mn({uniforms:{uTop:{value:new O},uMid:{value:new O},uHorizon:{value:new O},uBottom:{value:new O},uSunDir:{value:new _(.2,.4,.3)},uSunColor:{value:new O("#ffd8a0")},uMoonDir:{value:new _(-.3,-.2,.1)},uMoonColor:{value:new O("#c8d8ff")},uSunGlow:{value:1},uMoonGlow:{value:0},uFlash:{value:0}},vertexShader:Ov,fragmentShader:kv,side:yn,depthWrite:!1,depthTest:!1,fog:!1});const e=new U(t,this.skyMaterial);e.frustumCulled=!1,e.renderOrder=-100,e.name="sky-dome",this.scene.add(e),this.sky=e}buildLights(){this.hemi=new wd("#a5c8e2","#4b4b33",.6),this.scene.add(this.hemi),this.sun=new Qr("#fff3d0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.lowPower?1024:2048,this.lowPower?1024:2048),this.sun.shadow.camera.left=-17,this.sun.shadow.camera.right=17,this.sun.shadow.camera.top=18,this.sun.shadow.camera.bottom=-14,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2,this.sun.target.position.set(0,1,0),this.scene.add(this.sun.target),this.scene.add(this.sun),this.fill=new Qr("#9db8de",.18),this.fill.position.set(8,9,-10),this.scene.add(this.fill),this.bounce=new Qr("#ffd0a0",.24),this.bounce.position.set(4,-7,9),this.scene.add(this.bounce),this.ambient=new bd("#dbe9f0",.08),this.scene.add(this.ambient)}buildStars(){const t=Me(9271),e=this.lowPower?700:1300,n=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e);for(let l=0;l<e;l++){let c,h,u;if(l<e*.72){const f=t()*_t;h=-.24+t()*1.16;const g=Math.sqrt(Math.max(0,1-h*h));c=Math.cos(f)*g,u=Math.sin(f)*g}else{const f=t()*_t,g=new _(.4,.45,-.8).normalize(),p=new _(-.7,.18,-.44).normalize().clone().multiplyScalar(Math.cos(f)*.55);p.add(new _(.2,.32,.2).normalize().multiplyScalar(Math.sin(f)*.22)),p.add(g),p.normalize(),c=p.x,h=Math.max(-.12,p.y),u=p.z}const d=132;n[l*3]=c*d,n[l*3+1]=h*d,n[l*3+2]=u*d,i[l]=1+Math.pow(t(),3)*3.2,s[l]=t()}const r=new ce;r.setAttribute("position",new we(n,3)),r.setAttribute("aSize",new we(i,1)),r.setAttribute("aPhase",new we(s,1)),this.starMaterial=tv(),this.starMaterial.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2);const a=new Bi(r,this.starMaterial);a.frustumCulled=!1,a.renderOrder=-90,this.scene.add(a),this.stars=a}buildBodies(){this.sunSpriteMat=new Rn({map:fv(),color:"#ffe6b5",transparent:!0,depthWrite:!1,blending:De,fog:!1}),this.sunSprite=new vn(this.sunSpriteMat),this.sunSprite.scale.setScalar(19),this.sunSprite.renderOrder=-80,this.scene.add(this.sunSprite),this.moonSpriteMat=new Rn({map:pv(),color:"#eef4ff",transparent:!0,depthWrite:!1,blending:ci,opacity:0,fog:!1}),this.moonSprite=new vn(this.moonSpriteMat),this.moonSprite.scale.setScalar(11),this.moonSprite.renderOrder=-80,this.scene.add(this.moonSprite)}buildShootingStar(){this.shootingStar=new vn(new Rn({map:mv(),color:"#e8f1ff",transparent:!0,opacity:0,depthWrite:!1,blending:De,rotation:-.45})),this.shootingStar.scale.set(9,.5,1),this.scene.add(this.shootingStar),this.shootingStarTimer=10+this.random()*18,this.shootingStarProgress=-1,this.shootingStarStart=new _,this.shootingStarEnd=new _}resolvePalette(t){let e=Ji[0],n=Ji[Ji.length-1];for(let d=0;d<Ji.length-1;d++)if(t>=Ji[d].t&&t<=Ji[d+1].t){e=Ji[d],n=Ji[d+1];break}const i=n.t===e.t?0:le(0,1,(t-e.t)/(n.t-e.t)),s=Un(e.top).clone().lerp(Un(n.top),i),r=Un(e.mid).clone().lerp(Un(n.mid),i),a=Un(e.horizon).clone().lerp(Un(n.horizon),i),l=Un(e.fog).clone().lerp(Un(n.fog),i),c=Un(e.sun).clone().lerp(Un(n.sun),i),h=Un(e.hemiSky).clone().lerp(Un(n.hemiSky),i),u=Un(e.hemiGround).clone().lerp(Un(n.hemiGround),i);return{top:s,mid:r,horizon:a,fog:l,sun:c,hemiSky:h,hemiGround:u,hemi:jn(e.hemi,n.hemi,i),exposure:jn(e.exposure,n.exposure,i)}}setTime(t){this.time=(t%24+24)%24,this.applyPalette()}setAuto(t){this.auto=t}setShadowQuality(t){this.sun&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.radius=1,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}setWeather(t){Yr[t]&&(this.mode=t,this.target={...Yr[t]},this.weatherState.mode=t,t==="stormy"&&(this.flashAmount=Math.max(this.flashAmount,.35)))}flash(t=1){this.flashAmount=Math.max(this.flashAmount,ee(t,0,1.4))}getSunDirection(t=this.time,e=new _){const n=(t-6.2)/12*Math.PI,i=-Math.cos(n)*.98,s=Math.sin(n),r=.34-Math.cos(n)*.16;return e.set(i,s,r).normalize()}getMoonDirection(t=this.time,e=new _){const n=(t-18.2)/12*Math.PI;return e.set(Math.cos(n)*.95,Math.sin(n),-.22).normalize()}applyPalette(t=!1){const e=this.time,n=this.resolvePalette(e);this.palette=n;const i=this.getSunDirection(e,this.sunDir),s=this.getMoonDirection(e,this.moonDir),r=i.y,a=le(-.12,.16,r),l=1-le(-.2,.02,r),c=1-le(0,.42,r),h=this.current,u=ee(h.cloud,0,1),d=ee(h.storm,0,1),f=ee(h.snow,0,1),g=new O("#717d86"),v=new O("#a9bcc8"),p=new O("#c8d7e0"),m=le(.04,.8,f),x=g.clone().lerp(v,ee(f*.85,0,1)),y=ee(u*.82+d*.08,0,.94),w=n.top.clone().lerp(x,y*.55).multiplyScalar(1-u*.08-d*.16),E=n.mid.clone().lerp(x,y*.76),T=n.horizon.clone().lerp(x,y*.7),P=n.fog.clone().lerp(x,y*.6).lerp(p,m*.28),R=n.sun.clone().lerp(new O("#d5dde1"),u*.5).lerp(new O("#eef5fb"),m*.42),S=this.flashAmount,M=.0046+u*.0048+d*.0027+f*.0031;this.state.time=e,this.state.skyColor.copy(E),this.state.midColor.copy(E),this.state.horizonColor.copy(T),this.state.fogColor.copy(P).lerp(new O("#d9e5ea"),S*.35),this.state.sunColor.copy(R),this.state.night=l,this.state.nightGlow=c,this.state.daylight=a,this.state.windowGlow=c,this.state.rain=h.rain,this.state.snow=h.snow,this.state.wind=h.wind,this.state.cloud=u,this.state.storm=d,this.state.flash=S,this.state.mode=this.mode,this.state.lightning=this.flashAmount;const I=this.skyMaterial.uniforms;I.uTop.value.copy(w),I.uMid.value.copy(E),I.uHorizon.value.copy(T),I.uBottom.value.copy(P),I.uSunDir.value.copy(i),I.uMoonDir.value.copy(s),I.uSunColor.value.copy(n.sun),I.uMoonColor.value.set("#b8cbff"),I.uSunGlow.value=ee(a*1.1+.06,0,1.2)*(1-u*.72),I.uMoonGlow.value=l*(1-u*.85),I.uFlash.value=S,this.scene.fog.color.copy(this.state.fogColor),this.scene.fog.density=al(this.scene.fog.density,M,2.2,1/60),this.sunSprite.position.copy(i).multiplyScalar(122),this.moonSprite.position.copy(s).multiplyScalar(124),this.sunSpriteMat.opacity=ee(le(-.06,.05,r),0,1)*(1-u*.8)*(1-d*.2),this.sunSpriteMat.color.copy(n.sun),this.moonSpriteMat.opacity=l*(1-u*.75);const F=m;this.hemi.color.copy(n.hemiSky).lerp(x,u*.45).lerp(new O("#c8dbea"),F*.55),this.hemi.groundColor.copy(n.hemiGround).lerp(new O("#77807a"),.34).lerp(new O("#9aabb5"),F*.55),this.hemi.intensity=n.hemi*(1-u*.18-d*.1)*(1+F*.7)+S*.6,this.ambient.intensity=.022+a*.028+F*.045+S*.18;let N=i,W,X;if(r>-.025){N=i.clone(),N.y=Math.max(N.y,.07),N.normalize();const $=le(-.02,.55,r);W=(.72+Math.max(0,r)*2.55)*(.82+$*.18)*(1-u*.55-d*.14)*(1-F*.34),X=R}else N=s.clone(),N.y=Math.max(N.y,.12),N.normalize(),W=.42*l*(1-u*.6)*(1+F*.35),X=new O("#bcd0ff");this.lightDir.copy(N),this.state.sunDir.copy(N),this.sun.position.copy(N).multiplyScalar(34),this.sun.target.position.set(0,.8,0),this.sun.target.updateMatrixWorld(),this.sun.intensity=W+S*1.2,this.sun.color.copy(X),this.fill.color.copy(a>.4?new O("#aebfe0"):new O("#6e86b3")).lerp(new O("#d2e2ee"),F*.45),this.fill.intensity=.08+a*.15+l*.03+F*.2,this.fill.position.copy(N).multiplyScalar(-12),this.fill.position.y=9,this.bounce.color.copy(new O("#d9bb96")).lerp(new O("#a7bdcd"),(1-a)*.85).lerp(new O("#c9dbe6"),F*.85),this.bounce.intensity=.5+a*.78+l*.1+F*.5,this.bounce.position.set(N.x*8,-7,N.z*8+4),this.starMaterial.uniforms.uOpacity.value=l*(1-u*.9)*(1-d*.2),this.starMaterial.uniforms.uTime.value=this.state.time*3,this.renderer.toneMappingExposure=n.exposure*(1-u*.13-d*.04)*(1+F*.06)+S*.15,this.stars.rotation.y=e*.004,this.sunSpriteMat.needsUpdate=!0,this.moonSpriteMat.needsUpdate=!0}update(t){this.auto&&(this.time+=t*24/this.dayLength,this.time>=24&&(this.time-=24));const e=1.6;for(const n of Object.keys(this.target))this.current[n]=al(this.current[n],this.target[n],e,t);if(this.weatherState.mode=this.mode,this.weatherState.cloud=this.current.cloud,this.weatherState.rain=this.current.rain,this.weatherState.snow=this.current.snow,this.weatherState.wind=this.current.wind,this.weatherState.storm=this.current.storm,this.flashAmount=Math.max(0,this.flashAmount-t*5.2),this.flashAmount<.005&&(this.flashAmount=0),this.applyPalette(),this.scene.fog.density=al(this.scene.fog.density,this.scene.fog.density,1,t),this.skyMaterial.uniforms.uFlash.value=this.flashAmount,this.shootingStarProgress>=0)if(this.shootingStarProgress+=t/.95,this.shootingStarProgress>=1)this.shootingStarProgress=-1,this.shootingStar.material.opacity=0,this.shootingStarTimer=14+this.random()*22;else{const n=this.shootingStarProgress,i=this.shootingStarStart.clone().lerp(this.shootingStarEnd,n);this.shootingStar.position.copy(i),this.shootingStar.material.opacity=Math.sin(n*Math.PI)*.9*this.state.night,this.shootingStar.material.rotation=-.55}else if(this.state.night>.25&&(this.shootingStarTimer-=t,this.shootingStarTimer<=0)){this.shootingStarProgress=0;const n=this.random()*_t;this.shootingStarStart.set(Math.cos(n)*100,50+this.random()*35,Math.sin(n)*100),this.shootingStarEnd.copy(this.shootingStarStart).add(new _(-35,-22,-12)),this.shootingStarEnd.setLength(130)}return this.starMaterial.uniforms.uTime.value+=t,this.starMaterial.uniforms.uOpacity.value=this.state.night*(1-this.weatherState.cloud*.9),this.state}getClockString(){const t=Math.floor(this.time),e=Math.floor((this.time-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}getTimeLabel(){const t=this.time;return t<5.4?"Deep night":t<6.8?"Dawn":t<10.5?"Morning":t<15.8?"Afternoon":t<17.8?"Golden hour":t<19.2?"Sunset":t<20.8?"Dusk":"Starry night"}}class Hv{constructor({scene:t,lowPower:e=!1,onFlash:n}={}){this.scene=t,this.lowPower=e,this.onFlash=n,this.random=Me(55021),this.rainGroup=new nt,this.snowGroup=new nt,this.scene.add(this.rainGroup,this.snowGroup),this.rainAmount=0,this.snowAmount=0,this.stormAmount=0,this.lightningTimer=4,this.flashProgress=-1,this.rainDrops=[],this.snowFlakes=[],this.buildRain(),this.buildSnow(),this.buildLightning()}buildRain(){const t=this.lowPower?700:1500,e=new Float32Array(t*6),n=new Float32Array(t*6),i=new ra({color:"#cfe4f0",transparent:!0,opacity:0,depthWrite:!1,blending:ci}),s=new ce;s.setAttribute("position",new we(e,3)),s.setAttribute("color",new we(n,3));const r=new ld(s,i);r.frustumCulled=!1,this.rainGroup.add(r),this.rainLines=r,this.rainMaterial=i,this.rainPositions=e;for(let a=0;a<t;a++){const l=this.makeDrop();l.ground=this.groundAt(l.x,l.z),this.positionDrop(l,0),this.rainDrops.push(l);const c=.7+this.random()*.3;n[a*6]=c*.8,n[a*6+1]=c*.9,n[a*6+2]=c,n[a*6+3]=c*.8,n[a*6+4]=c*.9,n[a*6+5]=c}s.attributes.color.needsUpdate=!0}makeDrop(){const t=this.random()*_t,e=Math.sqrt(this.random())*14;return{x:Math.cos(t)*e,y:4+this.random()*18,z:Math.sin(t)*e,speed:14+this.random()*9,length:.28+this.random()*.42,ground:-2,drift:(this.random()-.5)*.8}}groundAt(t,e){return Math.hypot(t,e)<9.4?Yt(t,e):-2.5}resetDrop(t){const e=this.random()*_t,n=Math.sqrt(this.random())*14;t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t.y=9+this.random()*14,t.ground=this.groundAt(t.x,t.z)}positionDrop(t,e,n=.4){const i=e*6,s=t.drift*.035+n*.06,r=n*.025;this.rainPositions[i]=t.x,this.rainPositions[i+1]=t.y,this.rainPositions[i+2]=t.z,this.rainPositions[i+3]=t.x+s*t.length*4,this.rainPositions[i+4]=t.y-t.length,this.rainPositions[i+5]=t.z+r*t.length*4}buildSnow(){const t=this.lowPower?600:1200,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let l=0;l<t;l++){const c=this.random()*_t,h=Math.sqrt(this.random())*13,u={x:Math.cos(c)*h,y:2+this.random()*16,z:Math.sin(c)*h,speed:.8+this.random()*1.4,sway:.2+this.random()*.5,phase:this.random()*_t};this.snowFlakes.push(u),e[l*3]=u.x,e[l*3+1]=u.y,e[l*3+2]=u.z,n[l]=.06+this.random()*.1,i[l]=u.phase}const s=new ce;s.setAttribute("position",new we(e,3));const r=new mo({map:xo(),color:"#f4f8ff",size:.15,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,blending:ci}),a=new Bi(s,r);a.frustumCulled=!1,this.snowGroup.add(a),this.snowPoints=a,this.snowMaterial=r,this.snowPositions=e}buildLightning(){this.flashLight=new Qr("#dce9ff",0),this.flashLight.position.set(-16,26,10),this.flashLight.target.position.set(0,1,0),this.scene.add(this.flashLight,this.flashLight.target),this.bolt=new nt,this.bolt.visible=!1,this.boltLines=[];for(let t=0;t<3;t++){const e=new ce;e.setAttribute("position",new we(new Float32Array(90),3));const n=new ra({color:"#eaf4ff",transparent:!0,opacity:0,blending:De,depthWrite:!1,fog:!1}),i=new ad(e,n);i.frustumCulled=!1,this.boltLines.push(i),this.bolt.add(i)}this.scene.add(this.bolt)}makeBolt(){const t=this.random()*_t,e=26+this.random()*18,n=Math.cos(t)*e,i=Math.sin(t)*e;for(let s=0;s<this.boltLines.length;s++){const r=this.boltLines[s].geometry.attributes.position.array,a=9+s*2;let l=n,c=i,h=30+this.random()*8;for(let u=0;u<=a&&u<30;u++)if(l+=(this.random()-.5)*(u===0?.2:3.2)+(s-1)*.06,c+=(this.random()-.5)*2.4,h-=(18+this.random()*6)/a,r[u*3]=l,r[u*3+1]=h,r[u*3+2]=c,u===a)for(let d=u+1;d<30;d++)r[d*3]=l,r[d*3+1]=h,r[d*3+2]=c;this.boltLines[s].geometry.attributes.position.needsUpdate=!0,this.boltLines[s].geometry.setDrawRange(0,a+1)}this.flashLight.position.set(n*.7,22,i*.7),this.flashLight.target.position.set(0,1,0),this.flashLight.target.updateMatrixWorld()}triggerLightning(){this.makeBolt(),this.flashProgress=0,this.bolt.visible=!0,this.onFlash&&this.onFlash(.9)}update(t,e,n){this.rainAmount=n.rain,this.snowAmount=n.snow,this.stormAmount=n.storm;const i=n.wind,s=this.rainAmount>.015;if(this.rainGroup.visible=s,this.rainLines.material.opacity=ee(this.rainAmount,0,1)*.48,s){const a=Math.floor(this.rainDrops.length*ee(this.rainAmount,0,1));this.rainLines.geometry.setDrawRange(0,a*2);for(let l=0;l<a;l++){const c=this.rainDrops[l];c.y-=c.speed*t,c.x+=c.drift*t+i*t*.8,c.z+=i*t*.25,c.y<c.ground&&this.resetDrop(c),this.positionDrop(c,l,i)}this.rainLines.geometry.attributes.position.needsUpdate=!0}const r=this.snowAmount>.015;if(this.snowGroup.visible=r,this.snowMaterial.opacity=ee(this.snowAmount,0,1)*.85,this.snowMaterial.size=.13+this.snowAmount*.05,r){const a=Math.floor(this.snowFlakes.length*ee(this.snowAmount,0,1));this.snowPoints.geometry.setDrawRange(0,a);for(let l=0;l<a;l++){const c=this.snowFlakes[l];if(c.y-=c.speed*t,c.x+=Math.sin(e*c.sway+c.phase)*t*.22+i*t*.25,c.z+=Math.cos(e*c.sway*.8+c.phase)*t*.15,Math.hypot(c.x,c.z)>13&&(c.x*=.96,c.z*=.96),c.y<.4){const u=this.random()*_t,d=Math.sqrt(this.random())*13;c.x=Math.cos(u)*d,c.z=Math.sin(u)*d,c.y=12+this.random()*8}this.snowPositions[l*3]=c.x,this.snowPositions[l*3+1]=c.y,this.snowPositions[l*3+2]=c.z}this.snowPoints.geometry.attributes.position.needsUpdate=!0}if(this.flashProgress>=0){this.flashProgress+=t/.7;const a=this.flashProgress,l=Math.max(0,Math.sin(a*Math.PI*4))*Math.max(0,1-a);this.flashLight.intensity=l*7.5;for(const c of this.boltLines)c.material.opacity=Math.max(0,1-a)*(.35+l*.65);a>=1&&(this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0)}else this.stormAmount>.35?(this.lightningTimer-=t,this.lightningTimer<=0&&(this.triggerLightning(),this.lightningTimer=4.2+this.random()*7)):this.lightningTimer=3+this.random()*4}reset(){this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0,this.rainAmount=0,this.snowAmount=0,this.lightningTimer=5,this.rainGroup.visible=!1,this.snowGroup.visible=!1}}const Gv=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (300.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,Vv=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * tex.rgb, alpha);
  }
`;class Uu{constructor({scene:t,capacity:e,blending:n,pixelRatio:i,sizeScale:s=1}){this.capacity=e,this.cursor=0,this.sizeScale=s,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.velocities=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.baseSize=new Float32Array(e),this.gravity=new Float32Array(e),this.drag=new Float32Array(e),this.phase=new Float32Array(e),this.active=new Uint8Array(e);const r=new ce;r.setAttribute("position",new we(this.positions,3)),r.setAttribute("aColor",new we(this.colors,3)),r.setAttribute("aSize",new we(this.sizes,1)),r.setAttribute("aAlpha",new we(this.alphas,1)),r.setDrawRange(0,e),r.boundingSphere=new bi(new _(0,4,0),40),this.material=new Mn({uniforms:{uMap:{value:xo()},uPixelRatio:{value:i}},vertexShader:Gv,fragmentShader:Vv,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1}),this.geometry=r,this.points=new Bi(r,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}spawn({x:t,y:e,z:n,vx:i=0,vy:s=0,vz:r=0,color:a,size:l=.16,life:c=.9,gravity:h=-1.6,drag:u=1.6,alpha:d=1}){let f=-1;for(let g=0;g<this.capacity;g++){const v=(this.cursor+g)%this.capacity;if(!this.active[v]){f=v;break}}f<0&&(f=this.cursor),this.cursor=(f+1)%this.capacity,this.active[f]=1,this.positions[f*3]=t,this.positions[f*3+1]=e,this.positions[f*3+2]=n,this.velocities[f*3]=i,this.velocities[f*3+1]=s,this.velocities[f*3+2]=r,this.colors[f*3]=a.r,this.colors[f*3+1]=a.g,this.colors[f*3+2]=a.b,this.baseSize[f]=l*this.sizeScale,this.sizes[f]=this.baseSize[f],this.alphas[f]=d,this.life[f]=0,this.maxLife[f]=c,this.gravity[f]=h,this.drag[f]=u,this.phase[f]=Math.random()*Math.PI*2}update(t){let e=!1;for(let n=0;n<this.capacity;n++){if(!this.active[n])continue;e=!0,this.life[n]+=t;const i=this.life[n]/this.maxLife[n];if(i>=1){this.active[n]=0,this.alphas[n]=0,this.sizes[n]=0;continue}const s=Math.exp(-this.drag[n]*t);this.velocities[n*3]*=s,this.velocities[n*3+1]=this.velocities[n*3+1]*s+this.gravity[n]*t,this.velocities[n*3+2]*=s,this.positions[n*3]+=this.velocities[n*3]*t,this.positions[n*3+1]+=this.velocities[n*3+1]*t,this.positions[n*3+2]+=this.velocities[n*3+2]*t;const r=1-wa(ee(i,0,1));this.alphas[n]=r;const a=Math.sin(Math.min(1,i*2.4)*Math.PI*.5);this.sizes[n]=this.baseSize[n]*(.55+a*.75)}e&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0)}}class Wv{constructor({scene:t,lowPower:e=!1}={}){this.scene=t,this.lowPower=e,this.random=Me(91833);const n=Math.min(window.devicePixelRatio||1,2);this.magic=new Uu({scene:t,capacity:e?180:360,blending:De,pixelRatio:n,sizeScale:1}),this.soft=new Uu({scene:t,capacity:e?120:220,blending:ci,pixelRatio:n,sizeScale:1}),this.collectBursts=[]}setPixelRatio(t){this.magic.setPixelRatio(t),this.soft.setPixelRatio(t)}burst(t,e="#ffd98f",n=26,i=2.2){const s=new O(e),r=new O;for(let a=0;a<n;a++){const l=this.random()*Math.PI*2,c=this.random()*Math.PI*.62,h=i*(.35+this.random()*.95);r.copy(s).offsetHSL((this.random()-.5)*.07,0,(this.random()-.5)*.12),this.magic.spawn({x:t.x+(this.random()-.5)*.12,y:t.y+(this.random()-.5)*.12,z:t.z+(this.random()-.5)*.12,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.sin(c)*h+.7,vz:Math.sin(l)*Math.cos(c)*h,color:r,size:.15+this.random()*.2,life:.75+this.random()*.9,gravity:-2.1,drag:2.4})}}sparkle(t,e="#eaf6ff",n=8){const i=new O(e);for(let s=0;s<n;s++)this.magic.spawn({x:t.x+(this.random()-.5)*.4,y:t.y+(this.random()-.5)*.4,z:t.z+(this.random()-.5)*.4,vx:(this.random()-.5)*.3,vy:.3+this.random()*.5,vz:(this.random()-.5)*.3,color:i,size:.05+this.random()*.07,life:.6+this.random()*.7,gravity:.2,drag:.6})}plantPuff(t,e="#b99f78",n=14){const i=new O(e),s=new O;for(let r=0;r<n;r++){const a=this.random()*Math.PI*2;s.copy(i).offsetHSL(0,0,(this.random()-.5)*.1),this.soft.spawn({x:t.x+(this.random()-.5)*.18,y:t.y+.04,z:t.z+(this.random()-.5)*.18,vx:Math.cos(a)*(.25+this.random()*.5),vy:.3+this.random()*.55,vz:Math.sin(a)*(.25+this.random()*.5),color:s,size:.1+this.random()*.14,life:.55+this.random()*.5,gravity:-.6,drag:2.6,alpha:.6})}}smokeWisp(t,e="#d8d4ca",n=4){const i=new O(e);for(let s=0;s<n;s++)this.soft.spawn({x:t.x+(this.random()-.5)*.1,y:t.y,z:t.z+(this.random()-.5)*.1,vx:(this.random()-.5)*.08,vy:.24+this.random()*.2,vz:(this.random()-.5)*.08,color:i,size:.18+this.random()*.18,life:1.2+this.random()*.8,gravity:.04,drag:.5,alpha:.22})}fireflyFlourish(t){const e=["#ffd76e","#fff3b8","#ffe6a1"];for(let n=0;n<34;n++){const i=this.random()*Math.PI*2,s=this.random()*3.2;this.magic.spawn({x:t.x+Math.cos(i)*s,y:t.y+.5+this.random()*2.2,z:t.z+Math.sin(i)*s,vx:Math.cos(i)*.2,vy:.35+this.random()*.4,vz:Math.sin(i)*.2,color:new O(e[n%e.length]),size:.07+this.random()*.08,life:2.2+this.random()*1.6,gravity:.02,drag:.25})}}update(t){this.magic.update(t),this.soft.update(t)}}const gl=33;class Xv{constructor({engine:t,terrain:e,village:n,collectibles:i,clouds:s,vegetation:r,effects:a,isBlocked:l,onHouseClick:c,onCollect:h,onPlant:u,onBuild:d,onRemove:f,onCloudGrab:g,onTooltip:v,onPointerIdle:p,onHint:m}){ui(this,"handlePointerDown",t=>{if(!this.enabled||this.isBlocked())return;if(t.pointerType==="touch"&&(this.isTouch=!0),this.updatePointer(t),this.engine.introActive){this.engine.skipIntro(),this.suppressClick=!0;return}this.suppressClick=!1,this.pointerDown={x:t.clientX,y:t.clientY,time:performance.now(),id:t.pointerId};const e=this.raycast();e&&e.type==="cloud"&&this.beginCloudDrag(e.cloud,t)});ui(this,"handlePointerMove",t=>{if(!this.enabled||this.isBlocked())return;if(this.updatePointer(t),this.draggedCloud){this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new _;if(this.raycaster.ray.intersectPlane(this.dragPlane,n)){n.add(this.dragOffset);const i=Math.hypot(n.x,n.z);i>gl&&(n.x*=gl/i,n.z*=gl/i),this.draggedCloud.position.x=n.x,this.draggedCloud.position.z=n.z}return}if(t.pointerType==="touch"||this.suppressClick)return;const e=performance.now();if(e-this.lastHoverAt<55){this.hoverQueued=!0;return}this.lastHoverAt=e,this.hoverQueued=!1,this.updateHover()});ui(this,"handlePointerUp",t=>{if(!this.enabled){this.pointerDown=null;return}if(this.draggedCloud){const r=this.draggedCloud;r.userData.dragging=!1,this.clouds.nudge(r),this.draggedCloud=null,this.engine.controls.enabled=!0,this.dom.style.cursor="grab",this.suppressClick=!0,this.onHint?.("The cloud drifts where you leave it."),this.updateHover();return}const e=this.pointerDown;if(this.pointerDown=null,!e||this.suppressClick){this.suppressClick=!1;return}const n=Math.hypot(t.clientX-e.x,t.clientY-e.y),i=performance.now()-e.time;if(n>8||i>620||this.isBlocked())return;this.updatePointer(t);const s=this.raycast();if(s)if(s.type==="collectible"){const r=this.collectibles.byId[s.id];r&&!r.found&&(this.collectibles.setHovered(null),this.onCollect&&this.onCollect(s.id))}else if(s.type==="house"){const r=this.village.getHouse(s.id);if(!r)return;this.tool==="remove"?(this.village.removeHouse(s.id),this.effects.plantPuff(s.point.clone(),"#d8c7a6",24),this.onRemove({kind:"house",house:r}),this.hovered=null,this.hideRemoveRing(),this.updateHover()):this.onHouseClick&&this.onHouseClick(r)}else s.type==="cloud"?(this.clouds.nudge(s.cloud),this.updateHover()):s.type==="ground"&&(this.tool==="remove"?this.removeAt(s.point):this.tool==="house"?this.buildHouseAt(s.point):(this.tool==="tree"||this.tool==="flower"||this.tool==="grass")&&this.plantAt(s.point))});ui(this,"handlePointerCancel",()=>{this.pointerDown=null,this.draggedCloud&&(this.draggedCloud.userData.dragging=!1,this.draggedCloud=null,this.engine.controls.enabled=!0),this.hideHover()});ui(this,"handlePointerLeave",()=>{this.draggedCloud||this.hideHover()});this.engine=t,this.terrain=e,this.village=n,this.collectibles=i,this.clouds=s,this.vegetation=r,this.effects=a,this.isBlocked=l||(()=>!1),this.onHouseClick=c,this.onCollect=h,this.onPlant=u,this.onBuild=d||(()=>{}),this.onRemove=f||(()=>{}),this.onCloudGrab=g,this.onTooltip=v||(()=>{}),this.onPointerIdle=p||(()=>{}),this.onHint=m||(()=>{}),this.raycaster=new Sd,this.raycaster.far=220,this.pointer=new ft(0,0),this.hasPointer=!1,this.isTouch=!1,this.pointerDown=null,this.draggedCloud=null,this.dragOffset=new _,this.dragPlane=new Ii,this.dragPlanePoint=new _,this.suppressClick=!1,this.tool="explore",this.hovered=null,this.lastHoverAt=0,this.hoverQueued=!1,this.hintCooldown=0,this.enabled=!0,this.dom=t.renderer.domElement,this.removeRing=new U(new Hi(.92,1,48),new Ce({color:"#ffb09a",transparent:!0,opacity:.9,side:he,depthWrite:!1})),this.removeRing.rotation.x=-Math.PI/2,this.removeRing.visible=!1,this.removeRing.renderOrder=8,this.removeRingRadius=.7,t.scene.add(this.removeRing),this.bind()}bind(){this.dom.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),this.dom.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.dom.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),this.dom.addEventListener("pointercancel",this.handlePointerCancel,{passive:!0}),this.dom.addEventListener("pointerleave",this.handlePointerLeave,{passive:!0}),this.dom.addEventListener("contextmenu",t=>t.preventDefault())}setEnabled(t){this.enabled=t,t||(this.hideHover(),this.dom.style.cursor="default")}setTool(t){this.tool=t,this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.hovered&&this.hovered.type==="ground"&&this.updateGhost(this.hovered.point,!0),this.dom.style.cursor=t==="explore"?"grab":t==="remove"?"default":"crosshair"}updatePointer(t){const e=this.dom.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.screenX=t.clientX,this.screenY=t.clientY}raycast(){this.raycaster.setFromCamera(this.pointer,this.engine.camera),this.raycaster.ray;const t=[],e=this.raycaster.intersectObjects(this.collectibles.raycastMeshes,!1);e.length&&t.push({type:"collectible",distance:e[0].distance,hit:e[0]});const n=this.raycaster.intersectObjects(this.village.interactiveMeshes,!1);n.length&&t.push({type:"house",distance:n[0].distance,hit:n[0]});const i=this.raycaster.intersectObjects(this.clouds.raycastMeshes,!1);i.length&&t.push({type:"cloud",distance:i[0].distance,hit:i[0]});const s=this.raycaster.intersectObject(this.terrain.mesh,!1);if(s.length&&t.push({type:"ground",distance:s[0].distance,hit:s[0]}),!t.length)return null;t.sort((a,l)=>a.distance-l.distance);const r=t[0];if(r.type==="collectible"){let l=r.hit.object;for(;l&&!l.userData.collectibleId;)l=l.parent;return l?{type:"collectible",id:l.userData.collectibleId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="house"){let l=r.hit.object;for(;l&&!l.userData.houseId;)l=l.parent;return l?{type:"house",id:l.userData.houseId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="cloud"){const a=r.hit.object;return{type:"cloud",object:a,cloud:a.userData.cloud,point:r.hit.point.clone(),distance:r.distance}}return{type:"ground",point:r.hit.point.clone(),distance:r.distance,object:r.hit.object}}beginCloudDrag(t,e){this.draggedCloud=t,this.engine.controls.enabled=!1,t.userData.dragging=!0,this.dom.style.cursor="grabbing",this.onTooltip(null),this.dragPlane.setFromNormalAndCoplanarPoint(new _(0,1,0),t.position),this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new _;this.raycaster.ray.intersectPlane(this.dragPlane,n)?this.dragOffset.copy(t.position).sub(n):this.dragOffset.set(0,0,0);try{this.dom.setPointerCapture(e.pointerId)}catch{}this.onCloudGrab&&this.onCloudGrab(t)}updateHover(){const t=this.raycast();if(!t){this.hideHover();return}if(this.hovered&&t.type!=="ground"&&this.hovered.type===t.type&&this.hovered.id===t.id&&this.hovered.object===t.object){this.hovered.point.copy(t.point);return}if(this.hideHover(),t.type==="house"){const e=this.village.getHouse(t.id);if(!e)return;this.hovered=t,this.tool==="remove"?(this.village.setHoveredHouse(null),this.showRemoveRing(e.x,e.z,1.18,e.halo.position.y),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${e.name}`,subtitle:"Click to clear this house",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})):(this.village.setHoveredHouse(t.id),this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to step inside",x:this.screenX,y:this.screenY,kind:"house"}))}else if(t.type==="collectible"){const e=this.collectibles.byId[t.id];if(!e||e.found)return;this.collectibles.setHovered(t.id),this.hovered=t,this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to collect",x:this.screenX,y:this.screenY,kind:"relic"})}else if(t.type==="cloud")this.hovered=t,this.dom.style.cursor="grab",this.onTooltip({title:"A wandering cloud",subtitle:"Drag to move it",x:this.screenX,y:this.screenY,kind:"cloud"});else if(t.type==="ground"){this.hovered=t,this.updateGhost(t.point,!1);const e=t.point.x,n=t.point.z;if(this.tool==="house"){const i=this.canBuildHouse(t.point),s=this.village.getNextHouseType(),r=s==="round"?"a round house":s==="tower"?"a little tower":"a cottage";this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?`Raise ${r}`:"Not here",subtitle:i?"Click to build · the next house changes style":"Too steep, too close, or in the water",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="grass"){const i=this.vegetation.canPlant("grass",e,n);this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?"Plant a tuft of grass":"Not here",subtitle:i?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="remove"){const i=this.vegetation.findRemovable(e,n,.68);if(i){const s=i.kind==="tree"?.62:.3;this.showRemoveRing(i.x,i.z,s,t.point.y+.035),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${this.removeLabel(i)}`,subtitle:"Click to clear it away",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else this.hideRemoveRing(),this.dom.style.cursor="not-allowed",this.onTooltip({title:"Nothing to remove here",subtitle:"Houses, trees, flowers and grass can be cleared",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else if(this.tool==="tree"||this.tool==="flower"){const i=this.tool,s=this.vegetation.canPlant(i,e,n);this.dom.style.cursor=s?"crosshair":"not-allowed",this.onTooltip({title:s?this.tool==="tree"?"Plant a tree here":"Plant wildflowers here":"Not here",subtitle:s?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:s})}}}canBuildHouse(t){return this.village.canPlaceHouse(t.x,t.z)&&this.vegetation.isClearForHouse(t.x,t.z)}removeLabel(t){return t.kind==="tree"?"this tree":t.kind==="grass"?"this grass":"these wildflowers"}showRemoveRing(t,e,n,i){this.removeRing&&(this.removeRingRadius=n,this.removeRing.position.set(t,i,e),this.removeRing.scale.setScalar(n),this.removeRing.visible=!0)}hideRemoveRing(){this.removeRing&&(this.removeRing.visible=!1)}updateGhost(t,e){if(this.tool==="explore"||this.tool==="remove"){this.vegetation.hideGhosts(),this.village.hideHouseGhost();return}if(this.tool==="house"){this.vegetation.hideGhosts();const s=this.canBuildHouse(t);this.village.showHouseGhost(this.village.getNextHouseType(),t.x,t.z,s),e&&!s&&this.onHint?.("A house needs a flat, open patch of meadow.");return}this.village.hideHouseGhost();const n=this.tool==="tree"?"tree":this.tool==="grass"?"grass":"flower",i=this.vegetation.canPlant(n,t.x,t.z);if(this.vegetation.showGhost(n,t.x,t.z,i),e&&!i){const s={tree:"A tree needs flatter, open ground.",grass:"Grass needs a little open ground.",flower:"Wildflowers need a little open ground."};this.onHint?.(s[n])}}hideHover(){this.hovered=null,this.hoverQueued=!1,this.village.setHoveredHouse(null),this.collectibles.setHovered(null),this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.draggedCloud||(this.dom.style.cursor=this.tool==="explore"||this.tool==="remove"?"default":"crosshair"),this.onTooltip(null)}plantAt(t){let e="flower";this.tool==="tree"?e="tree":this.tool==="grass"?e="grass":this.tool==="flower"&&(e="flower");const n=this.vegetation.plant(e,t.x,t.z);if(n.ok)e==="grass"?this.effects.plantPuff(t,"#9fc46a",9):this.effects.plantPuff(t,e==="tree"?"#8a6a49":"#b9a179",e==="tree"?20:10),e==="tree"&&this.effects.sparkle(new _(t.x,t.y+.4,t.z),"#d9f2b0",10),this.onPlant&&this.onPlant(e,t),this.tool!=="explore"&&this.updateHover();else if(n.reason==="cap"){const i={tree:"The island has as many trees as it can hold.",grass:"The meadow is already deep enough in grass here.",flower:"This meadow is already full of flowers."};this.onHint?.(i[e]||"The island is full here.")}else this.tool!=="explore"&&this.onHint?.("That spot is too steep or already taken.")}buildHouseAt(t){const e=this.village.addHouse(t.x,t.z);e.ok?(this.effects.plantPuff(t.clone(),"#d8c6a2",26),this.effects.sparkle(new _(t.x,t.y+.8,t.z),"#ffe6b0",14),this.onBuild("house",e.house),this.hovered=null,this.updateHover()):e.reason==="cap"?this.onHint?.("The village has no room for another house."):this.onHint?.("A house needs a flatter, more open patch of meadow.")}removeAt(t){const e=this.vegetation.findRemovable(t.x,t.z,.72);if(!e){this.onHint?.("Nothing to clear here.");return}const n=this.vegetation.removeTarget(e);n&&(this.effects.plantPuff(t.clone(),"#cbb894",n.kind==="tree"?22:12),this.onRemove(n),this.hovered=null,this.updateHover())}update(t){if(this.hintCooldown=Math.max(0,this.hintCooldown-t),this.hoverQueued&&this.enabled&&!this.isBlocked()&&performance.now()-this.lastHoverAt>=55&&(this.hoverQueued=!1,this.lastHoverAt=performance.now(),this.updateHover()),this.removeRing&&this.removeRing.visible){const e=1+Math.sin(performance.now()*.005)*.055;this.removeRing.scale.setScalar(this.removeRingRadius*e),this.removeRing.material.opacity=.7+Math.sin(performance.now()*.005)*.16}}dispose(){this.dom.removeEventListener("pointerdown",this.handlePointerDown),this.dom.removeEventListener("pointermove",this.handlePointerMove),this.dom.removeEventListener("pointerup",this.handlePointerUp),this.dom.removeEventListener("pointercancel",this.handlePointerCancel),this.dom.removeEventListener("pointerleave",this.handlePointerLeave)}}const Yv={acorn:"❖",star:"✦",moonstone:"◐",bell:"♢",mushroom:"❧"};class qv{constructor({onTool:t,onWeather:e,onTime:n,onAuto:i,onReset:s,onInteriorClose:r}={}){this.onTool=t||(()=>{}),this.onWeather=e||(()=>{}),this.onTime=n||(()=>{}),this.onAuto=i||(()=>{}),this.onReset=s||(()=>{}),this.onInteriorClose=r||(()=>{}),this.weather="sunny",this.tool="explore",this.auto=!0,this.scrubbing=!1,this.lastClock="",this.lastLabel="",this.lastSlider=-1,this.clockTimer=0,this.interiorActions=[],this.interiorActionHandler=null,this.toasts=[],this.relicItems=[],this.foundIds=new Set,this.helpOpen=!1,this.cacheElements(),this.bind()}cacheElements(){const t=e=>document.getElementById(e);this.root=document.getElementById("app"),this.loading=t("loading"),this.loadingFill=t("loading-fill"),this.clockEl=t("clock"),this.timeLabelEl=t("time-label"),this.timeRange=t("time-range"),this.autoBtn=t("auto-btn"),this.autoLabel=t("auto-label"),this.weatherBlurb=t("weather-blurb"),this.weatherButtons=Array.from(document.querySelectorAll(".weather-btn")),this.toolButtons=Array.from(document.querySelectorAll(".tool-btn")),this.hintEl=t("hint"),this.tooltipEl=t("tooltip"),this.toastStack=t("toast-stack"),this.relicsBtn=t("relics-btn"),this.relicsCountEl=t("relic-count"),this.relicsPanel=t("relics-panel"),this.relicsCloseBtn=t("relics-close"),this.relicList=t("relic-list"),this.panelScrim=t("panel-scrim"),this.resetBtn=t("reset-btn"),this.helpBtn=t("help-btn"),this.helpModal=t("help-modal"),this.interiorModal=t("interior-modal"),this.interiorTitle=t("interior-title"),this.interiorSubtitle=t("interior-subtitle"),this.interiorKicker=t("interior-kicker"),this.interiorHint=t("interior-hint"),this.interiorActions=t("interior-actions"),this.interiorClose=t("interior-close"),this.interiorStage=document.querySelector(".interior-stage"),this.interiorTooltip=t("interior-tooltip"),this.interiorLoading=t("interior-loading")}bind(){this.weatherButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.weather;e!==this.weather&&(this.setWeather(e),this.onWeather(e))})}),this.toolButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.tool;this.setTool(e),this.onTool(e)})}),this.autoBtn.addEventListener("click",()=>{this.onAuto(!this.auto)}),this.timeRange.addEventListener("pointerdown",()=>{this.scrubbing=!0}),window.addEventListener("pointerup",()=>{this.scrubbing=!1}),this.timeRange.addEventListener("input",()=>{const t=Number(this.timeRange.value);this.onTime(t)}),this.resetBtn.addEventListener("click",()=>{this.onReset()}),this.relicsBtn.addEventListener("click",()=>this.toggleRelics()),this.relicsCloseBtn.addEventListener("click",()=>this.closeRelics()),this.panelScrim.addEventListener("click",()=>this.closeRelics()),this.interiorClose.addEventListener("click",()=>this.onInteriorClose()),this.interiorModal.querySelector(".interior-backdrop").addEventListener("click",()=>this.onInteriorClose()),this.helpBtn.addEventListener("click",()=>this.toggleHelp()),this.helpModal.addEventListener("click",t=>{(t.target===this.helpModal||t.target.closest("[data-close-help]"))&&this.toggleHelp(!1)}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(this.interiorModal.hidden?this.helpOpen?this.toggleHelp(!1):this.relicsPanel.classList.contains("open")&&this.closeRelics():this.onInteriorClose())})}setWeather(t){this.weather=t;for(const e of this.weatherButtons){const n=e.dataset.weather===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",String(n))}this.weatherBlurb&&ha[t]&&(this.weatherBlurb.textContent=ha[t].blurb,this.weatherBlurb.classList.remove("pop"),this.weatherBlurb.offsetWidth,this.weatherBlurb.classList.add("pop"))}setTool(t){this.tool=t;for(const n of this.toolButtons){const i=n.dataset.tool===t;n.classList.toggle("active",i),n.setAttribute("aria-pressed",String(i))}const e={explore:"Drag to orbit · scroll to zoom · click a cottage to step inside",tree:"Click open grass to plant a tree · click a house to step inside",grass:"Click the meadow to grow tufts of grass",flower:"Click the meadow to scatter wildflowers · click a house to step inside",house:"Click a flat, open patch to raise a house · the style changes with each build",remove:"Click a house, tree, flower or tuft of grass to clear it away"};this.setHint(e[t]||e.explore)}setHint(t){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.remove("flash"),this.hintEl.offsetWidth,this.hintEl.classList.add("flash"))}setAuto(t){this.auto=t,this.autoBtn.classList.toggle("on",t),this.autoBtn.setAttribute("aria-pressed",String(t)),this.autoLabel.textContent=t?"Cycle: on":"Cycle: paused"}update(t){if(!t)return;this.clockTimer+=1;const e=performance.now();if(this.lastUiUpdate||(this.lastUiUpdate=0),e-this.lastUiUpdate<90)return;this.lastUiUpdate=e;const n=t.time,i=Math.floor(n),s=Math.floor((n-i)*60),r=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;r!==this.lastClock&&(this.lastClock=r,this.clockEl.textContent=r);const a=this.stateLabel(n);a!==this.lastLabel&&(this.lastLabel=a,this.timeLabelEl.textContent=a),!this.scrubbing&&Math.abs(this.timeRange.value-n)>.02&&(this.timeRange.value=String(n)),t.mode&&t.mode!==this.weather&&this.setWeather(t.mode)}stateLabel(t){return t<5.2?"Deep night":t<6.6?"Dawn":t<10.4?"Morning":t<15.7?"Afternoon":t<17.8?"Golden hour":t<19.25?"Sunset":t<20.9?"Dusk":"Starry night"}setLoadingProgress(t){this.loadingFill&&(this.loadingFill.style.width=`${ee(t,0,1)*100}%`)}hideLoading(){this.loading&&(this.loading.classList.add("done"),window.setTimeout(()=>{this.loading&&(this.loading.hidden=!0)},1100))}showTooltip(t){if(!t){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible");return}this.tooltipEl.hidden=!1,this.tooltipEl.innerHTML=`
      <span class="tt-title">${t.title}</span>
      <span class="tt-sub">${t.subtitle||""}</span>
    `,this.tooltipEl.dataset.kind=t.kind||"",t.valid===!1?this.tooltipEl.dataset.valid="false":delete this.tooltipEl.dataset.valid;const e=16;this.tooltipEl.style.left="0px",this.tooltipEl.style.top="0px";const n=this.tooltipEl.getBoundingClientRect();let i=t.x+18,s=t.y+20;i+n.width+e>window.innerWidth&&(i=t.x-n.width-18),s+n.height+e>window.innerHeight&&(s=t.y-n.height-16),this.tooltipEl.style.transform=`translate3d(${Math.round(i)}px, ${Math.round(s)}px, 0)`,this.tooltipEl.classList.add("visible")}hideTooltip(){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible")}toast(t,{kind:e="default",icon:n="",duration:i=3800}={}){if(!this.toastStack)return;const s=document.createElement("div");for(s.className=`toast toast-${e}`,s.innerHTML=`${n?`<span class="toast-icon">${n}</span>`:""}<span>${t}</span>`,this.toastStack.appendChild(s);this.toastStack.children.length>3;)this.toastStack.removeChild(this.toastStack.firstChild);requestAnimationFrame(()=>s.classList.add("show"));const r=window.setTimeout(()=>{s.classList.remove("show"),window.setTimeout(()=>s.remove(),420)},i);this.toasts.push({el:s,timer:r})}setRelicItems(t){this.relicItems=t,this.relicList.innerHTML="";for(const e of t){const n=document.createElement("li");n.className="relic-item",n.dataset.id=e.id,n.innerHTML=`
        <div class="relic-glyph" style="--relic:${e.color}">${Yv[e.icon]||"✦"}</div>
        <div class="relic-copy">
          <div class="relic-name">???</div>
          <p class="relic-text">${e.clue}</p>
        </div>
        <span class="relic-check" aria-hidden="true">✓</span>
      `,this.relicList.appendChild(n)}this.updateRelicCount()}setRelicFound(t){const e=this.relicItems.find(i=>i.id===t),n=this.relicList.querySelector(`[data-id="${t}"]`);!e||!n||(this.foundIds.add(t),n.classList.add("found"),n.querySelector(".relic-name").textContent=e.name,n.querySelector(".relic-text").textContent=e.found,this.updateRelicCount())}resetRelics(){this.foundIds.clear();const t=this.relicItems;this.setRelicItems(t)}updateRelicCount(){const t=this.relicItems.length||5,e=this.foundIds.size;this.relicsCountEl.textContent=`${e}/${t}`,this.relicsBtn.classList.toggle("complete",e===t)}toggleRelics(t){const e=t===void 0?!this.relicsPanel.classList.contains("open"):t;this.relicsPanel.classList.toggle("open",e),this.panelScrim.hidden=!e,this.relicsBtn.setAttribute("aria-expanded",String(e)),this.relicsPanel.setAttribute("aria-hidden",String(!e))}closeRelics(){this.toggleRelics(!1)}toggleHelp(t){const e=t===void 0?this.helpModal.hidden:t;this.helpOpen=e,this.helpModal.hidden=!e,document.body.classList.toggle("help-open",e)}openInterior(t,{kicker:e="Inside the village",hint:n=""}={}){this.interiorTitle.textContent=t.name,this.interiorSubtitle.textContent=t.subtitle||"",this.interiorKicker.textContent=e,this.interiorHint.textContent=n,this.interiorTooltip.hidden=!0,this.interiorModal.hidden=!1,this.interiorModal.classList.remove("ready"),this.interiorLoading.hidden=!1,requestAnimationFrame(()=>{this.interiorModal.classList.add("open")}),document.body.classList.add("interior-open"),this.closeRelics()}setInteriorReady(){this.interiorModal.classList.add("ready"),this.interiorLoading.hidden=!0}setInteriorKicker(t){this.interiorKicker.textContent=t}closeInterior(){this.interiorModal.classList.remove("open"),document.body.classList.remove("interior-open"),this.interiorTooltip.hidden=!0,window.setTimeout(()=>{this.interiorModal.hidden=!0,this.interiorModal.classList.remove("ready")},340)}setInteriorActions(t,e){this.interiorActions.innerHTML="",this.interiorActionHandler=e;for(const n of t){const i=document.createElement("button");i.className="interior-action",i.type="button",i.textContent=n.label,i.addEventListener("click",()=>{this.interiorActionHandler&&this.interiorActionHandler(n.id)}),this.interiorActions.appendChild(i)}}showInteriorTooltip(t){if(!t){this.interiorTooltip.hidden=!0,this.interiorTooltip.classList.remove("visible");return}this.interiorTooltip.hidden=!1,this.interiorTooltip.innerHTML=`<strong>${t.title}</strong><span>${t.subtitle||""}</span>`;const e=this.interiorStage.getBoundingClientRect(),n=t.x-e.left,i=t.y-e.top,s=this.interiorTooltip.getBoundingClientRect();let r=n+16,a=i-s.height-10;r+s.width+16>e.width&&(r=n-s.width-16),a<12&&(a=i+18),this.interiorTooltip.style.left=`${Math.round(r)}px`,this.interiorTooltip.style.top=`${Math.round(a)}px`,this.interiorTooltip.classList.add("visible")}setInteriorHint(t){this.interiorHint.textContent=t,this.interiorHint.classList.remove("pulse"),this.interiorHint.offsetWidth,this.interiorHint.classList.add("pulse")}}function Gi(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Vi(o,{repeatX:t=1,repeatY:e=1,filter:n=!0}={}){const i=new us(o);return i.colorSpace=Qe,i.wrapS=Rs,i.wrapT=Rs,i.repeat.set(t,e),n&&(i.minFilter=ss,i.magFilter=Kn),i.anisotropy=4,i}const vl=new Map;function Wi(o,t){return vl.has(o)||vl.set(o,t()),vl.get(o)}function fa(){return Wi("floor",()=>{const{canvas:o,ctx:t}=Gi(512,512);t.fillStyle="#8a5f3a",t.fillRect(0,0,512,512);const e=512/8;for(let n=0;n<8;n++){const i=n*e,s=.82+Math.abs(Math.sin(n*12.9898)*.25);t.fillStyle=`rgb(${Math.round(138*s)}, ${Math.round(95*s)}, ${Math.round(58*s)})`,t.fillRect(0,i+2,512,e-4),t.fillStyle="rgba(49, 31, 19, 0.55)",t.fillRect(0,i,512,3),t.fillRect(0,i+e-1.5,512,1.5);const r=n%2?150:340;t.fillRect(r,i,2.5,e),t.fillRect((r+256)%512,i,1.5,e),t.strokeStyle="rgba(68, 44, 26, 0.24)",t.lineWidth=1;for(let a=0;a<15;a++){const l=i+7+(a*37+n*53)%(e-14);t.beginPath(),t.moveTo(0,l);for(let c=0;c<=512;c+=32)t.lineTo(c,l+Math.sin((c+a*31)*.03)*1.7);t.stroke()}for(let a=0;a<2;a++){const l=(n*191+a*233)%480+16,c=i+e*.45+a*12;t.strokeStyle="rgba(58, 36, 21, 0.35)",t.beginPath(),t.ellipse(l,c,11,4.5,.2,0,Math.PI*2),t.stroke()}}for(let n=0;n<1600;n++){const i=Math.random()*512,s=Math.random()*512;t.strokeStyle=Math.random()>.5?`rgba(238, 194, 141, ${.02+Math.random()*.06})`:`rgba(50, 30, 16, ${.02+Math.random()*.07})`,t.lineWidth=.6+Math.random()*2.2,t.beginPath();const r=8+Math.random()*34;t.moveTo(i,s),t.quadraticCurveTo(i+r*.5,s+(Math.random()-.5)*2.4,i+r,s+(Math.random()-.5)*1.6),t.stroke()}return Vi(o,{repeatX:2.2,repeatY:2.2})})}function mc(){return Wi("wall",()=>{const{canvas:o,ctx:t}=Gi(512,512);t.fillStyle="#e8dcc4",t.fillRect(0,0,512,512);for(let e=0;e<2600;e++){const n=Math.random()*512,i=Math.random()*512,s=Math.random()*.05;t.fillStyle=Math.random()>.5?`rgba(255,248,228,${s})`:`rgba(120,96,66,${s})`,t.fillRect(n,i,2+Math.random()*3,2+Math.random()*3)}t.strokeStyle="rgba(154, 126, 88, 0.12)";for(let e=0;e<8;e++)t.beginPath(),t.moveTo(0,e*64+Math.random()*20),t.bezierCurveTo(160,e*64+30,330,e*64-20,512,e*64+12),t.stroke();return Vi(o,{repeatX:2,repeatY:1.4})})}function pa(){return Wi("stoneWall",()=>{const{canvas:o,ctx:t}=Gi(512,512);t.fillStyle="#6f716c",t.fillRect(0,0,512,512);const e=7,n=512/e;for(let i=0;i<e;i++){let s=i%2?-40:0;for(;s<512;){const r=55+Math.random()*55,a=.72+Math.random()*.34;t.fillStyle=`rgb(${Math.round(116*a)}, ${Math.round(116*a)}, ${Math.round(107*a)})`,t.beginPath();const l=i*n+4,c=n-8;t.roundRect(s+3,l,r-6,c,8),t.fill(),t.strokeStyle="rgba(48, 47, 42, 0.5)",t.lineWidth=2,t.stroke(),t.strokeStyle="rgba(224, 216, 197, 0.1)",t.beginPath(),t.moveTo(s+10,l+8),t.lineTo(s+r-14,l+6),t.stroke(),s+=r}}return Vi(o,{repeatX:1.8,repeatY:1.2})})}function Ao(o="#974d3d"){return Wi(`rug-${o}`,()=>{const{canvas:t,ctx:e}=Gi(512,512);e.fillStyle=o,e.fillRect(0,0,512,512),e.strokeStyle="#e6c98c",e.lineWidth=12,e.strokeRect(16,16,480,480),e.strokeStyle="rgba(48, 26, 26, 0.65)",e.lineWidth=4,e.strokeRect(32,32,448,448),e.strokeStyle="rgba(237, 210, 154, 0.85)",e.lineWidth=3,e.strokeRect(44,44,424,424),e.fillStyle="rgba(240, 218, 170, 0.8)";for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=256+Math.cos(i)*220,r=256+Math.sin(i)*220;e.save(),e.translate(s,r),e.rotate(i),e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.restore()}e.strokeStyle="rgba(240, 218, 170, 0.7)",e.lineWidth=5,e.beginPath(),e.arc(256,256,120,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(256,256,54,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(72, 38, 34, 0.65)";for(let n=0;n<8;n++){const i=n/8*Math.PI*2+.3;e.beginPath(),e.ellipse(256+Math.cos(i)*84,256+Math.sin(i)*84,13,6,i,0,Math.PI*2),e.fill()}e.fillStyle="rgba(243, 221, 173, 0.9)",e.beginPath();for(let n=0;n<10;n++){const i=n/10*Math.PI*2-Math.PI/2,s=n%2===0?44:18,r=256+Math.cos(i)*s,a=256+Math.sin(i)*s;n===0?e.moveTo(r,a):e.lineTo(r,a)}e.closePath(),e.fill();for(let n=0;n<500;n++)e.fillStyle=`rgba(30, 18, 15, ${Math.random()*.08})`,e.fillRect(Math.random()*512,Math.random()*512,2,2);for(let n=0;n<512;n+=4)e.strokeStyle=n%8===0?"rgba(255, 240, 212, 0.045)":"rgba(32, 18, 14, 0.05)",e.lineWidth=1,e.beginPath(),e.moveTo(0,n),e.lineTo(512,n+Math.sin(n*.3)*1.2),e.stroke();for(let n=0;n<512;n+=5)e.strokeStyle="rgba(28, 16, 12, 0.035)",e.lineWidth=1,e.beginPath(),e.moveTo(n,0),e.lineTo(n+Math.sin(n*.2)*1.4,512),e.stroke();for(let n=0;n<1800;n++){const i=Math.random()*512,s=Math.random()*512;e.strokeStyle=Math.random()>.5?`rgba(255, 235, 196, ${.04+Math.random()*.1})`:`rgba(40, 22, 18, ${.04+Math.random()*.1})`,e.lineWidth=.7+Math.random()*1.2;const r=2+Math.random()*7;e.beginPath(),e.moveTo(i,s),e.lineTo(i+(Math.random()-.5)*2,s+r),e.stroke()}return Vi(t)})}function zu(){return Wi("quilt",()=>{const{canvas:o,ctx:t}=Gi(512,512),e=["#a85c50","#d8b071","#7e9c7b","#d9d2b8","#8a6d9b","#c38763"],n=4,i=4,s=512/n;for(let r=0;r<i;r++)for(let a=0;a<n;a++){const l=e[(r*n+a+r)%e.length];t.fillStyle=l,t.fillRect(a*s,r*s,s,s),t.strokeStyle="rgba(246, 236, 208, 0.6)",t.lineWidth=3,t.setLineDash([7,7]),t.strokeRect(a*s+8,r*s+8,s-16,s-16),t.setLineDash([]),t.fillStyle="rgba(255, 246, 220, 0.45)";for(let c=0;c<5;c++){const h=a*s+20+Math.random()*(s-40),u=r*s+20+Math.random()*(s-40);t.beginPath(),t.arc(h,u,2.2,0,Math.PI*2),t.fill()}}t.strokeStyle="rgba(70, 44, 34, 0.25)";for(let r=0;r<60;r++)t.beginPath(),t.moveTo(Math.random()*512,Math.random()*512),t.lineTo(Math.random()*512,Math.random()*512),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle=r%6===0?"rgba(255, 249, 228, 0.06)":"rgba(52, 34, 26, 0.045)",t.lineWidth=.8,t.beginPath(),t.moveTo(0,r),t.lineTo(512,r+Math.sin(r*.18)*.8),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle="rgba(46, 30, 24, 0.035)",t.lineWidth=.7,t.beginPath(),t.moveTo(r,0),t.lineTo(r+Math.sin(r*.21)*.6,512),t.stroke();for(let r=0;r<700;r++){const a=Math.random()*512,l=Math.random()*512;t.fillStyle=Math.random()>.5?"rgba(255, 248, 226, 0.1)":"rgba(54, 36, 28, 0.08)",t.fillRect(a,l,1+Math.random()*2,1+Math.random()*2)}return Vi(o)})}function $v(){return Wi("starChart",()=>{const{canvas:o,ctx:t}=Gi(512,512),e=t.createRadialGradient(256,256,20,256,256,320);e.addColorStop(0,"#223452"),e.addColorStop(1,"#101a2e"),t.fillStyle=e,t.fillRect(0,0,512,512),t.strokeStyle="rgba(154, 188, 218, 0.14)",t.lineWidth=1;for(let s=0;s<12;s++)t.beginPath(),t.arc(256,256,30+s*19,0,Math.PI*2),t.stroke();const n=[];for(let s=0;s<70;s++)n.push({x:20+Math.random()*472,y:20+Math.random()*472,r:Math.random()*1.8+.5});const i=[[0,12,24,35,41],[3,9,17,28,33],[50,58,63,59,47]];t.strokeStyle="rgba(214, 229, 255, 0.4)";for(const s of i)t.beginPath(),s.forEach((r,a)=>{const l=n[r];a===0?t.moveTo(l.x,l.y):t.lineTo(l.x,l.y)}),t.stroke();for(const s of n)t.fillStyle="rgba(240, 246, 255, 0.9)",t.beginPath(),t.arc(s.x,s.y,s.r,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160, 200, 255, 0.22)",t.beginPath(),t.arc(s.x,s.y,s.r*3.2,0,Math.PI*2),t.fill();return t.strokeStyle="rgba(188, 209, 238, 0.35)",t.lineWidth=1,t.strokeRect(14,14,484,484),t.fillStyle="rgba(219, 230, 246, 0.65)",t.font="italic 16px Georgia",t.fillText("a chart of small heavens",30,490),Vi(o)})}function zd(){return Wi("painting",()=>{const{canvas:o,ctx:t}=Gi(320,240),e=t.createLinearGradient(0,0,0,240);e.addColorStop(0,"#9dbfd3"),e.addColorStop(.6,"#f2d3a1"),e.addColorStop(1,"#b6945d"),t.fillStyle=e,t.fillRect(0,0,320,240),t.fillStyle="#e8c386",t.beginPath(),t.arc(240,70,28,0,Math.PI*2),t.fill();const n=[["#6d835a",130],["#566c49",155],["#3f5236",180]];for(const[i,s]of n)t.fillStyle=i,t.beginPath(),t.moveTo(0,240),t.lineTo(0,s),t.quadraticCurveTo(70,s-30,150,s+4),t.quadraticCurveTo(235,s+35,320,s-8),t.lineTo(320,240),t.closePath(),t.fill();t.fillStyle="#3b4a31",t.beginPath(),t.arc(98,145,34,0,Math.PI*2),t.fill(),t.fillRect(95,155,6,34),t.fillStyle="rgba(243, 231, 202, 0.65)";for(let i=0;i<40;i++)t.fillRect(Math.random()*320,40+Math.random()*160,1.5,4);return t.strokeStyle="rgba(64, 48, 29, 0.3)",t.lineWidth=2,t.strokeRect(2,2,316,236),Vi(o)})}function Zv(){return Wi("tile",()=>{const{canvas:o,ctx:t}=Gi(512,512);t.fillStyle="#514f4a",t.fillRect(0,0,512,512);const e=128;for(let n=0;n<4;n++)for(let i=0;i<4;i++){const s=.8+Math.random()*.3;t.fillStyle=`rgb(${Math.round(100*s)}, ${Math.round(101*s)}, ${Math.round(95*s)})`,t.beginPath(),t.roundRect(i*e+4,n*e+4,e-8,e-8,5),t.fill(),t.strokeStyle="rgba(230, 224, 208, 0.08)",t.strokeRect(i*e+12,n*e+12,e-24,e-24);for(let r=0;r<6;r++)t.strokeStyle="rgba(36, 35, 32, 0.18)",t.beginPath(),t.moveTo(i*e+15+Math.random()*90,n*e+15),t.lineTo(i*e+15+Math.random()*90,n*e+e-15),t.stroke()}return Vi(o,{repeatX:1.6,repeatY:1.6})})}function kc(){return Wi("glow",()=>{const{canvas:o,ctx:t}=Gi(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,240,200,0.85)"),e.addColorStop(.7,"rgba(255,200,120,0.25)"),e.addColorStop(1,"rgba(255,190,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Vi(o)})}function pt(o,t={}){return new Et({color:o,roughness:.88,metalness:0,...t})}function dt(o,t,e,n,i,s,r,a,l={}){const c=new U(new _e(t,e,n),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function Dt(o,t,e,n,i,s,r,a,l={}){const c=new U(new Pt(t,e,n,l.segments||14,1,l.openEnded||!1),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function ue(o,t,e,n,i,s,r={}){const a=new U(new pe(t,r.widthSegments||16,r.heightSegments||12),e);return a.position.set(n,i,s),a.scale.set(r.sx||1,r.sy||1,r.sz||1),a.castShadow=r.castShadow!==!1,a.receiveShadow=r.receiveShadow!==!1,o.add(a),a}function be(o,t,e,n,i,s,r,a={}){const l=new U(new tn(t,e,a.radialSegments||8,a.tubularSegments||24),n);return l.position.set(i,s,r),l.rotation.set(a.rx||0,a.ry||0,a.rz||0),l.castShadow=a.castShadow!==!1,l.receiveShadow=a.receiveShadow!==!1,o.add(l),l}const jv=new Ce({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});function An(o,{id:t,x:e,y:n,z:i,radius:s=.4,title:r,subtitle:a,label:l,actionId:c}){const h=new U(new pe(s,8,6),jv);return h.position.set(e,n,i),h.userData.hotspot={id:t,title:r,subtitle:a,label:l,actionId:c||t},h.renderOrder=0,o.add(h),h}function Kv(o,t,e=.03){const n=o/2,i=new Cn;i.moveTo(-n,0),i.lineTo(n,0),i.lineTo(n,t-n),i.absarc(0,t-n,n,0,Math.PI,!1),i.lineTo(-n,0);const s=new hi(i,{depth:e,bevelEnabled:!1,curveSegments:18});s.translate(0,-t/2,-e/2);const r=s.attributes.position,a=s.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/o+.5,r.getY(l)/t+.5);return a.needsUpdate=!0,s}function Jv(o,t,e,n,i=.03){const s=o/2,r=e/2,a=(o-e)/2,l=new Cn;l.moveTo(-s,0),l.lineTo(s,0),l.lineTo(s,t-s),l.absarc(0,t-s,s,0,Math.PI,!1),l.lineTo(-s,0);const c=new Is,h=a;c.moveTo(-r,h),c.lineTo(r,h),c.lineTo(r,h+n-r),c.absarc(0,h+n-r,r,0,Math.PI,!1),c.lineTo(-r,h),l.holes.push(c);const u=new hi(l,{depth:i,bevelEnabled:!1,curveSegments:20});return u.translate(0,-t/2,-i/2),u}function Fd({width:o=1.25,height:t=1.9,glassMaterial:e,frameMaterial:n,depth:i=.08}){const s=new nt,r=new U(Jv(o+.16,t+.16,o,t,Math.max(.14,i)),n);r.position.z=-.085,r.castShadow=!0,s.add(r);const a=new U(Kv(o,t,.02),e);a.position.z=.018,a.receiveShadow=!0,s.add(a);const l=new U(new _e(.045,t*.9,.04),n);l.position.set(0,-.03,.05),s.add(l);const c=new U(new _e(o*.92,.045,.04),n);c.position.set(0,.06,.05),s.add(c);const h=new U(new _e(o+.28,.08,.24),n);return h.position.set(0,-t/2-.06,.04),h.castShadow=!0,s.add(h),{group:s,glass:a}}function Bc(o,{x:t=0,y:e=0,z:n=0,scale:i=1,light:s=!0,lightColor:r="#ff9c4a",intensity:a=2.2}={}){const l=new nt;l.position.set(t,e,n),o.add(l);const c=[{color:"#ffdd9a",h:.34,r:.1,opacity:.95},{color:"#ffac4d",h:.44,r:.13,opacity:.8},{color:"#e8622e",h:.52,r:.17,opacity:.55}],h=[];for(const f of c){const g=new U(new We(f.r,f.h,7),new Ce({color:f.color,transparent:!0,opacity:f.opacity,blending:De,depthWrite:!1,toneMapped:!1}));g.position.y=f.h/2,l.add(g),h.push(g)}l.scale.setScalar(i);let u=null;s&&(u=new Vn(r,a,5.5,2),u.position.set(0,.35*i,0),l.add(u));function d(f,g=1){const v=.85+Math.sin(f*9.1)*.09+Math.sin(f*17.3+1.7)*.06;for(let p=0;p<h.length;p++){const m=h[p],x=Math.sin(f*(7+p*2.3)+p*2.1)*.08;m.scale.set(.9+x*.3+(g-1)*.16,v*(1+p*.07)*g,.9+x*.3),m.rotation.z=Math.sin(f*4.3+p)*.08,m.rotation.x=Math.cos(f*3.7+p*1.3)*.07}u&&(u.intensity=a*v*g)}return{group:l,update:d,light:u,flames:h}}function Nd(o,{x:t=0,y:e=0,z:n=0,count:i=10,color:s="#eee7db",size:r=.34,rise:a=1.25,spread:l=.2,speed:c=.22,opacity:h=.24}={}){const u=new nt;u.position.set(t,e,n),o.add(u);const d=[];for(let g=0;g<i;g++){const v=new Rn({map:kc(),color:s,transparent:!0,opacity:0,depthWrite:!1,blending:ci}),p=new vn(v);p.userData.phase=g/i*.9+Math.random()*.1,p.userData.speed=c*(.8+Math.random()*.4),p.userData.sway=.15+Math.random()*.2,p.userData.phase2=Math.random()*_t,u.add(p),d.push(p)}function f(g,v=1){for(const p of d){const m=(g*p.userData.speed+p.userData.phase)%1,x=p.userData.sway;p.position.set(Math.sin(g*.7+p.userData.phase2)*x*(.3+m)+(p.userData.phase2-Math.PI)*.02,m*a,Math.cos(g*.53+p.userData.phase2)*x*.4);const y=r*(.35+m*1.65);p.scale.setScalar(y),p.material.opacity=Math.sin(Math.PI*Math.min(1,m*1.08))*h*v,p.material.rotation=g*.12+p.userData.phase2}}return{group:u,update:f}}function Ps(o,t="48px Georgia"){const e=`glyph:${o}:${t}`;if(Ps.cache.has(e))return Ps.cache.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.clearRect(0,0,128,128),i.font=t,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffffff",i.shadowColor="rgba(255, 235, 190, 0.85)",i.shadowBlur=12,i.fillText(o,64,68);const s=new us(n);return s.colorSpace=Qe,Ps.cache.set(e,s),s}Ps.cache=new Map;function Od(o,{glyphs:t=["♪","♫"],color:e="#ffe2a2",count:n=7,origin:i=new _,rise:s=1.7,radius:r=.5,speed:a=.35,size:l=.22}={}){const c=new nt;c.position.copy(i),o.add(c);const h=[];for(let d=0;d<n;d++){const f=new Rn({map:Ps(t[d%t.length]),color:e,transparent:!0,opacity:0,depthWrite:!1,blending:De,toneMapped:!1}),g=new vn(f);g.userData.phase=d/n+Math.random()*.08,g.userData.angle=Math.random()*_t,g.userData.radius=r*(.4+Math.random()*.8),g.userData.speed=a*(.8+Math.random()*.5),c.add(g),h.push(g)}function u(d,f=1){for(const g of h){const v=(d*g.userData.speed+g.userData.phase)%1,p=g.userData.angle+v*2.4;g.position.set(Math.cos(p)*g.userData.radius*(.7+v*.7),v*s,Math.sin(p)*g.userData.radius*.55),g.scale.setScalar(l*(.7+v*.8)),g.material.opacity=Math.sin(Math.PI*Math.min(1,v*1.05))*f,g.material.rotation=Math.sin(d*1.2+g.userData.angle)*.15}}return{group:c,update:u}}function Qv(o){const t=new nt;o.add(t);const e=pt("#c98248",{roughness:.95}),n=pt("#e3b37a",{roughness:.95}),i=pt("#5c3a28",{roughness:.9}),s=ue(t,.23,e,0,.16,0,{sx:1.25,sy:.82,sz:.95});ue(t,.16,n,.02,.1,.13,{sx:1.1,sy:.55,sz:.5});const r=new nt;r.position.set(.19,.28,.12),t.add(r),ue(r,.14,e,0,0,0,{sx:1,sy:.92,sz:.94}),ue(r,.08,n,.025,-.035,.09,{sy:.8,sz:.65});for(const f of[-1,1]){const g=new U(new We(.055,.11,4),e);g.position.set(.13*f,.12,-.02),g.rotation.z=-.22*f,r.add(g);const v=new U(new We(.028,.06,4),n);v.position.set(.13*f,.12,.006),v.rotation.z=-.22*f,r.add(v);const p=dt(r,.035,.012,.01,i,.085*f,.02,.13,{castShadow:!1});p.rotation.z=.25*f;for(let m=0;m<2;m++){const x=new U(new Pt(.0025,.0025,.16,3),i);x.position.set(.11*f,-.025+m*.025,.12),x.rotation.z=Math.PI/2+f*(m?.2:-.2),x.rotation.y=.4*f,r.add(x)}}const a=new Ic([new _(-.22,.12,.02),new _(-.38,.1,.12),new _(-.44,.2,.26),new _(-.32,.32,.32)]),l=new U(new Eo(a,12,.035,5,!1),e);l.castShadow=!0,t.add(l);for(let f=0;f<4;f++){const g=ue(t,.05,n,.24+f%2*.1,.035,-.12+Math.floor(f/2)*.22,{sx:1.5,sy:.55,sz:.9});g.castShadow=!0}const c=Od(t,{glyphs:["♥"],color:"#ff9db0",count:5,origin:new _(.1,.3,.1),rise:.9,radius:.35,speed:.33,size:.15}),h={pet:-1,stretch:0};function u(){h.pet=0,h.stretch=0}function d(f,g){const v=1+Math.sin(f*1.3)*.025;if(s.scale.set(1.25*v,.82*v,.95),l.rotation.y=Math.sin(f*.8)*.12,r.rotation.x=Math.sin(f*.35)*.05,h.pet>=0){h.pet+=g;const p=ee(h.pet/1.9,0,1),m=Math.sin(ee(p*5,0,Math.PI))*.05;t.position.y=m,r.rotation.z=Math.sin(f*10)*.12*(1-p),c.update(f*1.8,Math.sin(Math.PI*p)),p>=1&&(h.pet=-1)}else t.position.y=0,r.rotation.z=0,c.update(f,0)}return{group:t,update:d,trigger:u,state:h}}function Hc(o,{warm:t="#ffbd7c",intensity:e=2.2,windowColor:n="#ffd9a3",windowIntensity:i=.7}={}){const s=new wd("#ffe4c4","#40342c",.62);o.add(s);const r=new bd("#ffe9cf",.28);o.add(r);const a=new Vn(t,e,13,2);a.position.set(0,2.75,1.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.0015,a.shadow.normalBias=.03,a.shadow.camera.far=12,o.add(a);const l=new Vn(n,i,8,2);l.position.set(0,2,-2.2),o.add(l);const c=new Vn("#ffd7a8",4.2,12,2);return c.position.set(0,2.15,3.2),o.add(c),{hemi:s,ambient:r,main:a,windowLight:l,fill:c}}function Fu({count:o=100,width:t=2.5,height:e=1.8,z:n=0,color:i="#dbe9ff",seed:s=1}={}){const r=(()=>{let p=s;return()=>(p=p*16807%2147483647,(p-1)/2147483646)})(),a=new nt,l=new Float32Array(o*3);for(let p=0;p<o;p++)l[p*3]=(r()-.5)*t,l[p*3+1]=(r()-.5)*e,l[p*3+2]=n+(r()-.5)*.1;const c=new ce;c.setAttribute("position",new we(l,3));const h=new mo({color:i,size:.035,transparent:!0,opacity:0,depthWrite:!1,blending:De,map:kc(),sizeAttenuation:!0,toneMapped:!1}),u=new Bi(c,h);a.add(u);const d=new ra({color:"#9dc4ff",transparent:!0,opacity:0,blending:De,depthWrite:!1,toneMapped:!1}),f=new nt,g=[[0,7,15,24,32],[4,12,21,27,38],[55,64,72,81,90]];for(const p of g){const m=[];for(let y=0;y<p.length-1;y++){const w=p[y]%o,E=p[y+1]%o;m.push(l[w*3],l[w*3+1],l[w*3+2]),m.push(l[E*3],l[E*3+1],l[E*3+2])}const x=new ce;x.setAttribute("position",new It(m,3)),f.add(new ld(x,d.clone()))}a.add(f);function v(p){h.opacity=p;for(const m of f.children)m.material.opacity=p*.65;a.visible=p>.005}return v(0),{group:a,points:u,lines:f,setOpacity:v,material:h}}function tx(o={}){const t=new ga;t.fog=new Co("#261d17",.026);const e=pt("#d9c4a7",{map:xn("#7d5638","#523522"),bumpMap:xn("#7d5638","#523522"),bumpScale:.02,roughness:.9}),n=pt("#e2d3bd",{map:xn("#4b3320","#2b1a0e"),bumpMap:xn("#4b3320","#2b1a0e"),bumpScale:.02,roughness:.92}),i=pt("#ffffff",{map:fa(),bumpMap:fa(),bumpScale:.012,roughness:.86}),s=pt("#ffffff",{map:mc(),roughness:.97}),r=pt("#d7bf99",{roughness:.98}),a=pt("#d8cec0",{map:pa(),roughness:.95}),l=pt("#8a6a45",{roughness:.9}),c=pt("#3b3833",{roughness:.5,metalness:.55}),h=pt("#bd9552",{roughness:.36,metalness:.6}),u=pt("#b56e42",{roughness:.4,metalness:.5}),d=pt("#efe2c9",{roughness:.9}),f=pt("#ffffff",{map:pc("#f1e6d0","#d8c9ad"),roughness:1}),g=dt(t,7.2,.24,6.2,i,0,-.12,0,{receiveShadow:!0});g.receiveShadow=!0,dt(t,7.2,3.3,.25,s,0,1.65,-3.1),dt(t,.25,3.3,6.2,s,-3.6,1.65,0);const v=-.55,p=.705,m=.98,x=v-p,y=v+p;dt(t,.25,3.3,x+3.1,s,3.6,1.65,(-3.1+x)/2),dt(t,.25,3.3,3.1-y,s,3.6,1.65,(3.1+y)/2),dt(t,.25,.97,p*2,s,3.6,.485,v),dt(t,.25,.37,p*2,s,3.6,3.115,v);{const L=new Cn;L.moveTo(-p,-m),L.lineTo(p,-m),L.lineTo(p,m),L.lineTo(-p,m),L.closePath();const B=p*2,xt=m*2,st=B/2,ot=new Is;ot.moveTo(-st,-xt/2),ot.lineTo(st,-xt/2),ot.lineTo(st,xt/2-st),ot.absarc(0,xt/2-st,st,0,Math.PI,!1),ot.lineTo(-st,-xt/2),L.holes.push(ot);const Bt=new hi(L,{depth:.02,bevelEnabled:!1,curveSegments:20}),Qt=new U(Bt,s);Qt.rotation.y=-Math.PI/2,Qt.position.set(3.7,1.95,v),Qt.receiveShadow=!0,t.add(Qt)}dt(t,7.2,.18,6.2,r,0,3.4,0);for(const L of[-3.55,-1.9,.1,2,3.55])dt(t,.16,3.26,.18,n,L,1.63,-2.96);dt(t,7.1,.2,.22,n,0,2.62,-2.96),dt(t,7.1,.16,.22,n,0,.16,-2.94);for(const L of[-2.4,-.65,1.15,2.75])dt(t,.15,3.28,.16,n,-3.47,1.64,L),(L<x||L>y)&&dt(t,.15,3.28,.16,n,3.47,1.64,L);dt(t,.2,.22,6,n,-3.46,2.65,0),dt(t,.2,.22,x+3,n,3.46,2.65,(-3+x)/2),dt(t,.2,.22,3-y,n,3.46,2.65,(3+y)/2);for(const L of[-1.55,.4,2.2])dt(t,7.02,.17,.2,n,0,3.24,L);dt(t,.18,.16,5.8,n,0,3.16,0),dt(t,7.02,.08,.08,l,0,.05,-2.98);const w=new nt;t.add(w),dt(w,2.4,.18,.95,a,-1.45,.09,-2.55),dt(w,.42,1.32,.6,a,-2.44,.75,-2.72),dt(w,.42,1.32,.6,a,-.46,.75,-2.72),dt(w,2.4,.38,.62,a,-1.45,1.48,-2.72),dt(w,2.1,1.7,.52,a,-1.45,2.53,-2.8),dt(w,1.18,.92,.16,pt("#171310",{roughness:1}),-1.45,.5,-2.96),dt(w,1.86,.1,.68,n,-1.45,1.7,-2.6),dt(w,.1,1.1,.7,n,-2.2,.55,-2.6),dt(w,.1,1.1,.7,n,-.7,.55,-2.6);for(let L=0;L<5;L++){const B=Dt(w,.07,.08+Math.random()*.02,.65,e,-1.45+(Math.random()-.5)*.2,.2+L*.045,-2.42+L%2*.08,{rx:Math.PI/2,rz:Math.PI/2,segments:7});B.rotation.z=Math.PI/2}for(let L=0;L<5;L++)dt(w,.02,.44,.02,c,-1.8+L*.17,.38,-2.32);const E=Bc(w,{x:-1.45,y:.16,z:-2.45,scale:1.35,intensity:2.5});dt(w,.08,.08,1.1,c,-1.45,1.68,-2.55,{rz:0}),Dt(w,.012,.012,.44,c,-1.45,1.44,-2.15);const T=new nt;T.position.set(-1.45,1.13,-2.15),w.add(T),ue(T,.23,u,0,0,0,{sy:.88,sz:1.05}),Dt(T,.21,.23,.06,u,0,.1,0,{segments:18}),Dt(T,.05,.06,.1,u,0,.16,0);const P=Dt(T,.035,.055,.32,u,.24,.06,0,{rz:-.9,segments:8});P.rotation.z=-1.05,be(T,.2,.018,c,0,.23,0,{rx:Math.PI/2,rz:0,tubularSegments:20}),ue(T,.035,h,0,.23,0);const R=Nd(T,{x:.28,y:.1,z:.02,count:9,size:.27,rise:1.1,speed:.28,opacity:.2,color:"#f2ebdf"}),S=An(T,{id:"kettle",x:0,y:.03,z:0,radius:.33,title:"The copper kettle",subtitle:"Still warm from this morning.",label:"Put the kettle on"});Dt(w,.055,.06,.13,h,-2.05,1.8,-2.56),Dt(w,.05,.055,.22,pt("#6d8b79",{roughness:.85}),-1.92,1.85,-2.55);const M=new nt;M.position.set(-2.45,1.76,-2.5),w.add(M),Dt(M,.045,.05,.17,d,0,.085,0);const I=new U(new We(.025,.075,6),new Ce({color:"#ffd88f",transparent:!0,opacity:.95,blending:De,depthWrite:!1,toneMapped:!1}));I.position.y=.21,M.add(I);const F=new Vn("#ffb562",.4,3,2);F.position.set(-2.45,2.05,-2.45),w.add(F);for(let L=0;L<3;L++)ue(w,.05,pt(["#8c5d3d","#6e4a34","#b07949"][L],{roughness:1}),-1.05+L*.12,1.8,-2.55);const N=new nt;N.position.set(-1.45,2.16,-3.02),w.add(N),Dt(N,.2,.2,.055,d,0,0,0,{rx:Math.PI/2,segments:24}),be(N,.2,.025,n,0,0,.02,{rx:0,ry:0,rz:0});for(let L=0;L<12;L++){const B=L/12*Math.PI*2;dt(N,.012,.035,.012,n,Math.cos(B)*.15,Math.sin(B)*.15,.045,{rz:-B})}dt(N,.018,.1,.012,n,0,.03,.055,{rz:.5}),dt(N,.014,.14,.012,n,0,.05,.058,{rz:0});const W=new nt;W.position.set(3.46,1.95,-.55),W.rotation.y=-Math.PI/2,t.add(W);const X=new Et({color:"#e9f6f1",transparent:!0,opacity:.11,roughness:.08,metalness:.04,emissive:new O("#cfe7e3"),emissiveIntensity:.03,depthWrite:!1,side:he}),$=Fd({width:1.25,height:1.8,glassMaterial:X,frameMaterial:n,depth:.1});W.add($.group);const K=pt("#ffffff",{map:pc("#c58c62","#9a6848"),roughness:1,side:he});for(const L of[-1,1]){const B=dt(W,.34,2.15,.08,K,L*.73,.02,.16);B.rotation.z=L*.05,be(W,.05,.018,h,L*.76,-.12,.2,{rx:Math.PI/2})}Dt(W,.022,.022,1.75,n,0,1.08,.13,{rz:Math.PI/2}),Dt(W,.07,.1,.17,pt("#b46c4f",{roughness:.9}),.45,-.98,.06);const k=new nt;k.position.set(.45,-.9,.1),W.add(k);for(let L=0;L<5;L++){const B=ue(k,.08,pt("#57784f",{roughness:.95}),Math.cos(L*2.2)*.06,.08+L*.015,Math.sin(L*2.2)*.06,{sx:1.4,sy:.55,sz:.8});B.rotation.z=.4}const ut=An(W,{id:"window",x:0,y:0,z:.2,radius:.75,title:"The little window",subtitle:"The island keeps drifting by.",label:"Look outside"}),ct=new nt;ct.position.set(-2.35,0,-1.18),t.add(ct),dt(ct,2,.22,1.5,n,0,.3,0),dt(ct,.14,1.05,1.62,n,-1.04,.6,0),dt(ct,1.78,.27,1.32,f,0,.51,0),dt(ct,1.5,.08,1.35,pt("#ffffff",{map:zu(),bumpMap:zu(),bumpScale:.012,roughness:1}),.13,.68,0),dt(ct,.2,.16,1.24,f,-.77,.68,0);for(const L of[-.32,.32])dt(ct,.48,.15,.5,f,-.53,.78,L,{ry:.02});dt(ct,2.06,.09,1.58,n,0,.19,0),dt(ct,.75,.05,1.44,pt("#ffffff",{map:vo("#ba6c58","#94513f"),roughness:1}),.62,.72,0),be(ct,.11,.015,n,-1.04,1.1,0,{rx:0,ry:Math.PI/2,rz:0,tubularSegments:18});const ht=new nt;ht.position.set(-3.28,2.35,-.4),t.add(ht),be(ht,.21,.014,n,0,0,0,{ry:Math.PI/2,rx:0}),be(ht,.13,.008,h,0,0,0,{ry:Math.PI/2,rx:0});for(let L=0;L<7;L++){const B=L/7*Math.PI*2;dt(ht,.02,.17,.02,d,Math.cos(B)*.17,Math.sin(B)*.17-.07,.02,{rz:B+.2})}const Ht=An(ct,{id:"bed",x:0,y:.75,z:0,radius:.8,title:"A quilted nest",subtitle:"Smells of lavender and woodsmoke.",label:"Rest a moment"}),Lt=new U(new fn(1,48),new Et({map:Ao(),bumpMap:Ao(),bumpScale:.014,roughness:1,side:he,polygonOffset:!0,polygonOffsetFactor:-1}));Lt.rotation.x=-Math.PI/2,Lt.scale.set(2,1.32,1),Lt.position.set(.55,.015,.1),Lt.receiveShadow=!0,t.add(Lt);const Wt=new nt;Wt.position.set(.5,0,-1.42),Wt.rotation.y=.62,t.add(Wt);const jt=pt("#ffffff",{map:vo("#8b5541","#6e4030"),roughness:1}),it=pt("#ffffff",{map:vo("#b3735a","#8f5743"),roughness:1});dt(Wt,.95,.24,.85,jt,0,.35,0),dt(Wt,.82,.12,.72,it,0,.5,.02),dt(Wt,.95,.85,.22,jt,0,.8,-.37,{rx:-.13}),dt(Wt,.92,.13,.2,it,0,.78,-.24,{rx:-.13});for(const L of[-1,1])dt(Wt,.18,.42,.82,jt,L*.5,.55,.02),dt(Wt,.19,.08,.76,it,L*.5,.77,.02),dt(Wt,.08,.2,.08,n,L*.37,.1,.28),dt(Wt,.08,.2,.08,n,L*.37,.1,-.28);dt(Wt,1.2,.05,.95,pt("#6e8b78",{roughness:1}),-.04,.57,.16,{ry:.15});const lt=Qv(Wt);lt.group.position.set(-.04,.56,.15),lt.group.rotation.y=-.5,lt.group.scale.setScalar(.92);const bt=An(Wt,{id:"cat",x:-.02,y:.78,z:.15,radius:.36,title:"Marmalade",subtitle:"A cat with nowhere to be.",label:"Pet the cat"}),Tt=new nt;Tt.position.set(1.55,0,.9),t.add(Tt),Dt(Tt,.68,.68,.07,e,0,.79,0,{segments:24}),Dt(Tt,.09,.12,.72,n,0,.4,0),Dt(Tt,.38,.44,.05,n,0,.045,0,{segments:16}),Dt(Tt,.5,.5,.012,d,0,.833,0,{segments:24});const Mt=new nt;Mt.position.set(1.32,.89,.82),t.add(Mt),ue(Mt,.12,pt("#7f9b90",{roughness:.5}),0,.06,0,{sy:.78}),Dt(Mt,.04,.05,.09,pt("#7f9b90",{roughness:.5}),.1,.09,0,{rz:-.7}),be(Mt,.06,.012,pt("#7f9b90",{roughness:.5}),-.11,.08,0,{rx:0,rz:0});const Ut=new nt;Ut.position.set(1.82,.87,1.13),t.add(Ut),Dt(Ut,.05,.042,.09,d,0,.045,0,{segments:12}),be(Ut,.032,.009,d,.055,.05,0,{rz:0,rx:0});const $t=Ut.clone();$t.position.set(1.45,.87,1.28),t.add($t),dt(Tt,.3,.025,.2,d,-.2,.86,.28,{ry:.3}),ue(Tt,.05,pt("#a87845",{roughness:1}),-.2,.9,.28,{sy:.7});const z=new nt;z.position.set(1.55,.86,.86),t.add(z),Dt(z,.04,.045,.16,d,0,.08,0);const et=new U(new We(.022,.065,7),new Ce({color:"#ffd68f",transparent:!0,opacity:.95,blending:De,depthWrite:!1,toneMapped:!1}));et.position.y=.19,z.add(et);const j=new Vn("#ffbb66",.5,3,2);j.position.y=.22,z.add(j);const q=An(z,{id:"candle",x:0,y:.15,z:0,radius:.25,title:"A squat candle",subtitle:"It has burned for years without shortening.",label:"Touch the flame"});for(const[L,B,xt]of[[.62,1.35,.4],[2.2,1.55,-.3]]){const st=new nt;st.position.set(L,0,B),st.rotation.y=xt,t.add(st),Dt(st,.2,.22,.06,it,0,.46,0,{segments:14});for(const[ot,Bt]of[[-.13,.13],[.13,.13],[-.13,-.13],[.13,-.13]])dt(st,.035,.46,.035,n,ot,.23,Bt)}Dt(t,.012,.012,.62,c,1.55,2.96,.9);const Z=new nt;Z.position.set(1.55,2.56,.9),t.add(Z),be(Z,.2,.02,c,0,0,0,{rx:Math.PI/2,rz:0}),ue(Z,.13,pt("#ffdc9d",{emissive:new O("#ffae57"),emissiveIntensity:1.5,roughness:.4}),0,-.14,0),Dt(Z,.02,.1,.13,u,0,.03,0);const yt=new Vn("#ffbe74",1.1,5.5,2);yt.position.set(1.55,2.35,.9),t.add(yt),dt(t,.6,.07,.6,e,1.55,2.72,.9);const rt=new nt;rt.position.set(1.55,0,-2.92),t.add(rt),dt(rt,2.6,.08,.32,e,0,1.62,0),dt(rt,2.6,.08,.32,e,0,2.25,0);for(const L of[-1.15,.1,1.15])dt(rt,.07,.5,.25,n,L,1.86,0);const wt=["#8c5a4a","#5f7d6a","#b28b4f","#6b6b8c","#a8743f","#7d5b70"];for(let L=0;L<10;L++){const B=.22+Math.random()*.12;dt(rt,.07+Math.random()*.035,B,.2,pt(wt[L%wt.length],{roughness:.9}),-1.1+L*.115,1.66+B/2,.02,{rz:L===5?-.12:0})}for(let L=0;L<3;L++){const B=new nt;B.position.set(-.2+L*.38,2.3,.01),rt.add(B),Dt(B,.08,.085,.19,pt("#a8c4b0",{roughness:.15,transparent:!0,opacity:.45}),0,.095,0,{segments:14}),Dt(B,.09,.09,.035,h,0,.21,0),ue(B,.055,pt(["#cf9b5e","#8fa86c","#a4b68b"][L],{roughness:1}),0,.07,0,{sy:.75})}Dt(rt,.08,.1,.14,pt("#9a6b4e",{roughness:.9}),.85,1.72,.02);for(let L=0;L<4;L++)ue(rt,.09,pt("#5f7c50",{roughness:.95}),.85+Math.cos(L*2.1)*.08,1.9+L*.035,.02+Math.sin(L*2.1)*.06,{sx:1.3,sy:.4,sz:.8});const zt=new nt;zt.position.set(2.35,2.72,-3),t.add(zt),dt(zt,.82,.62,.06,n,0,0,0);const Jt=new U(new Hn(.72,.52),new Et({map:zd(),roughness:.85}));Jt.position.z=.035,zt.add(Jt);const D=An(zt,{id:"painting",x:0,y:0,z:.1,radius:.38,title:"A small painting",subtitle:"The island, from a little farther away.",label:"Study the painting"});Dt(t,.22,.18,.24,pt("#b99a6e",{roughness:1}),2.75,.12,2.35,{segments:12}),be(t,.18,.022,n,2.75,.24,2.35,{rx:Math.PI/2});for(const[L,B,xt]of[[-2.5,2.3,.25],[-2.2,2.36,-.1]]){const st=new nt;st.position.set(L,0,B),st.rotation.y=xt,t.add(st),dt(st,.15,.34,.17,n,0,.17,0),dt(st,.15,.12,.34,n,0,.06,.09),be(st,.07,.015,pt("#8a6a45",{roughness:1}),0,.33,0,{rx:Math.PI/2})}dt(t,1.1,.025,.6,pt("#a9885f",{roughness:1}),.35,.015,2.72);const b=pt("#5f7a4e",{roughness:.95}),G=pt("#b85d44",{roughness:.8});for(let L=0;L<30;L++){const B=-3.1+L/29*6.2,xt=-1.55+Math.sin(L*.9)*.28,st=ue(t,.055,b,B,3.1+Math.sin(L*1.7)*.04,xt,{sx:1.7,sy:.4,sz:.7,castShadow:!1});st.rotation.z=Math.sin(L)*.8,L%4===0&&ue(t,.025,G,B,3.07,xt,{castShadow:!1})}for(let L=0;L<8;L++){const B=-2.8+L*.8,xt=new U(new pe(.026,6,5),new Ce({color:"#ffd69a",toneMapped:!1}));xt.position.set(B,2.99,-1.25+Math.sin(L*2.1)*.2),t.add(xt)}const Y=Hc(t,{warm:"#ffbd7c",intensity:2.35,windowColor:"#ffd7a0",windowIntensity:.8});Y.windowLight.position.set(2.7,2.1,-.4);let at=1,J=0,Ot=0,vt=!1,kt=0,Ft=!0,mt=1;const Ct=[{id:"kettle",label:"Put the kettle on"},{id:"fire",label:"Stoke the fire"},{id:"cat",label:"Pet the cat"},{id:"window",label:"Look outside"}],te={kettle:"The kettle begins to murmur, then sing.",fire:"The fire leans up the chimney and settles, content.",cat:"Marmalade stretches, purrs, and pretends not to notice you.",window:"The window holds a small, moving piece of the sky.",bed:"The quilt is warm. The pillow smells of summer.",candle:"The flame bends toward you, as if listening.",painting:"The island in the painting has one more tree than it should."};function Vt(L){return L==="kettle"?(Ot=4.6,at=Math.max(at,1.15)):L==="fire"?(J=4.2,at=1.65):L==="cat"?lt.trigger():L==="window"?(vt=!vt,kt=1,Y.windowLight.color.set(vt?"#a9c5ff":"#ffd7a0")):L==="candle"&&(Ft=!Ft,et.visible=Ft,j.intensity=Ft?.5:0),te[L]||"The cottage breathes quietly around you."}function At(L,B){J=Math.max(0,J-L),at+=((J>0?1.55:1)-at)*Math.min(1,L*2.4),E.update(B,at);const xt=.85+Math.sin(B*11)*.1+Math.sin(B*23.1)*.05;I.scale.set(.9,xt,.9),F.intensity=Ft?.4*xt:.1,et.scale.set(1,.85+Math.sin(B*12.3)*.12,1),et.visible=Ft,mt=Ft?.85+Math.sin(B*13.7)*.12:0,j.intensity=mt*.55,yt.intensity=1.05+Math.sin(B*1.7)*.07,Ot=Math.max(0,Ot-L);const st=Ot>0?1.1:.35;R.update(B,st);const ot=Ot>0?Math.sin(B*9)*.012:Math.sin(B*1.1)*.005;T.position.y=1.13+ot,T.rotation.z=Ot>0?Math.sin(B*15)*.025:0,lt.update(B,L),W.children.forEach((Bt,Qt)=>{Bt.isMesh&&Bt.geometry.type==="BoxGeometry"&&Bt.material===K&&(Bt.rotation.x=Math.sin(B*.7+Qt)*.02)}),kt=Math.max(0,kt-L*.55),Y.windowLight.intensity=.8+kt*1.4+Math.sin(B*1.3)*.05,A(B)}let ne=Y.main.intensity;function A(L){Y.main.intensity=ne+Math.sin(L*1.9)*.06}return{scene:t,camera:{radius:6.3,theta:.06,phi:1.31,target:new _(0,1.2,-.1)},hotspots:[S,bt,ut,Ht,q,D],allHotspots:t.children,actions:Ct,trigger:Vt,update:At,hint:"The cottage smells of tea and woodsmoke. Click the kettle, the fire, the window — or the cat.",kicker:"Hazel Cottage · inside",dispose(){}}}function qr(o,t,e,n,i,s=6){const r=new _().subVectors(e,t),a=r.length(),l=new U(new Pt(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new _(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function ex(o={}){const t=new ga;t.fog=new Co("#2a2118",.03);const e=pt("#d9c4a7",{map:xn("#7d5638","#523522"),bumpMap:xn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=pt("#e2d3bd",{map:xn("#4b3320","#2b1a0e"),bumpMap:xn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=pt("#ffffff",{map:fa(),bumpMap:fa(),bumpScale:.012,roughness:.88});pt("#ffffff",{map:mc(),roughness:.97}),pt("#ffffff",{map:pa(),roughness:.97});const s=pt("#393733",{roughness:.48,metalness:.6}),r=pt("#c39c56",{roughness:.35,metalness:.65}),a=pt("#b56e45",{roughness:.4,metalness:.5}),l=pt("#efe0c3",{roughness:.9}),c=pt("#a85c42",{roughness:.92}),h=pt("#5c7d4f",{roughness:.95}),u=pt("#789b5d",{roughness:.95}),d=Math.PI*2-1.3,f=.65,g=new U(new fn(3.5,64),i);g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new U(new Hi(3.35,3.52,64),n);v.rotation.x=-Math.PI/2,v.position.y=.01,t.add(v);const p=new U(new Pt(3.48,3.52,1.15,40,1,!0,f,d),pt("#ffffff",{map:pa(),roughness:.98,side:he}));p.position.y=.575,p.receiveShadow=!0,p.castShadow=!0,t.add(p);const m=pt("#ffffff",{map:mc(),roughness:.98,side:he}),x=.215,y=new U(new Pt(3.44,3.46,1.95,40,1,!0,f,Math.PI-x-f),m);y.position.y=2.125,y.receiveShadow=!0,t.add(y);const w=new U(new Pt(3.44,3.46,1.95,40,1,!0,Math.PI+x,f+d-Math.PI-x),m);w.position.y=2.125,w.receiveShadow=!0,t.add(w);const E=1.37,T=2.79,P=new U(new Pt(3.44,3.46,E-1.15,40,1,!0,Math.PI-x,x*2),m);P.position.y=(1.15+E)/2,P.receiveShadow=!0,t.add(P);const R=new U(new Pt(3.44,3.46,3.1-T,40,1,!0,Math.PI-x,x*2),m);R.position.y=(T+3.1)/2,R.receiveShadow=!0,t.add(R);{const A=new Cn,L=.72;A.moveTo(-L,-L),A.lineTo(L,-L),A.lineTo(L,L),A.lineTo(-L,L),A.closePath();const B=new Is;B.absarc(0,0,.7,0,Math.PI*2,!0),A.holes.push(B);const xt=new hi(A,{depth:.02,bevelEnabled:!1,curveSegments:24}),st=new U(xt,m);st.position.set(0,2.08,-3.44),st.receiveShadow=!0,t.add(st)}const S=new U(new Pt(3.5,3.5,.14,40,1,!0,f,d),e);S.position.y=1.16,t.add(S);const M=new U(new Pt(3.52,3.52,.12,40,1,!0,f,d),n);M.position.y=3.06,t.add(M);const I=new U(new We(3.8,1.7,32,1,!0),pt("#7d5c3b",{side:yn,roughness:1}));I.position.y=3.1+.85,I.receiveShadow=!0,t.add(I);const F=new nt;t.add(F);for(let A=0;A<10;A++){const L=f+.2+A/9*(d-.4),B=new _(Math.sin(L)*3.38,3.08,Math.cos(L)*3.38);qr(F,new _(0,4.48,0),B,.045,n,5)}be(F,3.32,.05,n,0,3.06,0,{rx:Math.PI/2,rz:f+.1,tubularSegments:40});for(const A of[-1,1])Dt(t,.1,.13,3.15,n,A*2.72,1.57,2.35);dt(t,5.8,.2,.22,n,0,3.12,2.35);for(const A of[-1,1])dt(t,.07,.07,1,n,A*2.3,2.93,2.05,{rx:-.55,ry:A*.65});const N=new nt;N.position.set(0,2.08,-3.33),t.add(N),be(N,.62,.075,n,0,0,0,{tubularSegments:32});const W=new Et({color:"#eaf4ff",transparent:!0,opacity:.1,roughness:.06,metalness:.05,emissive:new O("#a9c4ff"),emissiveIntensity:.03,depthWrite:!1,side:he}),X=new U(new fn(.55,36),W);X.position.z=.012,N.add(X),dt(N,.045,1.05,.035,n,0,0,.04),dt(N,1.05,.045,.035,n,0,0,.04),dt(N,1.5,.09,.3,e,0,-.68,.02);for(let A=0;A<3;A++)Dt(N,.05,.055,.11,pt(["#9c6345","#789a66","#c79d58"][A],{roughness:1}),-.34+A*.3,-.59,.06);const $=An(N,{id:"window",x:0,y:0,z:.15,radius:.66,title:"The round window",subtitle:"The pond flashes between the leaves.",label:"Look at the pond"}),K=new U(new fn(1.9,48),new Et({map:Ao("#4f7062"),bumpMap:Ao("#4f7062"),bumpScale:.014,roughness:1,side:he,polygonOffset:!0,polygonOffsetFactor:-1}));K.rotation.x=-Math.PI/2,K.scale.set(1.2,1,1),K.position.set(.2,.018,.1),K.receiveShadow=!0,t.add(K);const k=new nt;k.position.set(.15,0,-.25),t.add(k);for(let A=0;A<12;A++){const L=A/12*_t,B=ue(k,.19,pt(A%2?"#7c7a72":"#969287",{roughness:1}),Math.cos(L)*.9,.1,Math.sin(L)*.9,{sx:1.35,sy:.62,sz:1});B.rotation.y=L}Dt(k,.82,.9,.12,pt("#5a5750",{roughness:1}),0,.07,0,{segments:24});for(let A=0;A<4;A++)Dt(k,.06,.075,.85,e,0,.18+A*.04,0,{rx:Math.PI/2,rz:Math.PI/2+A*.5,segments:6});const ut=Bc(k,{x:0,y:.12,z:0,scale:1.15,intensity:2.3}),ct=new nt;ct.position.set(.15,.95,-.25),t.add(ct);const ht=new U(new pe(.52,24,16,0,_t,0,Math.PI*.62),pt("#35322e",{roughness:.55,metalness:.55,side:he}));ht.scale.y=.78,ht.castShadow=!0,ct.add(ht),be(ct,.475,.045,s,0,.29,0,{rx:Math.PI/2,tubularSegments:32});for(let A=0;A<3;A++){const L=A/3*_t+.5;qr(t,new _(.15+Math.cos(L)*.42,1.15,-.25+Math.sin(L)*.42),new _(.15+Math.cos(L)*.68,.16,-.25+Math.sin(L)*.68),.022,s,5)}const Ht=new Et({color:"#b68650",roughness:.55,emissive:new O("#6e4b24"),emissiveIntensity:.35}),Lt=new U(new fn(.43,24),Ht);Lt.rotation.x=-Math.PI/2,Lt.position.y=.285,ct.add(Lt);const Wt=[];for(let A=0;A<11;A++){const L=Math.random()*_t,B=Math.sqrt(Math.random())*.32,xt=ue(ct,.035+Math.random()*.03,pt("#e4d3a8",{roughness:.4}),Math.cos(L)*B,.29,Math.sin(L)*B,{castShadow:!1});xt.userData={phase:Math.random(),speed:.18+Math.random()*.18,x:Math.cos(L)*B,z:Math.sin(L)*B,size:.7+Math.random()*.6},Wt.push(xt)}for(let A=0;A<8;A++){const L=Math.random()*_t,B=Math.random()*.28;ue(ct,.024,pt(A%2?"#8f9a5e":"#d79251",{roughness:1}),Math.cos(L)*B,.3,Math.sin(L)*B,{sy:.35,castShadow:!1})}const jt=new nt;jt.position.set(0,.25,0),ct.add(jt);const it=new nt;jt.add(it),Dt(it,.018,.018,1,n,.28,.38,0,{rz:-.55}),ue(it,.09,s,.52,.12,0,{sy:.45});const lt=Nd(ct,{x:0,y:.32,z:0,count:12,color:"#f4ecdc",size:.35,rise:1.35,speed:.2,opacity:.24}),bt=An(ct,{id:"cauldron",x:0,y:.3,z:0,radius:.56,title:"The soup pot",subtitle:"Something root-and-honey is simmering.",label:"Stir the soup"}),Tt=new nt;Tt.position.set(.15,3.05,-.15),t.add(Tt),Dt(Tt,.014,.014,.9,s,0,.45,0),be(Tt,.48,.03,s,0,-.02,0,{rx:Math.PI/2,tubularSegments:24});for(let A=0;A<6;A++){const L=A/6*_t;Dt(Tt,.028,.033,.14,l,Math.cos(L)*.46,.06,Math.sin(L)*.46);const B=new U(new We(.022,.07,6),new Ce({color:"#ffdda0",transparent:!0,opacity:.95,blending:De,depthWrite:!1,toneMapped:!1}));B.position.set(Math.cos(L)*.46,.17,Math.sin(L)*.46),Tt.add(B)}const Mt=new Vn("#ffbc73",.8,6,2);Mt.position.set(.15,2.75,-.15),t.add(Mt);const Ut=new nt;Ut.position.set(-2.05,0,.5),Ut.rotation.y=.38,t.add(Ut),dt(Ut,2,.09,1,e,0,.86,0);for(const[A,L]of[[-.85,-.38],[.85,-.38],[-.85,.38],[.85,.38]])dt(Ut,.07,.82,.07,n,A,.43,L);dt(Ut,1.5,.035,.4,n,.02,.92,.02,{ry:.03});for(let A=0;A<3;A++)Dt(Ut,.035,.045,.18,pt("#e08a4e",{roughness:.9}),-.45+A*.11,.96,.08,{rz:Math.PI/2,segments:7});ue(Ut,.12,pt("#8ba25e",{roughness:.95}),.05,1.02,.02,{sy:.75}),ue(Ut,.07,pt("#b44f3f",{roughness:.9}),.33,.99,.12),dt(Ut,.32,.02,.1,pt("#b8b2a2",{roughness:.6,metalness:.3}),-.2,.945,-.25),dt(Ut,.2,.02,.05,n,-.2,.955,-.36),Dt(Ut,.2,.13,.12,l,.48,.985,-.08,{segments:20}),be(Ut,.15,.018,l,.48,1.02,-.08,{rx:Math.PI/2}),Dt(Ut,.16,.16,.02,pt("#a48347",{roughness:1}),.48,.94,-.08),Dt(Ut,.24,.27,.09,n,-.3,.49,.85,{segments:12});for(let A=0;A<3;A++){const L=A/3*_t+.3;dt(Ut,.05,.46,.05,n,-.3+Math.cos(L)*.16,.24,.85+Math.sin(L)*.16)}const $t=new nt;$t.position.set(2.15,0,.85),$t.rotation.y=-.55,t.add($t),dt($t,1,.7,.62,n,0,.6,0),dt($t,1.06,.06,.68,e,0,.98,0);for(const[A,L]of[[-.38,-.2],[.38,-.2],[-.38,.2],[.38,.2]])dt($t,.06,.25,.06,n,A,.14,L);const z=Dt($t,.28,.28,.03,pt("#2f2b27",{roughness:.3,metalness:.15}),0,1.03,0,{segments:24});Dt(z,.055,.055,.035,pt("#a66c46",{roughness:.6}),0,1.02,0,{segments:16}),Dt($t,.012,.012,.4,r,.12,1.12,-.12,{rz:1.1,rx:.4});const et=new nt;et.position.set(-.1,1.22,.12),et.rotation.set(.25,.35,-.15),$t.add(et);const j=new U(new Pt(.32,.065,.55,16,1,!0),pt("#bd8c45",{roughness:.35,metalness:.7,side:he}));j.rotation.z=-.8,j.position.set(-.12,.18,0),et.add(j),be(et,.32,.02,r,-.3,.45,0,{rx:Math.PI/2,rz:.1,ry:.3}),Dt(et,.03,.05,.22,r,-.02,.02,0,{rz:.5});const q=Dt($t,.014,.014,.18,r,.52,.82,0,{rz:Math.PI/2});q.rotation.z=Math.PI/2;const Z=Od($t,{glyphs:["♪","♫","♩"],color:"#ffdda0",count:9,origin:new _(-.3,1.5,.1),rise:1.9,radius:.75,speed:.32,size:.22}),yt=An($t,{id:"gramophone",x:0,y:1.1,z:.1,radius:.55,title:"The gramophone",subtitle:"A record of rain and faraway fiddles.",label:"Wind the gramophone"}),rt=new nt;rt.position.set(-2.55,0,-1.85),t.add(rt),Dt(rt,.3,.22,.46,c,0,.23,0,{segments:16}),be(rt,.3,.035,c,0,.45,0,{rx:Math.PI/2});const wt=new nt;wt.position.y=.43,rt.add(wt);for(let A=0;A<9;A++){const L=A/9*_t,B=ue(wt,.09,A%2?h:u,Math.cos(L)*.24,.28+Math.random()*.14,Math.sin(L)*.24,{sx:1.5,sy:.18,sz:.9});B.rotation.y=-L,B.rotation.z=.5}for(let A=0;A<6;A++){const L=A/6*_t+.4;qr(wt,new _(0,.02,0),new _(Math.cos(L)*.55,.65+A%3*.08,Math.sin(L)*.55),.012,h,4);for(let B=0;B<4;B++){const xt=.35+B*.15;ue(wt,.06,B%2?h:u,Math.cos(L)*.55*xt,.02+(.65+A%3*.08)*xt,Math.sin(L)*.55*xt,{sx:1.6,sy:.25,sz:.55,castShadow:!1}).rotation.y=-L}}const zt=new nt;zt.position.y=.62,wt.add(zt);for(let A=0;A<7;A++){const L=A/7*_t,B=new nt;B.position.set(Math.cos(L)*.2,.15+Math.sin(A*2.2)*.2,Math.sin(L)*.2),zt.add(B);for(let xt=0;xt<5;xt++){const st=xt/5*_t;ue(B,.035,pt("#e5a1b0",{roughness:.9}),Math.cos(st)*.035,0,Math.sin(st)*.035,{sx:1,sy:.35,sz:1,castShadow:!1})}ue(B,.02,pt("#f3d884",{roughness:.8}),0,.005,0,{castShadow:!1})}zt.scale.setScalar(.01);const Jt=An(rt,{id:"fern",x:0,y:.9,z:0,radius:.55,title:"The potted fern",subtitle:"It has been waiting for a drink.",label:"Water the fern"}),D=new nt;D.position.set(-1.7,2.78,-.25),t.add(D),Dt(D,.012,.012,.45,n,0,.22,0);const b=new nt;b.position.y=-.02,D.add(b);for(let A=0;A<5;A++){const L=A/5*_t;qr(b,new _(0,0,0),new _(Math.cos(L)*.1,-.28-A%2*.1,Math.sin(L)*.1),.008,h,4);for(let B=0;B<4;B++){const xt=ue(b,.035,B%2?h:u,Math.cos(L)*(.06+B*.02),-.1-B*.06,Math.sin(L)*(.06+B*.02),{sx:1.4,sy:.25,sz:.55,castShadow:!1});xt.rotation.y=-L}}for(let A=0;A<3;A++){const L=A/3*_t+.5;ue(b,.028,pt("#b4614a",{roughness:.8}),Math.cos(L)*.05,-.3,Math.sin(L)*.05,{castShadow:!1})}const G=An(D,{id:"herbs",x:0,y:-.14,z:0,radius:.34,title:"Bundles of thyme",subtitle:"A little dusty, very fragrant.",label:"Breathe in the herbs"}),Y=new nt;Y.position.set(0,0,-2.9),t.add(Y),dt(Y,1.9,.78,.5,e,0,.39,0),dt(Y,1.98,.07,.56,n,0,.8,0);for(const A of[-.55,.55])dt(Y,.6,.5,.03,n,A,.41,.27),ue(Y,.025,r,A,.41,.3);for(let A=0;A<4;A++)Dt(Y,.07+A%2*.02,.08+A%2*.02,.18+A%3*.03,pt(["#c5aa77","#8c9a76","#b98f6b","#aeb5a4"][A],{roughness:.8}),-.62+A*.34,.92,.02,{segments:12}),Dt(Y,.06,.06,.02,l,-.62+A*.34,1.01+A%3*.015,.02,{segments:10});for(let A=0;A<2;A++)ue(Y,.1,pt("#cf9a4f",{roughness:.95}),.75,.91+A*.13,.02,{sy:.75});for(let A=0;A<3;A++){const L=2.35+A*.33,B=new nt;B.position.set(Math.sin(L)*3.3,2.2+A*.22,Math.cos(L)*3.3),B.rotation.y=-L,t.add(B),Dt(B,.2,.2,.045,a,0,0,0,{rx:Math.PI/2}),be(B,.2,.02,r,0,0,.02),Dt(B,.018,.018,.2,s,0,.27,0)}const at=new nt;at.position.set(-2.2,2.42,-2.2),at.rotation.y=.8,t.add(at);for(let A=0;A<6;A++)ue(at,.055,l,Math.sin(A*1.9)*.07,-A*.11,Math.cos(A*1.9)*.04,{sy:1.15});Dt(at,.006,.006,.5,h,0,.3,0);const J=new nt;J.position.set(2.75,0,2),t.add(J),Dt(J,.33,.24,.4,pt("#b18a57",{roughness:1}),0,.2,0,{segments:14}),be(J,.31,.025,pt("#8a673d",{roughness:1}),0,.4,0,{rx:Math.PI/2}),be(J,.2,.02,pt("#8a673d",{roughness:1}),0,.55,0,{rx:0,ry:0,rz:0});for(let A=0;A<4;A++)ue(J,.07,pt(["#b36a3d","#d69c4e","#8e9a57"][A%3],{roughness:1}),-.1+A*.07,.42,.02,{sy:.8});for(let A=0;A<2;A++)ue(t,.17,pt(A?"#d18c3e":"#b76839",{roughness:.95}),-2.9+A*.4,.17,1.95,{sy:.7}),Dt(t,.025,.025,.09,h,-2.9+A*.4,.31,1.95);Dt(t,.26,.29,.42,n,1.5,.21,1.75,{segments:12});for(let A=0;A<7;A++)ue(t,.035,pt("#b84d37",{roughness:.9}),-2.6+Math.sin(A)*.1,2.7-A*.13,-2.3,{sy:1.4});for(let A=0;A<12;A++){const L=f+.35+A/11*(d-.7),B=Math.sin(L)*3.32,xt=Math.cos(L)*3.32,st=new U(new pe(.026,5,4),new Ce({color:"#ffd69a",toneMapped:!1}));st.position.set(B,2.9,xt),t.add(st)}const Ot=Hc(t,{warm:"#ffbc74",intensity:2.15,windowColor:"#ffd39a",windowIntensity:.85});Ot.windowLight.position.set(0,2.1,-2.6);let vt=0,kt=!1,Ft=0,mt=0;const Ct=[{id:"cauldron",label:"Stir the soup"},{id:"gramophone",label:"Wind the gramophone"},{id:"fern",label:"Water the fern"},{id:"herbs",label:"Breathe the herbs"}],te={cauldron:"The ladle turns. The soup answers with a bubble and a sigh.",gramophone:"The record crackles; a small orchestra of rain begins.",fern:"The fern unfurls tiny pink stars, one by one.",herbs:"Thyme, rosemary, and something sweeter. Your shoulders drop.",window:"Beyond the glass, the pond is all little silver coins."};function Vt(A){if(A==="cauldron"){vt=4.2;for(const L of Wt)L.userData.phase=Math.random()}else A==="gramophone"?kt=!kt:A==="fern"?Ft=1:A==="herbs"&&(mt=3.2);return te[A]||"The round house settles around you like a held breath."}const At=Ot.main.intensity;function ne(A,L){vt=Math.max(0,vt-A),mt=Math.max(0,mt-A),ut.update(L,vt>0?1.25:1),Mt.intensity=.78+Math.sin(L*1.4)*.06,Ot.main.intensity=At+Math.sin(L*1.1)*.04;for(const st of Wt){const ot=st.userData;ot.phase+=A*ot.speed*(vt>0?2.4:1),ot.phase>1&&(ot.phase-=1);const Bt=ot.phase,Qt=Math.sin(Math.PI*Bt);st.position.set(ot.x,.29+Bt*.035,ot.z),st.scale.setScalar(Math.max(.001,Qt)*ot.size)}lt.update(L,vt>0?1.5:.8);const B=vt>0?Math.sin(L*5.2)*.5+L*.9:Math.sin(L*.5)*.08;jt.rotation.y+=(B-jt.rotation.y)*Math.min(1,A*6),it.rotation.x=vt>0?Math.sin(L*4)*.16:0,Ht.emissiveIntensity=.3+Math.sin(L*1.2)*.08+(vt>0?.12:0),z.rotation.y+=A*(kt?3.4:.15),Z.update(L,kt?1:0),$t.rotation.z=kt?Math.sin(L*.8)*.003:0,Ft=Math.max(0,Ft-A*.06);const xt=Ft>.02?1:.01;zt.scale.setScalar(zt.scale.x+(xt-zt.scale.x)*Math.min(1,A*2.2)),wt.rotation.z=Math.sin(L*.9)*.012,D.rotation.z=Math.sin(L*1.1)*(.02+(mt>0?.06:0)),b.rotation.x=Math.sin(L*1.4+.6)*.025,Tt.rotation.y=Math.sin(L*.25)*.03,N.rotation.z=Math.sin(L*.6)*.002}return{scene:t,camera:{radius:6.6,theta:.04,phi:1.3,target:new _(.1,1.15,-.2)},hotspots:[bt,yt,Jt,G,$],actions:Ct,trigger:Vt,update:ne,hint:"Soup nudges the lid. The gramophone is quiet. The fern could use a drink.",kicker:"The Round House · inside",dispose(){}}}function Nu(o,t,e,n,i,s=6){const r=new _().subVectors(e,t),a=r.length(),l=new U(new Pt(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new _(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function nx(o={}){const t=new ga;t.fog=new Co("#181d27",.028);const e=pt("#d4bfa1",{map:xn("#7d5638","#523522"),bumpMap:xn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=pt("#dccdb7",{map:xn("#4b3320","#2b1a0e"),bumpMap:xn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=pt("#ffffff",{map:pa(),roughness:.98,side:he}),s=pt("#37352f",{roughness:.45,metalness:.6}),r=pt("#c7a25d",{roughness:.3,metalness:.7}),a=pt("#b7794d",{roughness:.4,metalness:.5}),l=pt("#f0e3c8",{roughness:.9}),c=pt("#efe6d1",{roughness:.96}),h=pt("#162238",{roughness:.95}),u=new Et({map:Ao("#3d566a"),bumpMap:Ao("#3d566a"),bumpScale:.014,roughness:1,side:he,polygonOffset:!0,polygonOffsetFactor:-1}),d=Math.PI*2-1.35,f=.675,g=new U(new fn(3.15,64),pt("#ffffff",{map:Zv(),roughness:.82}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new U(new Hi(3,3.17,64),n);v.rotation.x=-Math.PI/2,v.position.y=.012,t.add(v);const p=.27,m=1.045,x=3.455,y=new U(new Pt(3.08,3.14,3.8,40,1,!0,f,Math.PI-p-f),i);y.position.y=1.9,y.receiveShadow=!0,y.castShadow=!0,t.add(y);const w=new U(new Pt(3.08,3.14,3.8,40,1,!0,Math.PI+p,f+d-Math.PI-p),i);w.position.y=1.9,w.receiveShadow=!0,w.castShadow=!0,t.add(w);const E=new U(new Pt(3.08,3.14,m,40,1,!0,Math.PI-p,p*2),i);E.position.y=m/2,E.receiveShadow=!0,E.castShadow=!0,t.add(E);const T=new U(new Pt(3.08,3.14,3.8-x,40,1,!0,Math.PI-p,p*2),i);T.position.y=(x+3.8)/2,T.receiveShadow=!0,T.castShadow=!0,t.add(T);{const gt=new Cn,qt=.85,fe=1.22;gt.moveTo(-qt,-fe),gt.lineTo(qt,-fe),gt.lineTo(qt,fe),gt.lineTo(-qt,fe),gt.closePath();const ei=1.66,en=2.41,pn=ei/2,Fn=new Is;Fn.moveTo(-pn,-en/2),Fn.lineTo(pn,-en/2),Fn.lineTo(pn,en/2-pn),Fn.absarc(0,en/2-pn,pn,0,Math.PI,!1),Fn.lineTo(-pn,-en/2),gt.holes.push(Fn);const Os=new hi(gt,{depth:.02,bevelEnabled:!1,curveSegments:20}),ks=new U(Os,i);ks.position.set(0,2.25,-3.06),ks.receiveShadow=!0,t.add(ks)}const P=new U(new Pt(3.06,3.1,.95,40,1,!0,f,d),pt("#65462f",{roughness:.93,side:he}));P.position.y=.475,t.add(P);const R=new U(new Pt(3.09,3.09,.07,40,1,!0,f,d),n);R.position.y=.97,t.add(R);const S=new U(new Pt(3.11,3.11,.13,40,1,!0,f,Math.PI-p-f),n);S.position.y=3.15,t.add(S);const M=new U(new Pt(3.11,3.11,.13,40,1,!0,Math.PI+p,f+d-Math.PI-p),n);M.position.y=3.15,t.add(M);const I=new U(new fn(3.1,48),h);I.rotation.x=Math.PI/2,I.position.y=3.82,t.add(I);const F=Fu({count:90,width:5.2,height:5.2,seed:67});F.group.rotation.x=-Math.PI/2,F.group.position.y=3.79,F.setOpacity(.75),t.add(F.group);for(let gt=0;gt<8;gt++){const qt=gt/8*_t;Nu(t,new _(0,3.78,0),new _(Math.cos(qt)*3.02,3.22,Math.sin(qt)*3.02),.045,n,5)}const N=Math.PI*2-.7,W=new U(new tn(3.02,.05,8,48,N),n);W.position.y=3.22,W.rotation.set(Math.PI/2,0,-Math.PI/2+.35),W.castShadow=!0,t.add(W),Dt(t,.1,.14,.62,n,0,3.5,0);for(const gt of[-1,1])Dt(t,.085,.11,3.1,n,gt*2.4,1.55,2.05);dt(t,5.1,.17,.2,n,0,3.08,2.05);const X=new nt;X.position.set(0,2.25,-2.98),t.add(X);const $=new Et({color:"#e6efff",transparent:!0,opacity:.1,roughness:.06,metalness:.05,emissive:new O("#9bbcff"),emissiveIntensity:.03,depthWrite:!1,side:he}),K=Fd({width:1.5,height:2.25,glassMaterial:$,frameMaterial:n,depth:.11});X.add(K.group),dt(X,1.85,.1,.34,e,0,-1.17,.04);for(let gt=0;gt<2;gt++)Dt(X,.06,.07,.15,pt("#809a86",{roughness:.9}),-.5+gt*.16,-1.08,.08);const k=Fu({count:180,width:1.35,height:2,seed:123,color:"#dbe9ff"});k.group.position.set(0,2.28,-2.88),t.add(k.group);const ut=new vn(new Rn({map:Ps("✦"),color:"#a8ccff",transparent:!0,opacity:0,depthWrite:!1,blending:De,toneMapped:!1}));ut.position.set(0,2.55,-2.86),ut.scale.setScalar(.7),t.add(ut);const ct=new U(new fn(1.75,48),u);ct.rotation.x=-Math.PI/2,ct.scale.set(1.2,1,1),ct.position.set(.15,.016,.2),ct.receiveShadow=!0,t.add(ct);const ht=new nt;ht.position.set(-2.72,2.15,-.95),ht.rotation.y=Math.PI/2,t.add(ht),dt(ht,1.5,1.5,.06,n,0,0,0);const Ht=new U(new Hn(1.34,1.34),new Et({map:$v(),roughness:.85,emissive:new O("#3a568f"),emissiveIntensity:.18}));Ht.position.z=.04,ht.add(Ht);const Lt=new nt;Lt.position.set(-1.75,0,-1.62),Lt.rotation.y=.28,t.add(Lt),dt(Lt,1.95,.09,1,e,0,.82,0);for(const[gt,qt]of[[-.82,-.34],[.82,-.34],[-.82,.34],[.82,.34]])dt(Lt,.07,.78,.07,n,gt,.4,qt);dt(Lt,1.88,.07,.1,n,0,.4,-.38);const Wt=new nt;Wt.position.set(-.25,.87,.05),Wt.rotation.y=-.18,Lt.add(Wt),dt(Wt,.62,.035,.45,n,0,0,0),dt(Wt,.29,.025,.42,c,-.15,.035,0,{ry:.04}),dt(Wt,.29,.025,.42,c,.15,.035,0,{ry:-.04});for(let gt=-1;gt<=1;gt+=2){for(let qt=0;qt<6;qt++)dt(Wt,.17,.003,.008,pt("#7f7462",{roughness:1}),gt*.14,.052,-.13+qt*.045,{castShadow:!1});dt(Wt,.07,.004,.03,pt("#9e4d44",{roughness:1}),gt*.16,.052,-.155,{castShadow:!1});for(let qt=0;qt<3;qt++){const fe=new U(new pe(.006,4,3),new Ce({color:"#6f88b8",toneMapped:!1}));fe.position.set(gt*.14+(qt-1)*.03,.054,.01+qt*.06),Wt.add(fe)}}const jt=new nt;jt.position.set(.02,.052,0),Wt.add(jt);const it=dt(jt,.28,.006,.4,c,.14,0,0,{castShadow:!1});it.visible=!1;const lt=An(Wt,{id:"book",x:0,y:.1,z:0,radius:.35,title:"The star atlas",subtitle:"Every page is a different sky.",label:"Turn the page"});Dt(Lt,.055,.06,.12,h,.58,.9,-.22,{segments:8}),Dt(Lt,.01,.012,.34,l,.62,1.08,-.24,{rz:-.45});for(let gt=0;gt<3;gt++)ue(Lt,.03,pt(gt===1?"#8fa9c6":"#d9c190",{roughness:.8}),.62+gt*.02,1.24+gt*.03,-.24,{sy:.4,castShadow:!1});Dt(Lt,.045,.05,.15,l,.38,.94,.26);const bt=new U(new We(.025,.07,6),new Ce({color:"#ffd998",transparent:!0,opacity:.95,blending:De,depthWrite:!1,toneMapped:!1}));bt.position.set(.38,1.07,.26),Lt.add(bt);const Tt=new Vn("#ffc67b",.5,3.5,2);Tt.position.set(.38,1.2,.26),Lt.add(Tt);for(let gt=0;gt<3;gt++)Dt(Lt,.045,.045,.65,c,-.75+gt*.1,.87,-.28,{rz:Math.PI/2,ry:.1*gt,segments:8});be(Lt,.16,.015,r,.12,.93,-.3,{rx:Math.PI/2,tubularSegments:24}),Dt(Lt,.012,.012,.2,r,.12,1,-.3,{rz:.5});const Mt=new nt;Mt.position.set(.3,0,-1.35),Mt.rotation.y=-.06,t.add(Mt);const Ut=new nt;Ut.position.y=1.25,Mt.add(Ut);for(let gt=0;gt<3;gt++){const qt=gt/3*_t+.5;Nu(Ut,new _(0,0,0),new _(Math.cos(qt)*.55,-1.24,Math.sin(qt)*.55),.024,n,5)}be(Ut,.12,.025,r,0,0,0,{rx:Math.PI/2});const $t=new nt;$t.rotation.x=-1.05,$t.rotation.z=.02,Ut.add($t),Dt($t,.08,.11,.95,r,0,.38,0,{segments:18}),Dt($t,.12,.13,.22,a,0,.85,0,{segments:18}),be($t,.12,.02,s,0,.74,0,{rx:Math.PI/2}),ue($t,.1,new Et({color:"#9fbfe0",roughness:.2,metalness:.1,transparent:!0,opacity:.6,emissive:new O("#4b6c9c"),emissiveIntensity:.4}),0,0,0,{sy:.25});const z=An(Mt,{id:"telescope",x:0,y:1.5,z:0,radius:.55,title:"The brass telescope",subtitle:"Pointed at a particular patch of nothing.",label:"Peer outside"}),et=new nt;et.position.set(-1.95,0,1),t.add(et),Dt(et,.35,.42,.1,n,0,.05,0,{segments:20}),Dt(et,.12,.16,.72,n,0,.44,0,{segments:14}),Dt(et,.25,.75,.16,r,0,.88,0,{segments:20});const j=new nt;j.position.y=1.05,et.add(j);const q=ue(j,.12,new Et({color:"#ffd78c",emissive:new O("#ffae4f"),emissiveIntensity:1.4,roughness:.4}),0,.28,0),Z=[],yt=[{radius:.34,speed:.7,size:.042,color:"#7fa9d1",tilt:.06},{radius:.48,speed:.42,size:.055,color:"#c28c70",tilt:-.08},{radius:.64,speed:.25,size:.038,color:"#9c85c2",tilt:.12}];for(const gt of yt){const qt=new nt;qt.rotation.x=gt.tilt,j.add(qt),be(qt,gt.radius,.005,r,0,.28,0,{rx:Math.PI/2,tubularSegments:40});const fe=new nt;qt.add(fe);const ei=Dt(fe,.008,.008,gt.radius,r,gt.radius/2,.28,0,{rz:Math.PI/2,segments:4});ei.rotation.z=Math.PI/2,ue(fe,gt.size,pt(gt.color,{roughness:.5,metalness:.2}),gt.radius,.28,0),Z.push({pivot:fe,speed:gt.speed})}be(j,.72,.015,r,0,.28,0,{rx:Math.PI/2+.16,tubularSegments:40});const rt=new Vn("#ffb964",.5,3,2);rt.position.set(0,1.42,0),et.add(rt);const wt=An(et,{id:"orrery",x:0,y:1.25,z:0,radius:.55,title:"The little orrery",subtitle:"The planets are not to scale. Nobody minds.",label:"Spin the orrery"}),zt=new nt;zt.position.set(-2.86,0,.85),zt.rotation.y=Math.PI/2,t.add(zt),dt(zt,1.35,2.45,.4,n,0,1.22,-.02),dt(zt,1.2,2.25,.36,pt("#2b211a",{roughness:1}),0,1.2,0);for(let gt=0;gt<4;gt++)dt(zt,1.2,.055,.4,e,0,.32+gt*.55,0);const Jt=["#7e4d42","#4d6560","#a27d4d","#5b5e7b","#8a6a4d","#4f6b52"];for(let gt=0;gt<4;gt++){let qt=-.5;for(;qt<.5;){const fe=.045+Math.random()*.05,ei=.2+Math.random()*.18,en=.18+Math.random()*.06;dt(zt,fe,ei,en,pt(Jt[Math.floor(Math.random()*Jt.length)],{roughness:.9}),qt+fe/2,.38+gt*.55+ei/2,.02,{rz:Math.random()>.85?.12:0}),qt+=fe+.012,Math.random()>.86&&(qt+=.12)}}for(let gt=0;gt<3;gt++)Dt(zt,.05,.055,.18,r,-.3+gt*.24,2.3,.03,{segments:10}),ue(zt,.038,new Ce({color:"#b4d7ff",toneMapped:!1}),-.3+gt*.24,2.32,.03);ue(zt,.09,pt("#b58bce",{roughness:.3,transparent:!0,opacity:.85,emissive:new O("#665080"),emissiveIntensity:.5}),.34,2.34,.02),be(zt,.11,.012,r,.34,2.34,0,{rx:Math.PI/2});const D=new nt;D.position.set(2.45,1.55,.4),D.rotation.z=-.24,D.rotation.y=-.15,t.add(D);for(const gt of[-1,1])dt(D,.07,3.1,.07,n,gt*.28,0,0);for(let gt=0;gt<8;gt++)dt(D,.62,.05,.06,e,0,-1.25+gt*.36,0);const b=new nt;b.position.set(2.18,0,-1.35),t.add(b),Dt(b,.42,.5,.16,s,0,.08,0,{segments:18}),ue(b,.42,s,0,.5,0,{sy:1.2}),Dt(b,.14,.18,.12,s,0,.92,0),Dt(b,.12,.12,1.45,s,0,1.7,0),dt(b,.28,.24,.02,pt("#201d19",{roughness:.8}),0,.46,.4),dt(b,.22,.18,.02,pt("#ffb45e",{emissive:new O("#ff9a45"),emissiveIntensity:1.2,roughness:.4}),0,.45,.42),be(b,.38,.02,s,0,.94,0,{rx:Math.PI/2});const G=Bc(b,{x:0,y:.3,z:.25,scale:.35,intensity:.8}),Y=An(b,{id:"stove",x:0,y:.55,z:.35,radius:.45,title:"The little iron stove",subtitle:"Warm as a held hand.",label:"Warm your hands"}),at=new nt;at.position.set(1.55,0,1.3),at.rotation.y=-.7,t.add(at);const J=pt("#ffffff",{map:vo("#5b6e6e","#425252"),roughness:1}),Ot=pt("#ffffff",{map:vo("#71837f","#566865"),roughness:1});dt(at,.95,.24,.85,J,0,.34,0),dt(at,.82,.12,.72,Ot,0,.49,.02),dt(at,.95,.85,.22,J,0,.78,-.37,{rx:-.13}),dt(at,.95,.1,.2,Ot,0,.8,-.24,{rx:-.13});for(const gt of[-1,1])dt(at,.18,.4,.82,J,gt*.5,.55,.02),dt(at,.19,.08,.78,Ot,gt*.5,.76,.02),dt(at,.08,.2,.08,n,gt*.37,.1,.28),dt(at,.08,.2,.08,n,gt*.37,.1,-.28);dt(at,1.15,.04,.9,pt("#ffffff",{map:vo("#b39361","#8c7045"),roughness:1}),-.05,.56,.13,{ry:.14}),be(at,.09,.012,r,.23,.72,.31,{rx:0});const vt=new nt;vt.position.set(2.35,0,.45),t.add(vt),Dt(vt,.28,.28,.06,e,0,.55,0,{segments:16}),Dt(vt,.045,.065,.52,n,0,.27,0),Dt(vt,.2,.24,.04,n,0,.03,0,{segments:16}),Dt(vt,.06,.05,.09,l,-.05,.62,0),be(vt,.04,.01,l,.02,.65,0,{rx:0});const kt=[],Ft=[[-1.3,2.62,.55],[1.15,2.82,-.55],[.05,2.42,1.35]];for(let gt=0;gt<Ft.length;gt++){const[qt,fe,ei]=Ft[gt],en=new nt;en.position.set(qt,fe,ei),t.add(en),Dt(en,.008,.008,.82,s,0,.48,0),be(en,.12,.012,r,0,0,0,{rx:Math.PI/2,tubularSegments:18}),be(en,.12,.012,r,0,0,0,{rx:0,ry:Math.PI/2,tubularSegments:18}),ue(en,.09,new Ce({color:"#ffe3aa",toneMapped:!1}),0,0,0);const pn=new vn(new Rn({map:Ps("✦"),color:"#ffd99a",transparent:!0,opacity:.6,depthWrite:!1,blending:De,toneMapped:!1}));pn.scale.setScalar(.55),en.add(pn);const Fn=new Vn("#ffcf8c",.4,3.5,2);Fn.position.y=-.05,en.add(Fn),kt.push({group:en,halo:pn,light:Fn,baseY:fe,phase:gt*2.1,sway:.05+gt*.015})}for(let gt=0;gt<4;gt++)dt(t,.3,.05+gt*.02,.4,c,2.2,.03+gt*.02,1.9,{ry:.4+gt*.2});Dt(t,.04,.04,.7,c,-2.35,.05,2.1,{rz:Math.PI/2,ry:.4,segments:8}),Dt(t,.035,.035,.55,c,-2.1,.05,2.2,{rz:Math.PI/2,ry:-.3,segments:8});const mt=new nt;mt.position.set(2.55,0,2.15),t.add(mt),Dt(mt,.16,.2,.05,n,0,.03,0,{segments:14}),Dt(mt,.02,.025,.22,r,0,.16,0),ue(mt,.18,pt("#7c9379",{roughness:.7}),0,.38,0),be(mt,.21,.012,r,0,.38,0,{rx:.4,rz:.3}),ue(mt,.05,pt("#597a70",{roughness:.8}),.06,.44,.12,{sx:1.4,sy:.7,sz:1.1});const Ct=new nt;Ct.position.set(2.72,2.2,-.3),Ct.rotation.y=-Math.PI/2,t.add(Ct),dt(Ct,.62,.48,.05,n,0,0,0);const te=new U(new Hn(.53,.39),new Et({map:zd(),roughness:.9}));te.position.z=.03,Ct.add(te);const Vt=new nt;Vt.position.set(.72,.86,.05),Lt.add(Vt),Dt(Vt,.07,.08,.12,pt("#9b654b",{roughness:.9}),0,.06,0,{segments:10});for(let gt=0;gt<6;gt++){const qt=gt/6*_t;ue(Vt,.055,pt("#66836b",{roughness:1}),Math.cos(qt)*.05,.15+gt%2*.04,Math.sin(qt)*.05,{sx:1.3,sy:.4,sz:.7,castShadow:!1}).rotation.z=.5}const At=Hc(t,{warm:"#ffc27e",intensity:1.85,windowColor:"#8fb0e0",windowIntensity:1});At.windowLight.position.set(0,2.4,-2.1),At.windowLight.color.set("#9bbcff");let ne=0,A=0,L=1,B=-1,xt=0;const st=[{id:"telescope",label:"Peer outside"},{id:"orrery",label:"Spin the orrery"},{id:"book",label:"Turn the page"},{id:"stove",label:"Warm your hands"}],ot={telescope:"The glass fills with stars. They are closer than they look.",orrery:"The little planets hurry through their private centuries.",book:"The page turns itself. It has been waiting to show you that constellation.",stove:"Warmth climbs your sleeves and settles in your chest.",lantern:"The lantern holds a little piece of captured evening.",chair:"The blanket smells of cedar and cold air."};function Bt(gt){return gt==="telescope"?A=A>.5?0:1:gt==="orrery"?L=L>1.5?1:4:gt==="book"?B=0:gt==="stove"&&(G.update(xt,2.4),Qt=2.2),ot[gt]||"The tower keeps its small, starry quiet."}let Qt=0;const Le=At.main.intensity,Se=At.windowLight.intensity;function ti(gt,qt){xt=qt,ne+=(A-ne)*Math.min(1,gt*2.2),k.setOpacity(ne*.95),ut.material.opacity=ne*.55,k.group.rotation.z=Math.sin(qt*.04)*.03+qt*.006,k.points.rotation.z=qt*.01;for(const fe of k.lines.children)fe.rotation.z=qt*.004;At.main.intensity=Le*(1-ne*.6)+Math.sin(qt*1.3)*.025,At.windowLight.intensity=Se+ne*.9,At.windowLight.color.setRGB(.56-ne*.2,.69+ne*.02,1);for(const fe of Z)fe.pivot.rotation.y+=gt*fe.speed*L;if(j.rotation.y+=gt*.08*L,q.scale.setScalar(1+Math.sin(qt*2.2)*.06),rt.intensity=.42+Math.sin(qt*2.2)*.08,B>=0){B+=gt;const fe=ee(B/1.3,0,1);it.visible=!0,jt.rotation.y=-wa(fe)*Math.PI,jt.position.y=.052+Math.sin(fe*Math.PI)*.12,fe>=1&&(B=-1,it.visible=!1,jt.rotation.y=0,jt.position.y=.052)}for(const fe of kt)fe.group.position.y=fe.baseY+Math.sin(qt*.55+fe.phase)*.05,fe.group.rotation.z=Math.sin(qt*.5+fe.phase)*fe.sway,fe.halo.material.opacity=.42+Math.sin(qt*2.1+fe.phase)*.12,fe.light.intensity=.34+Math.sin(qt*1.7+fe.phase)*.08;G.update(qt,.9+Qt*.4),Qt=Math.max(0,Qt-gt*.9),bt.scale.set(1,.9+Math.sin(qt*9.3)*.1,1),Tt.intensity=.42+Math.sin(qt*7.1)*.06,F.group.rotation.z=qt*.002,Wn(qt)}function Wn(gt){Mt.rotation.y=-.06+Math.sin(gt*.3)*.008}return{scene:t,camera:{radius:6.5,theta:-.05,phi:1.3,target:new _(0,1.25,-.1)},hotspots:[z,wt,lt,Y],actions:st,trigger:Bt,update:ti,hint:"A tower full of small heavens. The telescope is pointed at the dark.",kicker:"Fern Tower · inside",dispose(){}}}const ix={hazel:tx,round:ex,tower:nx};class sx{constructor({canvas:t,onReady:e,onHint:n,onTooltip:i}={}){ui(this,"handlePointerDown",t=>{if(this.isOpen){this.dragging=!0,this.moved=0,this.lastX=t.clientX,this.lastY=t.clientY;try{this.canvas.setPointerCapture(t.pointerId)}catch{}}});ui(this,"handlePointerMove",t=>{if(!this.isOpen)return;if(this.lastClientX=t.clientX,this.lastClientY=t.clientY,this.pointerFromEvent(t),this.dragging){const i=t.clientX-this.lastX,s=t.clientY-this.lastY;this.moved+=Math.abs(i)+Math.abs(s),this.lastX=t.clientX,this.lastY=t.clientY,this.targetTheta=ee(this.targetTheta-i*.0045,-.5,.5),this.targetPhi=ee(this.targetPhi-s*.0035,1.13,1.55),this.onTooltip(null);return}const e=performance.now();if(e-this.lastHoverCheck<45)return;this.lastHoverCheck=e;const n=this.raycastHotspot();n?!this.hovered||this.hovered.id!==n.data.id?this.setHovered(n):this.onTooltip({title:n.data.title,subtitle:n.data.subtitle,x:t.clientX,y:t.clientY}):this.hovered&&this.setHovered(null)});ui(this,"handlePointerUp",t=>{if(this.isOpen){if(this.dragging&&this.moved<7){this.pointerFromEvent(t),this.lastClientX=t.clientX,this.lastClientY=t.clientY;const e=this.raycastHotspot();e&&(this.trigger(e.data.id),this.onTooltip({title:e.data.title,subtitle:"Click to look closer",x:t.clientX,y:t.clientY}))}this.dragging=!1}});this.canvas=t,this.onReady=e||(()=>{}),this.onHint=n||(()=>{}),this.onTooltip=i||(()=>{}),this.isOpen=!1,this.currentId=null,this.worldScene=null,this.scenes={},this.current=null,this.elapsed=0,this.raycaster=new Sd,this.pointer=new ft,this.dragging=!1,this.moved=0,this.lastX=0,this.lastY=0,this.hovered=null,this.hoveredObject=null,this.lastHoverCheck=0,this.renderer=new Rd({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Qe,this.renderer.toneMapping=wc,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=yc,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.pixelRatio),this.camera=new En(40,1,.1,60),this.worldCamera=new En(40,1,.1,420),this.targetTheta=0,this.theta=0,this.targetPhi=1.35,this.phi=1.35,this.targetRadius=6.5,this.radius=6.5,this.cameraTarget=new _(0,1.3,0),this.worldScale=1.35,this.hoverHalo=new vn(new Rn({map:kc(),color:"#ffdda0",transparent:!0,opacity:0,depthWrite:!1,blending:De,toneMapped:!1})),this.hoverHalo.scale.setScalar(.55),this.hoverHalo.visible=!1,this.bind(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t.parentElement||t),window.addEventListener("resize",()=>this.resize())}bind(){this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",()=>{this.dragging||this.setHovered(null)}),this.canvas.addEventListener("wheel",t=>{this.isOpen&&(t.preventDefault(),this.targetRadius=ee(this.targetRadius+t.deltaY*.0032,5.1,8.4))},{passive:!1})}setWorld(t){this.worldScene=t}buildScene(t){const e=ix[t];if(!e)return null;const n=e({});return n.scene.add(this.hoverHalo),n.scene.userData.hotspotList=n.hotspots,this.scenes[t]=n,n}open(t){const e=this.scenes[t]||this.buildScene(t);e&&(this.currentId=t,this.current=e,this.isOpen=!0,this.elapsed=0,this.setHovered(null),this.cameraTarget.copy(e.camera.target),this.targetTheta=e.camera.theta,this.theta=e.camera.theta,this.targetPhi=e.camera.phi,this.phi=e.camera.phi,this.targetRadius=e.camera.radius,this.radius=e.camera.radius,this.updateCamera(1),requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),120),this.onReady(e))}close(){this.isOpen=!1,this.setHovered(null),this.dragging=!1}resize(){!this.current&&this.isOpen;const t=this.canvas.parentElement,e=Math.max(1,t?t.clientWidth:this.canvas.clientWidth),n=Math.max(1,t?t.clientHeight:this.canvas.clientHeight);this.renderer.setSize(e,n,!1),this.renderer.setPixelRatio(this.pixelRatio),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}updateCamera(t){const e=Math.min(1,t*9);this.theta+=(this.targetTheta-this.theta)*e,this.phi+=(this.targetPhi-this.phi)*e,this.radius+=(this.targetRadius-this.radius)*e;const n=Math.sin(this.phi);this.camera.position.set(this.cameraTarget.x+this.radius*n*Math.sin(this.theta),this.cameraTarget.y+this.radius*Math.cos(this.phi),this.cameraTarget.z+this.radius*n*Math.cos(this.theta)),this.camera.lookAt(this.cameraTarget)}pointerFromEvent(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}raycastHotspot(){if(!this.current)return null;this.raycaster.setFromCamera(this.pointer,this.camera);const t=this.raycaster.intersectObjects(this.current.hotspots,!1);if(!t.length)return null;const e=t[0].object;return e.userData.hotspot?{object:e,data:e.userData.hotspot}:null}setHovered(t){if(!t){this.hovered=null,this.hoveredObject=null,this.hoverHalo.visible=!1,this.hoverHalo.material.opacity=0,this.canvas.style.cursor="grab",this.onTooltip(null);return}this.hovered=t.data,this.hoveredObject=t.object,this.hoverHalo.visible=!0,this.canvas.style.cursor="pointer",this.onTooltip({title:t.data.title,subtitle:t.data.subtitle,x:this.lastClientX,y:this.lastClientY})}trigger(t){if(!this.current)return;const e=this.current.trigger(t);e&&this.onHint(e,t),this.setHovered(this.hovered?{object:this.hoveredObject,data:this.hovered}:null)}triggerAction(t){this.trigger(t)}update(t){if(!(!this.isOpen||!this.current)&&(this.elapsed+=t,this.updateCamera(t),this.current.update(t,this.elapsed),this.hoveredObject)){const e=new _;this.hoveredObject.getWorldPosition(e),this.hoverHalo.position.copy(e),this.hoverHalo.material.opacity=.3+Math.sin(this.elapsed*3.2)*.08,this.hoverHalo.scale.setScalar(.5+Math.sin(this.elapsed*2.4)*.04)}}render(){if(this.current){if(this.renderer.clear(!0,!0,!0),this.worldScene){const t=this.worldCamera,e=this.worldScale;t.position.set(this.cameraTarget.x+(this.camera.position.x-this.cameraTarget.x)*e,this.cameraTarget.y+(this.camera.position.y-this.cameraTarget.y)*e,this.cameraTarget.z+(this.camera.position.z-this.cameraTarget.z)*e),t.quaternion.copy(this.camera.quaternion),t.fov=this.camera.fov,t.aspect=this.camera.aspect,t.updateProjectionMatrix(),this.renderer.render(this.worldScene,t),this.renderer.clearDepth()}this.renderer.render(this.current.scene,this.camera)}}dispose(){this.resizeObserver.disconnect(),this.renderer.dispose()}}const Qi=()=>new Promise(o=>requestAnimationFrame(()=>o()));function ox(){const o=new URLSearchParams(window.location.search).get("quality");if(o==="low")return!0;if(o==="high")return!1;const t=navigator.userAgent||"",e=/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(t),n=navigator.hardwareConcurrency||8,i=navigator.deviceMemory||8,s=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let r=!1;try{const a=document.createElement("canvas"),l=a.getContext("webgl")||a.getContext("experimental-webgl");if(l){const c=l.getExtension("WEBGL_debug_renderer_info"),h=String(c&&l.getParameter(c.UNMASKED_RENDERER_WEBGL)||"");r=/intel.*(hd|uhd) graphics|mali-(4|t[0-9])|powervr|adreno [1-5][0-9][0-9]|swiftshader|llvmpipe|microsoft basic render/i.test(h);const u=l.getExtension("WEBGL_lose_context");u&&u.loseContext()}}catch{}return e||n<=4||i<=4||s||r}const oi=ox();function rx(o){o.traverse(t=>{if(!t.isMesh||t.isInstancedMesh||!t.castShadow)return;const e=t.geometry;if(!e)return;e.boundingSphere||e.computeBoundingSphere();const n=e.boundingSphere?e.boundingSphere.radius:0,i=Math.max(t.scale.x,t.scale.y,t.scale.z);n*i>0&&n*i<.3&&(t.castShadow=!1)})}let ke,ri,ns,Ts,Es,Ui,As,ai,uo,Je,ir,Li,dn,an,re,xl=!1,gc=0,je=0;const ax=document.getElementById("scene");re=new qv({onTool:o=>{dn&&dn.setTool(o)},onWeather:o=>{if(!Je)return;Je.setWeather(o);const t=ha[o]?ha[o].blurb:"";if(t){const e={sunny:"☀",rainy:"☂",snowy:"❄",stormy:"ϟ"};re.toast(t,{kind:"weather",icon:e[o]||""})}},onTime:o=>{Je&&(Je.setTime(o),Je.setAuto(!1),re.setAuto(!1))},onAuto:o=>{Je&&(Je.setAuto(o),re.setAuto(o))},onReset:()=>kd(),onInteriorClose:()=>Gc()});async function lx(){if(!xl){xl=!0;try{if(re.setLoadingProgress(.08),await Qi(),ke=new q2({container:ax,lowPower:oi}),!ke.renderer)throw new Error("WebGL could not start.");re.setLoadingProgress(.18),await Qi(),ri=new dv({lowPower:oi}),ke.scene.add(ri.group),re.setLoadingProgress(.3),await Qi(),ns=new gv({terrain:ri,lowPower:oi}),ke.scene.add(ns.group),Ts=new yv({lowPower:oi}),ke.scene.add(Ts.group),re.setLoadingProgress(.43),await Qi(),Es=new Pv({lowPower:oi}),ke.scene.add(Es.group),Ui=new _v({terrain:ri,lowPower:oi}),ke.scene.add(Ui.root),ns.attachTreeSource(Ui),Ui.plantFloatingGrass(ns.floatingGrassSpots),As=new Rv({lowPower:oi}),ke.scene.add(As.group),re.setLoadingProgress(.57),await Qi(),Li=new Wv({scene:ke.scene,lowPower:oi}),ai=new Lv({scene:ke.scene,island:ns,onCollect:(o,t)=>{Li.burst(t,o.color,38,2.8),Li.sparkle(t,"#fff3cf",24),re.setRelicFound(o.id);const e=ai.getData().length;re.toast(`${o.name} found · ${ai.foundCount} of ${e}`,{kind:"relic",icon:"✦",duration:4200})},onAllFound:()=>{window.setTimeout(()=>{Li.fireflyFlourish(new _(0,2.2,0)),re.toast("All five relics found. The island hums with an old, quiet joy.",{kind:"magic",icon:"✺",duration:7e3}),re.toggleRelics(!0)},900)}}),re.setLoadingProgress(.68),await Qi(),uo=new Nv({lowPower:oi}),ke.scene.add(uo.group),Je=new Bv({scene:ke.scene,renderer:ke.renderer,lowPower:oi}),ir=new Hv({scene:ke.scene,lowPower:oi,onFlash:o=>{Je&&Je.flash(o)}}),re.setLoadingProgress(.8),await Qi(),an=new sx({canvas:document.getElementById("interior-canvas"),onReady:o=>{re.setInteriorReady(),re.setInteriorKicker(o.kicker||"Inside the village"),re.setInteriorHint(o.hint||""),re.setInteriorActions(o.actions||[],t=>{an&&an.triggerAction(t)})},onHint:o=>{re.setInteriorHint(o)},onTooltip:o=>{re.showInteriorTooltip(o)}}),an.setWorld(ke.scene),dn=new Xv({engine:ke,terrain:ri,village:Es,collectibles:ai,clouds:As,vegetation:Ui,effects:Li,isBlocked:()=>!!(an&&an.isOpen),onHouseClick:o=>Ou(o),onCollect:o=>ai.collect(o),onPlant:o=>{o==="tree"?re.toast("A tree takes root, and the island grows a little wilder.",{kind:"hint",duration:2500}):o==="grass"&&re.toast("A little more green in the meadow.",{kind:"hint",duration:1600})},onBuild:(o,t)=>{o==="house"&&t&&re.toast(`${t.name} rises from the meadow.`,{kind:"magic",icon:"⌂",duration:3e3})},onRemove:o=>{o&&(o.kind==="house"?re.toast(`${o.house.name} settles back into the meadow.`,{kind:"hint",duration:2400}):o.kind==="tree"?re.toast("The tree is cleared, and the light comes through.",{kind:"hint",duration:2e3}):o.kind==="grass"?re.toast("The meadow smooths over.",{kind:"hint",duration:1500}):o.kind==="flower"&&re.toast("The wildflowers are gathered away.",{kind:"hint",duration:1500}))},onCloudGrab:()=>{re.hideTooltip()},onTooltip:o=>{o?re.showTooltip(o):re.hideTooltip()},onHint:o=>{o&&re.toast(o,{kind:"hint",duration:2600})}}),ke.onPixelRatioChange=o=>{Li.setPixelRatio(o),uo.setPixelRatio(o),Je&&(Je.starMaterial.uniforms.uPixelRatio.value=o)},ke.onQualityStep=o=>{Je&&(o===1?Je.setShadowQuality(1024):o===2&&Je.setShadowQuality(512))},rx(ke.scene),re.setRelicItems(ai.getData()),re.setWeather("sunny"),re.setAuto(!0),re.setTool("explore"),dn.setTool("explore"),ri.snowUniform.value=0,re.setLoadingProgress(1),await Qi(),re.hideLoading(),window.setTimeout(()=>{document.getElementById("app").classList.add("ready")},250),window.__tiny={engine:ke,terrain:ri,island:ns,water:Ts,village:Es,vegetation:Ui,clouds:As,collectibles:ai,wildlife:uo,atmosphere:Je,weather:ir,effects:Li,interactions:dn,interiorView:an,ui:re,openInterior:Ou,closeInterior:Gc,resetWorld:kd},gc=performance.now(),requestAnimationFrame(Bd)}catch(o){console.error(o),xl=!1;const t=document.getElementById("loading");if(t){t.classList.add("error");const e=t.querySelector("p"),n=document.getElementById("loading-fill");e&&(e.textContent="This browser could not grow the island. WebGL 2 is required."),n&&(n.style.width="0%")}}}}function Ou(o){an&&(re.hideTooltip(),dn&&dn.hideHover(),re.openInterior(o,{kicker:"A door left ajar",hint:"Looking around…"}),an.open(o.interiorId||o.id),dn&&dn.setEnabled(!1))}function Gc(){an&&(an.close(),re.closeInterior(),dn&&dn.setEnabled(!0))}function kd(){ai&&(an&&an.isOpen&&Gc(),ai.reset(),Ui.clearPlanted(),Es.resetHouses(),As.reset(),ir.reset(),Je.setWeather("sunny"),Je.setTime(17.05),Je.setAuto(!0),dn&&(dn.hideHover(),dn.setTool("explore")),re.setWeather("sunny"),re.setAuto(!0),re.setTool("explore"),re.resetRelics(),ke.flyHome(1.8),re.toast("The island settles back into its first evening.",{kind:"magic",icon:"✦",duration:3600}))}function Bd(o){if(requestAnimationFrame(Bd),!ke||!Je)return;const t=Math.min(.05,Math.max(1e-4,(o-gc)/1e3||.016));if(gc=o,an&&an.isOpen){je+=t;const n=Je.update(t);ir.update(t,je,n),Ts.update(t,je),Ts.sync({skyColor:n.skyColor,sunColor:n.sunColor,sunDir:n.sunDir,rain:n.rain,night:n.night,time:je,freeze:n.snow,snow:n.snow}),ri.update(t,je),ri.snowUniform.value=n.snow,Ui.update(t,je,{wind:n.wind,snow:n.snow}),Es.update(t,je,{wind:n.wind,night:n.nightGlow,snow:n.snow}),As.update(t,je,n),ai.update(t,je,n),uo.update(t,je,n),Li.update(t),ns.update(t,je,{wind:n.wind,snow:n.snow}),an.update(t),an.render(),re.update(n);return}je+=t;const e=Je.update(t);ir.update(t,je,e),Ts.update(t,je),Ts.sync({skyColor:e.skyColor,sunColor:e.sunColor,sunDir:e.sunDir,rain:e.rain,night:e.night,time:je,freeze:e.snow,snow:e.snow}),ri.update(t,je),ri.snowUniform.value=e.snow,Ui.update(t,je,{wind:e.wind,snow:e.snow}),Es.update(t,je,{wind:e.wind,night:e.nightGlow,snow:e.snow}),As.update(t,je,e),ai.update(t,je,e),uo.update(t,je,e),Li.update(t),ns.update(t,je,{wind:e.wind,snow:e.snow}),dn&&dn.update(t),ke.update(t),ke.noteFrame(t),ke.render(),re.update(e)}window.addEventListener("beforeunload",()=>{ke&&ke.dispose(),an&&an.dispose(),dn&&dn.dispose()});lx();
